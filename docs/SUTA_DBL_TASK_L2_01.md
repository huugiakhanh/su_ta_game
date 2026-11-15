# SỬ TA — CHƯƠNG 8: ĐINH BỘ LĨNH
# TASK CARD: DBL-L2 — MÀN 2 "CHIÊU MỘ HIỀN TÀI" (BỐ CỤC THẬT)

TASK_ID: DBL-L2 • Version 1.0 • 14/11/2026 • **ĐÃ DUYỆT 14/11/2026** (người dùng duyệt card + Q1–Q5 theo đề xuất của Claude)

> **Sửa khi làm (14/11/2026, người dùng chốt):** Q2 đổi thành **5 đống cờ, mỗi đồn 1 đống ở mép trái đồn, khoá tới khi đồn hết quân giữ** — 3 đống đặt trước đồn làm người chơi kẹt (đang vác không đánh được, engine không cho bỏ cờ). Tip đống cờ sửa theo cơ chế chạm-là-vác. Chi tiết: [REPORT_DBL-L2.md](REPORT_DBL-L2.md) mục "Thay đổi so với task card".

- Task card tổng: [SUTA_DBL_TASK_00.md](SUTA_DBL_TASK_00.md): §3.2 thiết kế, §3.3 pool câu hỏi, §4 thoại 3 NPC (đã duyệt nguyên văn), §3.4 + §8 phần thưởng.
- Asset: `DBL_ART_02` (Gate C1 + C2 duyệt 14/11/2026, đã chép sang bản chạy, status `IN_GAME` — prompt `CODEX_PROMPT_DBL_ART_02.md` mục 11–12, đã xoá khi đóng việc).
- Mẫu:
  - màn 2 Ngô Quyền ([SUTA_NQ_TASK_L2_01.md](SUTA_NQ_TASK_L2_01.md), `ngo-quyen/level2.js`): NPC + lính vây + bia + khoá sách + vác/cắm;
  - màn 1 chương này (`dinh-bo-linh/level1.js`): lính tuần, bụi lau, thân cây trôi, đài canh, heo.
- Cơ chế: DBL-ENGINE E4 (thân cây), E6 (tầm nhìn + đánh sau lưng), E7 (cắm cờ có quân giữ), NQ-ENGINE E5 (vác + cắm), NQ-L2 L2-E1 (`burdenAnims`).
- Rule: `dinh-bo-linh-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`.
- Mọi số trong card là `DESIGN_BASELINE`, chỉnh khi chơi thử.

---

## 0. MỤC TIÊU

Thay khung tạm màn 2 (4 chunk, 2 lính, 3 bia) bằng màn thật **10 chunk cố định**:

- 3 vùng cảnh: **Bố Hải Khẩu** (1–3) → **châu thổ Đằng Châu** (4–7) → **doanh trại Hoa Lư** (8–10).
- **3 NPC** khoá 3 / 6 / 10 sách: Trần Lãm → Phạm Bạch Hổ → Đinh Điền & Nguyễn Bặc.
  - Mỗi NPC có 2 lính sứ quân vây và 1 bia đặt trước mặt.
  - Thoại, câu hỏi, phần thưởng chép nguyên văn DBL-00 §4.
- **Chiếm 5 đồn sứ quân**:
  - hạ quân giữ đồn (E7 `requiresClear`);
  - vác cờ lau từ đống cờ tới mốc trước đồn rồi bấm Đánh để cắm;
  - cần **tối thiểu 3/5** mới về đích;
  - số cờ ghi vào tiến trình `stakes` (engine đã có).
- Quân **sứ quân đối địch**: lính giáo, lính tuần có tầm nhìn (núp bụi lau, đánh sau lưng), cung thủ trên đài.
- Cảnh vật: heo rừng, sông có thân cây trôi.
- 10 Quyển Sách Tinh Hoa, 1 điểm nghỉ chân.
- Thay đồ tạm của chương 7: đống cờ, mốc cờ, strip vác cọc → asset thật `DBL_ART_02`. Áp dụng cho cả layout thử `?layout=engine` màn 1.

**Không làm:** cơ chế 3 phần thưởng (DBL-L3), màn 3, nhạc riêng. **Không sửa engine** (mục 1.2).

## 1. ASSET + ENGINE

