# REPORT LCU-L3 — màn 3 "Rồng bay lên"

Ngày: 30/12/2026. Yêu cầu người dùng: duyệt bộ asset `LCU_ART_03`, làm màn 3 theo task card [SUTA_LCU_TASK_L3_01.md](SUTA_LCU_TASK_L3_01.md) (Q1–Q6 đã chốt).

## File đã sửa / tạo

| File | Việc |
|---|---|
| `static/assets/images/ly-cong-uan/` | Chép 32 ảnh mới; `status` → `IN_GAME` ở cả bản nguồn |
| `js/levels/ly-cong-uan/boss.js` | Mới: 4 đợt cướp sông, sét, bình an, thủy quái 3 hồi, cảnh cuối, HUD |
| `js/levels/ly-cong-uan/skills.js` | Mới: Rồng Cuộn (K), Chân Mệnh, Lòng Dân |
| `js/levels/ly-cong-uan/render-extras.js` | Mới: vẽ thuyền rồng, nước, vua, quan văn, thủy quái, rồng vàng |
| `js/levels/ly-cong-uan/{config,level3,chapter,dialogue-data}.js` | Số đo và nối màn 3; bỏ khung cũ `WAVES`, nền mượn chương 9 |
| `templates/gameplay/levels/ly-cong-uan.html`, `css/levels/ly-cong-uan.css` | Nút và trợ giúp phím K, thanh bình an / giận |
| `js/engine/{assets,chapter}.js`, `js/engine/render/backdrop.js` | Chỉ thêm `skyAlt` |
| `.claude/rules/{ly-cong-uan-gameplay,engine,assets-32bit}.md`, `docs/SUTA_LCU_TASK_00.md` | Tài liệu |

Không sửa backend, migration, file chương 1–9.

## Chi tiết task card không nêu, đã chọn khi code

- Thủy quái nổi lần đầu ở phía gần người chơi, để thấy ngay; sau mỗi hồi thì đổi bên.
- Đang cúi mà trúng kinh thì giữ dáng cúi, không phát `soothed` (strip này vẽ dáng ngẩng đầu).
- Đứng xa lúc thủy quái cúi rồi bấm Đánh: không tốn lượt, không nhắc.
- Lao chỉ trúng quan bị nhắm, bay ngang quan khác không tính.
- Cảnh cuối: nền dừng khi cổng thành lệch phải 45 px, rồng vàng lệch trái 70 px, để rồng không che cổng.
- Vùng đánh của cướp là 10 px, khớp tầm dao trong hình.

## Kết quả test

Đo trên trình duyệt bằng phím giả lập, gọi `update(1/60)` từng khung. Người dùng chơi tay cả chương ngày 31/12/2026, báo ổn.

