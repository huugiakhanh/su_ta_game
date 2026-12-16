# PROMPT NHẠC NỀN — CHƯƠNG 9 LÊ HOÀN (giao Gemini Pro)

Ngày soạn: 15/12/2026 • Người giao: team Sử Ta (Claude soạn) • Theo khuôn [GEMINI_PROMPT_DBL_MUSIC.md](GEMINI_PROMPT_DBL_MUSIC.md).
**XONG 16/12/2026** — team nộp 3 bản, đã tích hợp (kết quả kiểm ở mục 6). Bước "Nhạc" của [SUTA_LH_TASK_00.md](../SUTA_LH_TASK_00.md).

Lúc soạn, chương 9 **mượn tạm** 3 bản của chương 8 (`MUSIC_FILES` trong `js/levels/le-hoan/audio-data.js`). Bộ mới phải **nghe khác hẳn chương 2–8**:

| Chương | Không gian âm thanh đã dùng — tránh lặp lại |
|---|---|
| 2 Bà Triệu | rừng núi, voi, **cồng chiêng** |
| 3 Lý Nam Đế | sông Hồng, đồng bằng, công thành; **đàn bầu, đàn tranh rải như sóng nước, kèn bầu** |
| 4 Triệu Việt Vương | **đầm lầy, ban đêm, lau sậy, du kích**; trống trận trầm, đàn đáy |
| 5 Mai Hắc Đế | **miền Trung nắng gió, dân phu**, nhịp đòn gánh, hò ví xứ Nghệ, đàn nguyệt |
| 6 Phùng Hưng | **làng đá ong, sức vóc trai tráng**, trống cái bước nặng, đàn tứ, **trống đồng chủ đạo, tù và**, đêm vây thành bằng lửa |
| 7 Ngô Quyền | **cửa sông ra biển, mái chèo, thủy triều**, sáo trúc chủ đạo, đàn tam thập lục, **ốc biển**, trống trận lớn, thủy chiến ban ngày |
| 8 Đinh Bộ Lĩnh | **đồng cỏ chăn trâu, trò trẻ cờ lau**; kèn lá, sáo mục đồng, trống cơm, sênh tiền, **đàn tỳ bà**; **nhịp vó ngựa** |
| 9 Lê Hoàn (bộ này) | **quân ngũ và vách đá**: **đàn đá** (tiếng đá gõ trong, vang) chủ đạo, **đàn hồ** (đàn kéo trầm ấm), **trống con đánh nhịp hành quân**, **chũm chọe**; màn 2 thêm **chuông nhỏ, mõ**; nghiêm trang, kỷ luật, chắc chắn |

Màn 3 cũng có sông Bạch Đằng như chương 7 nên dễ bị giống nhất: **không** dùng nhịp chèo, ốc biển, sáo trúc chạy nhanh.

Nhạc cụ ở đây chọn để 9 chương nghe khác nhau, **không phải** khẳng định thế kỷ 10 dùng đúng các nhạc cụ này.

## 1. Bối cảnh (dán cho Gemini)

Game "Sử Ta" là game pixel art 2D giáo dục lịch sử Việt Nam, chạy trên web. Chương 9 kể về Lê Hoàn và cuộc kháng chiến chống Tống năm 981. Màn 1 (965–971): chàng trai Lê Hoàn theo Đinh Liễn đi dẹp loạn sứ quân, qua rừng Thanh Hóa nhiều sói, núi đá vôi Hoa Lư lộng gió, châu thổ có trại tàn quân; lập công, lên chức dần tới Thập đạo tướng quân. Màn 2 (979–980): quân Tống sắp tràn sang; người chơi gặp tướng Phạm Cự Lượng, Thái hậu Dương Vân Nga, hai thiền sư Khuông Việt và Pháp Thuận, gom lương thảo, đi từ kinh đô Hoa Lư qua cửa biển tới biên ải Lạng Sơn. Màn 3 (981): cắm cọc chặn cửa sông Bạch Đằng, dụ chiến thuyền Tống mắc cọc, rồi giả thua để nhử tướng Hầu Nhân Bảo cưỡi ngựa vào hẻm núi Chi Lăng, mưa tên từ hai vách đá. Hình ảnh nổi bật: vách đá dựng đứng, gió núi, hàng quân, cờ xí, hẻm núi hẹp.

