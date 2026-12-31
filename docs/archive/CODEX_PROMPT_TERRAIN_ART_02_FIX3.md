# CODEX PROMPT — TERRAIN_ART_02_FIX3: PHẦN GIÁP NỀN CỦA MÉP HỐ PHẢI

Ngày soạn: 31/12/2026 • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_02_FIX2.md](CODEX_PROMPT_TERRAIN_ART_02_FIX2.md).

Chỉ sửa **`PROP_PIT_EDGE_RIGHT`**. Khoá byte mọi asset khác. `PROP_PIT_EDGE_LEFT` vừa nộp đã đạt: dùng làm mẫu cho cách đất nền chuyển sang vách.

## Lỗi (pixel ảnh, gốc trên trái)

- Cột khoảng 95–117 là dải loang nhạt pha màu be `#725636`, không có thớ ngang và khe tối như đất nền. Ở ×1 vẫn thấy một dải sáng dọc cạnh vách.
- Viên đá hàng 60–85 bị cắt thẳng đứng ở cột 95.

## Sửa

- Cột 95–127: dùng chất đất của `TILESET_GROUND_SOIL` (thớ ngang ngắn, khe `#5f4225`, cụm sáng `#926626`), **không dùng `#725636`**. Mật độ khe tối gần bằng đất nền.
- Vách sáng bên trái chuyển sang đất nền bằng các cụm lồi lõm 6–20 px, không theo cột.
- Viên đá vẽ trọn, có mép phải và bóng; được vẽ lại trong vùng cột 72–112, hàng 52–96.
- Ngoài các vùng trên giữ nguyên từng pixel.

## Acceptance

1. Ghép ở cả 8 cột, ×1 và ×4: không thấy dải dọc sáng hay tối cạnh vách.
2. Cột 96–119, hàng 20–207: tỉ lệ `#5f4225` + `#503720` từ 30% đến 50% (đất nền 43%); `#725636` bằng 0.
3. Mockup hố 96 và hai hố cách 48 vào `preview/art_02_fix3/`, bản trước vào `raw/before_art_02_fix3/`.

Cập nhật `MAP_REPORT_SHARED_32.md`. Không đụng `frontend/`, `tools/`. **Dừng chờ duyệt.**
