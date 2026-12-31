# CODEX PROMPT — TERRAIN_ART_01 · SỬA GATE A LẦN 2

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [prompt gốc](CODEX_PROMPT_TERRAIN_ART_01.md) và [FIX_A](CODEX_PROMPT_TERRAIN_ART_01_FIX_A.md)

Lần 2: 11 asset `PASS`, **khoá byte**. Chỉ sửa 3 asset dưới đây. Giữ ID, cỡ, tên file, neo, `edge_x`, bảng màu.

## 1. `PROP_RIVER_BANK_LEFT`, `PROP_RIVER_BANK_RIGHT`

- Còn **đường cắt đứng thẳng** đúng cột `edge_x` (cột ảnh 128 / 64) từ hàng ~70 xuống đáy (đo được dài 154 / 151 px): bên trái là đất nâu, bên phải đổi phắt sang xám xanh. Report lần trước ghi không còn đường cắt là chưa đúng.
- Đất, đá phải **liền một khối** qua cột `edge_x`: viên đá nằm vắt qua cột này. Ngả tối, ngả xanh theo **khoảng cách tới mép nước và độ sâu**, ranh giới lởm chởm rộng 6–10 px logic. Phía đất cách `edge_x` quá 6 px vẫn là màu đất, không ngả xanh.
- Cạnh ngoài phía sông: thêm 3–4 viên đá nhô lõm, không để một đường xiên đều.
- Bọt: hiện chỉ có một đốm nhỏ. Vẽ viền bọt mảnh ôm chân đá ở hàng logic 6–9, dài 4–8 px logic.

## 2. `PROP_LND_RIVER_WATER` (4 ô)

- Lần sửa trước xoá khối sáng nhưng **mất luôn đường mặt nước**, nên nước trước và mặt sông phía sau dính thành một mảng, khó biết mực nước ở đâu.
- Vẽ lại gợn bọt ở hàng logic 6–8 theo mục 4.1 prompt gốc: đường sáng mảnh, đứt đoạn, nhấp nhô ≤ 1 px logic, chạy suốt chiều ngang và nối lặp liền. Không có khối chữ nhật.
- Dưới hàng logic 9 giữ nguyên.

## 3. NỘP LẠI

Chép bản hiện tại vào `raw/before_fix_a2/`. Dựng lại mockup sông 112, 384, 576, hai sông cách 64 và GIF nước. Report ghi số đo đoạn đổi màu thẳng đứng dài nhất tại cột `edge_x` của hai bờ, **phải ≤ 16 px ảnh**. Dừng, chờ duyệt. Chưa làm Gate B, C.
