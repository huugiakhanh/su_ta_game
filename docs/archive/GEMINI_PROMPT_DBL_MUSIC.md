# PROMPT NHẠC NỀN — CHƯƠNG 8 ĐINH BỘ LĨNH (giao Gemini Pro)

Ngày soạn: 15/11/2026 • Người giao: team Sử Ta (Claude soạn) • Theo khuôn [GEMINI_PROMPT_NQ_MUSIC.md](GEMINI_PROMPT_NQ_MUSIC.md).
**XONG 15/11/2026** — team nộp 3 bản, đã tích hợp (kết quả kiểm ở mục 6). Bước "Nhạc" của [SUTA_DBL_TASK_00.md](../SUTA_DBL_TASK_00.md).

Chương 8 đang **mượn tạm** 3 bản của chương 7 (`MUSIC_FILES` trong `js/levels/dinh-bo-linh/audio-data.js`). Bộ mới phải **nghe khác hẳn chương 2–7**:

| Chương | Không gian âm thanh đã dùng — tránh lặp lại |
|---|---|
| 2 Bà Triệu | rừng núi, voi, **cồng chiêng** |
| 3 Lý Nam Đế | sông Hồng, đồng bằng, công thành; **đàn bầu, đàn tranh rải như sóng nước, kèn bầu** |
| 4 Triệu Việt Vương | **đầm lầy, ban đêm, lau sậy, du kích**; trống trận trầm, đàn đáy |
| 5 Mai Hắc Đế | **miền Trung nắng gió, dân phu**, nhịp đòn gánh, hò ví xứ Nghệ, đàn nguyệt |
| 6 Phùng Hưng | **làng đá ong, sức vóc trai tráng**, trống cái bước nặng, đàn tứ, **trống đồng chủ đạo, tù và**, đêm vây thành bằng lửa |
| 7 Ngô Quyền | **cửa sông ra biển, mái chèo, thủy triều**, sáo trúc chủ đạo, đàn tam thập lục, **ốc biển**, trống trận lớn, thủy chiến ban ngày |
| 8 Đinh Bộ Lĩnh (bộ này) | **núi đá vôi Hoa Lư, đồng cỏ chăn trâu, trò trẻ cờ lau**; **kèn lá, sáo mục đồng ngắn, trống cơm, sênh tiền, đàn tỳ bà**; **nhịp vó ngựa**; trận công thành **lúc chạng vạng** |

## 1. Bối cảnh (dán cho Gemini)

Game "Sử Ta" là game pixel art 2D giáo dục lịch sử Việt Nam, chạy trên web. Chương 8 kể về Đinh Bộ Lĩnh và công cuộc dẹp loạn 12 sứ quân (thế kỷ 10, lên ngôi năm 968). Màn 1: cậu bé Đinh Bộ Lĩnh chăn trâu ở Hoa Lư, giữa núi đá vôi và hang động, cùng lũ trẻ lấy bông lau làm cờ bày trận; cuối màn bị quân người chú đuổi, chạy qua cầu, tương truyền có rồng vàng hiện lên che chở. Màn 2: Đinh Bộ Lĩnh trưởng thành chiêu mộ hiền tài (Trần Lãm ở Bố Hải Khẩu, Phạm Bạch Hổ ở Đằng Châu, Đinh Điền và Nguyễn Bặc ở Hoa Lư), cắm cờ lau chiếm đồn của các sứ quân trên vùng châu thổ. Màn 3: phá thành Đỗ Động của sứ quân Đỗ Cảnh Thạc lúc chạng vạng — tên nỏ bắn loạt từ đài cao, kho lương bốc cháy, kỵ binh xông ngang, cuối cùng thành thất thủ. Hình ảnh nổi bật: núi đá vôi dựng đứng, ruộng và đồng cỏ, đàn trâu, cờ lau trắng phất trong gió, đồn trại, trời chiều đỏ cam.

## 2. Yêu cầu kỹ thuật (giữ giống bộ nhạc các chương trước để game phát đồng nhất)

| Mục | Yêu cầu |
|---|---|
| Số bản | 3 (mỗi màn 1 bản) |
| Độ dài | 60–65 giây, **lặp liền mạch**: đoạn cuối nối thẳng vào đoạn đầu, **không fade-in, không fade-out**, không khoảng lặng ở đầu/cuối, không nốt ngân tắt dần ở cuối |
| Định dạng | MP3, 44,1 kHz, stereo, 192 kbps (≤ 1,6 MB/bản) |
| Độ lớn | khoảng **−11,5 LUFS** tích hợp, true peak ≤ −1 dBTP |
| Lời | **Không lời**, không giọng hát, không hò, không hô, không tiếng nói |
| Tên file | `level1.mp3`, `level2.mp3`, `level3.mp3` |

Không dùng giai điệu có bản quyền hay bài dân ca/quốc ca có sẵn; sáng tác mới. Thang ngũ cung Việt.

Lưu ý từ bộ chương 3–7: cả 5 bộ đều bị **nhỏ dần 1–2,5 s ở cuối** và phần lớn **thưa/nhỏ 2,5–3 s đầu** dù prompt đã cấm (chương 7: chỉ `level3` có 3 s đầu đạt). Câu lệnh mục 4 nhắc rõ; khi nhận bài, nghe đoạn nối trước khi nộp, bản nào còn nhỏ dần thì tạo lại.