### 1.1 Asset (đã ở bản chạy — chỉ khai báo trong `config.js`)

| Asset | Dùng làm | Khai báo |
|---|---|---|
| `EN_DBL_SQ_SPEARMAN` | lính sứ quân: giữ đồn, vây NPC, đi tuần | `ENEMY_SPRITES.sq` / `sqPatrol` |
| `EN_DBL_SQ_ARCHER` + `PJ_CROSSBOW_BOLT` | cung thủ sứ quân trên đài canh | `HAZARD_SPRITES.sqArcher` |
| `OB_DBL_FLAG_PILE` | đống cờ lau, nguồn vác vô hạn | `HAZARD_SPRITES.flagPile` (thay `OB_NQ_STAKE_PILE`) |
| `OB_DBL_FLAG_SPOT` (`spot`, `planted` lặp) | mốc cắm và cờ đã cắm | `STAKES.sprite` (thay `OB_NQ_STAKE_SPOT`) |
| `PLAYER_*.flag_idle` / `flag_run` (`manifest_shared.json`) | vác cờ | `CHAPTER.burdenAnims` |
| `PROP_DBL_WARLORD_POST` (`held` / `taken`) | đồn, chỉ vẽ, không va chạm | `render-extras.js` (beforeNpcs), `MAP_PROPS_IN_GAME`; bù đáy 1 logic (Gate C1) |
| `NPC_TRAN_LAM`, `NPC_PHAM_BACH_HO`, `NPC_DINH_DIEN_NGUYEN_BAC` (96×48, `holdGap` riêng) + 3 `PORTRAIT_*` | 3 NPC | `NPC_SPRITES`, `PORTRAITS` |
| `BG_DBL_MID_BO_HAI_KHAU`, `BG_DBL_MID_DANG_CHAU`, `BG_DBL_MID_HOA_LU_CAMP` | nền 3 vùng | `LEVEL2_ZONES` |
| Từ màn 1: `EN_DBL_BOAR`, `OB_DBL_FLOAT_LOG`, `PROP_DBL_WATCH_PLATFORM`, bụi lau `PROP_TQP_REED_COVER`, nước, `ITEM_LND_HEAL` | | `LEVEL_SPRITES[2]` |

- Đồi xa (1 ảnh cho cả màn) → **Q3**.
- Chưa dùng ở màn 2 (để DBL-L3): `FX_DBL_CO_LAU`, 3 icon `ICON_*_DBL_*`.
  - Nếu khung nhận thưởng của engine đã hiện icon thì khai báo luôn; kiểm khi làm.

### 1.2 Engine

**Không sửa `js/engine/`.** Mọi thứ màn 2 cần đều đã có: `burdenAnims`, `makeStakeSpot({ requiresClear })`, `makeCaptors`, `holdGap`, `vision`/`backstab`, `log`, `roller`, `thrower aim`, `makeRestHeal`, khoá NPC theo sách.

Đồn vẽ bằng `hooks.draw` của chương (như đài canh màn 1):
- `held` khi mốc của đồn chưa cắm;
- `taken` khi đã cắm.

Cần gì thêm trong engine thì **dừng và báo**.

### 1.3 Hitbox (`DESIGN_BASELINE`, số đo từ report Codex)

| Thực thể | Khai báo | Ghi chú |
|---|---|---|
| Lính sứ quân | `SOLDIER` 22×34 hp 2, `GUARD` như sách Bông | mũi giáo ô 4 trùng `EN_DBL_SB_SPEARMAN` (x=430, +43,5 logic) → dùng chung `attackReach` 33 / boxY 9 |
| Lính tuần sứ quân | như `patrol` màn 1: `vision` 150/24, `turnDelay` .6, `backstab` 2 | núp bụi lau để lẻn qua |
| Cung thủ sứ quân | như `archer` màn 1: thrower aim, hp 1, `muzzle` 20, `muzzleX` 13, sàn đài 56, bắn 2,2 s tầm 240 | tay nhả ô 5 trùng `EN_DBL_SB_ARCHER` |
| Đống cờ | w 30 h 20 (như layout thử) | `visible_bbox` (1,1,30,22) |
| Mốc cắm | `STAKES` w 8 h 28 | cờ cắm cao 28, `spot` cao 5 |
| Đồn | không hitbox | `visible_bbox` (2,33,108,47); mốc cắm đặt tại `x đồn + flag_x` (+41,25) |
| NPC đôi | `holdGap` ≈ 40 như `NPC_TRIEU_TUC` (đo lại F2) | Đinh Điền −16,5, Nguyễn Bặc +7 logic so với pivot |

