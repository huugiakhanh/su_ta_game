---
paths:
  - "frontend/static/js/levels/dinh-bo-linh/**"
  - "frontend/templates/gameplay/levels/dinh-bo-linh.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Đinh Bộ Lĩnh (chương 8)

Kế hoạch + quyết định đã chốt: [docs/SUTA_DBL_TASK_00.md](../../docs/SUTA_DBL_TASK_00.md) (duyệt hết 14/11/2026). Lộ trình: DBL-SKELETON (xong, [task card](../../docs/SUTA_DBL_TASK_SKELETON_01.md), [report](../../docs/REPORT_DBL-SKELETON.md)) → DBL-ENGINE (xong, [task card](../../docs/SUTA_DBL_TASK_ENGINE_01.md), [report](../../docs/REPORT_DBL-ENGINE.md): khiên lá + thu phục thrower, thuần phục bằng cưỡi, tầm nhìn một phía, thân cây trôi, rượt đuổi, đánh sau lưng + quay chậm, cắm cờ có quân giữ — rule `engine.md` mục DBL-ENGINE) → `DBL_ART_01` + DBL-L1 (xong 14/11, [task card](../../docs/SUTA_DBL_TASK_L1_01.md), [report](../../docs/REPORT_DBL-L1.md), người dùng chơi thử ổn) → `DBL_ART_02` + DBL-L2 (code xong 14/11, [task card](../../docs/SUTA_DBL_TASK_L2_01.md), [report](../../docs/REPORT_DBL-L2.md); chơi thử 15/11 → sửa cờ/đống cờ, vẽ lại lính giáo, chuẩn hoá màu strip vác; người dùng chơi lại ổn 15/11 — **xong**) → `DBL_ART_03` + DBL-L3. Cấu trúc theo mẫu chương Ngô Quyền (rule `ngo-quyen-gameplay.md`); cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: màn 1 thật (DBL-L1), màn 2 thật (DBL-L2); màn 3 khung PLACEHOLDER

