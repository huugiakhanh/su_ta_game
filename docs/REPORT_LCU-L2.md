# REPORT LCU-L2 — màn 2 "Thuận lòng người"

Ngày: 30/12/2026. Yêu cầu người dùng: duyệt bộ asset `LCU_ART_02`, làm màn 2 theo task card [SUTA_LCU_TASK_L2_01.md](SUTA_LCU_TASK_L2_01.md) (Q1–Q4 đã chốt).

## File đã sửa / tạo

| File | Việc |
|---|---|
| `static/assets/images/ly-cong-uan/` | Chép 17 file sprite + 4 file map (~3,8 MB); `status` → `IN_GAME` ở cả bản nguồn |
| `js/levels/ly-cong-uan/config.js` | Dữ liệu màn 2 (10 chunk), 4 NPC, trang kinh, đố chữ thứ 2; bỏ nền mượn `BG_LH_MID_HOA_LU_CAPITAL` |
| `js/levels/ly-cong-uan/level2.js` | Dựng màn, câu hướng dẫn, vẽ cây gạo |
| `js/levels/ly-cong-uan/dialogue-data.js` | Thoại 3 NPC, chép nguyên văn LCU-00 §4 |
| `js/levels/ly-cong-uan/{chapter,level1}.js` | Nối màn 2, `saveStakes`; `level1.js` export hàm dựng dùng chung |
| `.claude/rules/{ly-cong-uan-gameplay,assets-32bit}.md`, `docs/SUTA_LCU_TASK_00.md` | Tài liệu |

Không sửa engine, backend, file chương 1–9.

## Khác task card

- `level1.js` không chỉ export: `turnFirstGuardAway` đổi thành `turnGuardAway(spot)`, và vòng choáng vẽ ở mọi màn (đá lở có cả ở màn 2). Màn 1 chạy trùng khớp bản cũ (M10).
- Vạn Hạnh đứng ở local 440 chunk 3. Đặt gần ranh giới hơn thì bóng cung điện hiện mờ sau lưng ông (đoạn hoà nền 192 px).
- `EXTRA_ITEMS.sutra` nằm trên đường chính nhưng cao 64 px, phải nhảy mới lấy được.

## Kết quả test

Đo trên trình duyệt bằng phím giả lập, gọi `update(1/60)` từng khung. Người dùng chơi tay cả chương ngày 31/12/2026, báo ổn.

| # | Kết quả |
|---|---|
| M1 | PASS. 7680 px, 3 vùng đúng, không hộp tạm, không cảnh báo bố cục; console chỉ có 401 của khách |
| M2 | PASS. Thiếu 1 sách thì không nói chuyện, đủ 3 / 6 / 10 thì nói; còn lính vây thì không; lính quỳ rồi thì nói được |
| M3 | PASS. 27/27 câu khớp LCU-00 §4 (so bằng script, bỏ qua dấu ngoặc kép và khoảng trắng); chân dung Vạn Hạnh, Lý Khánh Văn, sứ giả đúng; bia rút câu theo pool của NPC |
| M4 | PASS. Trả lời đúng ghi đủ 3 phần thưởng vào tiến trình; thử sai ở Vạn Hạnh: −1 máu, có gợi ý, chọn lại được |
| M5 | PASS. Cả 2 đố chữ: gợi ý thấy ngay, sai −1 máu, ghép lại +250, sứ giả cúi chào rồi mờ hết sau 1,45 s. Thử bằng bàn phím và bấm nút; **chưa thử chạm thật** |
| M6 | PASS. Nhặt 0 / 3 / 6 trang → giá trị lưu 0 / 3 / 6; không nhặt trang nào vẫn qua màn |
| M7 | PASS. Cả 2 thích khách báo trước 0,7 s; chạy qua 3 chỗ đá lở không mất máu. Lộ dưới đèn: cơ chế đã đo ở LCU-L1, không đo lại |
| M8 | PASS một phần. Thiếu 1 sách bị giữ trước đích. **Chưa thử** đi ngược lại nhặt sách ở từng trạm |
| M9 | PASS. Bot chơi hết màn cả nam và nữ: 52 s, 10 sách, 6 trang kinh, còn 4 máu. "Sang Màn 3" mở đúng khi đã qua màn 1 |
| M10 | PASS. Cùng chuỗi phím trên bản `c38f0a9` và bản mới: màn 1, màn 3 trùng vị trí, máu, điểm, hình lấy mẫu. `?layout=engine`: trùng ở 3 mốc đầu (chunk 1–4), khác từ mốc sau chunk 6, nơi có sứ giả (nay có hình thật, `holdGap` 22 nên dừng xa hơn); không lỗi |
| M11 | `pytest`: 206 passed, 1 skipped (`test_app.py` thiếu DB test). 1920×1080, 1366×768, 1280×720, 844×390 không tràn ngang; đố chữ vừa khung ở điện thoại ngang, câu hỏi Lý Khánh Văn phải cuộn 69 px. 390×844 hiện "Hãy xoay ngang" |
| M12 | **PASS** — người dùng chơi cả chương, báo "đã ổn" (31/12/2026); không ghi thời gian, thiết bị |

Chưa đo tốc độ khung hình thật: khung trình duyệt thử chỉ chạy khoảng 2 khung/giây khi ở nền.

## Kết quả soát asset `LCU_ART_02`

16 asset **PASS** sau các lượt B1 → B1-R + B2 → B2-R. Chấp nhận: vạch "bài thơ" trên cây gạo rất nhỏ; vệt mờ ở gấu áo chân dung Lý Khánh Văn; áo sứ giả đỏ thay cho đỏ tía; hoa sen trên trang kinh đỏ san hô thay cho hồng (bảng màu đã đầy). Cây gạo được dùng thêm 4 màu của bảng sprite.

Trang phục, áo long bào và cung điện là thiết kế của game, chưa có nguồn chắc chắn.

## Còn lại

- `TODO`: điện thoại thật, lưu kỷ lục bằng tài khoản.
- `TODO_MISSING`: nhạc riêng. Tác dụng của 3 phần thưởng và trang kinh làm ở LCU-L3.
- `DESIGN_BASELINE`: mọi số đo màn 2 trong `config.js`.
- Tiếp theo: `LCU_ART_03` + LCU-L3.