## 2. BỐ CỤC (10 chunk, đặt cố định, `DESIGN_BASELINE`)

Ký hiệu địa hình như màn 1: `#` đất, `~` sông. **Đồn** = ảnh đồn + 1 mốc cắm + quân giữ (`requiresClear`).

| Chunk | Vùng / nền | Nội dung | Sách |
|---|---|---|---|
| 1 | Bố Hải Khẩu | 1 lính tuần; tip đầu màn | 2 |
| 2 | Bố Hải Khẩu | **đống cờ 1** đầu chunk → **đồn 1** (2 lính giữ) → bia + **Trần Lãm** (cần 3), 2 lính vây | 1 (đủ 3) |
| 3 | Bố Hải Khẩu | **đồn 2** (1 lính + 1 cung thủ trên đài) ở nửa trái; khe sông 384 px + 3 thân cây trôi ở nửa phải | 1 |
| 4 | Đằng Châu | **đống cờ 2** → **đồn 3** (2 lính giữ); heo rừng lao từ phải | 1 |
| 5 | Đằng Châu | lính tuần + 2 bụi lau; **đồn 4** (1 lính tuần giữ + cung thủ trên đài) | 1 (đủ 6) |
| 6 | Đằng Châu | bia + **Phạm Bạch Hổ** (cần 6), 2 lính vây | — |
| 7 | Đằng Châu | khe sông 320 px + 2 thân cây; nghỉ chân (`makeRestHeal`); heo rừng | 1 |
| 8 | doanh trại Hoa Lư | **đống cờ 3** → **đồn 5** (2 lính giữ + cung thủ trên đài) | 1 |
| 9 | doanh trại Hoa Lư | 2 lính tuần + 2 bụi lau | 2 (đủ 10) |
| 10 | doanh trại Hoa Lư | bia + **Đinh Điền & Nguyễn Bặc** (cần 10), 2 lính vây; đích cuối chunk (không cổng). Chưa đủ 3 cờ thì `stakesMissing` chặn đích | — |

**Nguyên tắc đặt:**
- Mỗi đồn cách đống cờ gần nhất **≤ 1 chunk** về phía trước, nên không phải vác cờ qua sông.
- Khe sông đặt **sau** đồn trong cùng chunk.
- Bỏ 2 đồn (chỉ cắm 3) vẫn qua được, nhưng mất điểm và bớt lợi thế ở màn 3.

**Bài học từng đồn:**
- đồn 1: đánh trực diện;
- đồn 2, 4, 5: có cung thủ (hạ cung thủ trước);
- đồn 4: lính tuần có tầm nhìn (núp bụi lau, đánh sau lưng ×2).

**Kiểm tra bố cục:** `checkNpcClearance` + `checkTerrainFootprints` (như màn 2 chương 7). 3 bia rút 1 câu từ pool của NPC (đã có `QUIZ.level2Spots`, đổi toạ độ).

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Vác + cắm cờ
- Bấm Đánh ở đống cờ → vác 1 cờ: phát strip `flag_idle`/`flag_run`, đi chậm, khoá lướt (số gánh nặng của engine).
- Bấm Đánh ở mốc:
  - còn quân giữ → `stakeGuarded` ("Đồn còn quân giữ. Hãy hạ hết quân trước.", đã có);
  - hết quân giữ → cắm (`stakePlanted` x/5), cờ bay (`planted` lặp), đồn đổi sang `taken`.
- HUD ô đếm `x/5` (đã có).

### 3.2 NPC
- `makeNpc(id, chunk, localX, { requires })`, khoá NPC trùng khoá pool câu hỏi (`tranLam`, `phamBachHo`, `dinhDienNguyenBac`).
- Phần thưởng nhận ở màn 2 (`REWARD_NAMES` đã có, id khớp seed `014`); tác dụng làm ở DBL-L3.
- NPC đôi: 1 hội thoại, 1 chân dung đôi → **Q1**.