## 3. Ba bản nhạc

**`level1.mp3` — Màn 1 "Cờ lau Hoa Lư"**: bãi chăn trâu ven làng, núi đá vôi và hang Hoa Lư, đồi có trạm canh; thuần trâu, đỡ bùn trẻ làng bên, rắn trong hang, đá lăn, heo rừng, nhảy thân cây trên dòng nước xiết, núp bụi lau lẻn qua lính tuần; cuối màn rượt đuổi tới cầu. Cảm xúc: tinh nghịch, hồn nhiên, tuổi thơ gan dạ, ban ngày trong trẻo, có chút kỳ vĩ của núi đá. ~118–126 BPM. Nhạc cụ: **kèn lá** (tiếng lá thổi) hoặc **sáo mục đồng ngắn** giai điệu chính vui tươi, **trống cơm** nảy nhịp nhún nhảy, **sênh tiền** lắc điểm nhịp, đàn tỳ bà gảy nhanh đáp câu, bass gảy nhẹ, lớp chiptune sáng. Không cồng chiêng, không đàn bầu, không đàn tranh rải sóng, không trống đồng, không đàn tứ, không ốc biển, không nhịp mái chèo.

**`level2.mp3` — Màn 2 "Chiêu mộ hiền tài"**: cửa sông Bố Hải Khẩu, châu thổ Đằng Châu, doanh trại Hoa Lư; gặp ba người hiền tài, có hội thoại và câu hỏi; hạ quân giữ đồn rồi cắm cờ lau. Cảm xúc: chí lớn đang thành hình, chân thành, đoàn kết, từng bước tập hợp lực lượng; nhẹ để không át hội thoại. ~92–100 BPM. Nhạc cụ: **đàn tỳ bà** giai điệu chính ấm và trang trọng, **trống cơm** giữ nhịp đi đều (nhỏ), **phách tre** điểm nhịp thưa, sáo mục đồng đáp câu (nhắc lại motif màn 1 nhưng chậm và trưởng thành hơn), nền dây trầm ổn định. Không côn trùng đêm, không đàn tranh rải sóng, không đàn đáy, không đàn nguyệt, không ốc biển, không đàn tam thập lục.

**`level3.mp3` — Màn 3 "Phá thành Đỗ Động"**: trận công thành lúc chạng vạng. Tên nỏ bắn loạt từ đài cao, lính khiên giáo, ném thùng đuốc đốt kho lương; boss cưỡi ngựa xông ngang màn rồi xuống ngựa chém đại đao; thành thất thủ. Cảm xúc: căng thẳng rồi dồn dập, khí thế quân cờ lau tràn lên, ánh lửa chiều tà; khác đêm vây thành chương 6 và thủy chiến ban ngày chương 7. ~140–148 BPM. Nhạc cụ: **nhịp vó ngựa phi** (hình nhịp ba nốt dồn trên trống da + gõ gỗ) làm xương sống, **trống trận** nhấn mạnh đầu ô nhịp, **đàn tỳ bà vê (tremolo) gắt** làm riff chính, kèn lá / sáo mục đồng ngắn chói ở cao trào (biến thể motif màn 1 — cậu bé cờ lau đã thành tướng), sênh tiền dồn, bass mạnh, lớp chiptune nhịp nền. Không trống đồng làm chủ đạo, không tù và, không ốc biển, không kèn bầu, không cồng chiêng.

## 4. Câu lệnh cho Gemini Pro (mỗi bản một lần, dán nguyên khối)

