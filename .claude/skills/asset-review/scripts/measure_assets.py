"""Đo asset của một chương ở vùng Codex và dựng bảng xem (chỉ đọc asset).

python -X utf8 .claude/skills/asset-review/scripts/measure_assets.py <slug> <key> <thư-mục-ra> [ID ...]

Không nêu ID thì đo hết asset chưa IN_GAME. Bảng PNG ghi vào thư mục ra (dùng scratchpad).
Script chỉ bắt lỗi đo được; hình dáng, màu áo đổi giữa động tác, chi tiết cụt phải XEM BẢNG.
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

if len(sys.argv) < 4:
    raise SystemExit(__doc__)
slug, key, out, wanted = sys.argv[1], sys.argv[2].lower(), Path(sys.argv[3]), set(sys.argv[4:])
root = Path(__file__).resolve().parents[4]
out.mkdir(parents=True, exist_ok=True)
if root / "assets" in out.resolve().parents or root / "frontend" in out.resolve().parents:
    raise SystemExit("Không ghi bảng xem vào thư mục asset.")


def palette(path):
    if not path.exists():
        return set()
    return {tuple(c) for c in np.array(Image.open(path).convert("RGB")).reshape(-1, 3)}


def colours(a):
    solid = a[a[..., 3] > 0][:, :3]
    return {tuple(c) for c in np.unique(solid, axis=0)}


def pick(assets):
    found = [a for a in assets if (a["id"] in wanted if wanted else a.get("status") != "IN_GAME")]
    return found


sprites = root / f"assets/sprites-32bit/{slug}"
maps = root / f"assets/maps-32bit/{slug}"
sprite_pal, map_pal = palette(sprites / f"palette_32_{key}.png"), palette(maps / f"palette_map_32_{key}.png")
seen = set()

for asset in pick(json.loads((sprites / f"manifest_{key}.json").read_text(encoding="utf-8"))["assets"]):
    seen.add(asset["id"])
    d = asset.get("density", 4)
    w, h = asset["frame_w"] * d, asset["frame_h"] * d
    print(f"\n## {asset['id']} [{asset.get('status')}] ô {w}x{h}")
    rows = []
    for anim in asset["animations"]:
        path = sprites / anim["file"]
        if not path.exists():
            print(f"  {anim['name']}: THIẾU FILE {anim['file']}")
            continue
        a = np.array(Image.open(path).convert("RGBA"))
        flags = []
        if a.shape[:2] != (h, w * anim["frames"]):
            flags.append(f"SAI CỠ {a.shape[1]}x{a.shape[0]}")
        if set(np.unique(a[..., 3])) - {0, 255}:
            flags.append("ALPHA MỜ")
        extra = len(colours(a) - sprite_pal) if sprite_pal else "?"
        frames, boxes = [], []
        for n in range(anim["frames"]):
            f = a[:, n * w:(n + 1) * w]
            frames.append(f)
            ys, xs = np.nonzero(f[..., 3])
            boxes.append((int(xs.min()), int(xs.max()), int(ys.min()), int(ys.max())) if len(xs) else None)
        print(f"  {anim['name']}: {anim['frames']}@{anim['fps']} màu ngoài bảng {extra} {' '.join(flags)}")
        print("    x0,x1,đỉnh,chân từng ô:", boxes)
        rows.append(frames)
    if rows:
        sheet = Image.new("RGB", (w * max(map(len, rows)), h * len(rows)), (110, 130, 150))
        for r, frames in enumerate(rows):
            for c, f in enumerate(frames):
                im = Image.fromarray(f)
                sheet.paste(im, (c * w, r * h), im)
        sheet.thumbnail((1536, 1536), Image.NEAREST)
        sheet.save(out / f"{asset['id']}.png")

for asset in pick(json.loads((maps / f"maps_{key}.json").read_text(encoding="utf-8"))["assets"]):
    seen.add(asset["id"])
    d = asset.get("density", 4)
    path = maps / asset["file"]
    if not path.exists():
        print(f"\n## {asset['id']}: THIẾU FILE {asset['file']}")
        continue
    im = Image.open(path).convert("RGBA")
    a = np.array(im)
    size = (asset["w"] * d * (asset.get("frames") or 1), asset["h"] * d)
    print(f"\n## {asset['id']} [{asset.get('status')}] {im.size}{'' if im.size == size else f' SAI CỠ, cần {size}'}",
          "màu ngoài bảng", len(colours(a) - map_pal) if map_pal else "?")
    # Viền key đỏ/hồng còn sót: đỏ hoặc tím rực (R cao, G rất thấp).
    rgb = a[..., :3].astype(int)
    print("  pixel nghi viền key:", int(((a[..., 3] > 0) & (rgb[..., 0] > 170) & (rgb[..., 1] < 60)).sum()))
    if asset.get("tileable_x"):
        diff = np.abs(rgb[:, 1:] - rgb[:, :-1]).mean((0, 2))
        seam = np.abs(rgb[:, 0] - rgb[:, -1]).mean()
        print(f"  chỗ lặp: chênh {seam:.1f}; giữa hai cột kề trong ảnh: trung vị {np.median(diff):.1f}, p99 {np.percentile(diff, 99):.1f}")
        jump = np.argsort(diff)[-5:][::-1]
        print("  5 cột nhảy mạnh nhất (nghi vết ghép):", [(int(x), round(float(diff[x]), 1)) for x in jump])
        half = min(768, im.width // 2)
        joined = Image.new("RGB", (half * 2, im.height), (110, 130, 150))
        for x, part in ((0, im.crop((im.width - half, 0, im.width, im.height))), (half, im.crop((0, 0, half, im.height)))):
            joined.paste(part, (x, 0), part)
        joined.save(out / f"{asset['id']}_noi.png")
    view = Image.new("RGB", im.size, (110, 130, 150))
    view.paste(im, (0, 0), im)
    view.thumbnail((1536, 1536), Image.NEAREST)
    view.save(out / f"{asset['id']}.png")

if wanted - seen:
    raise SystemExit(f"Không thấy ID: {sorted(wanted - seen)}")
print(f"\nĐã đo {len(seen)} asset. Bảng xem: {out}")