### 3.3 Tip (thông báo, mỗi tip 1 lần) — câu nháp **chờ duyệt** (Q5)

| Chỗ | Câu nháp |
|---|---|
| Đầu màn (chunk 1) | "Các sứ quân đang cát cứ khắp nơi. Cắm cờ lau lên đồn để chiếm đồn!" |
| Đống cờ 1 (chunk 2) | "Đống cờ lau! Bấm Đánh để vác một cờ." |
| Đồn 1 (chunk 2) | "Hạ hết quân giữ đồn rồi bấm Đánh ở mốc trước đồn để cắm cờ." |
| Đồn 4 (chunk 5) | "Lính tuần chỉ nhìn phía trước. Núp bụi lau, đánh sau lưng sẽ mạnh hơn." |

Câu đã có trong `TEXT` giữ nguyên: `stakePicked` "Đã vác cờ lau.", `stakePlanted`, `stakeGuarded`, `stakesMissing`.

## 4. NỘI DUNG CHỮ (đã duyệt — chép nguyên văn DBL-00 §4)

- `dialogue-data.js` thêm `NPC_DIALOGUES` cho 3 NPC, chép **nguyên văn** DBL-00 §4.1–4.3:
  - `lines`, `question`;
  - `answers` (đáp án đúng đứng đầu, engine tự xáo);
  - `hint`, `why`, `reward.text`.
- Phạm Bạch Hổ: dùng vế đã sửa theo Q3 của DBL-00 ("ta sẽ trọng dụng ngài làm đại tướng").
- Kiểm bằng script so chuỗi với DBL-00.
- `name` / `title` trên khung thoại → **Q1**.
- `summary` màn 2 (câu mới, chờ duyệt cùng tip): `` `Bạn thu thập ${books}/10 Quyển Sách Tinh Hoa, cắm ${stakes}/5 cờ lau và đạt ${score} điểm.` ``

## 5. FILE

| File | Việc |
|---|---|
| `js/levels/dinh-bo-linh/config.js` | `PORTRAITS` (+3), `LEVEL_SPRITES[1]` + `[2]`, `LEVEL2_CHUNKS` 10, `LEVEL2_ZONES` (3 vùng), `LEVEL2_FINISH_X`, `LEVEL2_TERRAIN`, `LEVEL2` (mục 2), `LEVEL2_NPCS`, `CAPTORS`, `FORT`, `QUIZ.level2Spots`, `ENEMY_SPRITES.sq`/`sqPatrol`, `HAZARD_SPRITES.sqArcher`/`flagPile`, `STAKES`, `BURDEN_ANIMS`, `NPC_SPRITES` (+3), `MAP_PROPS_IN_GAME`, `TEXT` (tip) |
| `js/levels/dinh-bo-linh/level2.js` | viết lại theo mục 2–3 |
| `js/levels/dinh-bo-linh/level1.js` | export hàm dựng dùng lại (`makeLog`, `makeRoller`, `makeArcher`, `coverZone`… thêm tham số `art` nếu cần); **không đổi màn 1** |
| `js/levels/dinh-bo-linh/render-extras.js` | vẽ đồn `held`/`taken` (beforeNpcs); đài canh dùng chung |
| `js/levels/dinh-bo-linh/chapter.js` | `burdenAnims`, `levels[2]` (`chunks`, `zones`, `finishX`, `events`, `stakesRequired` 3, `summary`), `stateFields` thêm cờ tip |
| `js/levels/dinh-bo-linh/dialogue-data.js` | `NPC_DIALOGUES` (mục 4) |
| `frontend/static/assets/images/dinh-bo-linh/sprites-32bit/manifest_dbl.json` + ảnh `OB_NQ_STAKE_*` | xoá 2 mục tạm → **Q4** |
| `.claude/rules/dinh-bo-linh-gameplay.md`, `assets-32bit.md` | cập nhật màn 2 |
| `docs/REPORT_DBL-L2.md` | report |

Chỉ đọc: `ngo-quyen/level2.js`, `engine/{player,entities,level-flow,state,ui}.js`, DBL-00.

## 6. TEST

