# REPORT DBL-SKELETON — Khung chương Đinh Bộ Lĩnh

Ngày: 14/11/2026 • **PASS**. Còn 3 phần chưa kiểm: `test_app.py` chưa chạy trên DB test, chưa thử ghi bằng tài khoản thật, chưa chơi tay (chi tiết ở mục "Kết quả test").
Task card: [SUTA_DBL_TASK_SKELETON_01.md](SUTA_DBL_TASK_SKELETON_01.md). Yêu cầu người dùng: lập kế hoạch chương 8 từ sheet "8 Đinh Bộ Lĩnh", rồi dựng khung chương theo task card đã duyệt.

## Hiện trạng / đo trước khi sửa
- Chương 8 chưa có code.
- Dòng thời gian có thẻ "Năm 968" khoá "Chờ mở khóa". Cửa sổ chọn tướng **chưa có** thẻ Đinh Bộ Lĩnh.
- Thư viện `dinh-bo-linh` và ảnh `dinh_bo_linh.webp` đã có.
- `pytest tests` trước khi sửa: không đo lại riêng; con số gần nhất là 162 passed, 1 skipped, theo REPORT_NQ-SKELETON.

## Quyết định (người dùng chốt, 14/11/2026)
- **Vai người chơi:** nghĩa sĩ nam/nữ (bạn cờ lau). Đinh Bộ Lĩnh là NPC dẫn màn 1 (lúc nhỏ) và nhân vật cutscene màn 3.
- **Trẻ chăn trâu:** không chém được, đỡ bùn bằng khiên lá 3 lần thì chịu phục.
- **Cuối màn 1:** cảnh rượt đuổi, người chú đem quân đuổi, rồng vàng hiện lên ("Tương truyền").
- **Màn 2:** cắm cờ lau chiếm đồn, dùng lại cơ chế cắm cọc của chương 7.
- **DBL-00 Q1:** Đỗ Cảnh Thạc thua thì khuỵu xuống rồi rút chạy, không xin hàng; cutscene viết "thành Đỗ Động thất thủ".
- **DBL-00 Q2:** danh hiệu Vạn Thắng Vương theo Cương mục (năm 967).
- **DBL-00 Q3:** đáp án NPC Phạm Bạch Hổ đổi vế thành "trọng dụng ngài làm đại tướng".
- **Mặc định M1–M5:** duyệt.
- **Bộ 50 câu:** giữ 37, sửa 11, thay 2. Duyệt thêm pool câu hỏi, thoại §4–5, 3 phần thưởng, thưởng 360/538/718 vàng + 23 KC.
- **DBL-SKELETON Q1:** sửa câu 49 mới. Bỏ năm, vì đợt phong Giao Chỉ quận vương là năm 972–973 chứ không phải 975. Thay 2 đáp án nhiễu vốn là chức nhà Tống phong cho Đinh Liễn.
- **DBL-SKELETON Q2:** giữ 4 icon 🚩 🤝 🐉 ⚡, đo trước khi chạy migration.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `frontend/static/assets/question/dinh-bo-linh-question.json` (mới) | 50 câu sinh bằng script ở scratchpad (không vào repo) |
| `frontend/static/js/levels/dinh-bo-linh/*` (mới, 9 file) | Khung chương `DINH_BO_LINH` (id 8, key `dbl`), 3 màn tối giản dùng asset chương 7 (`PLACEHOLDER`); `questions-data.js` sinh tự động |
| `frontend/templates/gameplay/levels/dinh-bo-linh.html` (mới) | Template chương, chưa có khe kỹ năng |
| `backend/migrations/014_dinh_bo_linh.sql` (mới) | Chương 8, level 801–803, 3 phần thưởng, 4 thành tựu |
| `backend/routes/pages.py`, `backend/routes/api.py` | 3 route; `VALID_LEVEL_IDS` + 801–803, `VALID_CHAPTER_IDS` + 8 |
| `backend/services/game_service.py` | `CHAPTER_DBL_LEVELS` + 4 luật `DBL_*` |
| `tools/make_question_data.py` | Mục `dinh-bo-linh` + dòng "Chạy:" |
| `frontend/templates/components/home/leaderboard.html` | Tab `chapter-8` "🚩 ĐINH BỘ LĨNH" |
| `frontend/templates/components/home/chapter.html` | Thẻ Đinh Bộ Lĩnh khoá (Năm 968, "(Đinh Tiên Hoàng)") |
| `frontend/templates/quiz.html`, `frontend/static/js/quiz.js` | Nút "Đinh Bộ Lĩnh" + `QUIZ_BANKS['dinh-bo-linh']` |
| `tests/test_time_api.py`, `tests/test_app.py` | Route, save-time, tiến trình, luật `DBL_*`, BXH, thưởng. Giá trị "sai" đổi sang `chapter-9`/`progress/9`, thêm `level-804`; `levels_total` 24 |
| `.claude/rules/dinh-bo-linh-gameplay.md` (mới), `.claude/rules/{backend,assets-32bit,history-content}.md`, `CLAUDE.md` | Ghi chương mới |
| `docs/SUTA_DBL_TASK_00.md`, `docs/RESEARCH_DBL_QUESTIONS.md`, `docs/SUTA_DBL_TASK_SKELETON_01.md`, `docs/REPORT_DBL-SKELETON.md` (mới) | Kế hoạch, tra cứu, task card, report |

Không sửa engine, không sửa file nào trong `js/levels/` của chương 1–7. Không có thay đổi ngoài task card.

