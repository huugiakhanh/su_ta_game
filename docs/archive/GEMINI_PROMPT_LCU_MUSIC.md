# PROMPT NHẠC NỀN — CHƯƠNG 10 LÝ CÔNG UẨN (giao Gemini Pro)

Ngày soạn: 30/12/2026 • Người giao: team Sử Ta (Claude soạn) • Theo khuôn [GEMINI_PROMPT_LH_MUSIC.md](GEMINI_PROMPT_LH_MUSIC.md).
**XONG 30/12/2026** — team nộp 3 bản, đã tích hợp (kết quả kiểm ở mục 6). Bước "Nhạc" của [SUTA_LCU_TASK_00.md](../SUTA_LCU_TASK_00.md).

Lúc soạn, chương 10 **mượn tạm** 3 bản của chương 9 (`MUSIC_FILES` trong `js/levels/ly-cong-uan/audio-data.js`). Bộ mới phải **nghe khác hẳn chương 2–9**:

| Chương | Không gian âm thanh đã dùng — tránh lặp lại |
|---|---|
| 2 Bà Triệu | rừng núi, voi, **cồng chiêng** |
| 3 Lý Nam Đế | sông Hồng, công thành; **đàn bầu, đàn tranh rải như sóng nước, kèn bầu** |
| 4 Triệu Việt Vương | **đầm lầy, ban đêm, du kích**; trống trận trầm, đàn đáy |
| 5 Mai Hắc Đế | **miền Trung nắng gió**, nhịp đòn gánh, hò ví xứ Nghệ, đàn nguyệt |
| 6 Phùng Hưng | **sức vóc trai tráng**, trống cái, đàn tứ, **trống đồng, tù và** |
| 7 Ngô Quyền | **mái chèo, thủy triều**, sáo trúc, đàn tam thập lục, **ốc biển**, trống trận lớn |
| 8 Đinh Bộ Lĩnh | **trò trẻ cờ lau**; kèn lá, sáo mục đồng, trống cơm, sênh tiền, đàn tỳ bà; **nhịp vó ngựa** |
| 9 Lê Hoàn | **quân ngũ và vách đá**: đàn đá, đàn hồ, trống con hành quân, chũm chọe, chuông nhỏ, mõ |
| 10 Lý Công Uẩn (bộ này) | **nhân từ và bay lên**: **tiêu** (sáo dọc, trầm, nhiều hơi), **đàn tam** (gảy nảy, ấm), **trống bồng** (nhịp nhẹ, đàn hồi); màn 3 thêm trống hội trầm và dây nền rộng |

Dễ bị giống nhất: màn 1 có chùa (tránh mõ, chuông nhỏ của chương 9), màn 3 ở trên sông (tránh nhịp chèo, ốc biển, sáo chạy nhanh của chương 7).

Nhạc cụ chọn để 10 chương nghe khác nhau, **không phải** khẳng định thời Lý dùng đúng các nhạc cụ này.

## 1. Bối cảnh

Game "Sử Ta" là game pixel art 2D giáo dục lịch sử Việt Nam cho trẻ em, chạy trên web. Chương 10 kể về Lý Công Uẩn và việc dời đô năm 1010. Điểm riêng của chương: **không giết ai**. Lính thua thì ngồi chịu phục, thủy quái được xoa dịu bằng trang kinh. Vì vậy nhạc cần sáng và ấm, không hung bạo.

## 2. Yêu cầu kỹ thuật (giữ giống các chương trước để game phát đồng nhất)

| Mục | Yêu cầu |
|---|---|
| Số bản | 3 (mỗi màn 1 bản) |
| Độ dài | 60–65 giây, **lặp liền mạch**: đoạn cuối nối thẳng vào đoạn đầu, không fade, không khoảng lặng, không nốt ngân tắt dần ở cuối |
| Định dạng | MP3, 44,1 kHz, stereo, 192 kbps (khoảng 1,6 MB mỗi bản) |
| Độ lớn | khoảng **−11,5 LUFS** tích hợp, true peak ≤ −1 dBTP |
| Lời | **Không lời**, không giọng hát, không tụng kinh, không hô, không tiếng nói |
| Tên file | `level1.mp3`, `level2.mp3`, `level3.mp3` |

Sáng tác mới, thang ngũ cung Việt; không dùng dân ca, nhạc lễ hay giai điệu có bản quyền. Không chèn tiếng động (sóng, sét, binh khí).

Lỗi hay gặp ở bộ cũ: phần lớn bản **nhỏ dần 1–2,75 s ở cuối** và **thưa ở đầu**; `level3` chương 9 ra khoảng 120 BPM, chậm hơn yêu cầu. Câu lệnh mục 4 đã nhắc rõ các điểm này.

## 3. Ba bản nhạc

