# SỬ TA — CHƯƠNG 9: LÊ HOÀN
# TASK CARD: LH-L1 — MÀN 1 "THẬP ĐẠO TƯỚNG QUÂN" (BỐ CỤC THẬT)

TASK_ID: LH-L1 • Version 1.0 • 30/11/2026 • **ĐÃ DUYỆT 30/11/2026** (người dùng: Q1–Q5 theo đề xuất), **ĐÃ LÀM**, người dùng chơi thử ổn 09/12/2026 — report [REPORT_LH-L1.md](REPORT_LH-L1.md)
Task card tổng: [SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md) (§3.1, §5.1) • Asset: `LH_ART_01` (Gate A1-R + A2-R duyệt 30/11/2026, đã chép sang bản chạy `images/le-hoan/`, status `IN_GAME`; kết quả soát ở [REPORT_LH-L1.md](REPORT_LH-L1.md) mục "Soát asset LH_ART_01")
Mẫu: màn 1 Đinh Bộ Lĩnh ([SUTA_DBL_TASK_L1_01.md](SUTA_DBL_TASK_L1_01.md), `js/levels/dinh-bo-linh/level1.js`), hổ vồ chương 5 (`mai-hac-de/config.js` `tiger`) • Cơ chế: LH-ENGINE ([report](REPORT_LH-ENGINE.md))
Rule: `le-hoan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`

---

## 0. MỤC TIÊU

Thay khung 6 chunk bằng màn 1 thật:
- **12 chunk**, 3 vùng cảnh:
  - rừng Thanh Hóa (chunk 1–4);
  - núi đá vôi Hoa Lư (chunk 5–8);
  - châu thổ có trại tàn quân sứ quân (chunk 9–12).
- **Lê Hoàn trẻ dẫn màn.** Chướng ngại theo LH-00 §3.1, đều có sẵn trong engine:
  - sói rừng vồ;
  - gió chướng đẩy lệch cú nhảy;
  - cung thủ nỏ trên vách đá vôi;
  - đá lăn;
  - tàn quân giáo ngắn.
- **Thăng chức 3 bậc:** bảng thăng chức khi qua mỗi vùng + huy hiệu trên HUD. Chỉ là thoại + icon, không đổi sức mạnh.
- 5 Quyển Sách Tinh Hoa, 4 bia câu hỏi (pool màn 1), 1 điểm nghỉ chân chunk 7.
- Chuyển chương 9 sang **asset riêng** `images/le-hoan/`. Mở thẻ chương 9 trên trang chủ (`data-unlock-after="8"`).

**Không làm:**
- nội dung màn 2–3: chỉ đổi asset tạm để vẫn chạy được (mục 1.1);
- nhạc riêng;
- lính thủy, lương thảo, NPC màn 2.

**Không sửa engine** (mục 1.2).

## 1. ASSET

### 1.1 Trỏ / khai báo
- `config.js`: `SPRITE_ROOT`/`MAP_ROOT` trỏ `images/le-hoan/` (`manifest_lh.json`, `maps_lh.json`); bỏ mọi tham chiếu thẳng tới thư mục chương 8.
- `BORROWED_MAPS` thêm khối chương 8 (`images/dinh-bo-linh/maps-32bit/maps_dbl.json`):
  - `BG_DBL_MID_HOA_LU_KARST` (vùng giữa màn 1);
  - `BG_DBL_FAR_HOA_LU` (đồi xa);
  - `BG_DBL_MID_HOA_LU_CAMP`, `BG_DBL_MID_DANG_CHAU` (nền tạm màn 2–3, PLACEHOLDER tới LH-L2/L3).
- `PORTRAITS`: `PORTRAIT_LE_HOAN_YOUNG`, `ICON_LH_RANK_1`, `ICON_LH_RANK_2`, `ICON_LH_RANK_3` (ảnh DOM).
- `LEVEL_SPRITES[1]` (thêm `FX_NQ_GUST` nếu vùng gió dùng ảnh):
  - `NPC_LE_HOAN_YOUNG`, `EN_LH_WOLF`;
  - `EN_DBL_SQ_SPEARMAN`, `EN_DBL_SQ_ARCHER`;
  - `OB_BOULDER`, `PJ_CROSSBOW_BOLT`, `ITEM_LND_HEAL`, `FX_NQ_GUST`.
