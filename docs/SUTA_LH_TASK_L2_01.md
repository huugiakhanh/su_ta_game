# SỬ TA — CHƯƠNG 9: LÊ HOÀN
# TASK CARD: LH-L2 — MÀN 2 "CHIÊU MỘ HIỀN TÀI" (BỐ CỤC THẬT)

TASK_ID: LH-L2 • Version 1.0 • 09/12/2026 • **ĐÃ DUYỆT 09/12/2026** (người dùng duyệt card + Q1–Q7 theo đề xuất của Claude)

- Task card tổng: [SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md): §3.2 thiết kế, §3.3 pool câu hỏi, §4 thoại 3 NPC (đã duyệt nguyên văn), §5.1 câu bồ câu + lương thảo, §8 phần thưởng.
- Asset: `LH_ART_02` (Gate B1 + B2 + B2-R duyệt 09/12/2026, đã chép vào game, status `IN_GAME` — kết quả soát ở [REPORT_LH-L2.md](REPORT_LH-L2.md)).
- Mẫu:
  - màn 2 Đinh Bộ Lĩnh ([SUTA_DBL_TASK_L2_01.md](SUTA_DBL_TASK_L2_01.md), `dinh-bo-linh/level2.js`): 3 NPC + lính vây + bia + khoá sách, lính có tầm nhìn;
  - màn 2 Ngô Quyền (`ngo-quyen/level2.js`): thủy triều + bãi `','`;
  - màn 1 Lý Nam Đế (`ly-nam-de/config.js` `TR_BAMBOO_NET`): bẫy rơi `snare`;
  - màn 1 Phùng Hưng (`phung-hung/config.js` `EXTRA_ITEMS`): vật phẩm phụ.
- Cơ chế: LH-ENGINE E1 (lính thủy ném lao móc), NQ-ENGINE E2 (thủy triều), BT-ENGINE E6 (bục), LND-ENGINE E3 (snare), DBL-ENGINE E3 (tầm nhìn), PH-ENGINE E6 (vật phẩm phụ) + **3 bổ sung engine nhỏ** (mục 1.2, Q1–Q3).
- Rule: `le-hoan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`.
- Mọi số trong card là `DESIGN_BASELINE`, chỉnh khi chơi thử.

---

## 0. MỤC TIÊU

Thay khung tạm màn 2 (4 chunk, 2 lính, 3 bia chặn đường) bằng màn thật **10 chunk cố định**:

- 3 vùng cảnh: **kinh đô Hoa Lư** (1–3) → **cửa biển Thần Phù** (4–7) → **đường lên biên ải Lạng Sơn** (8–10).
- **3 NPC** khoá 3 / 6 / 10 sách: Phạm Cự Lượng → Thái hậu Dương Vân Nga → Khuông Việt & Pháp Thuận.
  - Mỗi NPC có 2 lính Tống vây và 1 bia đặt trước mặt.
  - Thoại, câu hỏi, phần thưởng chép nguyên văn LH-00 §4.
- Chướng ngại theo LH-00 §3.2:
  - **thủy triều** ở bãi cửa biển, đứng trên **cọc gỗ** để khỏi ngập;
  - **lính thủy Chiêm** nổi lên ném **lao móc** kéo người chơi;
  - **thám báo Tống** chỉ nhìn phía trước, thấy người chơi đủ lâu thì **thả bồ câu** gọi 1 lính;
  - **đá lở** trong hẻm núi Lạng Sơn;
  - gió chướng (như màn 1).
- **Lương thảo**: 6 bao gạo rải đường, không bắt buộc. Số bao nhặt được **lưu sang màn 3** (cột `stakes`, LH-00 M3).
- 10 Quyển Sách Tinh Hoa, 1 điểm nghỉ chân.
- Chép `LH_ART_02` sang bản chạy; layout thử `?layout=engine` màn 1 đổi lính thủy + lao móc sang ảnh thật.

**Không làm:** tác dụng 3 phần thưởng và tác dụng lương thảo trong trận boss (LH-L3), màn 3, nhạc riêng.

## 1. ASSET + ENGINE

### 1.1 Asset

**Chép sang bản chạy** `images/le-hoan/{sprites,maps}-32bit/` (giữ cấu trúc thư mục), đổi `status` → `IN_GAME` ở nguồn rồi chép lại manifest:

| Asset | Dùng làm | Khai báo |
|---|---|---|
| `NPC_PHAM_CU_LUONG`, `NPC_DUONG_VAN_NGA`, `NPC_KHUONG_VIET_PHAP_THUAN` (96×48) | 3 NPC | `NPC_SPRITES`, `LEVEL_SPRITES[2]` |
| `PORTRAIT_PHAM_CU_LUONG`, `_DUONG_VAN_NGA`, `_KHUONG_VIET`, `_PHAP_THUAN` | chân dung thoại | `PORTRAITS` |
| `ICON_BUFF_LH_CHI_KHI`, `ICON_BUFF_LH_LUONG_THAO`, `ICON_SK_LH_TAM_LY` | icon phần thưởng | `PORTRAITS` (dùng ở LH-L3; khung nhận thưởng màn 2 có icon thì hiện luôn — kiểm khi làm) |
| `EN_SONG_SPEARMAN` | lính Tống: vây NPC, lính lẻ, lính được gọi viện | `ENEMY_SPRITES.song` (thay `EN_DBL_SQ_SPEARMAN` ở màn 2–3) |
| `EN_SONG_SCOUT` + `FX_SONG_PIGEON` | thám báo + bồ câu | `ENEMY_SPRITES.scout`; bồ câu vẽ bằng `hooks.draw` của chương |
| `EN_CHAM_MARINE` + `PJ_CHAM_HOOK_SPEAR` | lính thủy Chiêm + lao móc | `HAZARD_SPRITES.waterSoldier`, `PROJECTILE_SPRITES.hookSpear` (thay ảnh tạm cung thủ + tên nỏ) |
| `TR_LH_ROCKFALL` | đá lở | `HAZARD_SPRITES.rockfall` (`snare`) |
| `ITEM_LH_RICE_BAG` | bao lương thảo | `CHAPTER.extraItems.rice` |
| `PROP_LH_TIDE_POST` | cọc gỗ đứng (bục) | `makePlatform(..., { sprite })`, `MAP_PROPS_IN_GAME` |
| `BG_LH_MID_HOA_LU_CAPITAL`, `BG_LH_MID_THAN_PHU_ESTUARY`, `BG_LH_MID_LANG_SON_PASS` | nền 3 vùng | `LEVEL2_ZONES` |

**Mượn thêm qua `BORROWED_MAPS`** (không chép ảnh):
- nước `PROP_LND_RIVER_WATER` (chương 3) → `TILES.water`;
- bãi triều `PROP_NQ_TIDAL_FLAT` (chương 7) → `TILES.flat`.

`TILES` áp dụng cả chương: khe sông ở layout thử màn 1 sẽ vẽ bằng nước thật (màn 1 thường không có sông).

Bỏ khỏi bản chạy: không có (`EN_DBL_SQ_SPEARMAN` vẫn dùng ở màn 1; `BG_DBL_MID_HOA_LU_CAMP` bỏ khỏi `BORROWED_MAPS` nếu màn 3 khung không còn dùng — kiểm khi làm, `BG_DBL_MID_DANG_CHAU` giữ cho màn 3 khung tới LH-L3).

### 1.2 Engine — 3 bổ sung nhỏ (cần duyệt Q1–Q3)

Mọi cơ chế khác đã có: `tide` + bãi `','`, `makePlatform` có ảnh, lurker `lurkThrow` + đạn `pull`, `snare`, `rules.vision`, `extraItems`, `makeNpc({ requires })`, `makeCaptors`, `makeRestHeal`, `gust`.

| # | Thiếu | Đề xuất (dùng chung, không chương nào khác đổi hành vi) |
|---|---|---|
| E1 | `callHelp` hiện chỉ có ở **hazard** và kích theo **khoảng cách**. Thám báo là **lính** (có dao, có tầm nhìn) | `enemies.js`: lính có `callHelp { after, spawnAt, enemy, message }` — `enemy.alerted` **liên tục** `after` giây → đứng lại phát strip `signal` hết 1 lượt, `playSfx('alarm')`, câu `message`, sinh lính, gọi `CHAPTER.hooks.onCallHelp?(enemy)` (chương vẽ bồ câu). 1 lần. Trong lúc `signal` không đánh. Dùng lại hàm sinh lính của `hazards.js` (chuyển sang `entities.js` hoặc export) |
| E2 | Tiến trình chỉ ghi `stakes` khi màn có mốc cắm cọc | `end-game.js`: `LEVEL.saveStakes?(state)` trả số → ghi vào `stakes` khi qua màn. Màn 2 chương này trả số bao gạo đã nhặt |
| E3 | Khung thoại NPC chỉ có 1 chân dung cho cả hội thoại; NPC đôi có 2 chân dung riêng | `dialogue.js`: dòng thoại được là chuỗi (như cũ) hoặc `{ text, portrait }` — đổi chân dung theo dòng. Chương cũ không đổi |