Ba bản dùng chung **motif Rồng bay lên**: 5–6 nốt mềm, uốn lượn, đi lên. Nên tạo cả 3 trong cùng một cuộc trò chuyện để giữ motif.

| Bản | Màn | Cảm xúc | Nhịp | Nhạc cụ chính |
|---|---|---|---|---|
| `level1` | "Từ mái chùa đến kinh đô": sân chùa có mộc nhân, đi thuyền qua Tràng An, đêm Hoa Lư cứu trung thần | sáng, nhân hậu, gan dạ, hơi bí ẩn khi đi lẻn; không đáng sợ | 108–114 | tiêu, đàn tam, trống bồng |
| `level2` | "Thuận lòng người": làng có cây gạo, cung điện đêm, bến thuyền; nhiều thoại, câu hỏi, đố chữ | ấm, chậm rãi, hy vọng; nhẹ để không át lời thoại | 84–90 | đàn tam, tiêu đáp câu, dây nền |
| `level3` | "Rồng bay lên": một bản cho cả trận, từ cướp sông, thủy quái tới rồng vàng trên thành Đại La | phiêu lưu, gấp gáp mà lạc quan, cao trào rực rỡ | 132 | trống bồng + trống hội, đàn tam nhanh, tiêu, dây nền |

`level3` phát lặp suốt trận nên không cần khớp từng giai đoạn. Khi thắng, game tự chuyển sang nhạc thắng chung.

## 4. Câu lệnh cho Gemini Pro (mỗi bản một lần, dán nguyên khối)

