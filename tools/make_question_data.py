"""Sinh `questions-data.js` của một chương từ ngân hàng câu hỏi JSON (BT-SKELETON).

Nguồn: frontend/static/assets/question/<chương>-question.json — bản JSON của sheet
Excel team (đã đối chiếu khớp Excel, xem docs/SUTA_BT_TASK_00.md). Nội dung câu hỏi
là Source of Truth: script chỉ chép, không sửa chữ.

Chạy:  python tools/make_question_data.py ba-trieu   (hoặc ly-nam-de, trieu-quang-phuc, mai-hac-de, phung-hung, ngo-quyen, dinh-bo-linh, le-hoan, ly-cong-uan)
Chỉ dùng cho chương có cấu hình trong CHAPTERS bên dưới (Trưng Trắc giữ file cũ).
"""

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
QUESTION_DIR = ROOT / "frontend" / "static" / "assets" / "question"
LEVELS_DIR = ROOT / "frontend" / "static" / "js" / "levels"

# excluded: câu team loại hẳn; level1: bộ rút câu hỏi màn 1; npc: bộ câu hỏi
# chặn đường trước từng NPC màn 2 (khoá = id NPC trong dialogue-data.js).
CHAPTERS = {
    "ba-trieu": {
        "task": "docs/SUTA_BT_TASK_00.md §3.3",
        "excluded": [15, 33, 37, 41, 45],
        "level1": [1, 2, 3, 4, 8, 9, 10, 11, 12, 14, 18, 19, 20, 21, 22, 24, 25, 26, 28, 30, 31, 32,
                   34, 35, 38, 39, 40, 42, 43, 46, 47, 48],
        "npc": {
            "quocDat": [5, 6, 13, 27, 29, 50],
            "hoLy": [16, 17, 44, 49],
            "bachTuong": [7, 23, 36],
        },
    },
    "ly-nam-de": {
        "task": "docs/SUTA_LND_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 16, 19, 20, 21, 22, 24, 25, 26, 27, 29, 31,
                   32, 33, 35, 36, 37, 38, 39, 42, 43, 44, 45, 46, 47, 50],
        "npc": {
            "phamTu": [14, 15, 17, 18, 40],
            "tinhThieu": [7, 28, 41, 48],
            "trieuTuc": [8, 23, 30, 34, 49],
        },
    },
    "trieu-quang-phuc": {
        "task": "docs/SUTA_TQP_TASK_00.md §3.3",
        "excluded": [],
        "level1": [6, 9, 11, 14, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 34, 35,
                   36, 37, 38, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 50],
        "npc": {
            "trieuTuc": [2, 3, 8, 10, 32],
            "lyNamDe": [1, 4, 5, 7, 43],
            "chuDongTu": [12, 13, 15, 16, 33],
        },
    },
    "mai-hac-de": {
        "task": "docs/SUTA_MHD_TASK_00.md §3.3",
        "excluded": [],
        "level1": list(range(1, 36)),
        "npc": {
            "maThi": [36, 37, 38, 39, 40],
            "thucBao": [41, 42, 43, 44, 45],
            "suGia": [46, 47, 48, 49, 50],
        },
    },
    "phung-hung": {
        "task": "docs/SUTA_PH_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 3, 4, 5, 11, 12, 14, 15, 16, 19, 20, 21, 22, 23, 24, 25, 26, 27, 29, 30, 31,
                   32, 33, 35, 36, 37, 39, 40, 41, 44, 45, 47, 48, 50],
        "npc": {
            "phungHai": [7, 8, 10, 28, 42],
            "doAnhHan": [6, 9, 13, 34, 43],
            "boPhaCan": [17, 18, 38, 46, 49],
        },
    },
    "ngo-quyen": {
        "task": "docs/SUTA_NQ_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 4, 5, 8, 9, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27, 30, 32, 33, 35,
                   36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 47, 48, 50],
        "npc": {
            "duongDinhNghe": [3, 6, 7, 10, 49],
            "kieuCongHan": [11, 12, 21, 29, 31],
            "ngoXuongNgap": [13, 14, 28, 34, 46],
        },
    },
    "dinh-bo-linh": {
        "task": "docs/SUTA_DBL_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 3, 4, 6, 7, 16, 17, 18, 19, 20, 21, 22, 23, 27, 28, 29, 30, 31, 32, 33, 34,
                   35, 36, 37, 38, 40, 41, 42, 43, 45, 47, 48, 49, 50],
        "npc": {
            "tranLam": [8, 9, 10, 15, 44],
            "phamBachHo": [11, 12, 13, 14, 39],
            "dinhDienNguyenBac": [5, 24, 25, 26, 46],
        },
    },
    "le-hoan": {
        "task": "docs/SUTA_LH_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 7, 8, 9, 10, 11, 12, 13, 14, 15, 24, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35,
                   36, 37, 39, 40, 41, 42, 44, 45, 46, 47, 48, 49, 50],
        "npc": {
            "phamCuLuong": [3, 4, 5, 6, 38],
            "duongVanNga": [16, 17, 18, 23, 26],
            "khuongViet": [19, 20, 21, 22, 43],
        },
    },
    "ly-cong-uan": {
        "task": "docs/SUTA_LCU_TASK_00.md §3.3",
        "excluded": [],
        "level1": [1, 2, 3, 4, 14, 17, 18, 19, 20, 22, 23, 24, 25, 26, 28, 29, 30, 31, 32, 33,
                   34, 35, 36, 37, 38, 39, 40, 41, 43, 44, 45, 46, 48, 49, 50],
        "npc": {
            "vanHanh": [5, 7, 8, 9, 42],
            "daoCamMoc": [6, 10, 11, 12, 21],
            "lyKhanhVan": [13, 15, 16, 27, 47],
        },
    },
}