Mỗi bổ sung thêm 1 dòng hợp đồng ở `engine/chapter.js` + mục trong `engine.md`. Chạy lại chương 1–8 (hồi quy, mục 6).

### 1.3 Hitbox (`DESIGN_BASELINE`, số đo từ report Codex; đo lại bằng F2)

| Thực thể | Khai báo | Ghi chú |
|---|---|---|
| Lính giáo Tống | `SOLDIER` 22×34 hp 2, `GUARD` với `attackReach` **31** | mũi giáo ô 4 +41,25 logic (lính sứ quân +43,5 → reach 33), nhịp `attack_01` trùng lính sứ quân |
| Thám báo Tống | 20×34 hp 1; `vision { front: 150, back: 24 }`, `turnDelay` .6; dao `attackReach` **18** (mũi +26 logic ở ô 3); `callHelp { after: 2.5 }` → 1 lính giáo xuất hiện **phía sau người chơi** cách 240 px | đánh sau lưng ×2 như chương 8 (`backstab`); hạ trước khi bị thấy đủ lâu thì không có viện |
| Bồ câu | vẽ từ ô 4 của `signal`, bay chéo lên phải ~1,5 s rồi mất; không va chạm | `hooks.draw` |
| Lính thủy Chiêm | lurker `lurkThrow` 20×34 hp 1 (như layout thử): `warnTime` .6, `upTime` 1,2, `diveTime` .3; anims `attack: idle`, `throw`, `dive`, `hurt`, `death`; `muzzle`/`muzzleX` đo ở ô 5 `throw` | nổi trong **khe sông cố định** `'~'` (không trong bãi triều), `floatY` 18 |
| Lao móc | `w` 24 `h` 4, `speed` 300, `pull { dist: 64, time: .25 }` (giữ số LH-ENGINE) | ảnh 32×8 logic, thân + ngạnh ~30×5,5 |
| Đá lở | `snare` 36×18, treo cao 90, công tắc ẩn 24, `warnTime` .5, `fallSpeed` 300, `stun` 1, −1 máu | khối đá ~36×18 logic; đáy ảnh không ở hàng 22 → neo đáy theo bbox thật |
| Bao lương thảo | `extraItems.rice` (strip 4@8), nhấc 12 px như sách | |
| Cọc gỗ đứng | bục rộng **28**, mặt bục cao **40** trên mặt bãi | ảnh 32×64, mặt ván ở hàng 0 (`pivot.y` 0); thân cọc dài hơn 40 nên phần dưới chìm sau nước |
| NPC đôi | `holdGap` ≈ 40 (đo lại F2) | 2 thiền sư cách pivot −12 / +12 logic |

## 2. BỐ CỤC (10 chunk, đặt cố định)

Ký hiệu địa hình: `#` đất, `~` sông cố định, `,` bãi triều (ngập lúc triều lên).

| Chunk | Vùng / nền | Nội dung | Sách | Gạo |
|---|---|---|---|---|
| 1 | Hoa Lư | tip đầu màn; 1 lính Tống lẻ | 2 | 1 |
| 2 | Hoa Lư | **thám báo 1** đi tuần quay lưng lại người chơi (dạy lẻn từ sau) | 1 (đủ 3) | 1 |
| 3 | Hoa Lư | bia + **Phạm Cự Lượng** (cần 3), 2 lính vây | — | — |
| 4 | Thần Phù | tip triều; **bãi triều 288 px + 3 cọc** | 1 | 1 |
| 5 | Thần Phù | **khe sông 256 px + lính thủy 1** (ném thẳng); bãi triều 192 px + 2 cọc | 1 | — |
| 6 | Thần Phù | bãi triều + 3 cọc; **lính thủy 2** trong khe sông phía sau, nhắm lên cọc | 1 (đủ 6) | 1 |
| 7 | Thần Phù | nghỉ chân đầu chunk; bia + **Dương Vân Nga** (cần 6), 2 lính vây | — | — |
| 8 | Lạng Sơn | **gió chướng** 256 px; **đá lở 1 + 2** trong hẻm | 2 | 1 |
| 9 | Lạng Sơn | **thám báo 2** + 1 lính giáo đi tuần; **đá lở 3** | 2 (đủ 10) | 1 |
| 10 | Lạng Sơn | bia + **Khuông Việt & Pháp Thuận** (cần 10), 2 lính vây; đích cuối chunk (không cổng) | — | — |

