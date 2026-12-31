"""Chép asset ĐÃ ĐƯỢC NGƯỜI DÙNG DUYỆT của một chương từ vùng Codex sang bản chạy.

python -X utf8 .claude/skills/asset-review/scripts/import_assets.py <slug> <key>           # chạy thử, chỉ liệt kê
python -X utf8 .claude/skills/asset-review/scripts/import_assets.py <slug> <key> --apply   # chép thật

Đổi "status" thành IN_GAME ở cả hai bản manifest, giữ nguyên định dạng file. Không xoá gì ở bản chạy.
"""
import json
import re
import shutil
import sys
from pathlib import Path

args = [a for a in sys.argv[1:] if a != "--apply"]
if len(args) != 2:
    raise SystemExit(__doc__)
slug, key, apply = args[0], args[1].lower(), "--apply" in sys.argv
root = Path(__file__).resolve().parents[4]
plan = []
for kind, manifest, pal in (("sprites-32bit", f"manifest_{key}.json", f"palette_32_{key}.png"),
                            ("maps-32bit", f"maps_{key}.json", f"palette_map_32_{key}.png")):
    src = root / "assets" / kind / slug
    dst = root / "frontend/static/assets/images" / slug / kind
    raw = (src / manifest).read_bytes().decode("utf-8")
    assets = json.loads(raw)["assets"]
    redraw = [a["id"] for a in assets if "REDRAW" in str(a.get("status"))]
    if redraw:
        raise SystemExit(f"Còn asset NEED_REDRAW, chưa chép: {redraw}")
    files = [pal] if (src / pal).exists() else []
    for a in assets:
        files += [x["file"] for x in a["animations"]] if "animations" in a else [a["file"]]
    missing = [f for f in files if not (src / f).exists()]
    if missing:
        raise SystemExit(f"Thiếu file nguồn: {missing}")
    fresh = [f for f in files if not (dst / f).exists()]
    changed = [f for f in files if (dst / f).exists() and (dst / f).read_bytes() != (src / f).read_bytes()]
    waiting = [a["id"] for a in assets if a.get("status") != "IN_GAME"]
    print(f"{kind}: mới {len(fresh)}, đổi nội dung {len(changed)}, giữ nguyên {len(files) - len(fresh) - len(changed)}")
    print("  asset chưa IN_GAME:", waiting)
    for f in changed:
        print("  GHI ĐÈ", f)
    plan.append((src, dst, manifest, raw, fresh + changed))
if not apply:
    print("Chạy thử, chưa chép gì. Thêm --apply khi người dùng đã duyệt đúng danh sách trên.")
    raise SystemExit(0)
for src, dst, manifest, raw, files in plan:
    for f in files:
        (dst / f).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src / f, dst / f)
        assert (src / f).read_bytes() == (dst / f).read_bytes()
    text = re.sub(r'("status"\s*:\s*)"[^"]*"', r'\1"IN_GAME"', raw)
    dst.mkdir(parents=True, exist_ok=True)
    for folder in (src, dst):
        (folder / manifest).write_bytes(text.encode("utf-8"))
print("Đã chép và kiểm trùng byte.")
