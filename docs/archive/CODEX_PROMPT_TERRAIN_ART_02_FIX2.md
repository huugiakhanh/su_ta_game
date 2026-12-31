# CODEX PROMPT — TERRAIN_ART_02_FIX2: MÉP HỐ VÀ MẢNG XÁM DƯỚI CỎ

Ngày soạn: 31/12/2026 • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_02_FIX.md](CODEX_PROMPT_TERRAIN_ART_02_FIX.md); chỗ nào khác thì theo file này.

`TILESET_GROUND_SOIL` và cả `TILESET_GROUND_TOP` đã `PASS`: **khoá byte**, cùng mọi asset khác ngoài 4 prop dưới đây. Toạ độ là pixel ảnh, gốc trên trái.

## 1. Việc cần sửa

| Asset | Lỗi | Sửa |
|---|---|---|
| `PROP_PIT_EDGE_LEFT` | Cột 0–47 là dải chuyển màu dọc: một dải cam trơn, một dải nâu trơn, rồi vệt nhoè ngang. Nhìn như tấm ván đặt cạnh hố | Vẽ lại vùng này bằng **chất đất như nền** (cụm vụn, thớ ngang ngắn). Tối dần bằng cách tăng số cụm tối và khe nứt về phía vách, ranh giới các cụm lồi lõm 6–20 px, không theo cột. Không có dải trơn nào rộng quá 6 px |
| `PROP_PIT_EDGE_RIGHT` | Rễ và vách bị cắt theo đường thẳng đứng ở cột 101–103, cạnh đó là các ô vuông tối lặp lại | Vùng sửa mở rộng thành cột 80–127. Cho rễ thuôn hết hoặc chui vào đất, vách chuyển sang đất bằng đường lồi lõm. Bỏ các ô tối |
| `PROP_RIVER_BANK_LEFT/RIGHT` và 2 prop trên | Mảng **xám** ngay dưới cỏ, hàng 7–29, phẳng và cắt ngang ở hàng 17 | Thay màu xám (`#594b3a`, `#574c42`, `#755f48`) ở phía đất bằng đất nâu cam của bờ. Bóng dưới cỏ liền với bóng của `surface` |

- Mảng xám do prompt trước yêu cầu giữ hàng 0–17; **bỏ yêu cầu đó**. Giữ nguyên ngọn cỏ xanh, chỉ sửa phần đất dưới cỏ.
- Bờ sông: chỉ sửa mảng xám dưới cỏ (hàng 7–29), cột 0–140 của bờ trái, 60–191 của bờ phải. Không đụng đá xám ở mép nước. Phần còn lại khoá từng pixel.
- Vách, đá, rễ phía lòng hố (cột 48 trở đi của mép trái, cột 0–79 của mép phải) giữ nguyên, trừ mảng xám dưới cỏ.
- Không tạo chuyển màu bằng nội suy theo cột, không kéo nhoè.

## 2. ACCEPTANCE

1. Hai mép hố ghép lên nền ở cả 8 cột, ảnh ×4: không có đường hay dải dọc nào ngoài chính mép vách.
2. `PIT_EDGE_RIGHT`: chênh trung bình giữa hai cột kề nhau (hàng 20–199) tại cột 96–127 ≤ 8. Bản hiện tại là 16,3 ở cột 101.
3. Không còn pixel ba màu xám trên ở phần đất hàng 4–29 của 4 prop.
4. Chênh màu trung bình ở chỗ giáp vẫn đạt mức của prompt trước (≤ 10 mỗi kênh).
5. Làm lại mockup hố 96, hai hố cách 48, sông 384 (×1, ×4) và ảnh 8 cột vào `preview/art_02_fix2/`; bản trước lưu ở `raw/before_art_02_fix2/`.

Cập nhật `MAP_REPORT_SHARED_32.md`. Không đụng `frontend/`, `tools/`. **Dừng chờ duyệt.**
