---
paths:
  - "frontend/static/js/levels/**/questions-data.js"
  - "frontend/static/js/levels/**/dialogue-data.js"
  - "backend/data/library_heroes.json"
  - "frontend/static/assets/question/**"
  - "frontend/templates/history.html"
  - "frontend/templates/components/home/timeline.html"
---

# Nội dung lịch sử — Source of Truth của team

Các file này chứa **nội dung lịch sử**: tên người, địa danh, năm, sự kiện, câu hỏi, đáp án, giải thích, lời thoại, cốt truyện, bài viết thư viện.

- **Không tự sửa, không tự viết thêm, không "sửa cho đúng"**, kể cả lỗi chính tả hay dấu câu. Nghi ngờ sai → hỏi team, ghi vào report.
- Nội dung chép **nguyên văn** từ nguồn của team: `questions-data.js` từ file Excel (sinh bằng script); `dialogue-data.js` từ task card TT-NPC-01 mục 5 và TT-BOSS-01 mục 5.3–5.4; `library_heroes.json` từ các trang thư viện cũ.
- Đáp án đầu tiên trong `dialogue-data.js` là đáp án đúng (giao diện tự xáo).
- Thiếu nội dung → để chỗ trống/ghi `TODO_MISSING` và báo, không bịa. Ví dụ đang chờ: mục `nguyen-hue` trong thư viện (đang tạm dùng nội dung Trưng Trắc), câu 41 bộ câu hỏi Trưng Trắc (tạm loại — đáp án lưu dạng số ngày Excel).
- Được phép: đổi cấu trúc/định dạng chứa nội dung (vd. HTML → JSON) **miễn nội dung giữ nguyên từng chữ** — kiểm bằng script so sánh trước/sau, không gõ lại tay. Vd. `trieu-quang-phuc-question.json` chuyển từ Excel sheet "4 Triệu Việt Vương" bằng script đọc xlsx, đối chiếu 50/50 câu (TQP-SKELETON). Ngoại lệ: `mai-hac-de-question.json` do Claude soạn có nguồn theo yêu cầu người dùng (`docs/RESEARCH_MHD_QUESTIONS.md`), không phải từ Excel; `phung-hung-question.json` giữ 17 câu Excel, sửa 13, thay 20 theo `docs/RESEARCH_PH_QUESTIONS.md` (người dùng duyệt); `ngo-quyen-question.json` giữ 40 câu Excel sheet "7 Ngô Quyền", sửa 4, thay 6 theo `docs/RESEARCH_NQ_QUESTIONS.md` (người dùng duyệt 11/11/2026). `dinh-bo-linh-question.json` giữ 37 câu Excel sheet "8 Đinh Bộ Lĩnh", sửa 11, thay 2 theo `docs/RESEARCH_DBL_QUESTIONS.md` (người dùng duyệt 14/11/2026). `le-hoan-question.json` **viết lại cho trẻ 4–12 tuổi** theo yêu cầu người dùng: giữ ý 40 câu Excel sheet "9 Lê Hoàn", thay 10; nguồn là bảng `docs/RESEARCH_LH_QUESTIONS.md` §5 (người dùng duyệt 30/11/2026), sinh bằng script, không phải từ Excel. `ly-cong-uan-question.json` làm cùng cách: giữ ý 41 câu Excel sheet "10 Lý Công Uẩn", thay 9; nguồn là bảng `docs/RESEARCH_LCU_QUESTIONS.md` §5 (người dùng duyệt 29/12/2026).
