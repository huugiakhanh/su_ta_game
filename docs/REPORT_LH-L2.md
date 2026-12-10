# REPORT LH-L2 — Màn 2 "Chiêu mộ hiền tài" + đợt asset LH_ART_02

Ngày: 09/12/2026 • **PASS (chờ người dùng chơi thử — L2-14)**; 10/12: 3 strip lính Tống `NEED_REDRAW` (mục Vấn đề asset). Chưa kiểm hết: chưa mô phỏng trọn màn bằng nhân vật nữ, chưa đo thời gian chơi (L2-10); hồi quy chương 1–8 chỉ nạp màn + chạy vài giây (L2-12).

Task card: [SUTA_LH_TASK_L2_01.md](SUTA_LH_TASK_L2_01.md).

**Yêu cầu người dùng:**
- soát `LH_ART_02` qua các Gate B1, B2, B2-R;
- "Duyệt, viết LH-L2";
- "Theo đề xuất" (duyệt card + Q1–Q7);
- "Thêm vào engine" (cách sửa bao lương thảo vẽ thành ô tím).

## Hiện trạng / đo trước khi sửa
- Màn 2 là khung LH-SKELETON: 4 chunk, 2 lính, 3 bia chặn đường, nền mượn chương 8.
- Lính thủy + lao móc ở `?layout=engine` dùng ảnh tạm (cung thủ sứ quân, tên nỏ).
- `pytest tests`: 194 passed, 1 skipped.

## Quyết định (người dùng chốt)
- **Gate B1 (09/12):**
  - phe Tống phương án A (chàm thép);
  - giữ trang phục 3 NPC và nhận diện lính thủy Chiêm như bản B1;
  - không thêm màu vào 2 palette LH.
- **Gate B2 (09/12):** `PJ_CHAM_HOOK_SPEAR` vẽ lại (thân quá mảnh); 11 asset còn lại giữ như bản nộp.
- **Gate B2-R (09/12):** duyệt toàn bộ `LH_ART_02`, giao viết LH-L2.
- **LH-L2 Q1–Q7 (09/12, theo đề xuất):**
  - **Q1** thêm E1: lính có `callHelp`;
  - **Q2** thêm E2: `LEVEL.saveStakes`;
  - **Q3** thêm E3: dòng thoại `{ text, portrait }`;
  - **Q4** tên/tiêu đề khung thoại: "Phạm Cự Lượng"/"Đại tướng quân", "Thái hậu Dương Vân Nga"/"Thái hậu", "Khuông Việt & Pháp Thuận"/"Thiền sư"; dòng giữ tên người nói;
  - **Q5** ẩn huy hiệu thăng chức ở màn 2–3;
  - **Q6** duyệt 5 tip, `tideRising`, `summary`;
  - **Q7** thoại Dương Vân Nga: "tại Đằng Châu, Khoái Châu hay Bố Hải Khẩu (nay thuộc Hưng Yên)".
- **Sửa bao lương thảo (09/12):** "Thêm vào engine" — vật phẩm phụ lấy ảnh từ manifest sprite khi không phải prop map (E4, ngoài card).

## Soát asset LH_ART_02 (chuyển từ `CODEX_PROMPT_LH_ART_02.md`, đã xoá)
Đo bằng script chỉ đọc: cỡ ảnh đúng manifest ×4, alpha chỉ 0/255, mọi màu thuộc palette (không thêm màu), chân ở hàng logic 46 trên mọi ô người. Mục cũ trong manifest nguồn trùng bản chạy.

