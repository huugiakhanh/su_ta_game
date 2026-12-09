---
paths:
  - "frontend/static/js/levels/le-hoan/**"
  - "frontend/templates/gameplay/levels/le-hoan.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Lê Hoàn (chương 9)

Kế hoạch + quyết định đã chốt: [docs/SUTA_LH_TASK_00.md](../../docs/SUTA_LH_TASK_00.md) (duyệt hết 30/11/2026). Lộ trình: LH-SKELETON ([task card](../../docs/SUTA_LH_TASK_SKELETON_01.md), [report](../../docs/REPORT_LH-SKELETON.md)) → LH-ENGINE (E1 đạn kéo / lao móc, E2 gió đẩy lúc nhảy) → `LH_ART_01` + LH-L1 → `LH_ART_02` + LH-L2 → `LH_ART_03` + LH-L3 → Nhạc. Cấu trúc theo mẫu chương Đinh Bộ Lĩnh (rule `dinh-bo-linh-gameplay.md`); cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: màn 1 thật (LH-L1), màn 2–3 khung PLACEHOLDER (LH-SKELETON)

- Chương `id: 9`, `key: 'lh'` (sessionStorage `suta.lh.progress`), level 901–903 (migration `015_le_hoan.sql`), URL `/gameplay/levels/le-hoan[/2|/3]` (`render_chapter_level("le-hoan", …)` trong `pages.py`). Slug khớp mục thư viện `le-hoan`. Thẻ dòng thời gian (Năm 980) và thẻ chọn tướng ("(Lê Đại Hành)", thêm ở LH-SKELETON) mở khi qua chương 8 (`data-unlock-after="8"`, `data-route`, gắn ở LH-L1). URL thì luôn vào được.
- **Asset**: `images/le-hoan/` (`manifest_lh.json`, `maps_lh.json` — đợt `LH_ART_01`): `NPC_LE_HOAN_YOUNG`, `EN_LH_WOLF`, `PORTRAIT_LE_HOAN_YOUNG`, `ICON_LH_RANK_1..3`, `BG_LH_MID_THANH_HOA_FOREST`, `BG_LH_MID_DELTA_CAMP` + chép cùng ID `EN_DBL_SQ_SPEARMAN`, `EN_DBL_SQ_ARCHER`, `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT`, `FX_NQ_GUST`. `BORROWED_MAPS`: chương 1–2 (trời, tile, bia, sách) + chương 8 (`BG_DBL_MID_HOA_LU_KARST` vùng giữa màn 1, `BG_DBL_FAR_HOA_LU`, nền tạm màn 2–3). Console còn cảnh báo `stage_length` của `maps_dbl.json` (mượn, vô hại). Nhạc tạm của chương 8 (`TODO_MISSING` nhạc riêng).
- **Màn 1** (LH-L1, [task card](../../docs/SUTA_LH_TASK_L1_01.md), [report](../../docs/REPORT_LH-L1.md)): 12 chunk cố định (`LEVEL1`, `LEVEL1_TERRAIN` trong `config.js`), 3 vùng rừng Thanh Hóa 1–4 → núi đá vôi Hoa Lư 5–8 → châu thổ trại sứ quân 9–12. Lê Hoàn `guide` chunk 1 (`STORY_LH_INTRO`). Sói `pounce` (`span` = đoạn đất phẳng, `flatSpan`), gió `gust` `FX_NQ_GUST` (w 256, `force` 100 — đang thổi thì không nhảy qua hố 96 px được, phải canh lúc lặng), cung thủ nỏ `thrower aim` đứng trên gờ đá/gò đất (địa hình, không đài), đá lăn, tàn quân `guard`; 5 sách, 4 câu hỏi, nghỉ chân chunk 7. Vùng gió phủ qua hố có chủ đích → `checkTerrainFootprints` bỏ qua gust.
- **Thăng chức** (`level1Events`): qua `LEVEL1.promotions` (cuối chunk 4, 8) → `openStory(STORY_LH_RANKS[n])`, đóng panel thì `state.rank` lên bậc, `syncRankBadge()` gán ảnh `ICON_LH_RANK_n` vào `#rankBadge` (template `le-hoan.html`, block `skill_slots`, CSS `css/levels/le-hoan.css`; không dùng class `.skill`). Cảnh cuối (`LEVEL.cutscene` = `updateFinale`): Lê Hoàn đứng `FINALE.before` px trước đích (vẽ ở `hooks.draw.beforePlayer`, chỉ màn 1), người chơi tới `FINALE.reach` px → `victory` + panel bậc 3 → trả điều khiển, tự đi qua đích. Trường state `promoted`, `rank`, `finale` (`CHAPTER.stateFields`).
- **Màn 2** (4 chunk): 2 lính, 3 câu hỏi chặn đường lần lượt pool `phamCuLuong` → `duongVanNga` → `khuongViet`; chưa có NPC, thủy triều, lương thảo.
- **Màn 3**: đấu trường 1 chunk, 3 đợt lính (`WAVES`, `makeSpawner`); `updateArena` gọi `endGame(true)` khi `state.spawner.done`.
- **LH-ENGINE** ([task card](../../docs/SUTA_LH_TASK_ENGINE_01.md), [report](../../docs/REPORT_LH-ENGINE.md)): layout thử `?layout=engine` màn 1 (`ENGINE_TEST` trong `config.js`): chunk 1–2 lính thủy `waterSoldier` (lurker `lurkThrow`, ảnh PLACEHOLDER `EN_DBL_SQ_ARCHER`) ném lao móc `hookSpear` (`pull { dist: 64, time: .25 }`, ảnh PLACEHOLDER `PJ_CROSSBOW_BOLT`), chunk 3 gió `gust` + hố, chunk 4 sói vồ (LH-L1 thay rắn hang — không có trong `manifest_lh.json`).
- Người chơi là nghĩa sĩ nam/nữ chung; Lê Hoàn sẽ là NPC dẫn màn 1 (lúc trẻ) + nhân vật cutscene màn 3.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở LH-00)

