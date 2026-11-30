# REPORT LH-SKELETON — Khung chương Lê Hoàn

Ngày: 30/11/2026 • **PASS**. Còn 2 phần chưa kiểm: `test_app.py` chưa chạy trên DB test, chưa ghi thật bằng tài khoản (chi tiết ở mục "Kết quả test").
Task card: [SUTA_LH_TASK_SKELETON_01.md](SUTA_LH_TASK_SKELETON_01.md). Yêu cầu người dùng: lập kế hoạch chương 9 từ sheet "9 Lê Hoàn" (câu hỏi hợp trẻ 4–12 tuổi), rồi dựng khung chương theo task card đã duyệt.

## Hiện trạng / đo trước khi sửa
- Chương 9 chưa có code.
- Dòng thời gian có thẻ "Năm 980" khoá "Chờ mở khóa". Cửa sổ chọn tướng **chưa có** thẻ Lê Hoàn.
- Thư viện `le-hoan` và ảnh `le_hoan.webp` đã có.
- `pytest tests` trước khi sửa: không đo lại riêng; con số gần nhất là 182 passed, 1 skipped (REPORT_DBL-SKELETON).

## Quyết định (người dùng chốt)
- **LH-00 (30/11/2026):** người chơi là nghĩa sĩ nam/nữ, Lê Hoàn là NPC dẫn màn 1 + nhân vật cutscene; tình huống 3 NPC màn 2 đặt trước năm 981; boss GĐ 1 là đoàn chiến thuyền không tên tướng, Hầu Nhân Bảo chỉ ở Chi Lăng, thua thì ngã ngựa, không có cảnh chém; câu hỏi viết lại cho trẻ 4–12 tuổi; thêm thăng chức (màn 1), lương thảo (màn 2 → boss), cắm cọc đầu màn 3.
- **LH-00 Q1–Q6, M1–M5:** duyệt theo đề xuất (cọc viết "chặn cửa sông", cutscene Bạch Đằng trung tính, 1.000 quân / 971, cửa Thần Phù, NPC 3 là bàn mưu, phần thưởng +1 sát thương thay "toàn đội"; slug `le-hoan`, số bao lương thảo lưu cột `stakes`, cung thủ nỏ thay "thợ săn").
- **Bộ 50 câu:** giữ ý 40 câu viết lại, thay 10; pool, thoại §4–5, 3 phần thưởng, thưởng 432/646/862 vàng + 28 KC.
- **LH-SKELETON Q1:** thành tựu `LH_CLEAR_2` đổi tên "Hiền tài quy tụ" (tránh trùng `DBL_CLEAR_2`); tên màn 2 giữ "Chiêu mộ hiền tài".
- **LH-SKELETON Q2:** giữ 4 icon 🏅 🌾 ⚔️ ⚡, đo trước khi chạy migration.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `frontend/static/assets/question/le-hoan-question.json` (mới) | 50 câu sinh bằng script ở scratchpad từ bảng RESEARCH_LH §5 (không vào repo) |
| `frontend/static/js/levels/le-hoan/*` (mới, 10 file) | Khung chương `LE_HOAN` (id 9, key `lh`), 3 màn tối giản dùng asset chương 8 (`PLACEHOLDER`); `questions-data.js` sinh tự động |
| `frontend/templates/gameplay/levels/le-hoan.html` (mới) | Template chương, chưa có khe kỹ năng |
| `backend/migrations/015_le_hoan.sql` (mới) | Chương 9, level 901–903, 3 phần thưởng, 4 thành tựu |
| `backend/routes/pages.py`, `backend/routes/api.py` | 3 route; `VALID_LEVEL_IDS` + 901–903, `VALID_CHAPTER_IDS` + 9 |
| `backend/services/game_service.py` | `CHAPTER_LH_LEVELS` + 4 luật `LH_*` |
| `tools/make_question_data.py` | Mục `le-hoan` + dòng "Chạy:" |
| `frontend/templates/components/home/leaderboard.html` | Tab `chapter-9` "🏅 LÊ HOÀN" |
| `frontend/templates/components/home/chapter.html` | Thẻ Lê Hoàn khoá (Năm 980, "(Lê Đại Hành)") |
| `frontend/templates/quiz.html`, `frontend/static/js/quiz.js` | Nút "Lê Hoàn" + `QUIZ_BANKS['le-hoan']` |
| `tests/test_time_api.py`, `tests/test_app.py` | Route, save-time, tiến trình, luật `LH_*`, BXH, thưởng. Giá trị "sai" đổi sang `chapter-10`/`progress/10`, thêm `level-904`; `levels_total` 27 |
| `.claude/rules/le-hoan-gameplay.md` (mới), `.claude/rules/{backend,assets-32bit,history-content}.md`, `CLAUDE.md` | Ghi chương mới |
| `docs/SUTA_LH_TASK_00.md`, `docs/RESEARCH_LH_QUESTIONS.md`, `docs/SUTA_LH_TASK_SKELETON_01.md`, `docs/REPORT_LH-SKELETON.md` (mới) | Kế hoạch, tra cứu, task card, report |

Không sửa engine, không sửa file nào trong `js/levels/` của chương 1–8. Thay đổi hành vi nhỏ ngoài yêu cầu: không.