**Nguyên tắc đặt:**
- Thủy triều chỉ ở vùng Thần Phù (chunk 4–6). Nhịp triều như màn 2 Ngô Quyền: `low` 8 s, `warn` 2 s, `high` 6 s, `rise` 0.
- Mỗi bãi có cọc cách nhau ≤ 96 px (nhảy ngang tới được), cọc đầu cách bờ ≤ 96 px.
- Đứng trên bãi lúc ngập thì rơi −1 máu, về chỗ đứng vững (engine đã có).
- Lính thủy nằm ở khe sông cố định, không nằm trong bãi triều (lurker không theo triều).
- Thám báo không đặt gần NPC, để lính gọi viện không chồng lên lính vây.
- Bỏ hết gạo vẫn qua màn.

**Kiểm tra bố cục:** `checkNpcClearance` + `checkTerrainFootprints` + `checkPlatformReach` (cọc). 3 bia rút 1 câu từ pool của NPC (`QUIZ.level2Spots`, đổi toạ độ).

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Thám báo + bồ câu
- Thám báo đi tuần như lính tuần chương 8. Thấy người chơi (phía trước 150 px) liên tục 2,5 s → đứng lại phát `signal`, câu nguyên văn LH-00 §5.1 "Thám báo Tống thả bồ câu gọi quân!".
- Bồ câu bay lên từ lồng (ô 4), chỉ là hình. 1 lính giáo Tống xuất hiện phía sau người chơi.
- Mỗi thám báo gọi viện 1 lần. Hạ thám báo trước thì không có viện.

### 3.2 Lương thảo
- 6 bao, `extraItems.rice`; HUD ô đếm `x/6` (`#extraHud`, đã có). Nhặt bao đầu tiên hiện câu nguyên văn LH-00 §5.1 "Lương thảo cho đại quân! Mang càng nhiều, trận đánh càng có sức.".
- Qua màn: `LEVEL.saveStakes` (E2) ghi số bao vào `stakes`. Màn 3 đọc qua `options.stakes` (đã có) — dùng ở LH-L3.

### 3.3 NPC
- `makeNpc(id, chunk, localX, { requires })`; khoá pool câu hỏi `phamCuLuong`, `duongVanNga`, `khuongViet` (đã có).
- Phần thưởng nhận ở màn 2 (`REWARD_NAMES` đã có, id khớp seed `015`); tác dụng ở LH-L3.
- Khung thoại → **Q4**.

### 3.4 Huy hiệu thăng chức
Màn 2–3 **ẩn** huy hiệu (đã ẩn sẵn ở LH-L1, chỉ hiện ở màn 1) → **Q5**.

### 3.5 Tip (thông báo, mỗi tip 1 lần) — câu nháp **chờ duyệt** (Q6)

| Chỗ | Câu nháp |
|---|---|
| Đầu màn (chunk 1) | "Quân Tống sắp kéo sang. Hãy tìm người tài và gom lương thảo cho đại quân!" |
| Thám báo 1 (chunk 2) | "Thám báo Tống chỉ nhìn phía trước. Lẻn tới sau lưng mà đánh, đừng để nó thấy lâu!" |
| Bãi triều (chunk 4) | "Bãi cửa biển hay ngập nước. Khi triều lên, hãy đứng trên cọc gỗ." |
| Lính thủy 1 (chunk 5) | "Lính thủy Chiêm nấp dưới nước! Thấy bọt nổi lên thì tránh lao móc." |
| Đá lở 1 (chunk 8) | "Đá lở trong hẻm núi! Thấy đá rung thì chạy nhanh qua." |

Câu engine cần (`TEXT`): `tideRising` "Nước triều sắp lên! Mau lên cọc gỗ.", `tideFalling` "Nước triều đang rút." (chép chương 7 rồi sửa vế sau), `stun`/`snare` dùng câu có sẵn của engine.

## 4. NỘI DUNG CHỮ (đã duyệt — chép nguyên văn LH-00 §4)

- `dialogue-data.js` thêm `NPC_DIALOGUES` cho 3 NPC, chép **nguyên văn** LH-00 §4.1–4.3:
  - `lines`, `question`;
  - `answers` (đáp án đúng đứng đầu, engine tự xáo);
  - `hint`, `why`, `reward.text`.
