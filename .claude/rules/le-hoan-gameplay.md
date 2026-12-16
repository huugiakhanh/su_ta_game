---
paths:
  - "frontend/static/js/levels/le-hoan/**"
  - "frontend/templates/gameplay/levels/le-hoan.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Lê Hoàn (chương 9)

Kế hoạch + quyết định đã chốt: [docs/SUTA_LH_TASK_00.md](../../docs/SUTA_LH_TASK_00.md) (duyệt hết 30/11/2026). Lộ trình: LH-SKELETON ([task card](../../docs/SUTA_LH_TASK_SKELETON_01.md), [report](../../docs/REPORT_LH-SKELETON.md)) → LH-ENGINE (E1 đạn kéo / lao móc, E2 gió đẩy lúc nhảy) → `LH_ART_01` + LH-L1 → `LH_ART_02` + LH-L2 → `LH_ART_03` + LH-L3 → Nhạc (xong, [prompt + kết quả kiểm](../../docs/archive/GEMINI_PROMPT_LH_MUSIC.md)). Cấu trúc theo mẫu chương Đinh Bộ Lĩnh (rule `dinh-bo-linh-gameplay.md`); cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: đủ 3 màn (LH-L1, LH-L2, LH-L3) + nhạc riêng `audio/le-hoan/`

- Chương `id: 9`, `key: 'lh'` (sessionStorage `suta.lh.progress`), level 901–903 (migration `015_le_hoan.sql`), URL `/gameplay/levels/le-hoan[/2|/3]` (`render_chapter_level("le-hoan", …)` trong `pages.py`). Slug khớp mục thư viện `le-hoan`. Thẻ dòng thời gian (Năm 980) và thẻ chọn tướng ("(Lê Đại Hành)", thêm ở LH-SKELETON) mở khi qua chương 8 (`data-unlock-after="8"`, `data-route`, gắn ở LH-L1). URL thì luôn vào được.
- **Asset**: `images/le-hoan/` (`manifest_lh.json`, `maps_lh.json` — đợt `LH_ART_01`): `NPC_LE_HOAN_YOUNG`, `EN_LH_WOLF`, `PORTRAIT_LE_HOAN_YOUNG`, `ICON_LH_RANK_1..3`, `BG_LH_MID_THANH_HOA_FOREST`, `BG_LH_MID_DELTA_CAMP` + chép cùng ID `EN_DBL_SQ_SPEARMAN`, `EN_DBL_SQ_ARCHER`, `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT`, `FX_NQ_GUST`. Đợt `LH_ART_02` (màn 2): 3 NPC + 4 chân dung, lính Tống, thám báo + bồ câu, lính thủy Chiêm + lao móc, đá lở, bao gạo, cọc gỗ, 3 nền, 3 icon phần thưởng. Đợt `LH_ART_03` (màn 3): `BOSS_HAU_NHAN_BAO_HORSE`, `BOSS_HAU_NHAN_BAO`, `OB_SONG_WARSHIP`, `NPC_LE_HOAN_KING`, cờ, sóng đao, mưa tên, 2 chân dung, 3 nền, `PROP_LH_GORGE_CLIFF` + chép cùng ID `OB_NQ_*`, `PJ_FIRE_ARROW`, `FX_NQ_*`, `FX_BT_*`. `BORROWED_MAPS`: chương 1–2 (trời, tile, bia, sách), nước chương 3, bãi triều chương 7, chương 8 (`BG_DBL_MID_HOA_LU_KARST` vùng giữa màn 1, `BG_DBL_FAR_HOA_LU`). Console còn cảnh báo `stage_length` của `maps_dbl.json` (mượn, vô hại).
- **Màn 1** (LH-L1, [task card](../../docs/SUTA_LH_TASK_L1_01.md), [report](../../docs/REPORT_LH-L1.md)): 12 chunk cố định (`LEVEL1`, `LEVEL1_TERRAIN` trong `config.js`), 3 vùng rừng Thanh Hóa 1–4 → núi đá vôi Hoa Lư 5–8 → châu thổ trại sứ quân 9–12. Lê Hoàn `guide` chunk 1 (`STORY_LH_INTRO`). Sói `pounce` (`span` = đoạn đất phẳng, `flatSpan`), gió `gust` `FX_NQ_GUST` (w 256, `force` 100 — đang thổi thì không nhảy qua hố 96 px được, phải canh lúc lặng), cung thủ nỏ `thrower aim` đứng trên gờ đá/gò đất (địa hình, không đài), đá lăn, tàn quân `guard`; 5 sách, 4 câu hỏi, nghỉ chân chunk 7. Vùng gió phủ qua hố có chủ đích → `checkTerrainFootprints` bỏ qua gust.
- **Thăng chức** (`level1Events`): qua `LEVEL1.promotions` (cuối chunk 4, 8) → `openStory(STORY_LH_RANKS[n])`, đóng panel thì `state.rank` lên bậc, `syncRankBadge()` gán ảnh `ICON_LH_RANK_n` vào `#rankBadge` (template `le-hoan.html`, block `skill_slots`, CSS `css/levels/le-hoan.css`; không dùng class `.skill`). Cảnh cuối (`LEVEL.cutscene` = `updateFinale`): Lê Hoàn đứng `FINALE.before` px trước đích (vẽ ở `hooks.draw.beforePlayer`, chỉ màn 1), người chơi tới `FINALE.reach` px → `victory` + panel bậc 3 → trả điều khiển, tự đi qua đích. Trường state `promoted`, `rank`, `finale` (`CHAPTER.stateFields`).
- **Màn 2** (LH-L2, [task card](../../docs/SUTA_LH_TASK_L2_01.md), [report](../../docs/REPORT_LH-L2.md)): 10 chunk cố định (`LEVEL2`, `LEVEL2_TERRAIN`, `LEVEL2_NPCS` trong `config.js`), 3 vùng Hoa Lư 1–3 → cửa biển Thần Phù 4–7 → Lạng Sơn 8–10.
  - 3 NPC khoá 3/6/10 sách (Phạm Cự Lượng, Dương Vân Nga, Khuông Việt & Pháp Thuận — NPC đôi `holdGap` 40, dòng thoại `{ text, portrait }` đổi chân dung), mỗi NPC 2 lính Tống vây + 1 bia rút từ pool của NPC.
  - Thủy triều `LEVEL2_TIDE` (bãi `,` chunk 4–6) + cọc gỗ `PROP_LH_TIDE_POST` là bục (`TIDE_POST` w 28, cao 40). Nhịp triều chạy cả màn nên câu báo triều hiện ở mọi vùng.
  - Lính thủy Chiêm `waterSoldier` (lurker `lurkThrow`) trong khe sông `~` chunk 5–6, lao móc kéo.
  - Thám báo Tống `scout` (tầm nhìn một phía, engine LH-L2 E1 `callHelp`): `level2.js onCallHelp` sinh 1 lính `song` sau lưng người chơi `SCOUT.behind` px (ngoài màn/trên hố thì phía kia) + bồ câu `FX_SONG_PIGEON` vẽ ở `hooks.draw.afterPlayer` (`state.pigeons`).
  - Đá lở `rockfall` (`snare`), gió `gust` chunk 8, nghỉ chân chunk 7.
  - 6 bao lương thảo `extraItems.rice` (ảnh sprite — engine E4); `LEVEL.saveStakes` ghi số bao vào `stakes` → màn 3 đọc `options.stakes`.
  - Lính Tống `EN_SONG_SPEARMAN` (`ENEMY_SPRITES.song`/`songPatrol`, `attackReach` 31) thay lính sứ quân ở màn 2. `stateFields` gộp màn 1 + màn 2; `hooks.draw` gộp 3 màn bằng `mergeLayers` (`chapter.js` — trùng tên lớp thì vẽ lần lượt, mỗi lớp tự kiểm màn).