`level1.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Đinh Bộ Lĩnh, Vietnam in the 10th century. Level 1 "Reed Flags of Hoa Lư": a boy herding water buffalo in the countryside of Hoa Lư, among towering limestone karst peaks and caves; children playing war games with reed-flower flags; taming a wild buffalo, dodging mud, snakes, rolling rocks and wild boars, hopping across floating logs on a rushing stream, sneaking past patrols in the reeds, and finally a chase to a bridge. Mood: playful, mischievous, brave childhood, bright clear daylight, with a touch of grandeur from the mountains. Tempo about 118–126 BPM. Instruments: a leaf whistle or short herdsman's bamboo flute carrying a cheerful melody, Vietnamese rice drum (trống cơm) giving a bouncy pulse, sênh tiền (coin clappers) shaking accents, quick plucked tỳ bà (pear-shaped lute) answering phrases, light plucked bass, a bright chiptune layer. No gongs, no monochord đàn bầu, no zither water arpeggios, no bronze drum, no đàn tứ, no conch horn, no rowing rhythm. No vocals, no chanting, no work-song calls, no speech. Seamless loop: the last bar must lead directly into the first bar at full energy; no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level2.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Đinh Bộ Lĩnh, Vietnam in the 10th century. Level 2 "Gathering the Talented": a river mouth, the wide river delta and a mountain army camp, where the young leader recruits loyal generals, with dialogue and quiz screens, and his men capture enemy outposts by planting white reed flags. Mood: a great ambition taking shape, sincere, united, steadily gathering strength; softer than the other levels so dialogue stays clear. Tempo about 92–100 BPM. Instruments: tỳ bà (pear-shaped lute) carrying a warm, dignified melody, soft rice drum (trống cơm) keeping a steady walking pulse, sparse bamboo clappers, a short herdsman's bamboo flute answering with a slower, more mature version of a playful childhood motif, a stable low string pad. No night insects, no zither water arpeggios, no đàn đáy, no đàn nguyệt, no conch horn, no hammered dulcimer, no gongs. No vocals, no chanting, no work-song calls, no speech. Seamless loop: the last bar must lead directly into the first bar; no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level3.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game about Đinh Bộ Lĩnh, Vietnam in the 10th century. Level 3 "Storming Đỗ Động Citadel": a siege at dusk under an orange-red sky. Volleys of crossbow bolts rain from a high tower, shield-and-spear guards hold the line, torch barrels set the granaries ablaze, the enemy warlord charges across on horseback, then fights on foot with a great glaive until the citadel falls. Mood: tense, then driving and relentless, the reed-flag army surging forward in firelight at sunset; not a night siege and not a naval battle. Tempo about 140–148 BPM. Instruments: a galloping horse rhythm (three-note driving figure on hide drums and woodblock) as the backbone, war drums hitting bar starts, fierce tremolo tỳ bà (pear-shaped lute) as the main riff, a piercing leaf whistle or short bamboo flute at the climax playing a heroic variation of a childhood motif, driving coin clappers (sênh tiền), strong bass, a chiptune rhythm bed. No bronze drum as lead, no buffalo horn, no conch horn, no kèn bầu, no gongs. No vocals, no chanting, no battle cries, no speech. Seamless loop: the last bar must lead directly into the first bar at full energy; no fade-in, no fade-out, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

## 5. Giao nộp và tích hợp

- Nộp 3 file vào `frontend/static/assets/audio/dinh-bo-linh/` (thư mục mới), đúng tên ở mục 2.
- Claude kiểm: độ dài, định dạng, độ lớn + true peak (ffmpeg `ebur128`), chỗ nối lặp, khoảng lặng và độ nhỏ dần ở đầu/cuối; rồi đổi `MUSIC_FILES` trong `js/levels/dinh-bo-linh/audio-data.js` sang `audio/dinh-bo-linh/` và bỏ ghi chú `TODO_MISSING`. Claude không nghe được, nên "không lời" và cảm xúc bài do người dùng xác nhận khi chơi.
- Xong việc: chuyển file prompt này vào `docs/archive/`.

## 6. Kết quả kiểm (15/11/2026)

| File | Độ dài | Định dạng | Độ lớn | True peak | Lặng đầu / cuối | Đoạn lặp engine (−45 dB) |
|---|---|---|---|---|---|---|
| `level1.mp3` | 66,8 s | mp3 44,1 kHz stereo 192 kbps, 1,61 MB | −11,5 LUFS | +0,5 dBFS | 0,69 / 2,69 s | 0,69–64,10 s (63,4 s) |
| `level2.mp3` | 63,7 s | như trên, 1,54 MB | −11,7 LUFS | +0,1 dBFS | 1,17 / 1,71 s | 1,17–61,98 s (60,8 s) |
| `level3.mp3` | 65,9 s | như trên, 1,59 MB | −12,2 LUFS | +0,1 dBFS | 1,11 / 2,08 s | 1,11–63,80 s (62,7 s) |

- Khoảng lặng đầu/cuối: engine tự cắt (`audio.js loopPoints`). Chỗ nối không tách tiếng: bước nhảy mẫu 0,001–0,012, so với p99 0,09–0,12.
- Mức so với thân bài, mỗi 0,25 s (sau khi engine cắt lặng):
  - `level1`: **đạt cả đầu lẫn cuối** — 3 s đầu −10…+4 dB, 3 s cuối −10…+4 dB, không nhỏ dần. Lần đầu một bộ nhạc đạt yêu cầu này.
  - `level2`: 3 s đầu đạt (−11…+1 dB); **1,5 s cuối nhỏ dần** (−19 → −36 dB).
  - `level3`: **0,5 s đầu nhỏ** (−33, −22 dB) rồi đạt; **1,75 s cuối nhỏ dần** (−16 → −37 dB).
  - Tích hợp ngay như chương 6–7. Cần thì team tạo lại `level2`/`level3` và chép đè cùng tên, không phải sửa code.
- Độ lớn đạt; `level1`, `level3` dài hơn 65 s một chút, `level1` nhỉnh hơn 1,6 MB. True peak vượt −1 dBTP như các chương trước. Không ảnh hưởng phát.
- Trình duyệt: 3 file trả 200 và giải mã được (66,80 / 63,69 / 65,88 s, 2 kênh); `playMusic('level1')` tải đúng `audio/dinh-bo-linh/level1.mp3`, console không lỗi âm thanh. `pytest` 182 passed, 1 skipped.
- Claude không nghe được nên chưa xác nhận "không lời" và cảm xúc bài; người dùng nghe khi chơi.

