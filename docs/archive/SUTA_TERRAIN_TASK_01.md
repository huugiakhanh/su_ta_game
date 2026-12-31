# SỬ TA — LÀM LẠI HỐ VÀ SÔNG (MỌI CHƯƠNG)
# TASK CARD: TERRAIN-01

TASK_ID: TERRAIN-01 • Version 1.0 • 31/12/2026 • **ĐÃ DUYỆT 31/12/2026**
Prompt vẽ: [CODEX_PROMPT_TERRAIN_ART_01.md](CODEX_PROMPT_TERRAIN_ART_01.md) • Rule: `engine.md`, `assets-32bit.md` • Mọi số là `DESIGN_BASELINE`.

## 0. VẤN ĐỀ

- `GROUND_Y` 248, khung cao 270: dưới mặt đất chỉ thấy 22 px, hố và sông không có chiều sâu.
- Hố để trống, nhìn xuyên ra nền (`drawHoles` thoát sớm khi có bộ tile ghép). Sông là prop cao 24 px, không bờ, không nối với cảnh sau.

## 1. QUYẾT ĐỊNH (người dùng chốt 31/12/2026)

| # | Quyết định |
|---|---|
| Q1 | Dời cảnh lên ~30 px, giữ cỡ nhân vật; bầu trời bị cắt bớt phía trên |
| Q2 | Sông có mặt nước lùi về xa ở phía sau |
| Q3 | Nước **xanh ngọc mọi nơi**, kể cả sông Hồng; vẽ lại phần nước trong ảnh nền |
| Q4 | Làm cả 4 phần: hố, sông, thủy triều + cọc, hào chông + đầm lầy |

Claude đề xuất, chờ duyệt cùng task card: mẫu ở **Lý Công Uẩn màn 1**; nước động 4 ô; thêm `TILESET_GROUND_DEEP` vì đất dày hơn sẽ lộ ô lặp; đầm Dạ Trạch giữ **xanh rêu** cho đúng là đầm; hố cũ không đổi vị trí và độ rộng.

## 2. NƠI ÁP DỤNG (đọc từ `state.holes` lúc chạy)

| Loại | Màn (độ rộng px) |
|---|---|
| Hố đất | Trưng Trắc 2 (64, 96) • Bà Triệu 2 (96, 64) • Lê Hoàn 1 (96) • Lý Công Uẩn 1 (96), 2 (96, 96) |
| Sông, đầm | Lý Nam Đế 1, 2 • Triệu Quang Phục 1, 2 • Ngô Quyền 1, 2 • Đinh Bộ Lĩnh 1, 2 • Lê Hoàn 2 • Lý Công Uẩn 1 (112–576) |
| Thủy triều | Ngô Quyền 2, 3 • Lê Hoàn 2, 3 |
| Hào chông | Phùng Hưng 1 (160), 2 (96) • Đinh Bộ Lĩnh 3 (64) |

Trận sông màn 3 Lý Công Uẩn không có hố, chỉ đổi theo ảnh nền và FX (Gate C, B).

## 3. ENGINE (Claude, sau khi duyệt)

Vật lý và toạ độ thế giới **không đổi**: chỉ dời lúc vẽ.

1. `engine/config.js`: `VIEW_TOP = 30`, `VIEW_BOTTOM = VIEW_TOP + VIEW_H` (300). `VIEW_H` vẫn 270 (cỡ canvas, ngưỡng rơi).
2. `render/index.js`: dời `-VIEW_TOP` cho mọi lớp thế giới; lớp phủ toàn khung (fade, màn chờ, bóng tối) không dời.
3. Soát từng chỗ dùng `VIEW_H` làm "đáy nhìn thấy": tile đất, nước, hào, bãi triều, `darkness.js`, `drawMudBed` của Ngô Quyền → `VIEW_BOTTOM`. Đạn và vật rơi bị xoá ở y 270 giờ nằm trong khung: xoá ở `VIEW_BOTTOM`.
4. `render/terrain.js`: đất sâu dùng `deep-1/2` theo `tileHash`; hố = lòng → đáy → hai mép; sông = mặt sau (trước thuyền) → nước trước → hai bờ; hào dùng lại mép hố. Thiếu asset thì vẽ như cũ.
5. `chapter.js` (hợp đồng `tiles`): thêm `pit`, `riverBank`, `deep`. ~~`riverBack`~~ (người dùng bỏ 31/12).
6. `assets.js`: prop map nhiều ô (`frames`, `fps`); bỏ/điều chỉnh cảnh báo cỡ tile theo đáy khung cũ.
7. Prop chung ở `images/shared/maps-32bit/` (`maps_shared.json`), chương lấy qua `borrowedMaps`.

