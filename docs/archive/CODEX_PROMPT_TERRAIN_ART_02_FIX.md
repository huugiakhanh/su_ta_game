# CODEX PROMPT — TERRAIN_ART_02_FIX: SỬA TÔNG MÀU NỀN ĐẤT

Ngày soạn: 31/12/2026 • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_02.md](CODEX_PROMPT_TERRAIN_ART_02.md); chỗ nào khác thì theo file này.

## 0. LỖI CHÍNH

Đất nền ngả **đỏ xám**, còn bờ sông và mép hố phải là **nâu cam**, nên hai bên vẫn lộ thành dải dọc. Prompt trước chỉ cho số độ sáng, chưa cho màu.

| | RGB trung bình | Độ no màu |
|---|---|---|
| `TILESET_GROUND_SOIL` vừa nộp | 101, 75, 51 | 0,49 |
| Lõi bờ sông (chuẩn) | 117, 81, 42 | 0,64 |
| Lõi mép hố phải | 128, 87, 43 | 0,66 |

## 1. DANH SÁCH

| Asset | Kết quả soát | Việc |
|---|---|---|
| `TILESET_GROUND_SOIL` | `NEED_REDRAW` | mục 2 |
| `PROP_RIVER_BANK_LEFT/RIGHT`, `PROP_PIT_EDGE_LEFT/RIGHT` | `NORMALIZE` | mục 3 |
| `TILESET_GROUND_TOP` hàng 1 (góc, sườn) | `NORMALIZE` | mục 4 |
| `TILESET_GROUND_TOP` hàng 0 (8 tile `surface`) | `PASS` | **khoá từng pixel** |

Khoá byte mọi asset khác.

## 2. `TILESET_GROUND_SOIL`

- Dùng đúng các màu chính của bờ sông: `#855525`, `#5f4225`, `#926626`, `#503720`, `#a3753e`, thêm ít `#432d21` cho khe tối. **Không dùng** `#594b3a`, `#62402a`, `#725636`, `#755f48` (tổng 91% ảnh vừa nộp, là nguồn gốc màu đỏ xám và vệt loang như vải rằn ri).
- RGB trung bình cả tấm: 117±6, 81±5, 42±5. Mỗi ô 16×16 lệch trung bình tấm ≤ 8 mỗi kênh. Hai số này **thay** khoảng sáng 74–86 ở prompt trước.
- Chất đất như lõi bờ sông: cụm đất vụn nhỏ, thớ ngang ngắn, khe tối mảnh; không phải mảng loang dài. Tương phản nhẹ hơn bờ sông một chút để nền không rối.
- Đá: tối đa 4 viên, cỡ và độ sáng khác nhau, không viên nào sáng hơn `#a3753e`. Ảnh vừa nộp có các viên vàng giống nhau, đếm được chu kỳ 128 px.
- Giữ cỡ, JSON, lặp hai chiều; không kéo nhoè mép.

## 3. Bốn prop

- **Bắt đầu lại từ bản `raw/before_art_02/`**, không sửa tiếp trên bản vừa nộp: đất ở bản đó vốn đã đúng tông (cột ảnh 16–79 của bờ trái khoảng 107–116, 73–79, 37–41).
- Dải cỏ (hàng 0–17) giữ như bản vừa nộp.
- `RIVER_BANK_*`, `PIT_EDGE_RIGHT`: chỉ xử lý khoảng 24 cột ảnh ngoài cùng phía nền, cho đất tan vào nền bằng cụm sỏi, thớ đất dài ngắn khác nhau và pixel rời. **Không dùng mép răng cưa đều** như bản vừa nộp.
- `PIT_EDGE_LEFT`: chuyển từ nền nâu cam sang vách tối trải trên cột 0–47, không có dải xám.
- **Không chép đá, rễ của tấm nền vào prop**: hiện khi ghép bị hai viên đá, hai cụm rễ giống nhau nằm cạnh nhau bên bờ phải.
- Vẫn trong vùng được sửa ở mục 2.3 prompt trước.

## 4. `TILESET_GROUND_TOP` hàng 1

- `wall-*`: hiện là dải màu phẳng, cạnh trong thẳng đứng như thanh gỗ. Vẽ thành sườn đất: cạnh trong lồi lõm 2–5 px logic, có sỏi và khe, lặp dọc được. Cột ngoài cùng vẫn đục kín.
- `corner-*`, `inner-*`: đổi theo tông mới, nối liền với `wall-*` và `surface`.

## 5. ACCEPTANCE

1. Các số màu ở mục 2.
2. Ghép từng prop lên nền ở cả 8 cột: RGB trung bình của dải 32 px ảnh ngay trong và ngay ngoài chỗ giáp lệch ≤ 10 mỗi kênh (`PIT_EDGE_LEFT` chỉ xét 16 cột ngoài cùng).
3. Nhìn mockup sông 384 px và hố 96 px ở ×1: không nhận ra prop bắt đầu từ cột nào.
4. Làm lại toàn bộ mockup mục 3 của prompt trước vào `preview/art_02_fix/`; bản vừa nộp lưu ở `raw/before_art_02_fix/`.
5. Hàng 0 của `TILESET_GROUND_TOP` và mọi asset khoá không đổi.

Cập nhật `MAP_REPORT_SHARED_32.md`. Không đụng `frontend/`, `tools/`. **Dừng chờ duyệt.**