- Chỉ chép phần lời, **bỏ** các ghi chú trong ngoặc của LH-00 (vd. "(bỏ chữ … ở đầu …)", "(A1 gốc có vế …)", "(theo ý A1 …)").
- Kiểm bằng script so chuỗi với LH-00.
- `summary` màn 2 (câu mới, chờ duyệt cùng tip): `` `Bạn thu thập ${books}/10 Quyển Sách Tinh Hoa, ${rice}/6 bao lương thảo và đạt ${score} điểm.` ``
- `extraItems.rice.picked`: `` `Đã thu thập bao lương thảo ${count}/${total}` ``.
- Địa danh trong thoại Dương Vân Nga → **Q7**.

## 5. FILE

| File | Việc |
|---|---|
| `js/engine/{enemies,hazards,entities,end-game,dialogue,chapter}.js` | E1–E3 (mục 1.2) |
| `js/levels/le-hoan/config.js` | `BORROWED_MAPS`, `TILES` (water, flat), `PORTRAITS`, `LEVEL_SPRITES[1]` + `[2]` + `[3]`, `LEVEL2_CHUNKS` 10, `LEVEL2_ZONES`, `LEVEL2_FINISH_X`, `LEVEL2_TERRAIN`, `LEVEL2_TIDE`, `LEVEL2` (mục 2), `LEVEL2_NPCS`, `CAPTORS`, `SCOUT`, `QUIZ.level2Spots`, `ENEMY_SPRITES.song`/`scout`/`arena`, `HAZARD_SPRITES.waterSoldier`/`rockfall`, `PROJECTILE_SPRITES.hookSpear`, `NPC_SPRITES` (+3), `EXTRA_ITEMS`, `TIDE_POST`, `MAP_PROPS_IN_GAME`, `TEXT` |
| `js/levels/le-hoan/level2.js` | viết lại theo mục 2–3 |
| `js/levels/le-hoan/level1.js` | export hàm dựng dùng lại (`makeSoldier`, `makeGust`…, thêm tham số ảnh nếu cần); layout thử dùng ảnh thật; **không đổi màn 1** |
| `js/levels/le-hoan/chapter.js` | `extraItems`, `hooks.onCallHelp` + `hooks.draw` (bồ câu), `levels[2]` (`chunks`, `zones`, `finishX`, `tide`, `events`, `saveStakes`, `summary`), `stateFields` thêm cờ tip |
| `js/levels/le-hoan/dialogue-data.js` | `NPC_DIALOGUES` (mục 4) |
| `frontend/static/assets/images/le-hoan/{sprites,maps}-32bit/` | chép `LH_ART_02` + 2 manifest |
| `assets/{sprites,maps}-32bit/le-hoan/manifest_lh.json`, `maps_lh.json` | chỉ đổi `status` → `IN_GAME` |
| `.claude/rules/{le-hoan-gameplay,engine,assets-32bit}.md` | cập nhật màn 2 + E1–E3 |
| `docs/REPORT_LH-L2.md` (mới), `docs/SUTA_LH_TASK_00.md` §2 | report; xoá `docs/CODEX_PROMPT_LH_ART_02.md` (kết quả soát chuyển vào report) |

Chỉ đọc: `dinh-bo-linh/level2.js`, `ngo-quyen/level2.js`, `ly-nam-de/config.js`, `phung-hung/config.js` (mẫu, không import), LH-00.

## 6. TEST

