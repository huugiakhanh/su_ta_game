# SỬ TA — CHƯƠNG 8: ĐINH BỘ LĨNH
# TASK CARD: DBL-L1 — MÀN 1 "CỜ LAU HOA LƯ" (BỐ CỤC THẬT)

TASK_ID: DBL-L1 • Version 1.0 • 14/11/2026 • Q1–Q4 chốt theo đề xuất, duyệt 14/11/2026 • Xong 14/11 (người dùng chơi thử ổn); report [REPORT_DBL-L1.md](REPORT_DBL-L1.md)
Task card tổng: [SUTA_DBL_TASK_00.md](SUTA_DBL_TASK_00.md) (§0, §3.1, §5.1) • Asset: `DBL_ART_01` (Gate A1 + A2 duyệt 14/11/2026, đã chép sang bản chạy `images/dinh-bo-linh/`, status `IN_GAME`)
Mẫu: màn 1 Ngô Quyền ([SUTA_NQ_TASK_L1_01.md](SUTA_NQ_TASK_L1_01.md), `js/levels/ngo-quyen/level1.js`, `render-extras.js`) • Cơ chế: DBL-ENGINE E1–E5 ([report](REPORT_DBL-ENGINE.md))
Rule: `dinh-bo-linh-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`

---

## 0. MỤC TIÊU

Thay khung 6 chunk bằng màn 1 thật:
- **12 chunk**, 3 vùng cảnh: bãi chăn trâu → núi đá vôi và hang Hoa Lư → đồi trạm canh sách Bông.
- **Đinh Bộ Lĩnh lúc nhỏ dẫn màn**. Màn có trẻ chăn trâu ném bùn (đỡ bằng khiên lá để thu phục), trâu mộng (thuần bằng cưỡi), rắn hang, đá lăn, thân cây trôi, heo rừng, lính tuần sách Bông, cung thủ trên đài canh.
- **Cuối màn rượt đuổi**: người chú đuổi tới cầu Đàm Gia, cầu gãy, rồng vàng hiện lên (dòng chú "Tương truyền").
- 5 Quyển Sách Tinh Hoa, 4 bia câu hỏi, 1 điểm nghỉ chân.
- Chuyển chương 8 sang **asset riêng** `images/dinh-bo-linh/`. Mở thẻ chương 8 trên trang chủ (`data-unlock-after="7"`).

**Không làm:** màn 2–3 (chỉ đổi asset tạm để chạy được, mục 1.1), nhạc riêng, cờ lau/đồn. **Không sửa engine** (mục 1.2).

## 1. ASSET

### 1.1 Chép / trỏ
- **Đã chép** (lúc soát Gate A2): 15 ID `DBL_ART_01` + `EN_PH_BUFFALO` (3 strip chương 6 + `buck`) vào `images/dinh-bo-linh/sprites-32bit/manifest_dbl.json`; 5 ID map vào `maps-32bit/maps_dbl.json`.
- `config.js`: `SPRITE_ROOT`/`MAP_ROOT` trỏ `images/dinh-bo-linh/`; bỏ mọi tham chiếu `images/ngo-quyen/`.
- **Chép thêm cùng ID** (sprite không mượn được) từ bản chạy chương 7: `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT` (tên cung thủ). Màn 2 cần đống cờ + mốc cắm cho layout thử `?layout=engine`: chép tạm `OB_NQ_STAKE_PILE`, `OB_NQ_STAKE_SPOT` (PLACEHOLDER tới `DBL_ART_02`).
- `BORROWED_MAPS` thêm: `PROP_TQP_REED_COVER` (bụi lau, chương 4), `PROP_MHD_CAVE_MOUTH` (miệng hang, chương 5), `PROP_LND_RIVER_WATER` (nước, chương 3). Đồi xa đổi sang `BG_DBL_FAR_HOA_LU` (đáy y 230).
- Màn 2–3 khung vẫn chạy: lính tạm đổi sang `EN_DBL_SB_SPEARMAN`, nền giữa tạm `BG_DBL_MID_SACH_BONG` / `BG_DBL_MID_HERDING_FIELD` (PLACEHOLDER tới DBL-L2/L3).
- Layout thử `?layout=engine` đổi hộp tạm sang asset thật (trẻ, trâu, khiên, bùn, thân cây, lính tuần, người chú).
- Thêm `PORTRAITS`: `PORTRAIT_DINH_BO_LINH_YOUNG`, `PORTRAIT_DBL_UNCLE`.

