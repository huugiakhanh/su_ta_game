# CODEX PROMPT — TERRAIN_ART_01 · SỬA GATE A

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_01.md](CODEX_PROMPT_TERRAIN_ART_01.md)

> Mọi luật của prompt gốc giữ nguyên, trừ chỗ file này ghi đè. Giữ ID, cỡ, tên file, neo, `edge_x`, bảng màu `palette_terrain_32.png`. Toạ độ "ảnh" là pixel PNG, "logic" = ảnh / 4.

## 0. KẾT QUẢ SOÁT

Cỡ, alpha, bảng màu, độ lấn mép, số ô: đạt cả 14. Lỗi đều là lỗi nhìn thấy: **vết cắt thẳng do ghép mảnh** và chỗ nối với cảnh.

| Asset | Kết quả |
|---|---|
| `PROP_PIT_BACK`, `PROP_PIT_ROCKS`, `PROP_RIVER_REEDS`, `PROP_RIVER_LOTUS` | `PASS`, **không sửa, khoá byte** |
| `PROP_PIT_FLOOR`, `PROP_LND_RIVER_WATER`, `PROP_RIVER_BACK_MID` | `NORMALIZE` |
| `PROP_PIT_EDGE_LEFT/RIGHT`, `TILESET_GROUND_DEEP`, `PROP_RIVER_BACK_LEFT/RIGHT`, `PROP_RIVER_BANK_LEFT/RIGHT` | `NEED_REDRAW` |

## 1. NORMALIZE

- **`PROP_PIT_FLOOR`**: tại chỗ nối lặp có khuyết chữ nhật: viên đá ở đầu ảnh bị cắt đứng tại cột 0–1, hàng ảnh ~23–37. Vẽ viên đá trọn vẹn qua chỗ nối lặp.
- **`PROP_LND_RIVER_WATER`**, cả 4 ô: (a) vệt cắt đứng quanh cột ảnh 20–26, hàng ~145–156; (b) dải sáng ở hàng ảnh 24–28 đổi màu đột ngột tại cột ~39 thành khối chữ nhật. Xoá cả hai, vẫn giữ mặt nước ở hàng 24.
- **`PROP_RIVER_BACK_MID`** (ghi đè mục 4.2): bờ bên kia đang quá cao, lơ lửng trước chân núi. Hạ xuống: **hàng logic 0–13 trong suốt, bờ xa ở hàng 14–22, mặt nước từ hàng 23 (y 215) trở xuống**. Dải cỏ bờ xa đang bị kéo nhoè ngang ở giữa ảnh: vẽ lại có bụi, đá rõ nét. Phối cảnh nước nén lại cho vừa phần còn lại.

## 2. NEED_REDRAW

### 2.1 `PROP_PIT_EDGE_LEFT`, `PROP_PIT_EDGE_RIGHT`
- Thành hố bị cắt ngang thành hai khúc lệch nhau: mép trái ở hàng ảnh ~75, mép phải ở hàng ~79 (có đường thẳng dài 38 px). Rễ cây cụt đúng tại đó. Vẽ **một vách liền** từ cỏ xuống đáy.
- Viền ngoài và viền trong đang răng cưa đều theo từng hàng (dấu vết dịch hàng pixel): đổi thành viền đá, đất tự nhiên.
- Mép phải có các mảng vàng chanh (màu cỏ) trên đá: đổi sang nâu sáng của đất.
- Hai khúc rễ rủ phải liền nét, không thành khung rỗng.

### 2.2 `TILESET_GROUND_DEEP`
Mỗi tile đang là một **ô vuông tối có viền sáng**, xếp cạnh nhau thành hàng ô gạch, đúng lỗi mà bộ này sinh ra để xoá.
- Không viền, không tối góc trong từng tile. Tông nền chạy đều qua mọi cạnh tile.
- 4 tile cùng hàng có **cùng độ sáng trung bình** (lệch ≤ 3 trên thang 255), chỉ khác vị trí sỏi đá. `deep-2` tối hơn `deep-1` một bậc, chuyển bằng mảng lởm chởm, không thành đường ngang thẳng.
- Kiểm: ghép 30×2 tile ngẫu nhiên ở ×1, không đếm được ô.

### 2.3 `PROP_RIVER_BACK_LEFT`, `PROP_RIVER_BACK_RIGHT` (ghi đè mục 4.2)
Sông rộng bất kỳ nên ba mảnh nước cắt cạnh nhau luôn lộ đường nối đứng (đo được 14,5 so với 2,5 trong lòng ảnh). Đổi cách ghép: game lặp `PROP_RIVER_BACK_MID` suốt bề rộng sông, hai mảnh này **đè lên trên**.
- **Chỉ vẽ bờ**: đất, đá, cỏ, lau và viền bọt sát đá. **Phần nước trong suốt.** Không vẽ bờ bên kia.
- Hàng logic 0–13 trong suốt, bờ bắt đầu ở hàng 14–16, khớp bờ xa của `MID`.
- Mọi hàng từ 16 xuống 63: đục liền ít nhất từ cột cách `edge_x` 4 px phía đất tới 2 px phía nước, để che mép cắt của `MID`.
- Bờ uốn cong: ở gần (dưới) lấn ra sông 4–10 px, lên xa lấn dần tới 20–28 px, tạo cảm giác sông hẹp dần về xa như ảnh tham khảo.
- Phía đất: tan vào đồng cỏ bằng khóm cỏ, đá rời so le. Bản cũ là một đường chéo thẳng từ trên xuống dưới, nhìn như miếng dán.

### 2.4 `PROP_RIVER_BANK_LEFT`, `PROP_RIVER_BANK_RIGHT`
- Phần dưới của nửa **phía đất** (từ hàng ảnh ~105) đang là nước xanh, nên nước ăn vào trong lòng đất. Phía đất của `edge_x` chỉ được có **đất, đá, từ trên xuống dưới đáy**, hoà vào tile đất bằng viền lởm chởm.
- Nước, bọt chỉ nằm phía sông của `edge_x`. Sườn đá ngập ngả xanh dần, liền một khối với phần trên.
- Bọt nằm ở **đúng mặt nước, hàng logic 6–9**, không phải ở hàng ~27 như hiện nay.
- Cạnh nghiêng phía sông đang thẳng như cắt kéo: đổi thành đá lởm chởm.
- Phần nước trong ảnh (nếu có) để trong suốt cho nước động lộ ra.

## 3. NỘP LẠI

- Chép bản hiện tại vào `raw/before_fix_a/` trước khi vẽ đè.
- Làm lại đủ mockup Gate A. Thứ tự lớp: nền → `MID` lặp → `LEFT`/`RIGHT` → sen → tile đất → nước trước → bờ trước → lau → nhân vật, thuyền.
- Report thêm: ảnh phóng ×4 từng asset sửa trên nền màu trơn; với mỗi asset ghi "không còn đường cắt thẳng dài quá 12 px ảnh" (trừ cạnh khung).
- Chỉ sửa 10 asset ở mục 1 và 2. Status tối đa `NORMALIZED`. Dừng, chờ duyệt. Chưa làm Gate B, C.
