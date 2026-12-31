---
name: chapter-level
description: >-
  Bước 4–6 khi làm chương Sử Ta — làm thật một màn (1, 2 hoặc 3): soạn prompt vẽ cho Codex và task card màn, soát asset từng Gate, chép vào game, code bố cục, NPC, trận cuối, đo bằng bot, mở thẻ trang chủ, viết report. Dùng khi người dùng nói "làm màn 1", "làm màn 3", "làm bước 5" của một chương.
argument-hint: "[slug chương] [màn 1|2|3]"
---

# /chapter-level — làm một màn

Đối tượng: `$ARGUMENTS`. Luật chung: `/new-chapter` mục 5.
Mẫu: `docs/SUTA_LCU_TASK_L{1,2,3}_01.md`, `docs/REPORT_LCU-L{1,2,3}.md`, code `js/levels/ly-cong-uan/`.

## 1. Thứ tự và điểm dừng

1. **Chuẩn bị**: prompt `docs/CODEX_PROMPT_<KEY>_ART_0<n>.md` (skill `/codex-prompt`) **và** task card `docs/SUTA_<KEY>_TASK_L<n>_01.md`. Dừng, chờ duyệt cả hai.
2. Ghi quyết định vào hai file, đưa **câu lệnh dán cho Codex**, chỉ giao một Gate. Dừng, chờ Codex.
3. Người dùng gõ `/asset-review gate …`. Lặp tới khi đạt (mục 2).
4. Người dùng duyệt bộ asset → chép vào game → code → đo → report. Dừng, chờ chơi tay.

Trong lúc Codex sửa lỗi nhỏ có thể xin code trước bằng ảnh tạm; người dùng không nhận thì **chờ**.

## 2. Asset

- Gate đầu: bảng phác nhận diện + 2–3 asset khó nhất + một nền. Gate sau: phần còn lại. Công cụ hỏng thì biết sớm.
- Kết quả soát và yêu cầu sửa ghi **nối vào cuối prompt** thành mục mới có số, để câu lệnh cho Codex chỉ cần "Đọc mục N".
- Còn vài lỗi khu trú: gộp phần sửa vào Gate kế. Lỗi nhỏ không thấy ở cỡ chơi thật: đề xuất chấp nhận, đừng thêm lượt.
- Yêu cầu của prompt sai hoặc không vẽ nổi (vd. vũ khí vươn quá ô): nhận lỗi, nới yêu cầu, chỉnh vùng đánh trong code.
- Đạt và được duyệt: `python -X utf8 .claude/skills/asset-review/scripts/import_assets.py <slug> <key>` xem trước, rồi `--apply`.
- Xong cả đợt thì tóm tắt kết quả soát vào report màn và xoá prompt.

## 3. Task card màn

Mục tiêu và phần không làm; asset, hitbox; bảng bố cục từng chunk (toạ độ); cơ chế riêng; **mọi câu chữ mới** để duyệt nguyên văn; file; test đo được; câu hỏi Q1… kèm đề xuất; Gate. Đọc code thật khi viết: nhiều lỗi thiết kế lộ ra ở đây.

**Màn 1**: bố cục cố định, mỗi thử thách gặp một mình trước rồi mới trộn; cảnh vào và cảnh cuối với NPC; cứu người hoặc gom vật là tuỳ chọn, không chặn đường. Xong thì mở thẻ ở `timeline.html` và `chapter.html` (`data-unlock-after`, `data-hero`, `data-route`).

**Màn 2**: 3 NPC theo số sách; thoại chép nguyên văn `<KEY>-00` §4; thử thiếu sách ở từng trạm; phần thưởng ghi vào tiến trình, chưa có tác dụng.

**Màn 3**:
- `boss.js` (`state.battle`), `skills.js`, `render-extras.js`, CSS riêng nếu cần; layout thử vào thẳng từng giai đoạn.
- Thắng được cả khi **đủ thưởng** lẫn **không thưởng**, cả nam và nữ. Vật dùng để thắng phải tự hồi, không kẹt.
- Chia hồi để không thắng trong một lần dùng kỹ năng. Đấu trường có mép thì kẹp người chơi hoặc phạt nhẹ, không chết oan.
- "Đánh lại" không sót trạng thái cũ. Cảnh cuối và bảng kết khớp nguyên văn.

## 4. Đo

Cách chạy từng khung: `/chapter-engine` mục 3. Bot chơi trọn màn viết trong scratchpad, ghi thời gian, máu còn, chỗ mất máu. Tối thiểu:

- không thiếu ảnh, không hộp tạm, không còn gọi ảnh chương trước, console sạch (401 của khách là bình thường);
- từng thử thách: đứng yên, làm đúng, làm sai nhịp; báo trước đủ lâu;
- rơi đồ ngẫu nhiên: ≥ 400 lần giả lập; bấm phím ngẫu nhiên hàng nghìn khung không ra ngoài sàn;
- câu hỏi đúng bộ, không trùng; chữ so bằng script với tài liệu đã duyệt;
- nút qua màn, đánh lại, chơi lại chương, về trang chủ;
- `/verify-ui` 5 cỡ; HUD và thông báo không đè hàng máu ở điện thoại ngang;
- màn trước của chương không đổi; có sửa engine thì chạy hồi quy;
- `pytest`.

Lệch so với card khi thử thật thì ghi vào mục "Khác task card" của report.

## 5. Kết thúc

Cập nhật rule chương, lộ trình `<KEY>-00`, rule asset; `/task-report`. Báo người dùng URL chơi thử (`…/<màn>?debug=1` không lưu kỷ lục) và **2–3 điểm cụ thể cần để ý** (chỗ bot mất máu nhiều, trận ngắn hoặc dài hơn mục tiêu). Kế tiếp: màn sau, hoặc `/chapter-music` sau màn 3.