- Chương `id: 8`, `key: 'dbl'` (sessionStorage `suta.dbl.progress`), level 801–803 (migration `014_dinh_bo_linh.sql`), URL `/gameplay/levels/dinh-bo-linh[/2|/3]` (`render_chapter_level("dinh-bo-linh", …)` trong `pages.py`). Slug khớp mục thư viện `dinh-bo-linh`. Thẻ dòng thời gian (Năm 968) và thẻ chọn tướng ("(Đinh Tiên Hoàng)") có `data-unlock-after="7"` + `data-route` (DBL-L1).
- **Asset** riêng `images/dinh-bo-linh/{sprites,maps}-32bit/` (`manifest_dbl.json`, `maps_dbl.json` — đợt `DBL_ART_01` + `DBL_ART_02`, [report DBL-L1](../../docs/REPORT_DBL-L1.md), [report DBL-L2](../../docs/REPORT_DBL-L2.md)), nguồn `assets/{sprites,maps}-32bit/dinh-bo-linh/`. Mượn map qua `BORROWED_MAPS`: trời/tile/bia (ch.1), sách + đồi xa đồng trũng `BG_BT_FAR_PLAIN` của màn 2 (ch.2), nước `PROP_LND_RIVER_WATER` (ch.3), bụi lau `PROP_TQP_REED_COVER` (ch.4), miệng hang `PROP_MHD_CAVE_MOUTH` (ch.5). Sprite chép cùng ID (chỉ bản chạy): `EN_PH_BUFFALO` + strip `buck`, `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT` (đống/mốc cờ tạm `OB_NQ_STAKE_*` đã xoá ở DBL-L2). Vác cờ: strip `flag_idle`/`flag_run` (`CHAPTER.burdenAnims`, `manifest_shared.json`). Nhạc tạm của chương 7 (`TODO_MISSING` nhạc riêng).
- **Màn 1** (12 chunk cố định, `LEVEL1`/`LEVEL1_TERRAIN`/`CHASE`/`BRIDGE` trong `config.js`, `level1.js`, `render-extras.js`):
  - bãi chăn trâu 1–3: Đinh Bộ Lĩnh `guide` (`STORY_DBL_INTRO`); khiên lá chunk 1; 3 trẻ `herdKid` (1 ở chunk 1, 2 đứng hai bên ở chunk 3) — chịu phục thì thoại `STORY_DBL_KID` lần đầu, phát `convert` rồi đổi sprite sang `herdKidCheer` (`cheer` lặp); trâu `EN_PH_BUFFALO` roller chunk 2, thuần bằng cưỡi (không bắt buộc — Q3), thuần xong `mount.dir = 1` (cưỡi về phía trước) + `TAME_SCORE` 300;
  - núi đá vôi 4–8: rắn `caveSnake` (`lurker` trên đất, quay trái, hộp 80×14) trước miệng hang (vẽ ở `beforeNpcs`); đá lăn; khe nước 384 px chunk 6 + 3 thân cây `OB_DBL_FLOAT_LOG`; nghỉ chân chunk 7 (`makeRestHeal`); 2 heo rừng `boar` (roller hp 2);
  - đồi sách Bông 9–12: 4 lính tuần `patrol` + 3 bụi lau (vẽ `afterPlayer`, mờ khi người chơi ở trong); 2 đài canh `PROP_DBL_WATCH_PLATFORM` (chỉ vẽ, sàn 56) + cung thủ `EN_DBL_SB_ARCHER` (thrower aim, hp 1; cung thủ 1 giữ sách 5);
  - mốc người chú `uncleTalk` (cuối chunk 11): thiếu sách thì giữ lại + `itemsMissing` (Q2), đủ thì thoại `STORY_DBL_UNCLE` → `LEVEL.chase` (người chú `NPC_DBL_UNCLE`); Bộ Lĩnh chạy trước người chơi 80 px (`state.runner`);
  - tới đầu cầu (`endX`) → `hooks.onChaseEnd` → `LEVEL.cutscene` (`updateBridgeScene`, Q1): Bộ Lĩnh lên giữa cầu → cầu `broken` + rơi → rồng `appear`/`loop` (loop theo đồng hồ vẽ) + người chú chạy vào rồi `fear` → thoại `STORY_DBL_DRAGON` → `vanish` → `endGame(true)`. `finishX` ở bờ bên kia, người chơi không tới.
  - 5 sách (4 trên đường + cung thủ 1), 4 câu hỏi chunk 2, 4, 7, 10.
- **Màn 2** (10 chunk cố định, `LEVEL2`/`LEVEL2_TERRAIN`/`LEVEL2_NPCS`/`FORT` trong `config.js`, `level2.js`; đồi xa `LEVEL2_FAR_HILLS`):
  - 3 vùng: Bố Hải Khẩu 1–3, Đằng Châu 4–7, doanh trại Hoa Lư 8–10;
  - 3 NPC khoá 3/6/10 sách: Trần Lãm (chunk 2), Phạm Bạch Hổ (chunk 6), Đinh Điền & Nguyễn Bặc (chunk 10, ô 96, `holdGap` 40). Mỗi NPC 2 lính vây `sq` + 1 bia rút câu từ pool của NPC;
  - 5 đồn `PROP_DBL_WARLORD_POST` (chỉ vẽ, `held`/`taken` theo mốc, chìm 1 logic). Mốc cắm ở tâm đồn +41 có `requiresClear` (lính `sq`/`sqPatrol` + cung thủ `sqArcher` trên đài). Mỗi đồn 1 đống cờ ở tâm −78, **khoá** (`flagPileLocked`, nhắc `pileGuarded`) tới khi đồn hết quân giữ, vì đang vác thì không đánh được và engine không cho bỏ cờ. Cắm xong (`hooks.onStakePlanted`): cờ lên **ngọn cọc tre** của đồn (`spot.flagFootY` = mặt đất − `FORT.poleLift` 20, `render-extras.js` vẽ sau ảnh đồn, cắt 6 logic chân sprite; `spot.footY` đẩy ra ngoài khung để engine không vẽ trùng) và đống cờ của đồn khoá hẳn (chơi thử 15/11). `EN_DBL_SQ_SPEARMAN` đã vẽ lại 15/11: khiên đeo sau lưng, hai tay cầm giáo;
  - cần 3/5 cờ mới về đích (`stakesRequired`, cột `stakes`);
  - lính tuần + bụi lau, 2 khe sông + thân cây (chunk 3, 7), 2 heo rừng, nghỉ chân chunk 7, 10 sách.