- Màn 1 (965–971): quân **sứ quân**; thăng chức 3 bậc (thuộc tướng Đinh Liễn → chỉ huy 1.000 quân → Thập đạo tướng quân 971).
- Màn 2 (979–980): 3 NPC có tình huống **trước năm 981** (Tịch điền, Pháp Thuận lái đò để ở câu hỏi + panel kết chương); thám báo Tống, lính thủy Chiêm (cửa Thần Phù), thủy triều + cọc gỗ, đá lở; gom lương thảo, số bao lưu ở cột `stakes` → bình máu rơi thêm ở màn 3.
- Màn 3: GĐ 0 cắm cọc "chặn cửa sông" (không viết "như năm 938"); GĐ 1 đoàn chiến thuyền Tống **không tên tướng**; GĐ 2–3 Hầu Nhân Bảo ở Chi Lăng (trá hàng, mưa tên, liên hoàn đao). Thua thì ngã ngựa; cutscene "tử trận", **không có cảnh chém**.

## Nội dung lịch sử

- `assets/question/le-hoan-question.json`: 50 câu **viết cho trẻ 4–12 tuổi** (giữ ý 40 câu Excel sheet "9 Lê Hoàn", thay 10: 26, 28, 32, 34, 36, 39, 42, 46, 49, 50), sinh bằng script từ bảng [docs/RESEARCH_LH_QUESTIONS.md](../../docs/RESEARCH_LH_QUESTIONS.md) §5 (người dùng duyệt 30/11/2026), **không phải** từ Excel. `questions-data.js` **sinh bằng** `python tools/make_question_data.py le-hoan`; không sửa tay. `/quiz` dùng cùng JSON (`QUIZ_BANKS['le-hoan']`, `excluded: []`).
- `dialogue-data.js`: `STORY_LH_INTRO`, `STORY_LH_RANKS` (tiêu đề trước dấu "—" của LH-00 §5.1 thành dòng đầu), `RANK_NAMES`, `CHAPTER_END` (§5.3) — nguyên văn LH-00. Thoại 3 NPC màn 2 + cutscene màn 3 đưa vào ở LH-L2/L3.
- Phần thưởng màn 2 (id khớp seed `015`): `BUFF_LH_CHI_KHI` Gia Tăng Chí Khí, `BUFF_LH_LUONG_THAO` Lương Thảo Dồi Dào, `SK_LH_TAM_LY` Đánh Đòn Tâm Lý (K) — cơ chế làm ở LH-L3.
- Thưởng/thành tựu (LH-00 mục 8, migration `015`): qua màn lần đầu 432/646/862 vàng + 28 KC; `LH_CLEAR_1` "Thập đạo tướng quân", `LH_CLEAR_2` "Hiền tài quy tụ" (LH-SKELETON Q1, tránh trùng `DBL_CLEAR_2`), `LH_CHAPTER` "Phá Tống", `LH_SPEED` (3 màn < 15 phút) — luật trong `game_service.py` (`CHAPTER_LH_LEVELS`).
