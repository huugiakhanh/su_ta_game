"""Đo 3 bản nhạc của một chương (cần ffmpeg, ffprobe, numpy). Chỉ đọc.

python -X utf8 .claude/skills/chapter-music/scripts/measure_music.py <slug>
"""
import hashlib
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np

if len(sys.argv) != 2:
    raise SystemExit(__doc__)
SR = 44100
root = Path(__file__).resolve().parents[4]
audio = root / "frontend/static/assets/audio"
files = [audio / sys.argv[1] / f"level{n}.mp3" for n in (1, 2, 3)]
missing = [f.name for f in files if not f.exists()]
if missing:
    raise SystemExit(f"Thiếu {missing} trong {files[0].parent}")


def run(*cmd):
    return subprocess.run(cmd, capture_output=True, check=True)


def measure(path):
    info = run("ffprobe", "-v", "error", "-show_entries", "stream=codec_name,sample_rate,channels:format=duration,bit_rate",
               "-of", "csv=p=0", str(path)).stdout.decode().split()
    loud = run("ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128=peak=true", "-f", "null", "-").stderr.decode("utf-8", "replace")
    summary = loud[loud.rfind("Summary:"):]
    lufs, peak = (re.search(rf"{k}:\s+(\S+)", summary).group(1) for k in ("I", "Peak"))
    raw = run("ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-").stdout
    a = np.frombuffer(raw, dtype="<f4").reshape(-1, 2)
    loudish = np.nonzero(np.abs(a).max(1) > 10 ** (-45 / 20))[0]   # ngưỡng cắt lặng của engine (audio.js)
    s, e = loudish[0], loudish[-1] + 1
    b, w = a[s:e], SR // 4
    body = np.sqrt((b[3 * SR:-3 * SR] ** 2).mean())
    level = lambda x: int(round(20 * np.log10(np.sqrt((x ** 2).mean()) / body + 1e-9)))
    head = [level(b[n * w:(n + 1) * w]) for n in range(12)]
    tail = [level(b[len(b) - (n + 1) * w:len(b) - n * w]) for n in range(11, -1, -1)]
    mono = b.mean(1)
    win = np.lib.stride_tricks.sliding_window_view(mono, 1024)[::512]
    onset = np.maximum(np.diff(np.log1p(np.abs(np.fft.rfft(win * np.hanning(1024), axis=1))), axis=0), 0).sum(1)
    onset -= onset.mean()
    ac = np.correlate(onset, onset, "full")[len(onset) - 1:]
    bpm = np.arange(60, 190, .5)
    lag = lambda k: np.interp(k * 60 * SR / 512 / bpm, np.arange(len(ac)), ac)
    v = (lag(1) + .5 * lag(2)) / ac[0]
    peaks = sorted((j for j in range(1, len(bpm) - 1) if v[j] > v[j - 1] and v[j] > v[j + 1]), key=lambda j: -v[j])[:4]
    return "\n".join([
        f"== {path.name}: {' '.join(info)} | {lufs} LUFS, true peak {peak} dBFS",
        f"  dài {len(a) / SR:.1f} s; lặng đầu {s / SR:.2f} cuối {(len(a) - e) / SR:.2f}; đoạn lặp {(e - s) / SR:.1f} s",
        f"  3 s đầu so với thân bài (dB, mỗi 0,25 s): {head}",
        f"  3 s cuối: {tail}  (tụt dần về cuối = fade, sẽ nghe hụt khi lặp)",
        f"  bước nhảy chỗ nối {np.abs(b[0] - b[-1]).max():.4f} (p99 trong bài {np.percentile(np.abs(np.diff(mono)), 99):.4f})",
        f"  BPM ước lượng: {[float(bpm[j]) for j in peaks]}  (có thể ra gấp đôi hoặc một nửa)"])


sha = lambda p: hashlib.sha256(p.read_bytes()).hexdigest()
mine = {sha(f): f for f in files}
if len(mine) != 3:
    print("CẢNH BÁO: có hai bản trùng nhau")
for other in audio.glob("*/*.mp3"):
    if other.parent.name != sys.argv[1] and sha(other) in mine:
        print("CẢNH BÁO: trùng nhạc chương khác:", other.relative_to(audio).as_posix())
with ThreadPoolExecutor(3) as pool:
    print("\n".join(pool.map(measure, files)))
