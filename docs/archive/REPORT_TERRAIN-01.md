# REPORT TERRAIN-01 — Hố và sông mới cho mọi chương

Task card: [SUTA_TERRAIN_TASK_01.md](SUTA_TERRAIN_TASK_01.md) • Prompt Codex: [Gate A–C](CODEX_PROMPT_TERRAIN_ART_01.md), sửa [A](CODEX_PROMPT_TERRAIN_ART_01_FIX_A.md), [A2](CODEX_PROMPT_TERRAIN_ART_01_FIX_A2.md), [B](CODEX_PROMPT_TERRAIN_ART_01_FIX_B.md), [C](CODEX_PROMPT_TERRAIN_ART_01_FIX_C.md)

## Quyết định người dùng chốt

- Dời khung hình lên 30 px để có 52 px dưới mặt đất; nhân vật giữ nguyên cỡ.
- Nước xanh ngọc ở mọi sông, kể cả sông Hồng; đầm Dạ Trạch giữ xanh rêu.
- **Bỏ mặt sông lùi về xa** sau khi chơi thử: chỉ giữ phần nước dưới mặt đất. Không làm lại.
- Hạ mặt trăng `BG_TQP_SKY_NIGHT` để không bị cắt.
- Đã chơi thử bản ghép mọi chương và duyệt.

## Đã làm

- Engine: `VIEW_TOP` 30 / `VIEW_BOTTOM` 300; `shared-terrain.js` (bộ mặc định mọi chương), `render/hole-props.js`, đất sâu, prop động `drawPropCell`, `zone.farWater`.
- Asset: Gate A 8 ID vào `images/shared/maps-32bit/` cùng nước mới ở `ly-nam-de`; Gate B 10 ID; Gate C 8 ảnh nền.
- Chương: bỏ `waterDeep` nâu; Ngô Quyền sửa `drawMudBed`, khai báo `farWater`; Lý Công Uẩn 3 vẽ nước động quanh thuyền rồng.
- Thay đổi hành vi nhỏ: đạn rơi xuống hố hoặc sông bay thêm 30 px rồi mới biến mất.

## Kết quả kiểm tra

| Mục | Kết quả |
|---|---|
| `pytest tests` | PASS — 206 đạt, 1 bỏ qua |
| Hồi quy vật lý 48 lượt, so với bản ngay trước khi ghép | PASS — trùng 48/48, không lỗi JS |
| Xem hình các màn có hố, sông, triều, hào, sình | PASS |
| Người dùng chơi thử | PASS |
| Điện thoại thật | CHƯA CHẠY |
| Tốc độ vẽ sau khi ghép mọi chương | CHƯA CHẠY (Lý Công Uẩn 1 trước đó: 0,19 ms/khung ở 844×390) |

## Vấn đề asset, còn mở

- `BG_NQ_MID_OUR_DOCK` — `NORMALIZE` nhẹ: đốm xanh lẹm vào 2 cọc cầu và mũi 3 thuyền.
- `PROP_RIVER_BACK_*`, `PROP_RIVER_LOTUS`, `PROP_RIVER_REEDS` chỉ còn ở nguồn, không dùng.
- Lý Nam Đế và Triệu Việt Vương giữ mặt nước ngang mép đất (`waterLift` 6), cao hơn chương khác 8 px.