### 1.2 Engine
Không sửa `js/engine/`. Cảnh cầu gãy + rồng do chương vẽ (`hooks.draw`, `hooks.onChaseEnd`), như ụ thành chương 7. Cần gì thêm thì **dừng và báo**.

### 1.3 Hitbox (DESIGN_BASELINE, số đo từ report Codex; đo lại bằng F2)

| Thực thể | Asset | Khai báo |
|---|---|---|
| Đinh Bộ Lĩnh nhỏ | `NPC_DINH_BO_LINH_YOUNG` + chân dung | `guide` chunk 1; hiện lại lúc rượt đuổi, chạy trước người chơi (`run`) |
| Trẻ chăn trâu | `EN_DBL_HERD_KID` + `PJ_DBL_MUD`, `FX_DBL_MUD_SPLAT` | `thrower` 16×28, `unhittable`, `contact: false`, `convert.blocks` 3; điểm nhả bùn (+11; −24) từ pivot. Chịu phục: `convert` rồi `cheer` tại chỗ |
| Khiên lá | `ITEM_DBL_LEAF_SHIELD`, `FX_DBL_LEAF_SHIELD` | `GEAR.shield` 12×16; khiên trên tay vẽ bằng FX (ô 16×24) thay bầu dục dự phòng |
| Trâu mộng | `EN_PH_BUFFALO` (`charge`/`ride`/`buck`) | `roller` 48×30 như layout thử; `buck` phát lúc báo hất |
| Rắn hang | `EN_DBL_CAVE_SNAKE` | `lurker` trên đất cạnh miệng hang: `warn` → `attack` (hit 3, vươn 44) → `dive`; hp 1, chém được lúc đớp |
| Đá lăn | `OB_BOULDER` | `roller` (số chương 7) |
| Thân cây trôi | `OB_DBL_FLOAT_LOG` | `log` 64×16, mặt gỗ ở 4 logic từ đỉnh ô → chỉnh `LOG_FLOAT` |
| Heo rừng | `EN_DBL_BOAR` | `roller` 52×24 lao từ phải, hp 2 (`run`, `hurt`, `death`): nhảy/lướt né hoặc chém |
| Lính tuần sách Bông | `EN_DBL_SB_SPEARMAN` | `guard` 22×34, `vision` 150/24, `turnDelay` 0,6, `backstab` 2; tầm đâm theo mũi giáo (+43,5 từ pivot) |
| Cung thủ trên đài | `EN_DBL_SB_ARCHER` + `PJ_CROSSBOW_BOLT`, đài `PROP_DBL_WATCH_PLATFORM` | như cung thủ ụ thành chương 7: đài chỉ vẽ, sàn cao 56; `thrower aim`, hp 1, bắn mỗi 2,2 s tầm 240 |
| Người chú | `NPC_DBL_UNCLE` + chân dung | kẻ đuổi `run`; khựng `stagger`; cuối màn `fear` |
| Cầu + rồng | `PROP_DBL_DAM_GIA_BRIDGE` (`intact`/`broken`), `FX_DBL_GOLDEN_DRAGON` | chương vẽ; mục 3.3 |

## 2. BỐ CỤC (DESIGN_BASELINE)