- **Layout thử `?layout=engine`:** `EN_DBL_CAVE_SNAKE` không có trong `manifest_lh.json`.
  - Chunk 4 (lurker cũ để đối chiếu) đổi thành **sói vồ** (`pounce`).
  - Lính thủy vẫn dùng tạm `EN_DBL_SQ_ARCHER` tới `LH_ART_02`.
- **Màn 2–3 khung** vẫn chạy: lính `EN_DBL_SQ_SPEARMAN` (đã chép), nền giữa mượn như trên.

### 1.2 Engine
Không sửa `js/engine/`.
- Thăng chức dùng `openStory` (panel cốt truyện có sẵn) + `LEVEL.events`.
- Huy hiệu HUD là phần tử trong template chương (block `skill_slots`), ảnh gán bằng `setSpriteImage`.
- Cảnh cuối dùng `LEVEL.cutscene` như cầu Đàm Gia chương 8.
- Cần gì thêm thì **dừng và báo**.

### 1.3 Hitbox (DESIGN_BASELINE, số đo từ report Codex; đo lại bằng F2)

| Thực thể | Asset | Khai báo |
|---|---|---|
| Lê Hoàn trẻ | `NPC_LE_HOAN_YOUNG` + chân dung | `guide` chunk 1 (`idle`/`talk`); cuối màn đứng trước đích, `victory` khi nhận chức (mục 3.2) |
| Sói rừng | `EN_LH_WOLF` | `pounce` 36×20 (thân ~38 logic bỏ đuôi): `warn` .6 s → vồ `leapTime` .6, `leapHeight` 50, `leapRange` 160 → `recover` (`idle`) .8 s; hp 2; `span` kẹp trong đoạn đất của nó |
| Gió chướng | `FX_NQ_GUST` | `gust` w 256 (cỡ ô FX), `force` 100, nhịp off 1,4 / warn .6 / active 2; câu báo `gustWarn` |
| Cung thủ nỏ | `EN_DBL_SQ_ARCHER` + `PJ_CROSSBOW_BOLT` | `thrower aim` 20×34 trên **gờ đá** (địa hình cao 3 ô = 48 px), hp 1, bắn mỗi 2,4 s, tầm 240; muzzle chép chương 8 |
| Đá lăn | `OB_BOULDER` | `roller` (số hiện tại) |
| Tàn quân giáo ngắn | `EN_DBL_SQ_SPEARMAN` | `guard` như khung (`SOLDIER`, `attackReach` 33) |
| Huy hiệu | `ICON_LH_RANK_1..3` | DOM, ~32 px CSS trên HUD (mục 3.1) |

## 2. BỐ CỤC (DESIGN_BASELINE)

| Chunk | Vùng (lớp giữa) | Bài học cố định | Sách / bia |
|---|---|---|---|
| 1 | rừng Thanh Hóa (`BG_LH_MID_THANH_HOA_FOREST`) | Lê Hoàn dẫn màn (thoại §5.1); 1 tàn quân lẻ để khởi động | bia 1 |
| 2 | rừng | **sói 1** vồ từ bụi rậm (đất phẳng) | sách |
| 3 | rừng | **vùng gió 256 px** + hố 96 px giữa vùng: nhảy bị đẩy lệch | |
| 4 | rừng | **sói 2 + sói 3** hai bên một bậc đất; cuối chunk → **thăng chức 1** | sách; bia 2 |
| 5 | núi đá vôi Hoa Lư (`BG_DBL_MID_HOA_LU_KARST`) | **gờ đá + cung thủ nỏ 1** bắn chéo xuống | |
| 6 | núi đá vôi | **đá lăn** từ dốc + bậc đất 2 tầng | sách |
| 7 | núi đá vôi | nghỉ chân đầu chunk; **cung thủ 2** trên gờ + gió 2 | bia 3 |
| 8 | núi đá vôi | đá lăn 2 + sói 4; cuối chunk → **thăng chức 2** | sách |
| 9 | châu thổ trại sứ quân (`BG_LH_MID_DELTA_CAMP`) | **2 tàn quân** tuần trước trại | |
| 10 | châu thổ | tàn quân + **cung thủ 3** trên gò đất | sách; bia 4 |
| 11 | châu thổ | 2 tàn quân + gió 3 (gió đồng) | |
| 12 | châu thổ | Lê Hoàn đứng chờ trước đích → **thăng chức 3** (cảnh cuối) → về đích | |

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Thăng chức + huy hiệu HUD
- Người chơi qua mốc cuối chunk 4 / cuối chunk 8 (1 lần mỗi mốc) → mở panel cốt truyện `openStory`:
  - chân dung `PORTRAIT_LE_HOAN_YOUNG`;
  - tên khung "Thăng chức";
  - dòng chữ nguyên văn LH-00 §5.1 bậc 1 / bậc 2.