Nước mới giữ mặt nước ở hàng 6 như ảnh cũ nên `waterLift` các chương không đổi. `PROP_LND_RIVER_WATER` dùng chung ID, nên khi chép vào game mọi sông đổi cùng lúc.

## 4. THỨ TỰ

| Bước | Ai | Việc | Dừng chờ duyệt |
|---|---|---|---|
| 1 | Codex | Gate A | ✔ (Claude soát `/asset-review`) |
| 2 | Claude | Engine mục 3 + ghép Lý Công Uẩn màn 1 | ✔ người dùng chơi thử |
| 3 | Codex | Gate B, rồi Gate C | ✔ từng Gate |
| 4 | Claude | Áp dụng các chương còn lại, hồi quy, report | ✔ |

Bước 2 làm phần dời khung song song với bước 1 được, vì không cần asset mới.

## 5. TEST CASE

1. `pytest tests` đạt.
2. Hồi quy `/chapter-engine` mục 4 trên **10 chương × 3 màn**: trạng thái vật lý trùng trước/sau. Mã băm hình **sẽ khác** do dời khung, nên so hình bằng mắt theo danh sách màn.
3. Mỗi hố, sông ở mục 2: ảnh chụp trước/sau; không lộ khoảng trống ở đáy khung; mép vẽ lệch mép va chạm ≤ 2 px.
4. Triều: ròng → lên → lớn → rút không giật, không hở; thuyền vẫn nổi đúng mặt nước.
5. Nhảy cao nhất trên bậc cao nhất, boss và thuyền cao nhất: không bị cắt đầu, không bị HUD che.
6. 5 cỡ màn hình (`/verify-ui`), gồm điện thoại ngang. Tốc độ khung không giảm quá 5%.

### Kết quả phần dời khung (31/12/2026) — mục 3.1, 3.2, 3.3 đã code

- Hồi quy 48 lượt (30 màn + layout thử): riêng phần vẽ trùng vật lý **48/48**. Sau khi đổi ngưỡng xoá đạn sang `VIEW_BOTTOM`, 5 lượt khác băm (Lý Nam Đế 1, 2, `engine`; Lê Hoàn 2; Triệu Quang Phục `engine`); bỏ đạn ở y > 270 khỏi băm thì trùng 5/5. Máu, điểm không đổi.
- Xem hình 30 màn, mỗi màn 5 vị trí: không hở đáy. Vật bị mép trên cắt chỉ có mưa tên, đá rơi, tên nỏ (đang rơi vào khung).
- Vẽ một khung ở Lý Công Uẩn 1: 0,23 → 0,32 ms (đo một lần).
- Trăng trong `BG_TQP_SKY_NIGHT` (y 5–15) bị cắt khỏi khung ở chương 4, 6 (màn 3) và 10. Người dùng chốt 31/12: giao Codex hạ trăng xuống y 68–80 trong Gate C (prompt mục 6.1).
- Lòng hố đang vẽ tối tạm (`HOLE_DEPTH_BANDS`) tới khi có `PROP_PIT_*`.
- Chưa làm: 3.4–3.7 (chờ Gate A), đo điện thoại thật.

### Soát Gate A lần 1 (31/12/2026)

Số đo đạt cả 14. Xem hình: 4 `PASS`, 3 `NORMALIZE`, 7 `NEED_REDRAW`. Prompt sửa: [CODEX_PROMPT_TERRAIN_ART_01_FIX_A.md](CODEX_PROMPT_TERRAIN_ART_01_FIX_A.md) (đã duyệt, Codex đã nộp). Đổi cách ghép sông sau: `MID` lặp suốt bề rộng, `LEFT`/`RIGHT` đè lên làm bờ. Chưa chép gì vào game.