def js(value):
    return json.dumps(value, ensure_ascii=False)


def build(slug):
    config = CHAPTERS[slug]
    bank = json.loads((QUESTION_DIR / f"{slug}-question.json").read_text(encoding="utf-8"))
    questions = {item["id"]: item for item in bank if item["id"] not in config["excluded"]}
    used = config["level1"] + [stt for pool in config["npc"].values() for stt in pool]
    missing = [stt for stt in used if stt not in questions]
    if missing:
        raise SystemExit(f"Pool có câu không tồn tại hoặc đã bị loại: {missing}")
    if len(used) != len(set(used)):
        raise SystemExit("Một câu nằm trong nhiều pool.")

    lines = [
        f"// SINH TỰ ĐỘNG bằng tools/make_question_data.py {slug} — KHÔNG sửa tay.",
        f"// Nguồn: assets/question/{slug}-question.json (Excel của team). Pool + câu loại: {config['task']}.",
        f"// Câu team loại hẳn: {', '.join(map(str, config['excluded'])) or 'không có'}.",
        "",
        "export const QUESTIONS = {",
    ]
    for stt in sorted(questions):
        item = questions[stt]
        lines.append(
            f"  {stt}: {{stt: {stt}, question: {js(item['question'])}, answers: {js(item['options'])}, "
            f"correct: {item['correct']}, explain: {js(item['explanation'])}}},"
        )
    lines += [
        "};",
        "",
        "// Màn 1: mỗi lượt rút ngẫu nhiên QUIZ.level1Count câu trong bộ này (config.js).",
        f"export const LEVEL1_QUESTION_POOL = {js(config['level1'])};",
        "",
        "// Màn 2: câu hỏi chặn đường trước mỗi NPC — rút 1 câu trong bộ của NPC đó.",
        "export const NPC_QUESTION_POOLS = {",
    ]
    npc_lines = [f"  {npc}: {js(pool)}" for npc, pool in config["npc"].items()]
    lines.append(",\n".join(npc_lines))
    lines += ["};", ""]
    target = LEVELS_DIR / slug / "questions-data.js"
    target.write_text("\n".join(lines), encoding="utf-8", newline="\n")
    print(f"{target.relative_to(ROOT)}: {len(questions)} câu")


if __name__ == "__main__":
    if len(sys.argv) != 2 or sys.argv[1] not in CHAPTERS:
        raise SystemExit(f"Dùng: python tools/make_question_data.py <{'|'.join(CHAPTERS)}>")
    build(sys.argv[1])