## 2. Yêu cầu kỹ thuật (giữ giống bộ nhạc các chương trước để game phát đồng nhất)

| Mục | Yêu cầu |
|---|---|
| Số bản | 3 (mỗi màn 1 bản) |
| Độ dài | 60–65 giây, **lặp liền mạch**: đoạn cuối nối thẳng vào đoạn đầu, **không fade-in, không fade-out**, không khoảng lặng ở đầu/cuối, không nốt ngân tắt dần ở cuối |
| Định dạng | MP3, 44,1 kHz, stereo, 192 kbps (≤ 1,6 MB/bản) |
| Độ lớn | khoảng **−11,5 LUFS** tích hợp, true peak ≤ −1 dBTP |
| Lời | **Không lời**, không giọng hát, không hò, không hô, không tụng kinh, không tiếng nói |
| Tên file | `level1.mp3`, `level2.mp3`, `level3.mp3` |

Không dùng giai điệu có bản quyền hay bài dân ca/quốc ca/nhạc lễ có sẵn; sáng tác mới. Thang ngũ cung Việt. Không chèn tiếng động (gió, nước, sói, ngựa, binh khí): game tự phát.

Lưu ý từ bộ chương 3–8: phần lớn bản bị **nhỏ dần 1–2,5 s ở cuối** và **thưa/nhỏ ở đầu** dù prompt đã cấm; mới có `level1` chương 8 đạt cả hai đầu. Câu lệnh mục 4 vì thế yêu cầu thêm: đủ nhạc cụ ngay từ ô nhịp 1, ô nhịp cuối là câu trống dồn nối về đầu. Khi nhận bài, nghe đoạn nối trước khi nộp; bản nào còn nhỏ dần thì tạo lại.

## 3. Ba bản nhạc

Ba bản dùng chung một **motif Lê Hoàn** ngắn (4–5 nốt, đi lên, dứt khoát): màn 1 trẻ trung, màn 2 chậm và chín chắn, màn 3 hào hùng. Nên tạo 3 bản trong cùng một cuộc trò chuyện để giữ motif.

**`level1.mp3` — Màn 1 "Thập đạo tướng quân"**: rừng Thanh Hóa, núi đá vôi Hoa Lư, trại tàn quân ở châu thổ; né sói vồ, gió thổi ngược, cung thủ nỏ, đá lăn; lên chức 3 lần. Cảm xúc: hăng hái, gan dạ, kỷ luật, càng đi càng vững vàng; ban ngày thoáng đãng. ~116–124 BPM, nhịp 4/4 hành quân. Nhạc cụ: **trống con** đánh nhịp hành quân gọn làm xương sống, **đàn đá** giai điệu chính trong và sáng, **đàn hồ** đáp câu, chũm chọe nhỏ điểm cuối câu, bass gảy chắc, lớp chiptune sáng. Không cồng chiêng, không tỳ bà, không kèn lá/sáo mục đồng, không trống cơm, không nhịp vó ngựa.

**`level2.mp3` — Màn 2 "Chiêu mộ hiền tài"**: kinh đô Hoa Lư, cửa biển có thủy triều, đường lên biên ải; gặp tướng, Thái hậu và hai thiền sư; nhiều hội thoại, câu hỏi. Cảm xúc: trang nghiêm, lo việc nước, bình tĩnh trước nguy cơ, ấm áp lòng người; nhẹ để không át hội thoại. ~80–88 BPM. Nhạc cụ: **đàn hồ** giai điệu chính trầm ấm, kéo dài, **đàn đá** gõ thưa đáp câu, **mõ** giữ nhịp đều rất nhẹ, **chuông nhỏ** điểm đầu đoạn, nền dây trầm ổn định. Không tụng kinh, không cồng chiêng, không đàn tam thập lục, không đàn tranh rải sóng, không tiếng gỗ đóng cọc, không côn trùng đêm.