`level1.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game for children about Lý Công Uẩn, Vietnam around the year 1000. Level 1 "From the Temple to the Capital": a young man raised in a Buddhist temple leaves its courtyard, where he trained with spinning wooden dummies, crosses a limestone river landscape by boat, then sneaks through the moonlit capital of Hoa Lư, past guards and hidden assassins, to free loyal officials from prison. He never kills anyone. Mood: bright, kind-hearted and brave, with a light touch of mystery and playful sneaking; never dark or scary. Tempo about 108–114 BPM, light and nimble. Instruments: tiêu (Vietnamese vertical bamboo flute, low, soft and breathy) carrying the main melody, đàn tam (three-string fretless lute) with bouncy plucked phrases, trống bồng (small hourglass drum) playing a light, springy rhythm as the backbone, soft round bass, a bright chiptune layer. The melody is built on the "Rising Dragon motif", a smooth, winding, rising phrase of 5–6 notes that climbs like a dragon taking flight. No gongs, no stone lithophone, no fish block, no small hand bell, no marching snare pattern, no fast bright flute runs, no rowing rhythm, no zither water arpeggios, no sound effects. No vocals, no Buddhist chanting, no shouts, no speech. Seamless loop: every instrument plays from bar 1, and the last bar is a full-volume drum fill that leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no slowing down, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs, ritual music or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level2.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game for children about Lý Công Uẩn, Vietnam in the years 1009–1010. Level 2 "Winning the People's Hearts": the player walks from a peaceful village with an old silk-cotton tree, through a royal palace at night, to a river wharf, meeting a wise old Zen master, a loyal court official and the king's adoptive father, solving word puzzles and answering many quiz questions. Mood: warm, gentle, hopeful and thoughtful, like people coming together to choose a new home; softer than the other levels so dialogue stays clear. Tempo about 84–90 BPM. Instruments: đàn tam (three-string fretless lute) carrying a warm, unhurried plucked melody, tiêu (Vietnamese vertical bamboo flute, low, soft and breathy) answering in long phrases, trống bồng (small hourglass drum) tapped very softly to keep a steady pulse, a warm low string pad, a few soft chiptune notes. The melody is a slow, tender version of the "Rising Dragon motif", a smooth, winding, rising phrase of 5–6 notes that climbs like a dragon taking flight. No gongs, no stone lithophone, no low bowed fiddle lead, no fish block, no small hand bell, no hammered dulcimer, no zither water arpeggios, no night insects, no sound effects. No vocals, no Buddhist chanting, no shouts, no speech. Seamless loop: every instrument plays from bar 1, and the last bar keeps the full pulse and melody going and leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no slowing down, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs, ritual music or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

`level3.mp3`:

> Create an instrumental loop for a 2D pixel-art educational game for children about Lý Công Uẩn, who became King Lý Thái Tổ, Vietnam in the year 1010. Level 3 "The Dragon Rises": one track for a whole journey on the royal dragon boat, moving the capital up a stormy river. The player protects frightened court officials from river pirates, then calms a grumpy, giant but lovable river monster with sutra pages instead of hurting it, sometimes flying on a small golden dragon. At the end the sky clears and a golden dragon rises over the new capital, Thăng Long. Mood: adventurous, urgent but hopeful, full of wonder, building to a radiant, majestic, soaring climax; exciting, never grim or violent. Tempo exactly 132 BPM, energetic, no half-time feel. Instruments: driving trống bồng (hourglass drum) layered with a deep festival drum as the backbone, fast bouncing đàn tam (three-string fretless lute) riffs, tiêu (Vietnamese vertical bamboo flute) with strong, expressive long notes, strong bass, broad warm strings, a sparkling chiptune arpeggio layer; at the climax all instruments play together a triumphant version of the "Rising Dragon motif", a smooth, winding, rising phrase of 5–6 notes that climbs like a dragon taking flight. No rowing rhythm, no conch horn, no fast bright flute runs, no stone lithophone, no bronze drum as lead, no buffalo horn, no kèn bầu, no gongs, no galloping horse rhythm, no thunder or water sounds, no sound effects. No vocals, no Buddhist chanting, no shouts, no speech. Seamless loop: every instrument plays from bar 1, and the last bar is a full-volume drum fill that leads directly into bar 1; no intro, no outro, no fade-in, no fade-out, no slowing down, no ringing or decaying final note, no silence at either end; the first and last 3 seconds must be as loud and dense as the middle. Length 60–65 seconds. Original melody in a Vietnamese pentatonic scale, no existing folk songs, ritual music or copyrighted tunes. MP3, 44.1 kHz stereo, 192 kbps, about −11.5 LUFS integrated, true peak ≤ −1 dBTP.

## 5. Nghe thử, giao nộp và tích hợp

Trước khi nộp, nghe 4 điểm:
1. Không có giọng người, kể cả tiếng ngân "a", "ô".
2. Cho phát lặp, đoạn nối cuối → đầu không hụt hoặc nhỏ dần. Bị thì nhắn Gemini: *"Regenerate this track. The ending fades out. Keep the last 3 seconds at full volume and density, with no final chord, so it loops into bar 1."*
3. `level2` đủ nhẹ để đọc thoại; `level3` không buồn, không ghê rợn.
4. Ba bản nghe ra cùng một motif.

Nộp 3 file vào `frontend/static/assets/audio/ly-cong-uan/` (thư mục mới), đúng tên ở mục 2.

Sau đó Claude đo độ dài, định dạng, độ lớn, chỗ nối, khoảng lặng; đổi `MUSIC_FILES` trong `js/levels/ly-cong-uan/audio-data.js` sang `audio/ly-cong-uan/`, bỏ ghi chú `TODO_MISSING`; thử trên trình duyệt; ghi kết quả vào mục 6 và chuyển file này vào `docs/archive/`. Claude không nghe được, nên "không lời" và cảm xúc bài do người dùng xác nhận.

## 6. Kết quả kiểm (30/12/2026)

| File | Độ dài | Định dạng | Độ lớn | True peak | Lặng đầu / cuối | Đoạn lặp engine (−45 dB) |
|---|---|---|---|---|---|---|
| `level1.mp3` | 62,4 s | mp3 44,1 kHz stereo 192 kbps, 1,51 MB | −11,8 LUFS | +0,1 dBFS | 0,05 / 2,23 s | 0,05–60,20 s (60,2 s) |
| `level2.mp3` | 62,8 s | như trên, 1,51 MB | −11,4 LUFS | 0,0 dBFS | 0,48 / 2,24 s | 0,48–60,53 s (60,0 s) |
| `level3.mp3` | 63,2 s | như trên, 1,53 MB | −11,5 LUFS | +0,1 dBFS | 0,04 / 2,15 s | 0,04–61,09 s (61,1 s) |

- Khoảng lặng đầu/cuối: engine tự cắt (`audio.js loopPoints`). Chỗ nối không tách tiếng: bước nhảy mẫu 0,008–0,010, so với p99 0,06–0,10.
- Mức so với thân bài, mỗi 0,25 s (sau khi engine cắt lặng). **Cả ba bản nhỏ dần ở cuối**:
  - `level1`: 2 s đầu thưa (−13…−45 dB); 1,25 s cuối −14 → −38 dB.
  - `level2`: đầu đạt từ 0,5 s; cuối nhỏ dần từ 2 s cuối, −11 → −37 dB.
  - `level3`: đầu đạt; 1,75 s cuối −12 → −38 dB.
- Nhịp (ước lượng bằng script): `level1` ~110, `level2` ~90, `level3` ~130 — đúng hoặc sát yêu cầu.
- True peak vượt −1 dBTP như các chương trước, không ảnh hưởng phát.
- Trình duyệt: 3 file trả 200 và giải mã được (2 kênh); mỗi màn tải đúng `audio/ly-cong-uan/levelN.mp3` khi bắt đầu chơi, không cảnh báo âm thanh. `pytest` 206 passed, 1 skipped.
- Muốn đổi bản nào thì chép đè cùng tên, không phải sửa code.
- Claude không nghe được nên chưa xác nhận "không lời", nhạc cụ và cảm xúc bài; người dùng nghe khi chơi.
