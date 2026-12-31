# REPORT LCU-L1 — màn 1 "Từ mái chùa đến kinh đô"

Ngày: 30/12/2026. Yêu cầu người dùng: duyệt bộ asset `LCU_ART_01` và task card [SUTA_LCU_TASK_L1_01.md](SUTA_LCU_TASK_L1_01.md) (Q1–Q6 theo đề xuất), làm màn 1.

## Quyết định (người dùng chốt)

- Q1: câu cảnh cuối của Lý Công Uẩn, chép nguyên văn vào `dialogue-data.js`.
- Q2: cứu trung thần không bắt buộc, cửa ngục không chặn đường.
- Q3: hổ thua thì nằm yên tại chỗ.
- Q4: thêm 2 trường engine `ride.carryJump`, `log.dockTime`.
- Q5: bố cục cố định. Q6: đoạn đêm dễ trước (2 thích khách, không hố).

## File đã sửa / tạo

| File | Việc |
|---|---|
| `static/assets/images/ly-cong-uan/` (mới) | Chép 55 file sprite (~2.970 KB) + 5 file nền (~2.790 KB) từ vùng Codex; `status` → `IN_GAME` ở cả bản nguồn |
| `js/levels/ly-cong-uan/{config,level1,chapter,dialogue-data}.js` | Màn 1 thật 12 chunk, cảnh cuối, giải cứu, đổi asset của layout thử và màn 2–3 khung |
| `js/engine/{player,hazards,chapter}.js` | 2 trường ở Q4, không khai báo thì chạy như cũ |
| `templates/components/home/{timeline,chapter}.html` | Mở thẻ chương 10 khi qua chương 9 |
| `.claude/rules/{ly-cong-uan-gameplay,engine,assets-32bit}.md`, `docs/SUTA_LCU_TASK_00.md` | Tài liệu |

Không sửa file chương 1–9, backend.

## Khác task card

- **Đá lở** rơi từ 130 px (chương 9: 90). Ở 90 px, chạy qua vẫn trúng.
- **Sóng** chỉ xuất phát khi thuyền vừa rời bờ (≤ 40 px). Nếu chạy theo nhịp riêng, sóng nổi ngay chỗ lên thuyền, không né được.
- **Hổ** thua giữa cú vồ thì nằm lơ lửng trên không. Đã sửa trong code chương: rơi xuống đất rồi mới nằm.
- Câu "Trời tối rồi…" hiện như câu hướng dẫn ở chunk 8 thay cho `text.darkEnter`; nội dung không đổi.

## Kết quả test

Đo trên trình duyệt bằng phím giả lập, gọi `update(1/60)` từng khung. Người dùng chơi tay cả chương ngày 31/12/2026, báo ổn.

| # | Kết quả |
|---|---|
| L1 | PASS. 9216 px, 3 vùng đúng; không cảnh báo, không gọi `le-hoan/sprites-32bit` (còn `maps_lh.json` vì mượn nền tạm màn 2–3) |
| L2 | PASS. 2 câu mở đầu trùng nguyên văn, chân dung hiện |
| L3 | PASS. Đang xoay: chạm −1 máu, chém không tác dụng; khựng thì vỡ. Bot qua chunk 1–3 không mất máu |
| L4 | PASS. Lướt né được ở 5 độ trễ, không vồ ra ngoài `span`, thua thì nằm trên mặt đất |
| L5 | PASS. Đứng yên −1 máu và choáng; chạy qua 0 (4 vị trí xuất phát) |
| L6 | PASS. Đứng yên trúng sóng −1; chỉ bấm nhảy 0 máu; thuyền đậu 1,5 s; bot qua sông còn 5 máu. **Giữ phím tiến khi nhảy** thì nhảy quá mũi thuyền, rơi sông −1 |
| L7 | PASS. Sau lưng 1 nhát + "Điểm huyệt!"; trước mặt 2 nhát; lính quỳ vô hại |
| L8 | PASS. Báo trước 0,7 s/lần; dưới đèn thì lộ; gác ngục mang quầng sáng đi theo |
| L9 | PASS. Cứu 0/1/3 → `rescued` lưu 0/1/3, đều qua được màn |
| L10 | PASS. Bot nhặt đủ 5 sách; 4 câu không trùng, đúng pool; thiếu 1 sách bị giữ trước đích; nghỉ chân 3 → 4 máu |
| L11 | PASS. Câu cuối trùng nguyên văn, đóng bảng thì đi tiếp, panel có nút "Sang Màn 2" |
| L12 | PASS. Khoá khi chưa qua chương 9; qua rồi thì cả 2 thẻ mở, nút Bắt đầu trỏ đúng màn. Đo bằng cờ của khách, **chưa thử tài khoản** |
| L13 | PASS. Bot chơi hết màn cả nam và nữ: 70 s, đủ sách, cứu 3 người, còn 2 máu (3 máu mất đều do gác ngục). `?layout=engine`, `?viewer=1`, màn 2–3 chạy |
| L14 | PASS. Cùng chuỗi phím trên bản trước và sau: 43 màn/layout của chương 1–9 trùng vị trí, máu, điểm, hình lấy mẫu; gồm `log` chương 8, `boat` chương 7 và 9, mọi chương có `ride` |
| L15 | `pytest`: 206 passed, 1 skipped (`test_app.py` thiếu DB test). 1920×1080, 1366×768, 1280×720, 812×375 không tràn ngang; 375×812 hiện "Hãy xoay ngang". Vẽ 1 khung: ngày 0,23 ms, đêm 0,22 ms (máy tính, thời gian phía JS) |
| L16 | **PASS** — người dùng chơi cả chương, báo "đã ổn" (31/12/2026); không ghi thời gian, thiết bị |

## Kết quả soát asset `LCU_ART_01`

13 asset mới + 7 asset chép lại (trùng byte): tất cả **PASS** sau các lượt A1 → A1-R → A2 → A2-R → A2-R2. Ghi nhận, chấp nhận: gác ngục lùi khoảng 12 px khi quỳ (`yield` ô 3 → 4); nền Tràng An còn ít lá ngả nâu đỏ ở nửa phải; tâm đèn lồng lệch 8 px so với cột.

Trang phục và dáng chùa quanh năm 1000 là thiết kế của game, chưa có nguồn chắc chắn.

## Còn lại

- `TODO`: thử điện thoại thật, lưu kỷ lục bằng tài khoản.
- `TODO_MISSING`: nhạc riêng (đang dùng nhạc chương 9).
- `DESIGN_BASELINE`: mọi số đo trong `config.js`, nhất là độ khó của 3 gác ngục.
- Tiếp theo: `LCU_ART_02` + LCU-L2.
