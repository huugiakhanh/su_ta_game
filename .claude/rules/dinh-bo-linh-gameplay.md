---
paths:
  - "frontend/static/js/levels/dinh-bo-linh/**"
  - "frontend/templates/gameplay/levels/dinh-bo-linh.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Đinh Bộ Lĩnh (chương 8)

Kế hoạch + quyết định đã chốt: [docs/SUTA_DBL_TASK_00.md](../../docs/SUTA_DBL_TASK_00.md) (duyệt hết 14/11/2026). Lộ trình: DBL-SKELETON ([task card](../../docs/SUTA_DBL_TASK_SKELETON_01.md), [report](../../docs/REPORT_DBL-SKELETON.md)) → DBL-ENGINE (E1–E6: khiên lá, thuần phục bằng cưỡi, tầm nhìn một phía, thân cây trôi, rượt đuổi, lướt xuyên địch) → `DBL_ART_01` + DBL-L1 → `DBL_ART_02` + DBL-L2 → `DBL_ART_03` + DBL-L3. Cấu trúc theo mẫu chương Ngô Quyền (rule `ngo-quyen-gameplay.md`); cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: khung PLACEHOLDER (DBL-SKELETON)

- Chương `id: 8`, `key: 'dbl'` (sessionStorage `suta.dbl.progress`), level 801–803 (migration `014_dinh_bo_linh.sql`), URL `/gameplay/levels/dinh-bo-linh[/2|/3]` (`render_chapter_level("dinh-bo-linh", …)` trong `pages.py`). Slug khớp mục thư viện `dinh-bo-linh`. Thẻ dòng thời gian (Năm 968) và thẻ chọn tướng ("(Đinh Tiên Hoàng)", thêm ở DBL-SKELETON) **đang khoá, chưa có `data-unlock-after`** — DBL-L1 gắn `data-unlock-after="7"` + `data-route`. URL thì luôn vào được.
- **Asset**: tạm trỏ thẳng `images/ngo-quyen/` (`manifest_nq.json`, `maps_nq.json`), chưa có `images/dinh-bo-linh/`. Mượn map chương 1–3 qua `BORROWED_MAPS`. Lính `EN_NQ_KCT_SPEARMAN`, đá lăn `OB_BOULDER`, nền giữa `BG_NQ_MID_*`. Nhạc tạm của chương 7 (`TODO_MISSING` nhạc riêng).
- **Màn 1** (6 chunk): 3 lính, 1 đá lăn, 5 sách cố định, 4 câu hỏi từ `LEVEL1_QUESTION_POOL`; đích cuối chunk 6.
- **Màn 2** (4 chunk): 2 lính, 3 câu hỏi chặn đường lần lượt pool `tranLam` → `phamBachHo` → `dinhDienNguyenBac`; chưa có NPC, đồn, cờ lau.
- **Màn 3**: đấu trường 1 chunk, 3 đợt lính (`WAVES`, `makeSpawner`); `updateArena` gọi `endGame(true)` khi `state.spawner.done`.
- Người chơi là nghĩa sĩ nam/nữ chung; Đinh Bộ Lĩnh sẽ là NPC dẫn màn 1 (lúc nhỏ) + nhân vật cutscene màn 3.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở DBL-00)

- Màn 1: quân là **quân sách Bông của người chú** (chưa có sứ quân); trẻ chăn trâu không chém được, đỡ bùn bằng khiên lá 3 lần thì chịu phục; cuối màn rượt đuổi tới cầu Đàm Gia, rồng vàng (dòng chú "Tương truyền").
- Màn 2: cắm cờ lau chiếm 5 đồn (cơ chế cắm cọc NQ-ENGINE), tối thiểu 3; số đồn lưu ở cột `stakes`, bớt lính khiên giáo ở GĐ 1 màn 3.
- Màn 3: Đỗ Cảnh Thạc dùng **nỏ bắn loạt** (không "nỏ liên châu"); thua thì khuỵu xuống rồi rút chạy, **không xin hàng**; cutscene "thành Đỗ Động thất thủ", Vạn Thắng Vương theo Cương mục (967).

## Nội dung lịch sử

- `assets/question/dinh-bo-linh-question.json`: 37 câu giữ nguyên Excel sheet "8 Đinh Bộ Lĩnh", 11 câu sửa (4, 6, 10, 11, 18, 24, 26, 27, 29, 47, 48), 2 câu thay (46, 49) theo [docs/RESEARCH_DBL_QUESTIONS.md](../../docs/RESEARCH_DBL_QUESTIONS.md) §5–6 (người dùng duyệt 14/11/2026; câu 49 sửa lại ở DBL-SKELETON Q1). `questions-data.js` **sinh bằng** `python tools/make_question_data.py dinh-bo-linh`; không sửa tay. `/quiz` dùng cùng JSON (`QUIZ_BANKS['dinh-bo-linh']`, `excluded: []`).
- `dialogue-data.js`: hiện chỉ có `CHAPTER_END` (DBL-00 §5.3). Thoại DBL-00 §4–5 đã duyệt nguyên văn, đưa vào ở DBL-L1/L2/L3.
- Phần thưởng màn 2 (id khớp seed `014`): `BUFF_DBL_BO_HAI` Binh Lực Bố Hải, `SK_DBL_DANG_CHAU` Thần Tướng Đằng Châu (K), `SK_DBL_CO_LAU` Kỵ Binh Cờ Lau (L) — cơ chế làm ở DBL-L3.
- Thưởng/thành tựu (DBL-00 mục 8, migration `014`): qua màn lần đầu 360/538/718 vàng + 23 KC; `DBL_CLEAR_1`, `DBL_CLEAR_2`, `DBL_CHAPTER`, `DBL_SPEED` (3 màn < 15 phút) — luật trong `game_service.py` (`CHAPTER_DBL_LEVELS`).
