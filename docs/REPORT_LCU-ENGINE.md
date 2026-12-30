# REPORT LCU-ENGINE — cơ chế chung mới cho chương 10

Ngày: 29/12/2026. Yêu cầu người dùng: duyệt task card [SUTA_LCU_TASK_ENGINE_01.md](SUTA_LCU_TASK_ENGINE_01.md) (Q1–Q5 theo đề xuất) và cho code E1–E7 + layout thử.

## Quyết định (người dùng chốt)

- Q1: lính chịu phục nằm lại hết màn; `yieldTime` (không bắt buộc) cho mờ dần rồi mất, dành cho màn 3.
- Q2: tối 70%, quanh người chơi sáng 110 px, sách/bia/NPC tự sáng 40 px.
- Q3: thích khách trong vùng đèn thì lộ, đánh như lính thường; quầng sáng của người chơi không tính.
- Q4: đố chữ không tính vào thống kê câu hỏi; đúng ngay +500, từng sai +250.
- Q5: không thêm cờ `cuttable` (engine đã chém tan mọi loại đạn), chỉ thêm `hooks.onProjectileCut`.

## File đã sửa / tạo

| File | Việc |
|---|---|
| `js/engine/light.js` (mới) | Nguồn sáng, `litAt(x, y)` |
| `js/engine/render/darkness.js` (mới) | Lớp phủ tối, khoét sáng |
| `js/engine/{combat,enemies,geometry,hazards,player,carry}.js` | Chịu phục, thích khách `blink`, mộc nhân `spinner`, hook chém đạn |
| `js/engine/{dialogue,entities,level-flow,state,chapter}.js` | Đố ghép tiếng, trạm chặn đường, nền tự trôi, hợp đồng chương |
| `js/engine/render/{index,backdrop,entities,debug}.js` | Vẽ các phần trên, lớp F2 |
| `templates/gameplay/base.html`, `css/game/game.css` | Hàng ô trống + ô tiếng của khung đố |
| `js/levels/ly-cong-uan/{chapter,config,level1}.js` | Layout thử `?layout=engine` |
| `.claude/rules/{engine,ly-cong-uan-gameplay}.md`, `docs/SUTA_LCU_TASK_{00,ENGINE_01}.md` | Tài liệu |

Không sửa file chương 1–9, backend, asset. Sửa thêm lúc thử: thích khách đang ẩn/báo trước không hiện thanh máu (trước đó thanh máu nằm đè lên dấu `!`).

## Kết quả test

Đo trên trình duyệt, gọi `update(1/60)` từng khung và giả lập phím; **chưa có người chơi thử bằng tay**.

