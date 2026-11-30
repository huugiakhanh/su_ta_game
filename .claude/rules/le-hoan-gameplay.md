---
paths:
  - "frontend/static/js/levels/le-hoan/**"
  - "frontend/templates/gameplay/levels/le-hoan.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Lê Hoàn (chương 9)

Kế hoạch + quyết định đã chốt: [docs/SUTA_LH_TASK_00.md](../../docs/SUTA_LH_TASK_00.md) (duyệt hết 30/11/2026). Lộ trình: LH-SKELETON ([task card](../../docs/SUTA_LH_TASK_SKELETON_01.md), [report](../../docs/REPORT_LH-SKELETON.md)) → LH-ENGINE (E1 đạn kéo / lao móc, E2 gió đẩy lúc nhảy) → `LH_ART_01` + LH-L1 → `LH_ART_02` + LH-L2 → `LH_ART_03` + LH-L3 → Nhạc. Cấu trúc theo mẫu chương Đinh Bộ Lĩnh (rule `dinh-bo-linh-gameplay.md`); cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: khung PLACEHOLDER (LH-SKELETON)

- Chương `id: 9`, `key: 'lh'` (sessionStorage `suta.lh.progress`), level 901–903 (migration `015_le_hoan.sql`), URL `/gameplay/levels/le-hoan[/2|/3]` (`render_chapter_level("le-hoan", …)` trong `pages.py`). Slug khớp mục thư viện `le-hoan`. Thẻ dòng thời gian (Năm 980) và thẻ chọn tướng ("(Lê Đại Hành)", thêm ở LH-SKELETON) **đang khoá, chưa có `data-unlock-after`** — LH-L1 gắn `data-unlock-after="8"` + `data-route`. URL thì luôn vào được.
- **Asset**: tạm trỏ thẳng `images/dinh-bo-linh/` (`manifest_dbl.json`, `maps_dbl.json`), chưa có `images/le-hoan/`. Mượn map chương 1–2 qua `BORROWED_MAPS`. Lính `EN_DBL_SQ_SPEARMAN`, đá lăn `OB_BOULDER`, nền giữa `BG_DBL_MID_*`, đồi xa `BG_DBL_FAR_HOA_LU`. Nhạc tạm của chương 8 (`TODO_MISSING` nhạc riêng).
- **Màn 1** (6 chunk): 3 lính, 1 đá lăn, 5 sách cố định, 4 câu hỏi từ `LEVEL1_QUESTION_POOL`; đích cuối chunk 6.
- **Màn 2** (4 chunk): 2 lính, 3 câu hỏi chặn đường lần lượt pool `phamCuLuong` → `duongVanNga` → `khuongViet`; chưa có NPC, thủy triều, lương thảo.
- **Màn 3**: đấu trường 1 chunk, 3 đợt lính (`WAVES`, `makeSpawner`); `updateArena` gọi `endGame(true)` khi `state.spawner.done`.
- Người chơi là nghĩa sĩ nam/nữ chung; Lê Hoàn sẽ là NPC dẫn màn 1 (lúc trẻ) + nhân vật cutscene màn 3.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở LH-00)

- Màn 1 (965–971): quân **sứ quân**; thăng chức 3 bậc (thuộc tướng Đinh Liễn → chỉ huy 1.000 quân → Thập đạo tướng quân 971).
- Màn 2 (979–980): 3 NPC có tình huống **trước năm 981** (Tịch điền, Pháp Thuận lái đò để ở câu hỏi + panel kết chương); thám báo Tống, lính thủy Chiêm (cửa Thần Phù), thủy triều + cọc gỗ, đá lở; gom lương thảo, số bao lưu ở cột `stakes` → bình máu rơi thêm ở màn 3.
- Màn 3: GĐ 0 cắm cọc "chặn cửa sông" (không viết "như năm 938"); GĐ 1 đoàn chiến thuyền Tống **không tên tướng**; GĐ 2–3 Hầu Nhân Bảo ở Chi Lăng (trá hàng, mưa tên, liên hoàn đao). Thua thì ngã ngựa; cutscene "tử trận", **không có cảnh chém**.

## Nội dung lịch sử

- `assets/question/le-hoan-question.json`: 50 câu **viết cho trẻ 4–12 tuổi** (giữ ý 40 câu Excel sheet "9 Lê Hoàn", thay 10: 26, 28, 32, 34, 36, 39, 42, 46, 49, 50), sinh bằng script từ bảng [docs/RESEARCH_LH_QUESTIONS.md](../../docs/RESEARCH_LH_QUESTIONS.md) §5 (người dùng duyệt 30/11/2026), **không phải** từ Excel. `questions-data.js` **sinh bằng** `python tools/make_question_data.py le-hoan`; không sửa tay. `/quiz` dùng cùng JSON (`QUIZ_BANKS['le-hoan']`, `excluded: []`).
- `dialogue-data.js`: hiện chỉ có `CHAPTER_END` (LH-00 §5.3). Thoại LH-00 §4–5 đã duyệt nguyên văn, đưa vào ở LH-L1/L2/L3.
- Phần thưởng màn 2 (id khớp seed `015`): `BUFF_LH_CHI_KHI` Gia Tăng Chí Khí, `BUFF_LH_LUONG_THAO` Lương Thảo Dồi Dào, `SK_LH_TAM_LY` Đánh Đòn Tâm Lý (K) — cơ chế làm ở LH-L3.
- Thưởng/thành tựu (LH-00 mục 8, migration `015`): qua màn lần đầu 432/646/862 vàng + 28 KC; `LH_CLEAR_1` "Thập đạo tướng quân", `LH_CLEAR_2` "Hiền tài quy tụ" (LH-SKELETON Q1, tránh trùng `DBL_CLEAR_2`), `LH_CHAPTER` "Phá Tống", `LH_SPEED` (3 màn < 15 phút) — luật trong `game_service.py` (`CHAPTER_LH_LEVELS`).