## Kết quả test
Các màn được thử bằng mô phỏng: gọi `update(1/60)` trên trình duyệt thật (Browser pane, server `su-ta-flask-5057`). Lính và đá bị tắt bằng script, người chơi được đặt thẳng tới sách và bia. Câu hỏi được trả lời bằng cách bấm nút đầu tiên, nên có câu đúng có câu sai.

| # | Test | Kết quả |
|---|---|---|
| S1 | `pytest tests` | PASS — 182 passed, 1 skipped (`test_app.py` bị skip vì thiếu `SUTA_TEST_DATABASE_URL`) |
| S2 | Migration | PASS trên **DB dev** (migration 014 chạy lúc khởi động server). `scope=chapter-8` → 200, `chapter-9` → 400. `/api/game/achievements` có đủ 4 `DBL_*` đúng tên, icon và số (179/179 vàng, 29/14 KC). **`test_app.py` CHƯA CHẠY:** chưa kiểm thưởng 360/538/718 + 23 KC qua `save-time` và chưa kiểm chạy 2 lần |
| S3 | Câu hỏi | PASS. Script đối chiếu: 37 câu giữ khớp Excel từng trường. 11 câu sửa chỉ khác đúng trường đã duyệt, vị trí đáp án đúng giữ như Excel. 2 câu thay khớp RESEARCH §6, `correct: 0`. Mọi câu đủ 4 phương án không trùng; câu 17, 32 ra chuỗi số. Pool 35 + 5 + 5 + 5 = 50, script tự kiểm không trùng |
| S4 | Màn 1 | PASS. Bốn câu không trùng, đều thuộc pool màn 1 (29, 32, 41, 50). Thiếu sách thì bị giữ ở x = 4502 (đích 4512) và hiện "Bạn còn thiếu 5 Quyển Sách Tinh Hoa." Đủ 5/5 → panel "Hoàn thành Màn 1: Cờ lau Hoa Lư" + "Sang Màn 2" |
| S5 | Màn 2 | PASS. Ba câu đúng thứ tự pool: 15 `tranLam` → 39 `phamBachHo` → 26 `dinhDienNguyenBac`. Qua đích → "Sang Màn 3" |
| S6 | Màn 3 | PASS. Ba đợt, hạ đủ 8 lính → panel "Hoàn thành chương Đinh Bộ Lĩnh", đúng nguyên văn §5.3. "Chơi lại chương" về màn 1 và xoá tiến trình |
| S7 | Chặn vào thẳng | PASS. Không có tiến trình, mở `/dinh-bo-linh/3` → về màn 1. `?debug=1` vào thẳng màn 3 được. sessionStorage chỉ có `suta.dbl.progress` |
| S8 | API | Một phần. BXH `chapter-8` trả 200; khách gọi `progress/8` nhận 401 đúng. Save-time và PUT tiến trình chỉ PASS qua pytest (monkeypatch); **chưa ghi thật vào DB bằng tài khoản** |
| S9 | Hồi quy | PASS. Màn 1 của 7 chương trước nạp đúng `CHAPTER.key`/`id` (tt/1, bt/2, lnd/3, tqp/4, mhd/5, ph/6, nq/7). `/quiz`: 8 bộ JSON 200, mỗi bộ 50 câu. Console chỉ có 401 của khách, 400 do tôi gọi thử `chapter-9`, và cảnh báo có sẵn của chương khác. Chưa chơi lại các màn này |
| S10 | Giao diện | PASS. Chi tiết theo màn hình: xem bảng ngay dưới |

S10 — kết quả đo theo từng màn hình:

| Màn hình | Kết quả |
|---|---|
| BXH | 10 tab. Ở 1366 và 1024 px xuống 2 hàng, không tràn. Ở 812×375 và 375×812, dải tab cuộn ngang bên trong (1280/750 và 1280/330 px), trang không tràn |
| Chọn tướng | 8 thẻ, không tràn ngang ở cả 4 cỡ: 3 hàng; riêng 375 px là 4 hàng |
| `/quiz` | Ở 375 px có 8 nút, không nút nào bị cắt, trang không tràn |
| Màn 1 | 1366×768: canvas 1362×655. 812×375: canvas 523×221. Không có thanh cuộn |
| Icon | Đo trên trình duyệt Windows 10 (canvas 64 px, font Segoe UI Emoji): 🚩 600, 🤝 1146, 🐉 1216, ⚡ 589 px có màu. Đối chứng 🪵 0 px có màu |

Thêm:
- Console màn chơi có cảnh báo lệch `stage_length` của `maps_nq.json` (9216 so với 4608) do mượn map chương 7. Cảnh báo sẽ hết khi có `maps_dbl.json`.
- Thời gian ghi 00:00 vì chạy mô phỏng tay: đồng hồ màn chỉ chạy trong `requestAnimationFrame`.
- Lượt mô phỏng thắng màn 3 có thể đặt cờ `suta.cleared.8` trong localStorage của trình duyệt kiểm thử. Tôi đã xoá cờ này và kiểm lại: không còn khoá `suta.cleared.*` nào.

## Vấn đề asset
Không có. Toàn bộ asset là mượn tạm của chương 7.

## Câu hỏi cho team / TODO
- `TODO_MISSING`: nhạc riêng chương 8, hiện phát tạm nhạc chương 7.
- Câu 49 mới (Giao Chỉ quận vương) có độ chắc trung bình, nguồn là báo. Câu 23 ("đồng tiền đầu tiên") và câu 41 (lễ hội tháng 3) chưa mở nguồn chính thức. Xem RESEARCH_DBL mục 3.
- Muốn chạy `test_app.py` cần `SUTA_TEST_DATABASE_URL`.
- Tiếp theo: DBL-ENGINE (E1–E6) + prompt Codex `DBL_ART_01`.