| Chunk | Vùng (lớp giữa) | Bài học cố định | Sách / bia |
|---|---|---|---|
| 1 | bãi chăn trâu (`BG_DBL_MID_HERDING_FIELD`) | Đinh Bộ Lĩnh dẫn màn; **khiên lá** nằm trên đường; **trẻ 1** ném bùn | bia 1 |
| 2 | bãi chăn trâu | **trâu mộng** lao tới: nhảy lên lưng thuần rồi cưỡi | sách |
| 3 | bãi chăn trâu | **trẻ 2 + trẻ 3** đứng hai bên (phải đỡ hai phía) | |
| 4 | núi đá vôi Hoa Lư (`BG_DBL_MID_HOA_LU_KARST`) | **rắn hang** ở miệng hang 1 | bia 2 |
| 5 | núi đá vôi | **đá lăn** + rắn hang 2 | sách |
| 6 | núi đá vôi | **dòng nước xiết** (khe 384 px) + 3 thân cây trôi | |
| 7 | núi đá vôi | nghỉ chân đầu chunk; **heo rừng** lao tới | sách; bia 3 |
| 8 | núi đá vôi | heo rừng 2 + đá lăn | |
| 9 | đồi sách Bông (`BG_DBL_MID_SACH_BONG`) | **2 lính tuần** + 2 bụi lau: núp, đánh úp sau lưng | |
| 10 | đồi sách Bông | **đài canh + cung thủ**, 1 lính tuần dưới chân đài | sách do cung thủ giữ; bia 4 |
| 11 | đồi sách Bông | đài canh 2 + 1 lính tuần; cuối chunk: người chú lên tiếng, **bắt đầu đuổi** | |
| 12 | đồi sách Bông | **rượt đuổi** tới cầu Đàm Gia (lạch nước cuối chunk) → cầu gãy, rồng vàng → đích | |

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Trẻ chăn trâu (chunk 1, 3)
Khiên đặt trước trẻ 1, kèm câu nhắc `shieldPicked`. Chém trẻ thì hiện `unhittableHint`. Trẻ chịu phục: thoại §5.1 "Phục rồi! Cho bọn ta theo cờ lau với!" (lần đầu), `convert` rồi `cheer` tại chỗ, không chặn đường.

### 3.2 Trâu mộng (chunk 2)
Như layout thử. Câu nhắc `tameHint`. Thuần xong cưỡi theo luật chương 6 (chạy thẳng, hết thời gian thì xuống). Xem **Q3**.

### 3.3 Rượt đuổi + cầu Đàm Gia (chunk 11–12)
1. Cuối chunk 11: người chú lên tiếng (thoại §5.1, chân dung người chú, dòng chú "Tương truyền"). Đóng thoại thì bắt đầu đuổi (`LEVEL.chase`: tốc độ 105, cách 200, bị bắt −1 máu, lùi 96).
2. Đinh Bộ Lĩnh hiện trước người chơi, chạy về phía cầu.
3. Người chơi tới đầu cầu (`endX`) thì `onChaseEnd`: cầu đổi sang `broken`, Bộ Lĩnh rơi xuống lạch, đôi rồng vàng `appear` → `loop` trên lạch, người chú `fear`. Hiện thoại rồng vàng §5.1 (dòng chú "Tương truyền").
4. Đóng thoại thì rồng `vanish`, người chơi qua đích (ngay sau đầu cầu, phía bờ gần) → panel qua màn.

Xem **Q1, Q2**.

### 3.4 Câu hướng dẫn (1 lần mỗi câu, theo x)

| Khi | Câu (kỹ thuật, chốt nguyên văn trong report) |
|---|---|
| Nhặt khiên | `shieldPicked` (đã có) |
| Tới trâu | `tameHint` (đã có) |
| Tới hang 1 | "Rắn độc trong hang! Thấy rắn ngóc đầu thì lùi lại hoặc chém." |
| Tới dòng nước | "Nước xiết! Nhảy lên thân cây trôi để qua." |
| Tới heo rừng | "Heo rừng lao tới! Nhảy hoặc lướt để né." |
| Tới lính tuần | "Lính tuần chỉ nhìn phía trước. Núp bụi lau, đánh từ sau lưng." |
| Tới đài canh | "Cung thủ trên đài canh! Nhảy lên chém hoặc chạy nhanh qua." |

## 4. NỘI DUNG CHỮ (nguyên văn DBL-00 §5.1, đã duyệt)
- Đinh Bộ Lĩnh dẫn màn (`STORY_DBL_INTRO`): 2 câu §5.1.
- Trẻ chịu phục, người chú, rồng vàng: §5.1. Câu kỹ thuật ở 3.4.

## 5. TRANG CHỦ
Thẻ dòng thời gian Năm 968 + thẻ chọn tướng: `data-unlock-after="7"`, `data-route` (như NQ-L1).

## 6. FILE

| Loại | File |
|---|---|
| Sửa | `js/levels/dinh-bo-linh/{config,level1,level2,level3,chapter,dialogue-data}.js` |
| Tạo | `js/levels/dinh-bo-linh/render-extras.js` (đài canh, miệng hang, cầu, rồng, người chú cuối màn) |
| Chép | `images/dinh-bo-linh/sprites-32bit/`: `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT`, `OB_NQ_STAKE_PILE`, `OB_NQ_STAKE_SPOT` (mục + ảnh) |
| Sửa | `templates/components/home/{timeline,chapter}.html` |
| Sửa tài liệu | `.claude/rules/{dinh-bo-linh-gameplay,assets-32bit}.md`, `docs/SUTA_DBL_TASK_00.md` §2, `docs/REPORT_DBL-L1.md` (mới); đã xoá `CODEX_PROMPT_DBL_ART_01.md` (kết quả soát ghi vào report) |
| Chỉ đọc | `js/levels/ngo-quyen/*` (mẫu, không import), `js/engine/*` |