## Kết quả test
Màn chơi thử bằng mô phỏng trên trình duyệt thật (Browser pane, server `su-ta-flask-5057`): đặt người chơi tới sách/bia, xoá lính và đá; câu hỏi bấm đáp án đầu tiên (có câu đúng, có câu sai). Màn 3 chạy bằng `update(1/60)` vì pane bị ẩn nên `requestAnimationFrame` dừng.

| # | Test | Kết quả |
|---|---|---|
| S1 | `pytest tests` | PASS — 194 passed, 1 skipped (`test_app.py` skip vì thiếu `SUTA_TEST_DATABASE_URL`) |
| S2 | Migration | PASS trên **DB dev** (015 chạy lúc khởi động server). `/api/game/achievements` có đủ 4 `LH_*` đúng tên, icon, số (215/215 vàng, 35/17 KC); `scope=chapter-9` → 200, `chapter-10` → 400. **`test_app.py` CHƯA CHẠY**: chưa kiểm thưởng 432/646/862 + 28 KC qua `save-time`, chưa kiểm chạy 2 lần |
| S3 | Câu hỏi | PASS. Script đối chiếu JSON với bảng RESEARCH §5: 50/50 khớp từng trường; mọi câu 4 phương án không trùng, `correct` 0–3. Pool 35 + 5 + 5 + 5 = 50, không trùng |
| S4 | Màn 1 | PASS. 4 câu không trùng, đều trong pool màn 1 (9, 15, 10, 7). Thiếu sách bị giữ ở x = 4492 (đích 4512). Đủ 5/5 → "Hoàn thành Màn 1: Thập đạo tướng quân" + "Sang Màn 2" |
| S5 | Màn 2 | PASS. 3 câu đúng thứ tự pool: 5 `phamCuLuong` → 18 `duongVanNga` → 21 `khuongViet` (quizTotal 3). Qua đích → "Sang Màn 3" |
| S6 | Màn 3 | PASS. 3 đợt, hạ 8 lính (609 frame) → panel "Hoàn thành chương Lê Hoàn", đúng nguyên văn LH-00 §5.3. "Chơi lại chương" về màn 1 và xoá `suta.lh.progress` |
| S7 | Chặn vào thẳng | PASS. Không có tiến trình, mở `/le-hoan/3` → về `/le-hoan`. `?debug=1` vào thẳng màn 3 được. sessionStorage chỉ có `suta.lh.progress` |
| S8 | API | Một phần. `scope=chapter-9` 200; khách gọi `progress/9` nhận 401 đúng. Save-time + PUT tiến trình chỉ PASS qua pytest (monkeypatch); **chưa ghi thật vào DB bằng tài khoản** |
| S9 | Hồi quy | PASS. Trang màn 1 của 9 chương trả 200; `chapter.js` mỗi chương đúng `key/id` (tt/1 … dbl/8, lh/9). `/quiz`: 9 bộ JSON, mỗi bộ 50 câu. Console chỉ có 401 của khách, 400 do tôi gọi thử `chapter-10`, và cảnh báo lệch `stage_length` của `maps_dbl.json` (9216 so với 4608) do mượn map chương 8 — hết khi có `maps_lh.json`. Chưa chơi lại các màn này |
| S10 | Giao diện | PASS, bảng dưới |

| Màn hình | Kết quả |
|---|---|
| BXH | 11 tab. 1366 và 1024 px: 2 hàng, không tràn. 812×375 và 375×812: dải tab cuộn ngang bên trong (1390/750 và 1390/330 px), trang không tràn |
| Chọn tướng | 9 thẻ, thẻ cuối "Lê Hoàn" khoá; không tràn ngang: 3 hàng ở 1366/1024/812, 5 hàng ở 375 px |
| `/quiz` (375 px) | 9 nút, không nút nào bị cắt, trang không tràn; bấm "Lê Hoàn" nạp `le-hoan-question.json` |
| Màn 1 | 1366×768: canvas 1362×620; 812×375: canvas 523×221; không thanh cuộn |
| Icon | Đo canvas 64 px, font Segoe UI Emoji: 🏅 1237, 🌾 919, ⚔️ 443, ⚡ 628 px có màu; đối chứng 🪵 0 |

Thêm: lượt thắng màn 3 đặt `suta.cleared.9` trong localStorage của trình duyệt kiểm thử — đã xoá, không còn khoá `suta.cleared.*` nào.

## Vấn đề asset
Không có. Toàn bộ asset là mượn tạm của chương 8.

## Câu hỏi cho team / TODO
- `TODO_MISSING`: nhạc riêng chương 9, hiện phát tạm nhạc chương 8.
- RESEARCH_LH mục 6: vị trí Tây Kết (câu 11), tên "Indrapura" có khó với trẻ nhỏ không (câu 15), niên đại chùa Nhất Trụ (câu 44), tên tỉnh sau sáp nhập 2025 (câu 11, 17, 35, 46).
- Dòng đầu `questions-data.js` do script ghi chung "(Excel của team)"; nguồn thật của chương 9 là bảng RESEARCH_LH §5 (đã ghi ở rule `le-hoan-gameplay.md` và `history-content.md`). Không sửa script để khỏi đụng file chương khác.
- Muốn chạy `test_app.py` cần `SUTA_TEST_DATABASE_URL`.
- Tiếp theo: LH-ENGINE (E1 đạn kéo, E2 gió đẩy lúc nhảy) + prompt Codex `LH_ART_01`.