| Asset | Kết quả | Số đo / ghi chú |
|---|---|---|
| `CONCEPT_LH_L2` | PASS | Tống A tách rõ khỏi Hán, Đường, Lương, sứ quân |
| `NPC_PHAM_CU_LUONG` | PASS | 30 màu; cao 33,5 logic |
| `NPC_DUONG_VAN_NGA` | PASS | 28 màu; 33 logic |
| `NPC_KHUONG_VIET_PHAP_THUAN` | PASS | 30 màu; 2 thiền sư cách 24 logic, Pháp Thuận già hơn, chống gậy |
| `EN_SONG_SPEARMAN` | PASS | nhịp trùng `EN_DBL_SQ_SPEARMAN` (9@18, hit 4); mũi giáo +41,25 logic |
| `EN_CHAM_MARINE` | PASS | 27 màu; ô 5 `throw` tay rỗng (lao là đạn riêng); `dive` ô 3 chỉ còn đầu |
| `EN_SONG_SCOUT` | PASS | 32 màu; dao +26 logic ở ô 3; `signal` ô 4 giơ lồng |
| `FX_SONG_PIGEON` | PASS | 4@10 |
| `PORTRAIT_PHAM_CU_LUONG`, `_DUONG_VAN_NGA`, `_KHUONG_VIET`, `_PHAP_THUAN` | PASS | khớp sprite NPC và khung `PORTRAIT_LE_HOAN_YOUNG` |
| `ICON_BUFF_LH_CHI_KHI`, `ICON_BUFF_LH_LUONG_THAO`, `ICON_SK_LH_TAM_LY` | PASS | tách rõ |
| `PJ_CHAM_HOOK_SPEAR` | PASS (sau B2-R) | B2: thân 1,75 logic → NEED_REDRAW. B2-R: cán 3,25 logic, ngạnh kim loại 6,75×5,5 logic |
| `TR_LH_ROCKFALL` | PASS | khối ~36×18 logic; đáy không ở hàng 22 (bẫy rơi, neo trong code) |
| `ITEM_LH_RICE_BAG` | PASS | nảy ±1 logic; nằm trong **manifest sprite** (xem E4) |
| `BG_LH_MID_HOA_LU_CAPITAL` | PASS | 48 màu; nối 2,95 ≤ p95 4,54 |
| `BG_LH_MID_THAN_PHU_ESTUARY` | PASS | 39 màu; nối 3,84 ≤ p95 4,03; mỗi ô lặp 768 logic có 1 xác thuyền |
| `BG_LH_MID_LANG_SON_PASS` | PASS (ghi chú) | 33 màu; vách đá phủ 53 % dải 60–110 logic, ngả vàng ô liu hơn prompt; nhân vật vẫn rõ |
| `PROP_LH_TIDE_POST` | PASS | mặt ván ở hàng 0, rộng 29,5 logic |

Đã chép 36 strip sprite + 4 ảnh map + 2 manifest sang `frontend/static/assets/images/le-hoan/{sprites,maps}-32bit/`. Status `IN_GAME` ở nguồn Codex (21 mục) rồi chép lại manifest.

## Engine (dùng chung, chương cũ không đổi hành vi)
| # | File | Việc |
|---|---|---|
| E1 | `enemies.js` | `updateEnemyCallHelp`: lính có `art.callHelp { after, message? }` bị thấy (`alerted`) liên tục `after` s → đứng lại phát strip `signal` 1 lượt, `playSfx('alarm')`, câu `message`, gọi `CHAPTER.hooks.onCallHelp(enemy)`. 1 lần/lính. Thứ tự anim: `signal` sau `hurt`, trước `attack` |
| E2 | `end-game.js` | `LEVEL.saveStakes(state)` → ghi `stakes` khi qua màn (ưu tiên hơn số mốc cắm cọc) |
| E3 | `dialogue.js` | dòng thoại chuỗi hoặc `{ text, portrait }`; đổi chân dung khi khác chân dung đang hiện, bước câu hỏi/giải thích về chân dung mặc định |
| E4 | `render/entities.js`, `ui.js` | vật phẩm phụ (vẽ + icon HUD) không có prop map thì lấy strip của manifest sprite (`spec.anim`, mặc định `idle`) |
| — | `chapter.js` | thêm dòng hợp đồng cho E1–E3 |