| # | Kết quả | Số đo |
|---|---|---|
| G1 | PASS | `pytest tests`: 206 passed, 1 skipped (`test_app.py` chưa chạy, thiếu `SUTA_TEST_DATABASE_URL`) |
| G2 | PASS | Lính 2 máu: 2 nhát thì quỳ, còn trong màn; chạm 0 máu, chém thêm 0 điểm. Đánh sau lưng: 1 nhát, `onAmbush` gọi 1 lần. `yieldTime` 3 s: mất sau 3,02 s. Lính giữ NPC (`captorOf`) chịu phục thì số lính giữ về 0; chưa thử với NPC thật (layout thử không có NPC) |
| G3 | PASS | `litAt` đúng 4/4 điểm. Ảnh chụp cạnh hố trong tối: thấy rõ hai mép hố. Màn không có vùng tối: hàm thoát trước khi tạo canvas phụ (xem code) |
| G4 | PASS | Trung vị 5 lần × 300 khung, không/có lớp tối: 844×390 0,10/0,17 ms; 1280×720 0,21/0,32 ms; 1920×1080 0,10/0,23 ms (ngưỡng thêm ≤ 2 ms). Đo trên máy tính, **chưa đo điện thoại thật** |
| G5 | PASS | Đứng yên: bị đánh từ sau lưng, từ lúc báo tới lúc trúng 0,85 s. Đi tiếp sau khi thấy dấu báo: 0 máu mất. Lúc ẩn/báo: chém không tác dụng; lúc `expose` trừ 1. Đứng 5 vị trí sát hố: 0 khung hiện trên hố, hết chỗ sau lưng thì hiện trước mặt. Dưới đèn 3 s: 0 khung ẩn |
| G6 | PASS | Đang xoay: chém 0 máu + câu nhắc, chạm −1. Khựng: 2 nhát vỡ, chạm 0 |
| G7 | PASS | Giải được bằng phím số, Numpad và bấm chuột (chạm dùng cùng sự kiện click, chưa thử trên máy cảm ứng). Sai: −1 máu, gợi ý, trả ô. Sai lúc còn 1 máu: thua, khung đóng. Đúng ngay +500, từng sai +250; thống kê câu hỏi không đổi. Phím 5 trong câu hỏi thường không tác dụng |
| G8 | PASS | Trôi 60 px/s, tạm dừng thì 0. Trôi 100 px: trời 5, đồi xa 20, lớp giữa 50; ảnh lặp không hở. Chém tên: 3 mũi, hook 3 lần, +90 điểm |
| G9 | ĐÃ ĐO | Xem mục dưới |
| G10 | PASS | F2 và `?viewer=1` chạy. Console: 401 của khách và cảnh báo `stage_length` của `maps_lh.json` (đã biết) |
| G11 | PASS | Bot chạy cùng một chuỗi phím trên commit `ffcb046` và bản mới: 32 lượt màn (3 màn Trưng Trắc + `p2` + `skills`; `?layout=engine` màn 1, màn 2 và 3 của chương 2–9; 3 màn chương 10), tối đa 70 giây chơi mỗi lượt. Vị trí, máu, điểm, trạng thái quân/bẫy/đạn và điểm ảnh lấy mẫu **trùng hoàn toàn**, 0 lỗi JS. Có trả lời câu hỏi NPC và câu chặn đường. Chưa chạy `?layout=skills` màn 3 của chương 2 trở đi |
| G12 | PASS | Khung đố ở 1920×1080, 1366×768, 844×390, 667×375: không cuộn, không tràn, ô 44 px. 390×844: game bị che bởi màn "xoay ngang" sẵn có, không chơi dọc được nên khung đố không dùng tới |

### G9 — sóng trên thuyền
- **Đứng yên**: trúng sóng −1 máu, vẫn đứng trên thuyền, không bị hất.
- **Nhảy tại chỗ**: thuyền trôi tiếp bên dưới còn người thì không, nên lúc rơi vẫn trúng sóng rồi rớt xuống sông: **mất 2 máu**.
- **Nhảy và giữ phím tiến** theo thuyền: qua sóng, đáp lại thuyền, 0 máu (bấm nhảy khi sóng còn cách 24–50 px).

Vậy phản xạ tự nhiên của trẻ (chỉ bấm nhảy) bị phạt nặng hơn đứng yên. Theo task card, chưa sửa. Đề xuất cho LCU-L1: khi nhảy từ thuyền, người chơi mang theo vận tốc của thuyền. Đây là thay đổi engine, sẽ khai báo theo từng thuyền để thuyền, vật trôi của các chương cũ không đổi.

## Vấn đề asset
- Layout thử dùng ảnh tạm và hộp màu. Cần vẽ ở `LCU_ART_01`: `yield` (ngự lâm, gác ngục, thích khách), `appear`/`vanish` (thích khách), `spin`/`idle`/`warn`/`blocked`/`death` (mộc nhân), sóng, đèn lồng. `bow` của sứ giả ở `LCU_ART_02`.

## Câu hỏi cho team / TODO
- Người dùng chơi thử `?layout=engine`: độ tối 70%, 0,7 s báo trước của thích khách, nhịp mộc nhân (mọi số là `DESIGN_BASELINE`).
- Đo lớp tối trên điện thoại thật.
- Đố chữ chỉ hiện gợi ý sau khi ghép sai (đúng thiết kế đã duyệt), nên lần đầu trẻ phải đoán. Cân nhắc hiện gợi ý ngay từ đầu.