| # | Kiểm | Cách |
|---|---|---|
| L2-1 | `pytest tests` xanh | |
| L2-2 | Màn 2 nạp không lỗi console (trừ 401 khách), không sprite vẽ hộp tạm; 3 vùng đúng chunk, hoà chéo không bậc | `/verify-ui`, `?debug=1` |
| L2-3 | 3 NPC khoá đúng 3/6/10 sách; lính vây giữ hội thoại; bia trước NPC đúng pool; NPC đôi đứng đúng chỗ, không chồng người chơi | harness + chụp |
| L2-4 | Thoại 3 NPC khớp LH-00 §4 từng chữ; NPC đôi đổi chân dung đúng người nói (E3) | script so chuỗi + chụp |
| L2-5 | Thủy triều: đứng bãi lúc ngập −1 máu về chỗ vững; đứng trên cọc thì an toàn; cọc nhảy tới được (đo) | harness `step()` |
| L2-6 | Lính thủy: bọt báo → nổi → ném lao móc trúng −1 máu + kéo 64 px, dừng ở mép; ảnh thật đúng hướng; chém 1 lần thì chết | harness |
| L2-7 | Thám báo: chỉ thấy phía trước; thấy đủ 2,5 s thì `signal` + bồ câu + 1 lính sau lưng, 1 lần; hạ trước thì không có viện; đánh sau lưng ×2 | harness + chụp |
| L2-8 | Đá lở: rung bám đầu người chơi → rơi −1 máu + choáng 1 s; nằm lại vô hại; chạy nhanh qua được | harness |
| L2-9 | Lương thảo: HUD x/6; câu bao đầu tiên; qua màn ghi `stakes` = số bao (0 và 6); vào màn 3 đọc được `options.stakes` | harness + đọc tiến trình |
| L2-10 | Đi hết màn trong harness: đủ 10 sách, 0 và 6 bao gạo, nam và nữ; ước tính thời gian chơi | harness |
| L2-11 | `?layout=engine` màn 1: lính thủy + lao móc ảnh thật, khe sông vẽ nước thật; màn 1 chương 9 vẫn qua được | harness + chụp |
| L2-12 | Hồi quy E1–E3: 900 frame mỗi màn 1 chương 1–8 không lỗi mới; `?layout=engine` chương 4 (thuyền gọi viện), 8 (lính tuần), thoại NPC đôi chương 8 không đổi | harness |
| L2-13 | `/verify-ui` desktop + điện thoại ngang (HUD gạo không che máu, khung thoại đổi chân dung) | chụp |
| L2-14 | Người dùng chơi thử màn 2 | người dùng |

## 7. CÂU HỎI ĐÃ CHỐT (09/12/2026 — cả 7 câu theo đề xuất của Claude)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | Thám báo gọi viện: thêm `callHelp` cho **lính** vào engine (E1)? | **Thêm E1** — thám báo có dao + tầm nhìn đúng thiết kế. Phương án khác: (b) làm thám báo là hazard tuần tra có sẵn `callHelp` theo khoảng cách: không cần sửa engine nhưng không có dao, không tầm nhìn một phía, không lẻn sau lưng được |
| Q2 | Lưu số bao gạo: thêm `LEVEL.saveStakes` (E2)? | **Thêm E2** (đúng LH-00 M3: ghi vào cột `stakes`). Không có cách nào khác lưu sang màn 3 mà không sửa engine |
| Q3 | NPC đôi đổi chân dung theo dòng (E3)? | **Thêm E3** — Codex đã vẽ 2 chân dung riêng. Phương án khác: (b) không sửa engine, cả hội thoại dùng chân dung Khuông Việt, tên khung "Khuông Việt & Pháp Thuận", chân dung Pháp Thuận bỏ không |
| Q4 | Khung thoại NPC: `name` / `title`? | `name` = "Phạm Cự Lượng", "Thái hậu Dương Vân Nga", "Khuông Việt & Pháp Thuận"; `title` theo tiêu đề LH-00 §4: "Đại tướng quân", "Thái hậu", "Thiền sư". Mỗi dòng thoại giữ tên người nói ở đầu như LH-00 ("Khuông Việt: …") |
| Q5 | Huy hiệu thăng chức ở màn 2–3? | **Ẩn** — màn 2–3 Lê Hoàn đã là Thập đạo tướng quân rồi lên ngôi, huy hiệu không còn nghĩa. Phương án khác: hiện cố định bậc 3 |
| Q6 | Duyệt 5 tip + `tideRising` + `summary` (mục 3.5, 4) | Duyệt như nháp |
| Q7 | Thoại Dương Vân Nga ghi "Bố Hải Khẩu (Thái Bình)" — Thái Bình nay thuộc Hưng Yên (LH-00 §4.2 để team chọn) | Đổi thành "**tại Đằng Châu, Khoái Châu hay Bố Hải Khẩu (nay thuộc Hưng Yên)**" — bỏ cặp ngoặc "(Hưng Yên)" sau Khoái Châu vì cả ba nay đều thuộc Hưng Yên. Phương án khác: giữ nguyên A1. **Nội dung lịch sử — team quyết** |

## 8. GATE

1. Người dùng duyệt card + Q1–Q7 → code.
2. Xong: test mục 6, `/verify-ui`, `/task-report` → `docs/REPORT_LH-L2.md`; người dùng chơi thử.
3. Chỉ commit khi người dùng yêu cầu. Sau đó: `LH_ART_03` + LH-L3.