**Khác task card:**
- **E1 không sinh lính trong engine.** Card ghi "dùng lại hàm sinh lính của `hazards.js`". Thực tế engine chỉ gọi `hooks.onCallHelp`, chương tự sinh lính (`level2.js onCallHelp`): vị trí "sau lưng người chơi" là luật riêng của chương, nếu nằm ngoài màn hoặc trên hố thì đổi sang phía kia.
- **E4 là việc ngoài card**, người dùng duyệt sau khi thấy bao gạo vẽ thành ô tím.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `frontend/static/assets/images/le-hoan/**` | Bản chạy `LH_ART_02` + 2 manifest |
| `js/engine/{enemies,end-game,dialogue,chapter,ui}.js`, `js/engine/render/entities.js` | E1–E4 |
| `js/levels/le-hoan/config.js` | `BORROWED_MAPS` thêm nước chương 3 + bãi triều chương 7, bỏ `BG_DBL_MID_HOA_LU_CAMP`. `TILES` water/flat. `PORTRAITS` +7, `LEVEL_SPRITES[1–3]`. Màn 2: `LEVEL2_*`, `LEVEL2`, `TIDE_POST`, `WATER_SOLDIER`, `ROCKFALL`, `SCOUT`, `PIGEON`, `LEVEL2_NPCS`, `CAPTORS`, `EXTRA_ITEMS`. Sprite `song`, `songPatrol`, `scout`, `arena` (lính Tống), `waterSoldier`/`hookSpear` ảnh thật, `rockfall`. 3 NPC. `TEXT` triều + gạo |
| `js/levels/le-hoan/level2.js` | Viết lại: dựng nội dung, `onCallHelp`, tip, bồ câu (`LEVEL2_DRAW`) |
| `js/levels/le-hoan/level1.js` | `export makeGust` (không đổi màn 1) |
| `js/levels/le-hoan/chapter.js` | `extraItems`, `stateFields` gộp 2 màn, `hooks.draw` gộp + `onCallHelp`, màn 2 `events`/`tide`/`saveStakes`/`summary` |
| `js/levels/le-hoan/dialogue-data.js` | `NPC_DIALOGUES` 3 NPC |
| `.claude/rules/{le-hoan-gameplay,engine,assets-32bit}.md`, `docs/SUTA_LH_TASK_00.md` §2 | Trạng thái |
| `docs/CODEX_PROMPT_LH_ART_02.md` | Xoá (kết quả soát ở mục trên) |
| Vùng Codex `assets/{sprites,maps}-32bit/le-hoan/manifest_lh.json`, `maps_lh.json` (ngoài git) | `status` → `IN_GAME` |

**Thay đổi nhỏ so với task card:**
- **Sông chunk 5 rộng 224 px** (card ghi 256), để bãi triều phía sau đủ chỗ. Sông chunk 6 rộng 192 px.
- **Bồ câu bay theo hướng thám báo đang quay mặt** (card ghi "chéo lên phải").
- **Bao đầu tiên chỉ hiện câu LH-00 §5.1**, không hiện thêm câu đếm "1/6" (HUD vẫn đếm).

## Kết quả test
Server `su-ta-flask-5057`. Harness: dịch người chơi bằng `state.js`, ép triều bằng `forceTide`; Browser pane hiện (pane ẩn thì game chạy ~1 frame/giây).

| # | Test | Kết quả |
|---|---|---|
| L2-1 | `pytest tests` | PASS. 194 passed, 1 skipped (`test_app.py` không có DB test) |
| L2-2 | Nạp màn, asset, 3 vùng | PASS. Không lỗi console ngoài 401 khách. Không cảnh báo layout (`checkNpcClearance`, `checkPlatformReach`, `checkTerrainFootprints`). 3 nền nạp đúng. Sau E4 không còn hộp tạm |
| L2-3 | NPC, khoá sách, lính vây, bia | PASS một phần. Bia trước NPC rút đúng pool (tiêu đề "Câu hỏi về Phạm Cự Lượng", "…Thái hậu Dương Vân Nga"). Gặp NPC 3 khi đủ 10 sách + hạ lính vây; NPC đôi giữ người chơi ở `holdGap` 40, không chồng hình. Chưa thử riêng khoá 3/6 sách |
| L2-4 | Thoại khớp LH-00, đổi chân dung | PASS. Script so 33 chuỗi: chỉ khác câu Dương Vân Nga đổi theo Q7. Dòng 1 chân dung Khuông Việt, dòng 2 Pháp Thuận, câu hỏi về Khuông Việt (ảnh chụp). Phần thưởng "Đánh Đòn Tâm Lý…" hiện đúng |
| L2-5 | Triều + cọc | PASS. Đứng bãi lúc triều lên: rơi, −1 máu, về chỗ vững. Đứng trên cọc (mặt y 208, cao 40): qua pha `high` vẫn `grounded`. Cọc cách nhau 72 px |
| L2-6 | Lính thủy + lao móc | PASS. `warn` (~.6 s) → `attack` (anim `throw`) → lao trúng → kéo 3100 → 3142 (42 px, dừng ở mép bờ, không rơi xuống nước) → `dive` → `hidden` |
| L2-7 | Thám báo | PASS. Thấy người chơi đủ lâu: câu "Thám báo Tống thả bồ câu gọi quân!", bồ câu bay (ảnh chụp), 1 lính Tống xuất hiện sau lưng người chơi (x 6812, người chơi 6595); mỗi thám báo 1 lần. Đứng sau lưng thám báo thì không bị thấy |
| L2-8 | Đá lở | PASS. `idle` → `warn` .5 s → `fall` → trúng −1 máu, choáng 1 s → `landed` nằm trên đất (đáy y 248) |
| L2-9 | Lương thảo | PASS. Bao vẽ đúng (E4), HUD có icon, bao đầu hiện câu LH-00 §5.1, HUD 1/6. Qua màn với 4 bao: `stakes` 4, tổng kết "…10/10 Quyển Sách Tinh Hoa, 4/6 bao lương thảo và đạt 500 điểm." Chưa thử vào màn 3 đọc `options.stakes` (dùng ở LH-L3) |
| L2-10 | Đi hết màn | CHƯA CHẠY trọn bằng tay/harness; chưa thử nữ, chưa đo thời gian |
| L2-11 | `?layout=engine` | PASS. Lính thủy `EN_CHAM_MARINE` phát `throw`, lao `PJ_CHAM_HOOK_SPEAR` bay đúng hướng (ảnh chụp); khe sông vẽ nước thật |
| L2-12 | Hồi quy | PASS một phần. Màn 1 chương 1–8 (TQP, DBL ở `?layout=engine`) và màn 2 chương 7, 8 nạp, chạy 4 s, không lỗi console. Vật phẩm phụ chương 6 (`?layout=engine`) vẫn lấy ảnh prop map. Chưa chạy 900 frame mỗi màn |
| L2-13 | Giao diện | PASS. 812×375: ô gạo x 312, ô triều x 360, cùng hàng, không chồng máu; trang không tràn (scrollWidth 812) |
| L2-14 | Người dùng chơi thử | CHƯA CHẠY |