- Đóng panel thì huy hiệu HUD đổi sang bậc mới, kèm `playSfx('reward')`.
- **Huy hiệu HUD:** `<img id="rankBadge">` trong khung riêng ở block `skill_slots` của `le-hoan.html` (không dùng class `.skill` để `ui.js` không ẩn nó).
  - CSS riêng `css/levels/le-hoan.css` (block `chapter_css`): 32×32 px, viền khung như ô kỹ năng.
  - Ẩn tới khi có bậc 1. Chỉ hiện ở màn 1.
  - Màn 2–3 chưa hiện (để LH-L2 quyết định).
- `title`/`aria-label` huy hiệu: tên bậc ("Thuộc tướng của Đinh Liễn", "Chỉ huy 1.000 quân", "Thập đạo tướng quân").

### 3.2 Cảnh cuối — Thập đạo tướng quân (chunk 12)
1. Lê Hoàn (NPC) đứng `idle` cách đích ~96 px.
2. Người chơi tới cách Lê Hoàn ≤ 40 px thì `LEVEL.cutscene`:
   - dừng điều khiển;
   - Lê Hoàn phát `victory` (giơ đao);
   - panel thăng chức bậc 3 (nguyên văn §5.1);
   - huy hiệu đổi bậc 3.
3. Đóng panel → trả điều khiển, người chơi đi tiếp qua đích → panel qua màn.
4. **Thiếu sách:** engine giữ người chơi trước đích như hiện tại; cảnh cuối vẫn chạy (Q1).

### 3.3 Câu hướng dẫn (1 lần mỗi câu, theo x)

| Khi | Câu (kỹ thuật, chốt nguyên văn trong report) |
|---|---|
| Tới sói 1 | "Sói rình trong rừng! Thấy sói gầm gừ thì lướt né cú vồ, rồi chém." |
| Tới vùng gió 1 | `gustWarn` (chương): "Gió chướng sắp thổi! Canh lúc gió lặng mà nhảy." |
| Tới cung thủ 1 | "Cung thủ nỏ trên vách đá! Nhảy lên gờ mà chém, hoặc chạy nhanh qua." |
| Tới đá lăn 1 | "Đá lăn từ sườn núi! Nhảy hoặc lướt để né." |
| Tới trại | "Tàn quân sứ quân còn đóng trại. Hạ chúng để mở đường!" |

## 4. NỘI DUNG CHỮ (nguyên văn LH-00 §5.1, đã duyệt)
- Lê Hoàn dẫn màn (`STORY_LH_INTRO`): 2 câu §5.1, chân dung `PORTRAIT_LE_HOAN_YOUNG`.
- 3 bảng thăng chức (`STORY_LH_RANK_1..3`): nguyên văn §5.1. Tách tiêu đề trước dấu "—" làm dòng đầu.
- Câu kỹ thuật ở 3.3 (không phải nội dung lịch sử).
- Tên vùng gió `gustWarn` ở `TEXT`.

## 5. TRANG CHỦ
Thẻ dòng thời gian "Năm 980" + thẻ chọn tướng Lê Hoàn: `data-unlock-after="8"`, `data-route="/gameplay/levels/le-hoan"`, chữ khoá "🔒 Qua chương Đinh Bộ Lĩnh" (như DBL-L1).

## 6. FILE

| Loại | File |
|---|---|
| Sửa | `js/levels/le-hoan/{config,level1,chapter,dialogue-data}.js` (+ `level2.js`/`level3.js` nếu đổi tên hằng nền tạm) |
| Tạo | `css/levels/le-hoan.css` (huy hiệu HUD) |
| Sửa | `templates/gameplay/levels/le-hoan.html` (khung huy hiệu, `chapter_css`); `templates/components/home/{timeline,chapter}.html` |
| Sửa tài liệu | `.claude/rules/{le-hoan-gameplay,assets-32bit}.md`, `docs/SUTA_LH_TASK_00.md` §2, `docs/REPORT_LH-L1.md` (mới); xoá `docs/CODEX_PROMPT_LH_ART_01.md` (kết quả soát chuyển vào report) |
| Chỉ đọc | `js/levels/{dinh-bo-linh,mai-hac-de}/*` (mẫu, không import), `js/engine/*` |

