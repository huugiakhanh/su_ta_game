# CODEX PROMPT — TERRAIN_ART_01: SỬA GATE B

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_01.md](CODEX_PROMPT_TERRAIN_ART_01.md)

## 1. KẾT QUẢ SOÁT

`PASS`, **khoá từng byte**: `OB_NQ_STAKE_SPOT` (2 trạng thái), `OB_NQ_HIDDEN_STAKE`, `PROP_TQP_SWAMP_WATER`, `PROP_TQP_MUD`, `FX_NQ_SPLASH`, `FX_LCU_RIVER_WAVE`, `FX_NQ_WHIRLPOOL`, và toàn bộ Gate A.

`NORMALIZE`: 3 asset ở mục 2. Lỗi chung: **mép trái/phải bị kéo nhoè ngang** (lặp lại cột mép thành vệt sọc) để khớp chỗ lặp. Số đo chỗ nối đạt nhưng ghép 2 bản cạnh nhau thì thấy rõ. Cấm cách này: chỗ nối phải là hình vẽ thật, vật nằm vắt qua mép thì vẽ tiếp ở mép bên kia.

## 2. SỬA (toạ độ là pixel ảnh ×4)

| Asset | Vị trí | Lỗi | Yêu cầu |
|---|---|---|---|
| `PROP_PH_SPIKE_TRENCH` 256×224 | cột 245–255 và 0–10, hàng 30–116 | khối chữ nhật nâu nhạt, cạnh trên phẳng, cạnh cây chông ở mép trái; bên dưới là sọc ngang | xoá khối và sọc, thay bằng nền tối của hào; vẽ trọn cây chông ở mép, phần vắt qua mép vẽ ở phía bên kia |
| `PROP_NQ_TIDAL_FLAT` 256×224 | cột ~217–255 và 0–21, mọi hàng | bùn, vũng nước và đất bị kéo thành sọc ngang | vẽ bùn, đá cuội, đất có hạt như phần giữa ảnh; vũng nước có bờ tự nhiên hoặc kết thúc trước mép |
| `PROP_NQ_STAKE_FIELD` 256×128 | cột 0–12, hàng 84–97 | đống đá chân cọc sau bị cắt vuông ở mép trái, còn vệt kéo ngang | vẽ trọn đống đá, phần vắt qua mép vẽ ở mép phải; hoặc dời cọc sau vào trong ảnh |

Giữ nguyên cỡ, neo, bảng màu, manifest. Hàng 0 bãi bùn vẫn là mặt đi được, đục hoàn toàn. Mũi chông cao nhất vẫn ở hàng logic 6–10. `PROP_NQ_STAKE_FIELD` giữ nguyên năm cọc trước. Ngoài các vùng trên, hạn chế đổi pixel.

## 3. ACCEPTANCE

1. Với mỗi asset, nộp ảnh **2 bản ghép cạnh nhau, cắt 180 px quanh chỗ nối, phóng ×5**. Không có khối chữ nhật, sọc ngang hay vật bị cắt vuông.
2. Đo thêm: trong 24 cột sát mỗi mép, không có đoạn ngang cùng màu dài quá 12 px ảnh **vượt quá mức thường gặp ở giữa ảnh** (ghi cả hai số).
3. Cỡ, alpha, bảng màu như prompt gốc. SHA-256 các asset đã khoá không đổi.
4. Dựng lại mockup: triều rút, triều ngập, hào chông 64 và 160.

## 4. BÁO CÁO

Ghi vào `assets/maps-32bit/shared/MAP_REPORT_SHARED_32.md`. Chỉ ghi "không còn lỗi" sau khi đã xem ảnh ở mục 3.1. Status tối đa `NORMALIZED`.