### Soát Gate A lần 2 (31/12/2026)

11 `PASS`, 3 `NORMALIZE` (`PROP_RIVER_BANK_LEFT/RIGHT`: đường cắt đứng 154/151 px ở `edge_x`; `PROP_LND_RIVER_WATER`: mất đường mặt nước). Prompt: [CODEX_PROMPT_TERRAIN_ART_01_FIX_A2.md](CODEX_PROMPT_TERRAIN_ART_01_FIX_A2.md) (đã duyệt, Codex đã nộp). Người dùng chốt: chưa ghép vào game.

### Soát Gate A lần 3 (31/12/2026)

**14/14 `PASS`**, người dùng duyệt Gate A và cho ghép. Đường cắt tại `edge_x` 154/151 → tối đa 11 px ảnh; nước chỉ đổi hàng ảnh 25–33; 11 asset khoá không đổi. Khi ghép: hai bờ sau nhô qua bờ trước ~6 px ở sát mặt nước, xem lại trong game.

### Ghép Lý Công Uẩn màn 1 (31/12/2026) — mục 3.4–3.7

- Đã code `render/hole-props.js`, đất sâu, prop động, `LEVEL.mapProps` / `LEVEL.borrowedMaps`. Chỉ màn mẫu bật (`LEVEL1_TILES`), màn 2–3 và chương khác giữ nguyên.
- `PROP_LND_RIVER_WATER` mới nằm **tạm** ở `images/shared/maps-32bit/` để chương khác chưa đổi nước. Khi áp dụng mọi chương: chép vào `ly-nam-de`, bỏ bản tạm và `LEVEL1_BORROWED_MAPS` tương ứng.
- `pytest`: 206 đạt, 1 bỏ qua. Hồi quy 48 lượt so với bản ngay trước khi ghép: vật lý trùng 48/48; điểm ảnh trùng 46/46 lượt ngoài màn mẫu (Lý Công Uẩn 1 và `?layout=engine` khác hình như dự kiến).
- Đã xem 1366×768 và 844×390: hố 96 px, sông 384 px, thuyền nổi đúng mực nước, không cảnh báo thiếu ảnh. Vẽ khung có sông: 0,19 ms (đo ở 844×390).
- Còn mở: người dùng chơi thử; điện thoại thật; nối với thủy triều, hào chông làm cùng Gate B.
- **Người dùng chơi thử (31/12): bỏ mặt sông phía sau**, chỉ giữ nước bên dưới. Đã gỡ `riverBack` khỏi engine và 5 ảnh khỏi bản chạy (nguồn Codex còn). Dải 8 px giữa mặt đất và mặt nước vẽ vách bờ xa bằng `PROP_PIT_BACK`.
- `FX_LCU_RIVER_WAVE` vẫn nâu trên nước xanh: đã có trong Gate B (#23).

**Người dùng duyệt hố và sông màn mẫu (31/12/2026), cho sang Gate B.** Đang chờ Codex nộp Gate B (asset 15–24).

### Soát Gate B lần 1 (31/12/2026)

7 `PASS`, 3 `NORMALIZE` (`PROP_PH_SPIKE_TRENCH`, `PROP_NQ_TIDAL_FLAT`, `PROP_NQ_STAKE_FIELD`: mép ảnh kéo nhoè ngang để khớp chỗ lặp). Cỡ, alpha, chỗ nối đạt cả 10; FX trùng alpha 100%; asset ngoài danh sách và Gate A không đổi. Prompt: [CODEX_PROMPT_TERRAIN_ART_01_FIX_B.md](CODEX_PROMPT_TERRAIN_ART_01_FIX_B.md) (đã duyệt; người dùng cho Codex làm luôn Gate C cùng lượt, đang chờ nộp). Chưa chép gì vào game. Khi ghép: xem mức nước cắt qua cọc ngầm (`HIDDEN_STAKE_SINK` 4).

### Soát Gate B lần 2 và Gate C lần 1 (31/12/2026)

**Gate B 10/10 `PASS`** (chờ người dùng duyệt). Khi ghép: xem dải đất chân `PROP_NQ_STAKE_FIELD` có mảng ngả ô liu ở chỗ lặp.

Gate C: 3 `PASS` (`BG_NQ_MID_RIVERSIDE_FOREST`, `BG_LCU_MID_RED_RIVER_STORM`, `BG_TQP_SKY_NIGHT` — đỉnh trăng y 71), 5 `NORMALIZE` (nước xa còn nâu thành bãi cát dưới thuyền; lạch cắt đứng; bóng cọc cam). Alpha và cỡ không đổi cả 8. Prompt: [CODEX_PROMPT_TERRAIN_ART_01_FIX_C.md](CODEX_PROMPT_TERRAIN_ART_01_FIX_C.md) (đã duyệt, đang chờ Codex nộp). Người dùng chốt: chưa ghép Gate B, C vào game.

Khi ghép: ở vùng có nền là mặt sông, vách đất bờ xa 8 px (`riverBank.back`) kẹp giữa hai lớp nước — cần tắt theo vùng.

### Soát Gate C lần 2 (31/12/2026)

4/5 ảnh sửa `PASS`. `BG_NQ_MID_OUR_DOCK` còn `NORMALIZE` nhẹ, không chặn việc ghép: đốm nước xanh lẹm vào 2 cọc cầu (x ~1592, ~1654, hàng ~427–450), mũi 3 thuyền (hàng ~441–457) và một vệt xanh ngang đứt đoạn ở hàng ~420. Lỗi mặt nạ, chỉ thấy khi phóng to. `BG_LCU_MID_DAI_LA_WHARF`: viền bờ nâu 5 px ảnh đứt ở x 206–692, chấp nhận. Chỉ 5 PNG này đổi sau khi giao. Chờ người dùng duyệt Gate B, C và cho ghép.

### Ghép mọi chương (31/12/2026) — người dùng duyệt Gate B, C

- Chép 19 ID Gate B, C vào bản chạy (status `IN_GAME`), chép lại bản trùng ID ở `le-hoan`, `ly-cong-uan`. Nước xanh vào `ly-nam-de`, bỏ bản tạm ở `shared`.
- Bộ hố/sông thành mặc định của engine (`engine/shared-terrain.js`); bỏ `LEVEL1_TILES`, `LEVEL.mapProps`, `LEVEL.borrowedMaps` của bước mẫu. Hào chông có mép hố, bãi triều có bờ sông. `zone.farWater` cho 4 vùng Bạch Đằng của Ngô Quyền.
- Sửa kèm: `drawMudBed` (Ngô Quyền 3) theo ảnh bãi triều cao 56 px, không đè lên bờ; mặt nước thuyền rồng (Lý Công Uẩn 3) vẽ đúng khung của ảnh nước động.
- Hồi quy vật lý 48/48 trùng bản trước khi ghép, không lỗi JS. `pytest` 206 đạt, 1 bỏ qua. Đã xem các màn có hố, sông, triều, hào, sình; triều xem cả lúc nước lớn và nước rút.
- Còn mở: người dùng chơi thử; điện thoại thật; đốm xanh ở `BG_NQ_MID_OUR_DOCK`; sông màn 1–2 Lý Nam Đế, Triệu Việt Vương có mặt nước ngang mép đất (`waterLift` 6) nên không thấy vách bờ xa.

## 6. RỦI RO, CÒN MỞ

- Dời khung chạm **mọi chương đã chơi thử xong**, phải soát lại hình cả 30 màn.
- HUD góc trên-trái che cảnh thấp hơn 30 px so với trước: kiểm mặt boss, tháp canh.
- Sông Hồng xanh ngọc là lựa chọn mỹ thuật, khác thực tế nước phù sa.
- Thuyền cướp và thuyền lửa có vệt bọt nâu đỏ nhỏ ở đáy ảnh: xem lại trên nước xanh rồi mới quyết có giao vẽ lại không.