## Ghi chú khi chơi thử
- Thông báo thủy triều ("Nước triều sắp lên!…", "Nước triều đang rút.") hiện **cả màn**, kể cả Hoa Lư và Lạng Sơn (engine đếm nhịp triều toàn màn, như màn 2 Ngô Quyền).
- Lính thủy nổi sâu `floatY` 18 → chỉ chìm tới ống chân dưới nước màu nâu.
- Nền cửa biển: xác thuyền lặp mỗi 768 logic.

## Vấn đề asset
Người dùng phát hiện khi xem trong game (10/12/2026); Claude đo lại bằng script chỉ đọc. Mẫu so sánh: `EN_DBL_SQ_SPEARMAN` walk (chương 8, mượt).

| Asset ID | Animation | Kết quả | Số đo |
|---|---|---|---|
| `EN_SONG_SPEARMAN` | attack_01 | **NEED_REDRAW** (tô lại màu) | Không có màu ngoài palette, nhưng tô sai vùng: tay áo + quần dùng xám xanh nhạt `#536472` (13–22 % điểm ảnh mỗi ô) thay cho chàm đậm `#2B3957` (4–10 %). idle/walk/hurt: `#536472` 3–7 %, `#2B3957` 9–15 %. Giáp cũng sáng hơn (`#D6D0BF` 3–7 % so với 1–2 %) |
| `EN_SONG_SPEARMAN` | walk | **NEED_REDRAW** | Tâm thân lệch pivot từ −3,8 tới +4,8 logic (8,6 logic) giữa các ô; ô 3 và 6 cả người dịch phải ~6 logic. Chênh điểm ảnh giữa 2 ô liền nhau tới 467 logic². Ô 1 là dáng đứng khép chân (không phải dáng bước). Giáp sáng/tối đổi qua lại giữa các ô (ô 2, 5, 8 sáng hơn) |
| `EN_SONG_SCOUT` | walk | **NEED_REDRAW** | Tâm thân lệch từ −3,95 tới +5,88 logic (9,8 logic); ô 3 và 6 dịch phải; chênh giữa 2 ô liền nhau tới 571 logic² |
| (mẫu) `EN_DBL_SQ_SPEARMAN` | walk | — | Tâm thân lệch ≤ 0,4 logic qua 8 ô; chênh giữa 2 ô liền nhau 32–126 logic² |

Engine không bù được (không có lệch pivot theo từng ô, Claude không sửa ảnh) → giao Codex vẽ lại. Prompt: `CODEX_PROMPT_LH_ART_02R.md` (đã xoá) (Gate R). Giữ nguyên ID, tên animation, 8@11 (walk), 9@18 hit 4 (attack_01).

**Soát Gate R (10/12, `/asset-review`)** — Codex nộp `LH_ART_02R`, chưa chép vào game:

| Asset ID | Animation | Kết quả | Số đo |
|---|---|---|---|
| `EN_SONG_SPEARMAN` | attack_01 | **NEED_REDRAW** (lượt 2) | Màu áo đạt (chàm 9,5–14,5 %, xám xanh ≤ 7,7 %). Nhưng Codex đổi màu bằng bảng ánh xạ cố định nên **gộp màu**: 28 → 26 màu; 3 màu sáng `#D6D0BF`, `#C1BFB8`, `#8F8E8D` thành một `#8F8E8D`, `#2B3957` cũ thành `#342A4C`, 2 tông da thành 1. Vùng mặt–cổ thành mảng xám phẳng, mất ranh giới mặt / tấm che gáy mũ / cổ áo (người dùng phát hiện). Số cặp điểm ảnh liền nhau khác màu ở vùng đầu–cổ giảm tới 12 (ô 3, 7, 8). Bản cũ cũng đã sai ở đây: mặt–cổ tô kem nhạt, thiếu tóc nâu `#643C2B`/`#291610` và da `#DFB582` như idle |
| `EN_SONG_SPEARMAN` | walk | PASS | Tâm thân lệch 0,1 logic (trước 8,6); chênh 2 ô liền nhau 39–86 logic² (cả 8→1); chân ở hàng 46; 2 nửa chu kỳ khác nhau (51–63 logic²). Ghi chú: thân trên (hàng logic 0–34) **đứng yên tuyệt đối** cả 8 ô — chép từ idle ô 1, tay không đánh theo bước |
| `EN_SONG_SCOUT` | walk | PASS | Tâm thân lệch 0,13 logic (trước 9,8); chênh 33–83 logic²; cùng ghi chú thân trên đứng yên |

Giao Codex lượt 2 chỉ cho attack_01: `CODEX_PROMPT_LH_ART_02R.md` (đã xoá) mục 6.

**Soát Gate R2 (10/12)** — `EN_SONG_SPEARMAN` attack_01 lượt 2: màu **PASS** (28 màu, đều trong palette; vùng đầu–cổ 19–23 màu, có da `#DFB582` + tóc nâu; số cặp khác màu ≥ bản gốc ở cả 9 ô; mũi giáo ô 4 giữ nguyên; alpha trùng lượt 1). Nhưng vẫn **NEED_REDRAW** vì **lỗ trong suốt lọt trong thân** — nguyên nhân thật của "mất chi tiết ở cổ": 63–514 px ảnh mỗi ô (ô 4: lỗ 90 px ở cổ dưới cằm, 320 px ở ngực–nách). Lỗ có từ bản gốc; prompt lượt 1–2 bắt giữ nguyên alpha nên Codex không vá được (lỗi của prompt). So sánh: lính sứ quân chương 8 attack ≤ 162 px/ô, thám báo ≤ 48 px/ô. idle/walk/hurt/death lính giáo có lỗ lớn nhưng là khe thật giữa tay và cán giáo dựng đứng (đã xem). Giao lượt 3: prompt mục 7.

**Soát Gate R3 (10/12)** — attack_01 lượt 3: **PASS**. Chỉ alpha 0→255 (3.914 px ảnh, không pixel đục nào đổi, bbox ngoài 9 ô trùng lượt 2); 28 màu, trong palette; mũi giáo ô 4 +41,25 logic. Cổ và ngực kín ở cả 9 ô. Lỗ bao kín không tính khe thật: lớn nhất 21 px/lỗ, ≤ 48 px/ô. Khe giữ lại ô 2–6 (86–181 px) là khoảng trống giữa tay duỗi và cán giáo (đã xem trên nền đỏ). Ba strip `LH_ART_02R` PASS; người dùng duyệt 10/12 → đã chép 3 strip + `manifest_lh.json` (`EN_SONG_SPEARMAN`, `EN_SONG_SCOUT` → `IN_GAME`, bản nguồn = bản chạy, cùng byte). Màn 2 nạp đúng file mới (attack 4608×192, 90.404 byte; 2 walk 1536×192), manifest đọc `IN_GAME`. **Chưa xem chuyển động trong game** (khung Browser không vẽ khi cửa sổ không hiện) — để người dùng xem khi chơi thử L2-14. Prompt `CODEX_PROMPT_LH_ART_02R.md` đã xoá.

## Câu hỏi cho team / TODO
- Tác dụng 3 phần thưởng và số bao gạo → bình máu rơi thêm: LH-L3.
- `TODO_MISSING`: nhạc riêng chương 9.
- Tiếp theo: prompt Codex `LH_ART_03` + LH-L3.