| # | Kiểm | Cách |
|---|---|---|
| L2-1 | `pytest tests` xanh | |
| L2-2 | Màn 2 nạp không lỗi console, không có sprite vẽ hộp tạm | `/verify-ui`, `?debug=1` |
| L2-3 | Vác cờ phát `flag_idle`/`flag_run` (nam + nữ); chương 7 vẫn phát `stake_*`, chương 5 vẫn phát `burden_*` | harness + chụp |
| L2-4 | Còn quân giữ thì không cắm được (`stakeGuarded`); hạ hết thì cắm, đồn đổi `taken`; HUD x/5; < 3 cờ chặn đích, ≥ 3 qua; tiến trình lưu `stakes` | harness `step()` |
| L2-5 | 3 NPC khoá đúng 3/6/10 sách; lính vây giữ hội thoại; bia trước NPC đúng pool; NPC đôi đứng đúng chỗ, không chồng người chơi | harness + chụp |
| L2-6 | Thoại 3 NPC khớp DBL-00 §4 từng chữ | script so chuỗi |
| L2-7 | Lính tuần chỉ phát hiện phía trước; núp bụi lau qua được; đánh sau lưng ×2 | harness |
| L2-8 | 2 khe sông qua được bằng thân cây; rơi thì về chỗ đứng vững −1 máu, không kẹt | harness đo |
| L2-9 | Đồn vẽ chạm đất (bù 1 logic), mốc cắm ở đúng cột cờ; cung thủ đứng trên đài | chụp ×1 + phóng to |
| L2-10 | Đi hết màn trong harness: cắm 3 cờ và 5 cờ, đủ 10 sách, nam và nữ; ước tính thời gian chơi | harness |
| L2-11 | `?layout=engine` màn 1 vẽ đống/mốc cờ thật + vác cờ thật | harness + chụp |
| L2-12 | Màn 1 chương 8 vẫn qua được (hồi quy); 900 frame mỗi màn 1 chương 1–7 không có lỗi mới | harness |
| L2-13 | Người dùng chơi thử màn 2 | người dùng |

## 7. CÂU HỎI ĐÃ CHỐT (14/11/2026 — cả 5 câu theo đề xuất của Claude)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | Khung thoại NPC: dòng `title`, và NPC đôi hiện ai đang nói? | `title` = tiêu đề mục DBL-00 §4: **"Sứ quân Bố Hải Khẩu"**, **"Sứ quân Đằng Châu"**, **"Bạn từ thuở cờ lau"**. NPC đôi: `name` **"Đinh Điền & Nguyễn Bặc"**, chân dung đôi; mỗi câu thoại mở đầu bằng tên người nói như DBL-00 ghi ("Nguyễn Bặc: …", "Đinh Điền: …") |
| Q2 | Đống cờ: mấy đống? | **3 đống** (chunk 2, 4, 8), mỗi đồn cách đống ≤ 1 chunk, không phải vác qua sông. Phương án khác: (b) mỗi đồn 1 đống ngay trước cổng (5 đống, dễ hơn, bớt chạy) |
| Q3 | Đồi xa màn 2: engine chỉ cho **1 đồi xa mỗi màn** (`LEVEL.farHills`), không đổi theo vùng. Bố Hải Khẩu, Đằng Châu là đồng bằng | **Mượn `BG_BT_FAR_PLAIN`** (đồi xa đồng trũng chương 2, `LEVEL2_FAR_HILLS` như màn 2 Bà Triệu) cho cả màn. 7/10 chunk là đồng bằng; trại Hoa Lư đã có khối đá vôi ở nền giữa. Phương án khác: (b) giữ `BG_DBL_FAR_HOA_LU` (núi đá vôi) cả màn |
| Q4 | Xoá 2 mục tạm `OB_NQ_STAKE_PILE`/`_SPOT` (đã chép cùng ID ở DBL-L1) khỏi bản chạy chương 8? | **Xoá** (manifest + ảnh), vì không còn chỗ nào dùng sau khi layout thử đổi sang asset thật |
| Q5 | Duyệt 4 tip + câu `summary` (mục 3.3, 4) | Duyệt như nháp |

## 8. GATE

1. Người dùng duyệt card + Q1–Q5 → code.
2. Xong: test mục 6, `/verify-ui`, `/task-report` → `docs/REPORT_DBL-L2.md`; người dùng chơi thử.
3. Chỉ commit khi người dùng yêu cầu. Sau đó: `DBL_ART_03` + DBL-L3.