- **Màn 3** (LH-L3, [task card](../../docs/SUTA_LH_TASK_L3_01.md), [report](../../docs/REPORT_LH-L3.md)): thế giới 3 chunk gồm 2 trận địa, `state.arenaBounds` (engine E1) giữ camera + người chơi trong trận đang đánh: `BACH_DANG` 0–768, `CHI_LANG` 768–2304. Trạng thái trận ở `state.battle` (`level3.js` tạo, `boss.js updateBattle` chạy), số ở `config.js`, câu ở `BOSS_TEXT`.
  - GĐ 0: vác cọc cắm 6 mốc (cơ chế cọc + triều chương 7). Đủ 6 → GĐ 1 ngay; từ lần báo triều thứ 2 có ≥ 3 → GĐ 1. Thuyền nhỏ ở bãi triều nên `beachBoat` phải nhấc lên mặt bùn lúc ròng (không thì lớp bùn che hết), khoá chèo, tắt bục; bỏ trống thì trôi về bờ.
  - GĐ 1: `forceTide('high')`; chiến thuyền là hazard `prop` (engine đặt `idle` mỗi frame → `placeShip` ghi đè anim sau đó). Mũi thuyền qua cọc chưa gãy → `impale` → `sink`; đủ 3 → cutscene `cross*` → `enterChiLang`.
  - GĐ 2–3: enemy kind `bao` đổi `art` `baoHorse` ↔ `bao`. `turn` của ngựa: lật `facing` lúc **bắt đầu** quay (khác chương 8). Trên ngựa gạt mọi đòn; tâm vào `GORGE.ambush` → mưa tên → `dismount` (đặt theo `HORSE.fallDx` cho khớp ô cuối `panic`) → choáng 4 s. Không có sprite ngựa không người cưỡi → ngựa mờ đi / hiện lại (`battle.ghost`).
  - Kỹ năng ở `skills.js` (cả sát thương Liên hoàn đao); boss.js import skills.js, không ngược lại. Lớp vẽ ở `render-extras.js`.
  - Layout thử: `?debug=1&layout=ships` (GĐ 1, 3 cọc), `?debug=1&layout=chilang` (GĐ 2) — `level3.js` tự đọc vì `LEVEL.testLayout` chỉ nhận 1 tên.
