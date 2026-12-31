---
name: chapter-skeleton
description: >-
  Bước 2 khi làm chương Sử Ta — dựng khung chương chạy được từ trình duyệt tới database bằng asset mượn của chương trước: thư mục js/levels/<slug>, template, 3 route, migration thưởng và thành tựu, bộ câu hỏi, trang /quiz, bảng xếp hạng, thẻ chọn tướng, test, rule mới. Dùng sau khi nội dung <KEY>-00 đã duyệt.
argument-hint: "[slug chương]"
---

# /chapter-skeleton — khung chương

Chương: `$ARGUMENTS`. Cần `<KEY>-00` **đã duyệt**. Luật chung: `/new-chapter` mục 5.
Mẫu: `docs/SUTA_LCU_TASK_SKELETON_01.md`, `docs/REPORT_LCU-SKELETON.md`; code khung thuần: `git show ffcb046`.

## 1. Task card trước

Viết `docs/SUTA_<KEY>_TASK_SKELETON_01.md` theo mẫu, đối chiếu với code **hiện tại**. Nêu rõ: chưa có gì ở bước này; bật server sẽ **chạy migration trên DB dev** của người dùng. Duyệt rồi mới code.

## 2. Việc cần làm

| Vùng | File | Việc |
|---|---|---|
| Câu hỏi | `assets/question/<slug>-question.json` | `questions.py <KEY> <slug> --write` (skill `/chapter-content`), không gõ tay |
| | `tools/make_question_data.py` | Thêm mục chương với 4 bộ câu, sửa dòng "Chạy:"; rồi `python tools/make_question_data.py <slug>` |
| Chương | `js/levels/<slug>/` | `main, chapter, config, questions-data, dialogue-data, audio-data, level1, level2, level3`. Asset và nhạc trỏ tạm chương trước, ghi `PLACEHOLDER` / `TODO_MISSING`, **không chép ảnh** |
| | `templates/gameplay/levels/<slug>.html` | Kế thừa `gameplay/base.html` |
| Backend | `routes/pages.py` | 3 route `render_chapter_level` |
| | `migrations/NNN_<ten>.sql` | Chương, 3 level, 3 phần thưởng, 4 thành tựu — theo `/add-migration` |
| | `routes/api.py` | `VALID_LEVEL_IDS`, `VALID_CHAPTER_IDS` |
| | `services/game_service.py` | `CHAPTER_<KEY>_LEVELS` + 4 luật |
| Trang web | `components/home/leaderboard.html` | Tab `chapter-<n>` |
| | `components/home/chapter.html` | Thẻ chọn tướng, **để khoá** |
| | `quiz.html`, `js/quiz.js` | Nút và `QUIZ_BANKS` |
| Test | `tests/test_time_api.py`, `tests/test_app.py` | Theo khối chương trước. Giá trị "sai" đang là chương này phải đổi sang chương kế; `levels_total` + 3 |
| Tài liệu | `.claude/rules/<slug>-gameplay.md` | Rule mới có `paths`; thêm vào bảng rule ở `CLAUDE.md`, sửa rule `backend`, `assets-32bit`, `history-content` |

Không sửa engine. Thẻ ở `timeline.html` vẫn khoá tới khi màn 1 thật xong. Soát sót: `git grep -n "<slug chương trước>"` và đối chiếu từng chỗ.

Biểu tượng thành tựu: vẽ thử lên canvas trên Windows 10 trước khi chạy migration; ô trống thì đổi. Migration đã chạy thì không sửa nữa.

## 3. Test

- `python -m pytest tests -q`; migration chạy lần hai không đổi gì.
- `questions.py <KEY> <slug>` khớp 50/50; các bộ câu không trùng nhau.
- Trình duyệt (`/verify-ui`): màn 1 thiếu sách bị giữ, đủ sách → màn 2 → màn 3 → bảng kết đúng nguyên văn; vào thẳng màn 3 bị đưa về màn 1; `?debug=1` vào được.
- API nhận level cuối của chương, từ chối level + 1 và chương kế.
- Bảng xếp hạng, chọn tướng, `/quiz` ở 5 cỡ màn hình; mọi chương cũ vẫn nạp được.

Xong: `/task-report`, cập nhật lộ trình `<KEY>-00`. Kế tiếp: `/chapter-engine`, hoặc `/chapter-level` nếu không có cơ chế mới.
