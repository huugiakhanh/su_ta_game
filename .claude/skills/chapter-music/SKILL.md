---
name: chapter-music
description: >-
  Bước 7 khi làm chương Sử Ta — soạn prompt Gemini cho 3 bản nhạc nền của chương sao cho khác các chương trước, rồi khi người dùng nộp file thì đo độ dài, độ lớn, chỗ lặp, nhịp và gắn vào game. Dùng khi người dùng nói "làm nhạc chương", "nhạc xong", hoặc thay một bản nhạc.
argument-hint: "[slug chương]"
---

# /chapter-music — nhạc nền chương

Chương: `$ARGUMENTS`. Luật chung: `/new-chapter` mục 5. Mẫu đầy đủ: `docs/archive/GEMINI_PROMPT_LCU_MUSIC.md`.

## A. Soạn prompt → `docs/GEMINI_PROMPT_<KEY>_MUSIC.md`

1. Chép bảng "không gian âm thanh đã dùng" từ prompt chương gần nhất, thêm dòng chương đó. Chọn 2–3 nhạc cụ chủ đạo **chưa chương nào dùng**; ghi rõ đây là lựa chọn của game, không phải khẳng định lịch sử.
2. Yêu cầu chung: 3 bản MP3 44,1 kHz stereo 192 kbps, 60–65 giây, khoảng −11,5 LUFS, không lời, không tiếng động, lặp liền.
3. Mỗi màn: cảm xúc theo nội dung thật của màn, BPM (màn 1 khoảng 110, màn 2 khoảng 85–90 và nhẹ để đọc thoại, màn 3 khoảng 130), nhạc cụ. Ba bản chung một motif ngắn.
4. Câu lệnh tiếng Anh cho từng bản, dán nguyên khối: nêu cảnh, cảm xúc, nhịp, nhạc cụ, motif, **danh sách nhạc cụ cấm** (của chương cũ), không lời, "last bar leads directly into bar 1, no fade-out". Lỗi thường gặp nhất là nhỏ dần ở cuối, nên kèm sẵn câu nhờ tạo lại.
5. Dặn thư mục `frontend/static/assets/audio/<slug>/level1–3.mp3`. Dừng, chờ người dùng nhắn "nhạc xong".

## B. Khi người dùng nộp

1. `python -X utf8 .claude/skills/chapter-music/scripts/measure_music.py <slug>`.
2. Đổi `MUSIC_FILES` trong `audio-data.js`, bỏ `TODO_MISSING`.
3. Trình duyệt: mỗi màn tải đúng file, giải mã được, không cảnh báo. Nhạc chỉ bắt đầu **sau** cảnh chạy vào màn. `pytest`.
4. Ghi bảng kết quả vào mục cuối của prompt, chuyển prompt vào `docs/archive/`, sửa link, rule chương và lộ trình.
5. Nhỏ dần cuối bài: báo số giây; các chương trước người dùng đã chấp nhận nên vẫn gắn, đổi thì chép đè cùng tên. Claude không nghe được: nhờ người dùng xác nhận không có giọng người, không át thoại, đúng cảm xúc.
