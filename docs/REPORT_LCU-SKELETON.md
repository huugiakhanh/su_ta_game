# REPORT LCU-SKELETON — Khung chương Lý Công Uẩn

Ngày: 29/12/2026 • **PASS**. Còn 2 phần chưa kiểm: `test_app.py` chưa chạy trên DB test, chưa ghi thật bằng tài khoản.
Task card: [SUTA_LCU_TASK_SKELETON_01.md](SUTA_LCU_TASK_SKELETON_01.md). Yêu cầu người dùng: làm chương 10 từ sheet "10 Lý Công Uẩn"; duyệt LCU-00 và task card này ngày 29/12/2026, gồm cả việc chạy migration 016 trên DB dev.

## Quyết định (người dùng chốt)
- 8 quyết định + Q1–Q5 của LCU-00: xem [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) mục 0.
- Icon thành tựu: giữ 🙏 🤝 🐉 ⛵ sau khi đo.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `assets/question/ly-cong-uan-question.json` (mới) | 50 câu sinh bằng script ở scratchpad từ bảng RESEARCH_LCU §5 |
| `js/levels/ly-cong-uan/*` (mới, 9 file) | Khung `LY_CONG_UAN` (id 10, key `lcu`), 3 màn tối giản dùng asset chương 9 (`PLACEHOLDER`) |
| `templates/gameplay/levels/ly-cong-uan.html` (mới) | Template chương, chưa có khe kỹ năng |
| `backend/migrations/016_ly_cong_uan.sql` (mới) | Chương 10, level 1001–1003, 3 phần thưởng, 4 thành tựu |
| `backend/routes/{pages,api}.py`, `backend/services/game_service.py` | 3 route, id hợp lệ, 4 luật `LCU_*` |
| `tools/make_question_data.py` | Mục `ly-cong-uan` |
| `components/home/{leaderboard,chapter}.html`, `quiz.html`, `js/quiz.js` | Tab BXH, thẻ chọn tướng (khoá), nút trắc nghiệm |
| `tests/{test_time_api,test_app}.py` | Test chương 10; giá trị "sai" đổi sang chương 11, thêm 1004; `levels_total` 30 |
| `CLAUDE.md`, `.claude/rules/*` | Rule mới `ly-cong-uan-gameplay.md`, cập nhật `backend`, `assets-32bit`, `history-content` |

Không sửa engine, không sửa file trong `js/levels/` của chương 1–9.

## Kết quả test
Chơi thử trên trình duyệt thật (khách, server 5057) bằng `update(1/60)` + phím giả lập, đã bỏ lính và đá ở màn 1–2; màn 3 hạ lính bằng `strikeEnemy`. Đây là kiểm luồng, **chưa phải người chơi tay**.

| # | Test | Kết quả |
|---|---|---|
| S1 | `pytest tests` | PASS — 206 passed, 1 skipped |
| S2 | Migration | PASS trên DB dev: 016 chạy lúc khởi động, chạy lại lần hai trả danh sách rỗng; API có đủ 4 `LCU_*`. **`test_app.py` CHƯA CHẠY** (thiếu `SUTA_TEST_DATABASE_URL`): chưa kiểm cộng thưởng thật |
| S3 | Câu hỏi | PASS — JSON khớp bảng 50/50; pool 35 + 5 + 5 + 5 |
| S4 | Màn 1 | PASS — 4 câu không trùng, đúng pool; thiếu 5 sách bị giữ ở x = 4494 (đích 4512) kèm câu nhắc; đủ sách → "Sang Màn 2" |
| S5 | Màn 2 | PASS — câu 7 `vanHanh` → 10 `daoCamMoc` → 47 `lyKhanhVan` → "Sang Màn 3" |
| S6 | Màn 3 | PASS — 3 đợt, 8 lính, 761 frame → panel đúng nguyên văn; "Chơi lại chương" về màn 1, xoá tiến trình |
| S7 | Chặn vào thẳng | PASS — `/3` khi chưa có tiến trình → về màn 1; `?debug=1` vào được màn 2, 3 |
| S8 | API id 2 chữ số | PASS phần đọc: `chapter-10`, `level-1003` → 200; `chapter-11`, `level-1004` → 400. Ghi kỷ lục/tiến trình chỉ kiểm qua pytest, **chưa ghi thật bằng tài khoản** |
| S9 | Hồi quy | PASS phần nạp: 10 trang màn 1 trả 200, 10 `chapter.js` đúng `key/id`, 10 bộ câu hỏi đủ 50. Không chơi lại chương 1–9 (không đổi code chung của màn chơi) |
| S10 | Giao diện | PASS, bảng dưới |

| Màn hình | Kết quả |
|---|---|
| BXH (12 tab) | 1920/1366/1280: 2 hàng, không tràn. 812×375 và 375×812: dải tab cuộn ngang bên trong |
| Chọn tướng (10 thẻ) | 4 hàng, điện thoại dọc 5 hàng; không thẻ nào ra ngoài khung |
| `/quiz` (375 px) | 10 nút, không nút nào bị cắt; bấm "Lý Công Uẩn" nạp đúng file |
| Màn chơi | 1366×768 (màn 3): canvas 1362×655; 812×375 (màn 1): 523×221; không thanh cuộn. **Chưa đo** màn chơi ở 1920, 1280 và điện thoại dọc |
| Icon (px có màu, canvas 80 px) | 🙏 1834, 🤝 2032, 🐉 2111, ⛵ 1750; đối chứng 🪵 0 |

Console: 401 của khách, 400 do gọi thử scope sai, và cảnh báo lệch `stage_length` của `maps_lh.json` (9216 so với 4608) do mượn map — hết khi có `maps_lcu.json`. Dữ liệu thử trong localStorage/sessionStorage đã xoá.

## Vấn đề asset
Không có. Toàn bộ asset là mượn tạm.

## Câu hỏi cho team / TODO
- `TODO_MISSING`: nhạc riêng chương 10.
- RESEARCH_LCU mục 6: nhất là câu 21 (đại xá, bãi ngục) và câu 26 (điện Càn Nguyên).
- Dòng đầu `questions-data.js` do script ghi chung "(Excel của team)"; nguồn thật là bảng RESEARCH_LCU §5.
- Tiếp theo: task card LCU-ENGINE (E1–E7), prompt Codex `LCU_ART_01`.
