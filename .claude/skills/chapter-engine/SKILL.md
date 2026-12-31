---
name: chapter-engine
description: >-
  Bước 3 khi làm chương Sử Ta — thêm cơ chế mới vào engine dùng chung js/engine (hành vi quân, bẫy, mini-game, hiệu ứng nền…), chỉ bật khi chương khai báo, có layout thử ?layout=engine và hồi quy so mã băm để chắc các chương cũ không đổi. Dùng khi chương cần cơ chế engine chưa có, hoặc khi sửa bất kỳ file nào trong js/engine và cần chứng minh chương cũ không bị ảnh hưởng.
argument-hint: "[slug chương hoặc cơ chế cần thêm]"
---

# /chapter-engine — cơ chế mới cho engine

Việc: `$ARGUMENTS`. Luật chung: `/new-chapter` mục 5. Rule: `engine.md`. Mẫu: `docs/SUTA_LCU_TASK_ENGINE_01.md`, `docs/REPORT_LCU-ENGINE.md`.

## 1. Task card

1. **Đọc code engine trước khi hứa.** Cơ chế trong kế hoạch có thể đã có sẵn (chương 10: chém rơi đạn đã có, chỉ cần thêm một hook). Ghi lại điều này trong card.
2. Mỗi cơ chế E1, E2…: trường khai báo, hành vi, số `DESIGN_BASELINE`, file sửa, cách tắt. Không khai báo thì chạy **đúng như cũ**.
3. Chỉ riêng một chương dùng thì để ở code chương (`boss.js`, `skills.js`, `render-extras.js`), không đưa vào engine.
4. Nghĩ tới trẻ nhỏ: phản xạ tự nhiên không được bị phạt nặng nhất; đòn nào cũng báo trước (0,7–0,9 s); có gợi ý ngay từ đầu; không kẹt, không cần nút mới.
5. Ghi test đo được cho từng cơ chế và test hồi quy. Duyệt rồi mới code.

## 2. Code

- Sửa nhỏ nhất. Thêm trường mới vào chú thích hợp đồng ở `engine/chapter.js`.
- Layout thử ở màn 1: `testLayout: 'engine'`, hằng `ENGINE_TEST` trong `config.js`, `engineTestLayout()` trong `level1.js`. Hình tạm được phép.
- Phát sinh ngoài card: dừng và báo, không tự mở rộng.

## 3. Đo cơ chế

Trong trang màn chơi: `import('/static/js/engine/<module>.js')`, tạo state, đặt `state.running = true`, chặn `requestAnimationFrame`, gọi `update(1/60)` từng khung và đặt `keys` / `pressed`. Đo cả "đứng yên", "bấm đúng", "bấm sai nhịp". Sau khi chặn vòng lặp vẽ, khung hình có thể trống: tải lại trang trước khi kết luận lỗi hiển thị.

Lớp phủ hoặc hiệu ứng toàn màn: đo thời gian vẽ có và không có, ở cỡ điện thoại và desktop.

## 4. Hồi quy (bắt buộc khi `js/engine/` đổi)

1. Lấy bản trước khi sửa vào scratchpad: `git archive <commit> backend frontend/templates frontend/static/js frontend/static/css | tar -x -C <thư mục>`.
2. Bật hai server nền (đầu file `scripts/serve.py` có lệnh): cổng 5070 bản cũ, 5071 bản mới.
3. Ở mỗi cổng nạp `/static/js/_regression_bot.js`, gọi `runAll([...])` theo **từng nhóm 3–5 URL** cho khỏi quá giờ. Chọn URL: 3 màn Trưng Trắc kèm `?layout=p2` (màn 1), `?layout=skills` (màn 3); `?layout=engine` và màn 3 của mọi chương khác; thêm mọi màn dùng tới file vừa sửa.
4. So chuỗi trả về: phải trùng hoàn toàn. Trước đó chạy một URL hai lần trên cùng cổng để chắc bot ổn định. Khác nhau thì kiểm giới tính nhân vật và URL trước, rồi mới nghi engine.
5. Dừng đúng hai server đã bật.

## 5. Kết thúc

`pytest`, `/verify-ui`, cập nhật `engine.md` (mục "Cơ chế <KEY>-ENGINE"), `/task-report`. Lỗi ngoài phạm vi card: ghi số đo và đề xuất, xử lý ở card màn sau. Kế tiếp: `/chapter-level <slug> 1`.
