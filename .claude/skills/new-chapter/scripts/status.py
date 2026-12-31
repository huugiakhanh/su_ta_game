"""Chương đã làm tới bước nào (dựa vào file có thật, chỉ đọc).

python -X utf8 .claude/skills/new-chapter/scripts/status.py <slug> <KEY>     # vd. ly-cong-uan LCU
"""
import re
import sys
from pathlib import Path

if len(sys.argv) != 3:
    raise SystemExit(__doc__)
slug, key = sys.argv[1], sys.argv[2].upper()
root = Path(__file__).resolve().parents[4]
js = root / "frontend/static/js/levels" / slug
text = lambda p: p.read_text(encoding="utf-8") if p.exists() else ""


def doc(name):
    for folder in ("docs", "docs/archive"):
        path = root / folder / name
        if path.exists():
            return path
    return None


def state(name):
    path = doc(name)
    if not path:
        return "chưa có (prompt vẽ bị xoá khi đợt vẽ xong — xem report màn)" if "CODEX" in name else "chưa có"
    head = "\n".join(text(path).splitlines()[:8])
    mark = re.search(r"\*\*([^*]*(?:DUYỆT|XONG|PASS|BLOCKED|ĐÃ LÀM)[^*]*)\*\*", head, re.I)
    return f"{path.relative_to(root).as_posix()}" + (f" — {mark.group(1)[:90]}" if mark else "")


print(f"# {slug} ({key})")
for label, name in [
    ("1 Nội dung  ", f"SUTA_{key}_TASK_00.md"), ("  Tra cứu   ", f"RESEARCH_{key}_QUESTIONS.md"),
    ("2 Khung card", f"SUTA_{key}_TASK_SKELETON_01.md"), ("  report    ", f"REPORT_{key}-SKELETON.md"),
    ("3 Engine card", f"SUTA_{key}_TASK_ENGINE_01.md"), ("  report    ", f"REPORT_{key}-ENGINE.md"),
    *[item for n in (1, 2, 3) for item in (
        (f"{n + 3} Prompt vẽ {n}", f"CODEX_PROMPT_{key}_ART_0{n}.md"),
        (f"  Card màn {n}", f"SUTA_{key}_TASK_L{n}_01.md"), (f"  report {n}   ", f"REPORT_{key}-L{n}.md"))],
    ("7 Prompt nhạc", f"GEMINI_PROMPT_{key}_MUSIC.md"),
]:
    print(f"{label} {state(name)}")
audio = root / "frontend/static/assets/audio" / slug
manifest = root / f"frontend/static/assets/images/{slug}/sprites-32bit/manifest_{key.lower()}.json"
timeline = text(root / "frontend/templates/components/home/timeline.html")
print("Code chương    ", len(list(js.glob("*.js"))) if js.exists() else 0, "file")
print("Asset trong game", len(re.findall(r'"id":', text(manifest))), "sprite")
print("File nhạc      ", len(list(audio.glob("level*.mp3"))) if audio.exists() else 0, "/ 3; audio-data trỏ",
      sorted(set(re.findall(r"audio/([a-z-]+)/", text(js / "audio-data.js")))) or "chưa có")
print("Thẻ trang chủ  ", "đã mở" if f"levels/{slug}\"" in timeline else "chưa mở")
print("PLACEHOLDER / TODO_MISSING còn lại:",
      sum(len(re.findall("PLACEHOLDER|TODO_MISSING", text(p))) for p in js.glob("*.js")) if js.exists() else "-")
