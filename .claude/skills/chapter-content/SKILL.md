---
name: chapter-content
description: >-
  Bước 1 khi làm chương Sử Ta — tra nguồn sử, viết lại 50 câu hỏi cho trẻ 4–12 tuổi và soạn task card tổng docs/SUTA_<KEY>_TASK_00.md (thiết kế 3 màn, thoại NPC, câu kết, chia bộ câu hỏi, phần thưởng, thành tựu, danh sách asset). Chỉ viết tài liệu, không đổi code. Dùng sau khi kế hoạch chương được duyệt, hoặc khi cần soạn hay sửa bộ câu hỏi của một chương.
argument-hint: "[slug chương, vd. ly-thuong-kiet]"
---

# /chapter-content — nội dung chương (`<KEY>-00`)

Chương: `$ARGUMENTS`. Luật chung: skill `/new-chapter` mục 5. Mẫu: `docs/SUTA_LCU_TASK_00.md`, `docs/RESEARCH_LCU_QUESTIONS.md`.

## 1. Tra nguồn

- Theo skill `/research`. Kiểm **từng** câu trong sheet và từng chi tiết của A1 sẽ thành thoại, đáp án, câu kết.
- Nêu đúng mức đã đọc: trang gốc, bản trích, hay chỉ tóm tắt kết quả tìm kiếm. Hai trang chép lẫn nhau không tính là hai nguồn.
- Lỗi hay gặp trong sheet: giải thích trái với đáp án; gộp nhiều nơi hoặc nhiều đời vua làm một; chức quan lúc sau gán cho lúc trước; lời tuyệt đối ("không mất một giọt máu"); chi tiết không hợp trẻ; chi tiết không có nguồn.

## 2. `docs/RESEARCH_<KEY>_QUESTIONS.md`

Sáu mục: kết luận và độ chắc chắn → phát hiện ảnh hưởng thiết kế (H1, H2…) → nguồn → đối chiếu từng câu (viết lại / thay, lý do) → **bộ 50 câu mới** → cần team xác nhận.

Bảng câu hỏi đúng 8 cột, script phụ thuộc vào dạng này:

`| STT | Câu hỏi | A | B | C | D | Đúng | Giải thích |` — cột Đúng là một chữ A–D, câu thay ghi `47 ✱`.

Cách viết: câu ngắn, từ dễ, hỏi một ý; giải thích một câu; nhiễu cùng loại với đáp án nhưng sai rõ; không đánh đố ngày tháng. Chuyện dân gian ghi "sử cũ kể", "truyền thuyết kể". Câu không có nguồn thì thay.

Kiểm: `python -X utf8 .claude/skills/chapter-content/scripts/questions.py <KEY>`.

## 3. `docs/SUTA_<KEY>_TASK_00.md`

| Mục | Nội dung |
|---|---|
| 0 | Quyết định người dùng đã chốt; mặc định; Q1… chờ chốt kèm đề xuất |
| 1 | Thông số (slug, id, key, level, URL, asset, thẻ trang chủ) |
| 2 | Lộ trình, mỗi bước ghi phụ thuộc |
| 3 | 3 màn theo vùng; chia bộ câu hỏi; phần thưởng màn 2; cơ chế mới E1… |
| 4 | Thoại 3 NPC màn 2: lời vào, tình huống, 1 đáp án đúng (đặt đầu tiên) + nhiễu, phản hồi, lời trao thưởng |
| 5 | Tên màn, câu thông báo, thoại dẫn, cảnh cuối màn 3, bảng kết chương |
| 6 | Asset: chép lại cùng ID / vẽ mới theo 3 đợt |
| 7 | Danh sách việc chờ duyệt |
| 8 | Vàng, kim cương, 4 thành tựu |
| 9 | Gate |

Khuôn đã ổn định, chỉ đổi khi có lý do:

- **Màn 1** khoảng 12 chunk: 5 sách, 4 câu hỏi, một chỗ nghỉ; dạy từng thử thách trước khi trộn; NPC dẫn đường.
- **Màn 2** khoảng 10 chunk: 10 sách, 3 NPC mở ở 3 / 6 / 10 sách, mỗi NPC một phần thưởng; có vật gom không bắt buộc.
- **Màn 3** một đấu trường: 2–3 giai đoạn, cảnh cuối, bảng kết chương. Phần thưởng màn 2 **chỉ** có tác dụng ở đây và **không có vẫn phải thắng được**.
- Câu hỏi: 5 câu × 3 NPC, 35 câu còn lại cho màn 1, không câu nào ở hai bộ.
- Vàng và kim cương cao hơn chương trước khoảng 20%. Thành tựu: qua màn 1, qua màn 2, qua chương, tổng thời gian dưới mốc. Tên không trùng tên trong các migration cũ.
- Dữ liệu mang sang màn 3: dùng cột có sẵn `rescued` (0–5), `stakes` (0–6) trước khi nghĩ tới cột mới.

Chỗ hư cấu của game phải ghi là hư cấu. Trẻ có thể tin là thật thì câu kết chương nên nói rõ.

## 4. Gate

1. Script câu hỏi đạt; mỗi câu có nguồn hoặc nằm ở mục "cần team xác nhận".
2. Báo người dùng: bao nhiêu câu giữ ý, bao nhiêu câu thay; bảng các chỗ viết khác A1; phần nguồn yếu.
3. Người dùng duyệt → ghi trạng thái. Từ đây mục 4, 5 và bảng câu hỏi là **Source of Truth**. Sang `/chapter-skeleton`.