| # | Kết quả |
|---|---|
| N1 | PASS. Đủ ảnh, không hộp tạm; console chỉ có 401 của khách. Không gọi ảnh chương 9 (lúc đo còn nhạc tạm `le-hoan/level3.mp3`, đã thay cùng ngày) |
| N2 | PASS. 12.000 khung bấm phím ngẫu nhiên qua cả 3 giai đoạn: 0 lần ra ngoài x 40–728 hoặc thấp hơn sàn |
| N3 | PASS. Báo trước 0,8 s. Chém: 0 máu, 0 bình an, +30 điểm; đứng chắn: −1 máu; lọt: −12 bình an. Đo thuyền phải → quan x 384, 464; thuyền trái → quan x 304, 384. Mỗi quan nằm trong tầm ít nhất một bên |
| N4 | PASS. 4 đợt có 1, 1, 2, 2 cướp lên boong, chịu phục rồi mờ, sang GĐ 2. Điểm huyệt khuất phục ngay, đúng cả hai hướng |
| N5 | PASS. Báo 0,88–0,9 s. Đứng yên −1 máu, bước sang trái hoặc phải thì né được |
| N6 | PASS. Đo 100 (0 trung thần) và 130 (3 trung thần); 110 và 120 cùng công thức, không đo riêng. Hết bình an hiện đúng câu §5.1, hết máu hiện câu thua thường |
| N7 | PASS. 12 nấc, 3 hồi, lặn rồi đổi bên; ném lúc cúi trúng đầu |
| N8 | PASS. Có 3 lượt, đủ 6 trang kinh thì 9. Ném lúc đầu ngẩng hoặc đứng xa không tốn lượt. Từ 0 hồi về 3 mất 9 s |
| N9 | PASS. Sóng: đứng yên −1, nhảy thì né được. Xoáy: đứng yên −1 và bị hất vào, chạy ngược thì thoát |
| N10 | PASS. Bình máu rơi 15,4% / 40,6% (4.000 lần mỗi loại). Rồng Cuộn: 336 so với 168 px/s, hồi 14 s; ở GĐ 2 bay 5,8 s kể cả lúc hạ. Có Chân Mệnh thì sét, sóng, xoáy không mất máu |
| N11 | PASS. Xem bảng dưới |
| N12 | PASS. 3 câu và panel khớp nguyên văn; `level3Complete` và `suta.cleared.10` được ghi |
| N13 | PASS. "Đánh lại" đặt lại máu, bình an, trời, thủy quái; "Chơi lại chương" về màn 1; "Về trang chủ" về `/` |
| N14 | PASS. Bản `974b0a5` và bản mới trùng khớp 14/14 (vị trí, máu, điểm, hình lấy mẫu): 3 màn Trưng Trắc, màn 3 chương 2–9, màn 1–2 chương 10 và `?layout=engine` |
| N15 | `pytest`: 206 passed, 1 skipped (`test_app.py` thiếu DB test). 1920×1080, 1366×768, 1280×720, 844×390 không tràn ngang, HUD không đè hàng máu; 390×844 hiện "Hãy xoay ngang". Lệnh vẽ 0,15 ms mỗi khung (chỉ phần CPU, chưa đo FPS thật) |
| N16 | **PASS** — người dùng chơi cả chương, báo "đã ổn" (31/12/2026); không ghi thời gian, thiết bị |

| Bot chơi trọn trận | Thời gian | Máu còn | Bình an còn |
|---|---|---|---|
| Nam, không thưởng (2 lượt) | 114 s, 114 s | 4, 4 | 100, 76 |
| Nam, đủ thưởng (2 lượt) | 88 s, 89 s | 4, 5 | 118 và 130 / 130 |
| Nữ, không thưởng | 114 s | 4 | 76 |
| Nữ, đủ thưởng | 89 s | 4 | 130 / 130 |

## Cần để ý

- **Thời lượng dưới mục tiêu**: bot xong trong 1,5–1,9 phút, mục tiêu là 2,5–4 phút. Bot phản xạ tốt và bỏ qua thoại ngay nên người chơi sẽ lâu hơn; chưa biết lâu hơn bao nhiêu. Giữ nguyên số: người dùng chơi tay 31/12/2026, báo ổn.
- **Điện thoại ngang**: dòng thông báo giữa khung che một phần thanh bình an / giận trong lúc nó hiện.

## Kết quả soát asset `LCU_ART_03`

15 asset **PASS** sau các lượt C1 → C1-R + C2 → C2-R. Chấp nhận: ba ô đánh của cướp khuyết một mẩu cẳng tay (0,06 s mỗi ô); mặt nước bến Đại La ở phần ba bên phải còn bậc màu mờ, cảnh cuối không dừng ở đó.

Áo mũ vua, thuyền rồng và thành Đại La là thiết kế của game, chưa có nguồn chắc chắn. Thủy quái là tưởng tượng.

## Còn lại

- `TODO`: điện thoại thật, lưu kỷ lục bằng tài khoản, `test_app.py` với DB test.
- Nhạc riêng chương 10: xong 30/12/2026 ([prompt + kết quả kiểm](archive/GEMINI_PROMPT_LCU_MUSIC.md)).
- `DESIGN_BASELINE`: mọi số đo màn 3 trong `config.js`.