- **Màn 3** (đấu trường 3 đợt lính): vẫn khung DBL-SKELETON; lính + nền tạm đổi sang asset chương 8 (`EN_DBL_SB_SPEARMAN`, `BG_DBL_MID_*`).
- **Layout thử `?layout=engine`** (màn 1, `ENGINE_TEST`, `engineTestLayout`): mỗi chunk một cơ chế DBL-ENGINE, vẽ bằng asset thật (cả đống/mốc cờ `DBL_ART_02`).
- Người chơi là nghĩa sĩ nam/nữ chung; Đinh Bộ Lĩnh sẽ là NPC dẫn màn 1 (lúc nhỏ) + nhân vật cutscene màn 3.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở DBL-00)

- Màn 1: quân là **quân sách Bông của người chú** (chưa có sứ quân); trẻ chăn trâu không chém được, đỡ bùn bằng khiên lá 3 lần thì chịu phục; cuối màn rượt đuổi tới cầu Đàm Gia, rồng vàng (dòng chú "Tương truyền").
- Màn 2: cắm cờ lau chiếm 5 đồn (cơ chế cắm cọc NQ-ENGINE), tối thiểu 3; số đồn lưu ở cột `stakes`, bớt lính khiên giáo ở GĐ 1 màn 3.
- Màn 3: Đỗ Cảnh Thạc dùng **nỏ bắn loạt** (không "nỏ liên châu"); thua thì khuỵu xuống rồi rút chạy, **không xin hàng**; cutscene "thành Đỗ Động thất thủ", Vạn Thắng Vương theo Cương mục (967).

## Nội dung lịch sử

- `assets/question/dinh-bo-linh-question.json`: 37 câu giữ nguyên Excel sheet "8 Đinh Bộ Lĩnh", 11 câu sửa (4, 6, 10, 11, 18, 24, 26, 27, 29, 47, 48), 2 câu thay (46, 49) theo [docs/RESEARCH_DBL_QUESTIONS.md](../../docs/RESEARCH_DBL_QUESTIONS.md) §5–6 (người dùng duyệt 14/11/2026; câu 49 sửa lại ở DBL-SKELETON Q1). `questions-data.js` **sinh bằng** `python tools/make_question_data.py dinh-bo-linh`; không sửa tay. `/quiz` dùng cùng JSON (`QUIZ_BANKS['dinh-bo-linh']`, `excluded: []`).
- `dialogue-data.js`: `STORY_DBL_INTRO`, `STORY_DBL_KID`, `STORY_DBL_UNCLE`, `STORY_DBL_DRAGON` (DBL-00 §5.1, nguyên văn; nhãn tên khung thoại do Claude đặt: "Người chú · Tương truyền", "Trẻ chăn trâu", "Cầu Đàm Gia"), `CHAPTER_END` (§5.3), `NPC_DIALOGUES` 3 NPC màn 2 (§4 nguyên văn; `title` = tiêu đề mục §4; NPC đôi ghi tên người nói đầu câu — DBL-L2 Q1). Thoại §5.2 (cutscene màn 3) đưa vào ở DBL-L3.
- Phần thưởng màn 2 (id khớp seed `014`): `BUFF_DBL_BO_HAI` Binh Lực Bố Hải, `SK_DBL_DANG_CHAU` Thần Tướng Đằng Châu (K), `SK_DBL_CO_LAU` Kỵ Binh Cờ Lau (L) — cơ chế làm ở DBL-L3.
- Thưởng/thành tựu (DBL-00 mục 8, migration `014`): qua màn lần đầu 360/538/718 vàng + 23 KC; `DBL_CLEAR_1`, `DBL_CLEAR_2`, `DBL_CHAPTER`, `DBL_SPEED` (3 màn < 15 phút) — luật trong `game_service.py` (`CHAPTER_DBL_LEVELS`).