- **LH-ENGINE** ([task card](../../docs/SUTA_LH_TASK_ENGINE_01.md), [report](../../docs/REPORT_LH-ENGINE.md)): layout thử `?layout=engine` màn 1 (`ENGINE_TEST` trong `config.js`): chunk 1–2 lính thủy `waterSoldier` (lurker `lurkThrow`, ảnh `EN_CHAM_MARINE` từ LH-L2) ném lao móc `hookSpear` (`pull { dist: 64, time: .25 }`, ảnh `PJ_CHAM_HOOK_SPEAR`), chunk 3 gió `gust` + hố, chunk 4 sói vồ (LH-L1 thay rắn hang — không có trong `manifest_lh.json`).
- Người chơi là nghĩa sĩ nam/nữ chung; Lê Hoàn là NPC dẫn màn 1 (lúc trẻ) + nhân vật cutscene màn 3.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở LH-00)

- Màn 1 (965–971): quân **sứ quân**; thăng chức 3 bậc (thuộc tướng Đinh Liễn → chỉ huy 1.000 quân → Thập đạo tướng quân 971).
- Màn 2 (979–980): 3 NPC có tình huống **trước năm 981** (Tịch điền, Pháp Thuận lái đò để ở câu hỏi + panel kết chương); thám báo Tống, lính thủy Chiêm (cửa Thần Phù), thủy triều + cọc gỗ, đá lở; gom lương thảo, số bao lưu ở cột `stakes` → bình máu rơi thêm ở màn 3.
- Màn 3: GĐ 0 cắm cọc "chặn cửa sông" (không viết "như năm 938"); GĐ 1 đoàn chiến thuyền Tống **không tên tướng**; GĐ 2–3 Hầu Nhân Bảo ở Chi Lăng (trá hàng, mưa tên, liên hoàn đao). Thua thì ngã ngựa; cutscene "tử trận", **không có cảnh chém**.

## Nội dung lịch sử

- `assets/question/le-hoan-question.json`: 50 câu **viết cho trẻ 4–12 tuổi** (giữ ý 40 câu Excel sheet "9 Lê Hoàn", thay 10: 26, 28, 32, 34, 36, 39, 42, 46, 49, 50), sinh bằng script từ bảng [docs/RESEARCH_LH_QUESTIONS.md](../../docs/RESEARCH_LH_QUESTIONS.md) §5 (người dùng duyệt 30/11/2026), **không phải** từ Excel. `questions-data.js` **sinh bằng** `python tools/make_question_data.py le-hoan`; không sửa tay. `/quiz` dùng cùng JSON (`QUIZ_BANKS['le-hoan']`, `excluded: []`).
- `dialogue-data.js`: `STORY_LH_INTRO`, `STORY_LH_RANKS` (tiêu đề trước dấu "—" của LH-00 §5.1 thành dòng đầu), `RANK_NAMES`, `CHAPTER_END` (§5.3) — nguyên văn LH-00. `NPC_DIALOGUES` 3 NPC màn 2 (LH-00 §4, Q4 tên/tiêu đề, Q7 địa danh Dương Vân Nga). `STORY_LH_BACH_DANG`, `STORY_LH_VICTORY` (§5.2, khung "Sử chép" không chân dung).
- Phần thưởng màn 2 (id khớp seed `015`): `BUFF_LH_CHI_KHI` Gia Tăng Chí Khí, `BUFF_LH_LUONG_THAO` Lương Thảo Dồi Dào, `SK_LH_TAM_LY` Đánh Đòn Tâm Lý (K) — số ở `SKILLS`: đòn +1; hồi 1 máu mỗi 20 s; địch đứng im 3 s, hồi chiêu 16 s.
- Thưởng/thành tựu (LH-00 mục 8, migration `015`): qua màn lần đầu 432/646/862 vàng + 28 KC; `LH_CLEAR_1` "Thập đạo tướng quân", `LH_CLEAR_2` "Hiền tài quy tụ" (LH-SKELETON Q1, tránh trùng `DBL_CLEAR_2`), `LH_CHAPTER` "Phá Tống", `LH_SPEED` (3 màn < 15 phút) — luật trong `game_service.py` (`CHAPTER_LH_LEVELS`).