**`level3.mp3` — Màn 3 "Phá Tống"**: một bản dùng cho cả hai trận: chiến thuyền ở cửa sông Bạch Đằng và phục kích ở hẻm núi Chi Lăng. Cảm xúc: căng như dây cung, mưu trí, dồn ép từng bước rồi bung ra quyết thắng; nặng và chắc như vách đá. ~132–140 BPM. Nhạc cụ: **trống con + trống lớn đánh đối đáp** (như hai cánh quân hai bên vách) làm xương sống, **đàn đá gõ nhanh lặp câu ngắn** làm riff chính, **đàn hồ kéo gắt** ở bè trầm, motif Lê Hoàn vang lên ở cao trào do đàn đá và đàn hồ cùng chơi, **chũm chọe** nhấn mạnh, bass mạnh, lớp chiptune nhịp nền. Không nhịp chèo, không ốc biển, không sáo trúc chạy nhanh, không nhịp vó ngựa, không tỳ bà, không trống đồng làm chủ đạo, không tù và, không kèn bầu, không cồng chiêng.

## 4. Câu lệnh cho Gemini Pro (mỗi bản một lần, dán nguyên khối)

`level1.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Lê Hoàn, Vietnam in the 10th century. Level 1 "General of the Ten Armies": a brave young soldier marches through the wild forests of Thanh Hóa, the windy limestone cliffs of Hoa Lư and a river delta with rebel camps, facing wolves, headwinds, crossbowmen and rolling boulders, and is promoted step by step until he commands ten armies. Mood: eager, courageous, disciplined, growing steadier and prouder; open daylight. Tempo about 116–124 BPM, 4/4 marching feel. Instruments: a crisp small hide drum playing a marching pattern as the backbone, đàn đá (Vietnamese stone lithophone) carrying a clear, bright melody, đàn hồ (low, warm two-string fiddle) answering phrases, small hand cymbals closing phrases, firm plucked bass, a bright chiptune layer. The melody is built on a short, decisive rising motif of 4–5 notes, the "Lê Hoàn motif". No gongs, no tỳ bà lute, no leaf whistle, no herdsman's flute, no rice drum, no galloping horse rhythm, no sound effects. No vocals, no chanting, no work-song calls, no speech. Seamless loop: every instrument plays from bar 1, and the last bar is a full-volume drum fill that leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level2.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Lê Hoàn, Vietnam in the year 980. Level 2 "Gathering the Wise": invasion is coming, and the player travels from the royal capital of Hoa Lư past a tidal sea gate to the mountain frontier, meeting a loyal general, the Queen Mother and two Buddhist monks, and collecting rice for the army, with many dialogue and quiz screens. Mood: solemn, caring for the country, calm in the face of danger, warm and trusting; softer than the other levels so dialogue stays clear. Tempo about 80–88 BPM. Instruments: đàn hồ (low, warm two-string fiddle) carrying a long-breathed, dignified melody, sparse đàn đá (Vietnamese stone lithophone) answering, a wooden fish block (mõ) keeping a very soft steady pulse, a small clear hand bell marking the start of sections, a stable low string pad. The melody is a slow, mature version of the "Lê Hoàn motif", a short, decisive rising motif of 4–5 notes. No gongs, no hammered dulcimer, no zither water arpeggios, no stake-driving thuds, no night insects, no sound effects. No vocals, no Buddhist chanting, no work-song calls, no speech. Seamless loop: every instrument plays from bar 1, and the last bar keeps the pulse going and leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs, ritual music or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level3.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Lê Hoàn, Vietnam in the year 981. Level 3 "Breaking the Song Invasion": one track for two battles. First, defenders plant stakes across a river mouth and lure enemy warships onto them; then they feign retreat to draw the enemy commander, on horseback with a great glaive, into a narrow mountain gorge, where arrows rain from both cliffs. Mood: tense as a drawn bow, cunning, closing in step by step, then bursting into decisive victory; heavy and solid like rock walls. Tempo about 132–140 BPM. Instruments: small and large hide drums in call-and-response, like two wings of an army on opposite cliffs, as the backbone, fast repeating đàn đá (Vietnamese stone lithophone) figures as the main riff, aggressive low đàn hồ (two-string fiddle) strokes, sharp hand cymbal accents, strong bass, a chiptune rhythm bed; at the climax the lithophone and fiddle play together a heroic version of the "Lê Hoàn motif", a short, decisive rising motif of 4–5 notes. No rowing rhythm, no conch horn, no fast flute runs, no galloping horse rhythm, no tỳ bà lute, no bronze drum as lead, no buffalo horn, no kèn bầu, no gongs, no sound effects. No vocals, no chanting, no battle cries, no speech. Seamless loop: every instrument plays from bar 1, and the last bar is a full-volume drum fill that leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

## 5. Giao nộp và tích hợp

- Nộp 3 file vào `frontend/static/assets/audio/le-hoan/` (thư mục mới), đúng tên ở mục 2.
- Claude kiểm: độ dài, định dạng, độ lớn + true peak (ffmpeg `ebur128`), chỗ nối lặp, khoảng lặng và độ nhỏ dần ở đầu/cuối; rồi đổi `MUSIC_FILES` trong `js/levels/le-hoan/audio-data.js` sang `audio/le-hoan/` và bỏ ghi chú `TODO_MISSING`. Claude không nghe được, nên "không lời" và cảm xúc bài do người dùng xác nhận khi chơi.
- Xong việc: ghi kết quả kiểm vào mục 6, chuyển file prompt này vào `docs/archive/`.

## 6. Kết quả kiểm (16/12/2026)

| File | Độ dài | Định dạng | Độ lớn | True peak | Lặng đầu / cuối | Đoạn lặp engine (−45 dB) |
|---|---|---|---|---|---|---|
| `level1.mp3` | 66,7 s | mp3 44,1 kHz stereo 192 kbps, 1,61 MB | −11,6 LUFS | +0,4 dBFS | 0,07 / 2,71 s | 0,07–64,00 s (63,9 s) |
| `level2.mp3` | 62,0 s | như trên, 1,50 MB | −11,8 LUFS | 0,0 dBFS | 0,05 / 1,05 s | 0,05–60,99 s (60,9 s) |
| `level3.mp3` | 66,9 s | như trên, 1,61 MB | −12,3 LUFS | +0,4 dBFS | 0,07 / 2,71 s | 0,07–64,17 s (64,1 s) |

- Khoảng lặng đầu/cuối: engine tự cắt (`audio.js loopPoints`). Chỗ nối không tách tiếng: bước nhảy mẫu 0,005–0,008, so với p99 0,05–0,11.
- Mức so với thân bài, mỗi 0,25 s (sau khi engine cắt lặng):
  - `level1`: 3 s đầu thưa theo nhịp gõ (−7…−31 dB); cuối giữ mức tới 0,75 s cuối (−10 → −19 dB).
  - `level2`: 3 s đầu thưa (−6…−33 dB); **2,75 s cuối nhỏ dần** (−12 → −40 dB).
  - `level3`: **đạt cả hai đầu** — 3 s đầu −2…−7 dB; chỉ 0,5 s cuối nhỏ (−8, −16 dB).
- Nhịp (ước lượng bằng script, có thể lệch bội số): `level1` ~120, `level2` ~83 (đúng yêu cầu); `level3` ~120, **chậm hơn yêu cầu** 132–140.
- `level1`, `level3` dài hơn 65 s và nhỉnh hơn 1,6 MB một chút; true peak vượt −1 dBTP như các chương trước. Không ảnh hưởng phát.
- Trình duyệt: 3 file trả 200 và giải mã được (2 kênh); mỗi màn tải đúng `audio/le-hoan/levelN.mp3` khi bắt đầu chơi, không cảnh báo âm thanh. `pytest` 194 passed, 1 skipped.
- Người dùng chốt 16/12/2026: **giữ nguyên** `level2` dù nhỏ dần ở cuối. Sau này muốn đổi bản nào thì chép đè cùng tên, không phải sửa code.
- Claude không nghe được nên chưa xác nhận "không lời" và cảm xúc bài; người dùng nghe khi chơi.