## 7. TEST

| # | Test |
|---|---|
| L1 | Màn dài 9216 px, 3 vùng đúng chunk, hoà chéo không bậc. Console sạch (trừ 401 khách). Sprite chương không còn nạp từ `images/dinh-bo-linh/sprites-32bit/`. Không ảnh nào vẽ hộp tạm |
| L2 | Lê Hoàn ở chunk 1, 2 câu nguyên văn (đối chiếu bằng script), chân dung hiện |
| L3 | Sói: báo `warn` rồi vồ −1 máu; lướt né được; chém 2 lần thì chết; vồ không rơi xuống hố (`span`) |
| L4 | Gió: nhảy qua hố lúc gió thổi bị đẩy lệch (đo px), lúc lặng qua dễ; không thể bị đẩy rơi khi đứng yên trên đất xa mép |
| L5 | Cung thủ trên gờ: bắn chéo trúng −1 máu; nhảy lên gờ được (cao 48 < tầm nhảy ~83); chém 1 lần thì chết |
| L6 | Đá lăn, tàn quân: trúng −1 máu, né/hạ được; nghỉ chân hồi 1 máu |
| L7 | Thăng chức: panel 1 ở cuối chunk 4, panel 2 cuối chunk 8, mỗi panel 1 lần, đúng nguyên văn; huy hiệu đổi bậc 1 → 2 sau khi đóng panel; ẩn trước bậc 1 |
| L8 | Cảnh cuối: Lê Hoàn `victory`, panel bậc 3, huy hiệu bậc 3, qua đích → "Sang Màn 2"; thiếu sách bị giữ trước đích |
| L9 | 4 câu hỏi không trùng, trong pool màn 1; 5 sách đủ mới qua |
| L10 | Thẻ trang chủ khoá tới khi qua chương 8, mở thì vào `/gameplay/levels/le-hoan` |
| L11 | Chơi hết màn cả **nam và nữ** bằng mô phỏng. `?layout=engine` (lính thủy + sói thay rắn), `?viewer=1`, màn 2–3 khung vẫn chạy. Chương 1–8 nạp không lỗi |
| L12 | Người dùng chơi tay ít nhất 1 lần, ghi thời gian |
| L13 | `pytest tests` PASS; `/verify-ui` desktop + điện thoại ngang (huy hiệu không che máu/ô Lướt, không tràn) |

## 8. CÂU HỎI CẦN CHỐT

| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q1 | Cảnh cuối diễn thế nào? | **Kịch bản cố định** (mục 3.2): Lê Hoàn đứng trước đích, người chơi tới thì Lê Hoàn giơ đao + panel bậc 3, đóng panel rồi tự đi qua đích. Phương án khác: không cảnh, panel bậc 3 hiện trong panel qua màn |
| Q2 | Lê Hoàn có chạy theo / dẫn suốt màn không? | **Không**: chỉ dẫn đầu màn (`guide`) và chờ ở cuối màn; bậc 1–2 chỉ là panel. Chạy suốt màn cần thêm code bám theo, không đáng ở màn 1 |
| Q3 | Sói có bắt buộc hạ không? | **Không**: lướt/nhảy né được, hạ thì +điểm như hổ chương 5 |
| Q4 | Huy hiệu đặt đâu trên HUD? | **Cạnh ô Lướt** (cùng hàng ô kỹ năng, góc trên-trái), 32 px. Phương án khác: góc trên-phải (chỗ ô boss — trống ở màn 1) |
| Q5 | Bố cục cố định hay xáo nhóm? | **Cố định**, vì các cơ chế cần dạy theo thứ tự (sói → gió → cung thủ → đá lăn → tàn quân) |

## 9. GATE
1. Không sửa `js/engine/` và file chương 1–8; số mới ghi `DESIGN_BASELINE`.
2. Test L1–L13 có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
3. Report `/task-report`; chỉ commit khi người dùng yêu cầu. Sau đó: `LH_ART_02` + LH-L2.
