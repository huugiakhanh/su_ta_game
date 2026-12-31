"""Kiểm bảng câu hỏi trong docs/RESEARCH_<KEY>_QUESTIONS.md và sinh/đối chiếu JSON.

python -X utf8 .claude/skills/chapter-content/scripts/questions.py <KEY>                 # chỉ kiểm bảng
python -X utf8 .claude/skills/chapter-content/scripts/questions.py <KEY> <slug>          # so với JSON trong game
python -X utf8 .claude/skills/chapter-content/scripts/questions.py <KEY> <slug> --write  # ghi JSON (khi bảng đã duyệt)

Bảng 8 cột: STT | Câu hỏi | A | B | C | D | Đúng | Giải thích. Dấu ✱ ở STT = câu thay, bị bỏ khi sinh.
"""
import json
import re
import sys
from pathlib import Path

args = [a for a in sys.argv[1:] if a != "--write"]
if not 1 <= len(args) <= 2 or ("--write" in sys.argv and len(args) != 2):
    raise SystemExit(__doc__)
root = Path(__file__).resolve().parents[4]
source = root / f"docs/RESEARCH_{args[0].upper()}_QUESTIONS.md"
bank, errors = [], []
for line in source.read_text(encoding="utf-8").splitlines():
    cells = [c.strip() for c in line.strip().strip("|").split("|")]
    if not re.match(r"\|\s*\d+", line) or len(cells) != 8:
        continue
    if cells[6] not in tuple("ABCD"):
        errors.append(f"câu {cells[0]}: cột Đúng là {cells[6]!r}")
        continue
    bank.append({"id": int(re.sub(r"\D", "", cells[0])), "question": cells[1], "options": cells[2:6],
                 "correct": "ABCD".index(cells[6]), "explanation": cells[7]})
if [q["id"] for q in bank] != list(range(1, 51)):
    errors.append(f"cần đủ câu 1–50 theo thứ tự, đang có {len(bank)}")
norm = lambda s: re.sub(r"\W+", " ", s.lower()).strip()
for q in bank:
    if len({norm(o) for o in q["options"]}) != 4 or not all(q["options"]):
        errors.append(f"câu {q['id']}: phương án trống hoặc trùng")
    if not q["question"] or not q["explanation"]:
        errors.append(f"câu {q['id']}: thiếu câu hỏi hoặc giải thích")
seen = {}
for q in bank:
    if norm(q["question"]) in seen:
        errors.append(f"câu {q['id']} trùng câu {seen[norm(q['question'])]}")
    seen[norm(q["question"])] = q["id"]
print("Vị trí đáp án đúng A/B/C/D:", [sum(q["correct"] == i for q in bank) for i in range(4)])
if errors:
    raise SystemExit("LỖI:\n- " + "\n- ".join(errors))
print(f"Bảng đạt: {len(bank)} câu, 4 phương án khác nhau, không trùng câu")
if len(args) == 2:
    target = root / f"frontend/static/assets/question/{args[1]}-question.json"
    if "--write" in sys.argv:
        target.write_text(json.dumps(bank, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
        print("Đã ghi", target.relative_to(root).as_posix())
    game = json.loads(target.read_text(encoding="utf-8"))
    bad = [q["id"] for q, g in zip(bank, game) if q != g]
    if bad or len(game) != len(bank):
        raise SystemExit(f"JSON khác bảng ở câu {bad}; số câu {len(game)}/{len(bank)}")
    print("JSON khớp bảng 50/50")