## 7. TEST

| # | Test |
|---|---|
| L1 | Màn dài 9216 px, 3 vùng đúng chunk; console sạch (trừ 401 khách); không request nào tới `images/ngo-quyen/`; không ảnh nào vẽ hộp tạm |
| L2 | Đinh Bộ Lĩnh ở chunk 1, 2 câu nguyên văn (đối chiếu bằng script), chân dung hiện |
| L3 | Khiên: có khiên đứng yên đỡ được bùn, trẻ chịu phục sau 3 lần đỡ, thoại 1 lần; chém trẻ không mất máu trẻ; trẻ 3 hướng ngược đỡ được khi quay mặt |
| L4 | Trâu: thuần được (đo thời gian), bị hất không mất máu; cưỡi chạy thẳng rồi xuống; né qua được không thuần |
| L5 | Rắn: báo rồi đớp −1 máu; chém lúc đớp thì chết; ẩn thì không chém được |
| L6 | Thân cây: qua được khe 384 px; rơi −1 máu, về chỗ đứng vững; khe không qua được bằng nhảy + lướt |
| L7 | Heo rừng, đá lăn: trúng −1 máu; nhảy/lướt né được; heo chém 2 lần thì chết |
| L8 | Lính tuần: núp bụi lau không bị thấy; sau lưng ×2; cung thủ hạ được bằng nhảy chém, rơi sách |
| L9 | Rượt đuổi: thoại người chú 1 lần; bị bắt −1 máu; tới cầu: cầu gãy, rồng, thoại rồng 1 lần, qua màn; thiếu sách theo **Q2** |
| L10 | 4 câu không trùng; nghỉ chân hồi 1 máu; thẻ trang chủ khoá tới khi qua chương 7 |
| L11 | Chơi hết màn cả **nam và nữ** bằng mô phỏng; `?layout=engine` (asset thật), `?viewer=1`, màn 2–3 khung vẫn chạy; chương 1–7 khói 900 frame không lỗi |
| L12 | Người dùng chơi tay ít nhất 1 lần, ghi thời gian; xem lại cỡ rồng vàng (điểm còn mở ở Gate A2) |
| L13 | `pytest tests` PASS; `/verify-ui` desktop + điện thoại ngang |

## 8. CÂU HỎI CẦN CHỐT

| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q1 | Cảnh cầu gãy diễn thế nào? | **Kịch bản cố định**: người chơi dừng ở đầu cầu bờ gần; Bộ Lĩnh (chạy trước) rơi xuống lạch, rồng hiện trên lạch, người chú sợ lùi; đóng thoại thì qua màn. Không cho người chơi đi trên cầu (không cần engine mới). Phương án khác: cầu là bục đi được, gãy dưới chân người chơi |
| Q2 | Thiếu sách khi tới đoạn đuổi (không quay lại được vì camera không lùi)? | **Chặn ở đầu đoạn đuổi** (cuối chunk 11) kèm `itemsMissing`; mọi sách và bia đặt trước đó. Phương án khác: cho đuổi, tới cầu mới báo thiếu (người chơi kẹt) |
| Q3 | Trâu bắt buộc thuần? | **Không bắt buộc**: né qua được; thuần xong cưỡi băng qua chunk 2–3 nhanh hơn và được +điểm. Phương án khác: bắt buộc (cần chướng ngại chỉ trâu húc đổ, chưa có asset) |
| Q4 | Bố cục cố định, không xáo nhóm như chương 7? | **Cố định**, vì 8 cơ chế mới cần dạy theo thứ tự; chương 7 xáo vì lặp lại lính + gió |

## 9. GATE
1. Không sửa `js/engine/` và file chương 1–7; số mới ghi `DESIGN_BASELINE`.
2. Test L1–L13 có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
3. Report `/task-report`; chỉ commit khi người dùng yêu cầu. Sau đó: `DBL_ART_02` + DBL-L2.
