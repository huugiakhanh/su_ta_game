# REPORT DBL-ENGINE — Cơ chế chung mới cho chương 8

Ngày: 14/11/2026 • **PASS**. Còn 3 phần chưa kiểm: chưa chơi tay, chưa thử thu phục trâu chương 6 bằng đòn gồng, chưa chơi lại từng màn của 7 chương trước (chi tiết ở mục "Kết quả test").
Task card: [SUTA_DBL_TASK_ENGINE_01.md](SUTA_DBL_TASK_ENGINE_01.md). Yêu cầu người dùng: làm việc tiếp theo sau DBL-SKELETON.

## Hiện trạng / đo trước khi sửa
- `pytest tests`: 182 passed, 1 skipped (số của DBL-SKELETON).
- Engine đã có sẵn:
  - lướt xuyên lính (lính không chặn đường, lướt miễn chạm thân);
  - mốc cắm cọc trên đất thường (`pointHasGround`);
  - không có chữ "cọc" ghi cứng trong engine.
- Engine chưa có: khiên, thu phục thrower, thuần phục bằng cưỡi, tầm nhìn một phía, quay chậm, đánh sau lưng boss/lính đã phát hiện, thân cây trôi, rượt đuổi.

## Quyết định (người dùng chốt, 14/11/2026)
- **Q1 – Trâu hất:** nhảy đúng nhịp. Trâu báo trước 0,4 s rồi hất mỗi 1,2 s. Đang đứng trên lưng thì văng xuống, choáng 0,4 s, không mất máu, đếm lại. Đang nhảy thì né được. Trụ đủ khoảng 3 s thì thuần phục.
- **Q2 – Bị bắt trong cảnh rượt đuổi:** −1 máu, kẻ đuổi khựng lại và lùi một đoạn, không về đầu đoạn.
- **Q3 – Lính tuần:** nghe được sát lưng trong 24 px.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `js/engine/hazards.js` | E1: đạn nhớ `owner`, `shieldBlocks`/`blockWithShield`/`convertThrower`, thrower đã phục ngừng ném, cờ `contact: false`. E4: kind `log` (`updateLog`). Animation `convert`/`sink`/`buck` |
| `js/engine/player.js` | E2: `updateRideTame` (thuần trâu bằng cưỡi). E6: `ambushTargets` trả Map + `backstab`. E1: nhắc `unhittable`. E7: `requiresClear` trong `plantStake`. Thêm đồng hồ `unhittableHintTimer`, `shieldFlash` |
| `js/engine/enemies.js` | E3: `seesPlayer` (`rules.vision`). E6: `rules.turnDelay` |
| `js/engine/level-flow.js` | E1: `collectGear`. E5: `updateChase` + sàn camera khi đuổi |
| `js/engine/state.js` | `p.shield`, `p.shieldFlash`, `state.gear`, `state.chase` (đọc `content.chaseSpec` hoặc `LEVEL.chase`) |
| `js/engine/entities.js` | `makeGear`; `makeStakeSpot(…, { requiresClear })` |
| `js/engine/geometry.js` | `log` mặc định vô hại |
| `js/engine/sfx-data.js` | Tiếng `block` |
| `js/engine/render/{entities,index,debug}.js` | `drawGear`, `drawShield`, `drawChaser`, thân cây mờ dần khi chìm. F2 vẽ: tầm nhìn lính, đoạn đuổi, khúc trôi, thời gian thuần, số lần đỡ |
| `js/engine/chapter.js` | Hợp đồng: các trường mới (mục DBL-ENGINE) |
| `js/levels/dinh-bo-linh/{config,level1,chapter}.js` | Layout thử `?layout=engine` (`ENGINE_TEST`), sprite mượn nạp thêm ở màn 1, câu `TEXT` mới, `CHAPTER.stakes/gear/shield` |
| `.claude/rules/{engine,dinh-bo-linh-gameplay}.md`, `docs/SUTA_DBL_TASK_00.md`, `docs/SUTA_DBL_TASK_ENGINE_01.md` | Ghi cơ chế mới, link |

Không sửa file nào của chương 1–7. Không đổi backend: số đồn chiếm dùng lại cột `stakes`.

**Thay đổi trong lúc làm.** Lần đo đầu, thuần trâu mất 6,9 s thay vì khoảng 3 s, vì thời gian nhảy né không được tính. Đã sửa để tính cả lúc người chơi đang nhảy ngay phía trên lưng trâu; đo lại còn 3,1 s.

**Câu `TEXT` kỹ thuật** (`dinh-bo-linh/config.js`; câu kỹ thuật, không phải nội dung lịch sử):
- `shieldPicked`: "Nhặt được khiên lá! Đứng yên, quay mặt về phía bùn để đỡ."
- `unhittableHint`: "Không đánh trẻ con! Hãy đỡ bùn bằng khiên lá."
- `tameHint`: "Trụ trên lưng trâu! Nhảy lên khi trâu chồm để khỏi bị hất."
- `tameTossed`: "Trâu hất bạn xuống!"
- `chaseStart`: "Quân đuổi tới! Chạy mau!"
- `chaseCaught`: "Bạn bị đuổi kịp!"
- `stakePicked`: "Đã vác cờ lau."
- `stakePlanted`: "Đã cắm cờ n/tổng"
- `stakeGuarded`: "Đồn còn quân giữ. Hãy hạ hết quân trước."
- `stakesMissing`: "Còn thiếu n cờ lau phải cắm."

## Kết quả test
Các phép đo dưới đây chạy bằng mô phỏng `update(1/60)` trên trình duyệt thật (Browser pane, server `su-ta-flask-5057`), ở `?layout=engine` màn 1 chương 8.

| # | Test | Kết quả |
|---|---|---|
| G1 | `pytest tests` | PASS — 182 passed, 1 skipped (không đổi backend) |
| G2 | Khiên | PASS. Chưa nhặt khiên: 6 s bị ném 4 lần, trúng −2 máu. Có khiên, đứng yên quay mặt: đỡ 3/3, không mất máu, trẻ chịu phục sau 5,7 s; 4 s sau đó không ném viên nào. Quay lưng: −2. Đang chạy: −2. Thrower thường bị đỡ thì không chịu phục. Chém trẻ: hp giữ 0, còn sống, hiện câu nhắc, chạm thân không mất máu |
| G3 | Thuần trâu | PASS. Đứng yên trên lưng: bị hất sau 1,25 s, choáng 0,40 s, máu không đổi, `tameTime` về 0. Nhảy đúng lúc báo (mô phỏng có lái trên không bám theo trâu): thuần sau 3,12 s, 2 lần nhảy, 0 lần bị hất, 0 lần mất máu. Khi cưỡi: đi 260 px/s, hướng −1 |
| G4 | Tầm nhìn | PASS (`front` 150, `back` 24). Sau lưng 20 px: thấy. Sau lưng 41 px và 61 px: không thấy. Trước mặt 139 px: thấy. Trước mặt 159 px: không thấy. Núp bụi lau trước mặt (134 px): không thấy. Đã phát hiện rồi, ra sau lưng 100 px: vẫn giữ. Đánh úp chương 4 vẫn ×2 (hp −2) |
| G5 | Thân cây | PASS. Trôi 45 px/s, chở người 21 px/0,5 s. Chạm bờ sau 3,88 s thì chìm: người rơi −1 máu, hiện lại ở chỗ đứng vững (x 1604 = `safeSpot`). Thân cây hiện lại ở đầu nguồn (x 1664 = mép khúc) sau 0,32 s |
| G6 | Rượt đuổi | PASS. Kẻ đuổi hiện ở x 3434 (dự kiến 3432). Đứng yên thì bị bắt sau 1,82 s: −1 máu, khựng 1,00 s (không nhích trong 0,5 s), lùi 94 px. Camera giảm 0 lần; giữ ← 1 s vẫn không lùi, người chơi không ra khỏi khung. Qua `endX`: `onChaseEnd` gọi 1 lần (1 s sau vẫn 1) |
| G7 | Sau lưng | PASS. Lướt xuyên lính tuần: qua người, không mất máu. `backstab` 2 với lính đã phát hiện đang quay lưng: hp 4 → 2. Trước mặt: 4 → 3, không có trong danh sách đánh sau lưng. `turnDelay` đo 0,58 s (khai báo 0,6) |
| G8 | Cắm cờ | PASS. Thiếu cờ: bị giữ ở x 4511 (đích 4512), hiện "Còn thiếu 1 cờ lau phải cắm.". Chạm đống cờ thì vác. Mốc có quân giữ: nhắc, chưa cắm, vẫn vác. Mốc thường: cắm "Đã cắm cờ 1/2". Hạ quân giữ rồi cắm mốc 2 được. Qua màn ghi `stakes: 2` vào sessionStorage |
| G9 | F2 / console | PASS. Gọi `draw()` có lớp debug ở 6 vị trí: 0 lỗi. Console chỉ có 401 của khách và 400 do tôi gọi thử `chapter-9` từ trước. Chưa mở `?viewer=1` |
| G10 | Hồi quy | PASS (smoke test, chi tiết dưới). Chưa chơi lại từng màn |
| G11 | Giao diện | PASS. 1366×768: khiên vẽ trước tay người chơi. 812×375: canvas 523×221, trang không tràn, kẻ đuổi chạy dưới đất, không che HUD |

**G10 – cách chạy:** mỗi trang chạy 10 s mô phỏng có chạy, nhảy, đánh; không có lỗi JS hay exception. Các trang:
- 3 trang Trưng Trắc (màn 1, `?layout=p2`, màn 3 `?layout=skills`);
- `?layout=engine` chương 2–7;
- chương 7 màn 2 và 3, chương 4 màn 3;
- 3 màn khung chương 8.

Riêng đánh úp chương 4 (`stealth.ambush`) đo lại vẫn ×2. Đường thu phục trâu bằng đòn gồng chương 6 (`chargedHit` → `startMount`) không bị sửa, nhưng **chưa chạy thử**.

Sau khi kiểm, tôi đã xoá `suta.dbl.progress` mà layout thử ghi vào sessionStorage. Không có cờ `suta.cleared.*` nào.

## Vấn đề asset
Không có. Layout thử dùng asset mượn chương 7 và hộp tạm (`id: null`) cho trẻ, trâu, khiên — chờ `DBL_ART_01`.

## Câu hỏi cho team / TODO
- Số `DESIGN_BASELINE` cần chơi thử:
  - nhịp hất 1,2/0,4 s;
  - tầm nhìn 150/24;
  - quay chậm 0,6 s;
  - tốc độ kẻ đuổi 105;
  - thân cây 45 px/s.
- Mô phỏng thuần trâu phải lái trên không bám theo trâu. Người chơi thật làm được, nhưng nên chơi tay xem có khó quá không.
- Ô đếm cờ trên HUD đang dùng biểu tượng mặc định của ô vật phẩm phụ. DBL-L2 gắn `CHAPTER.stakeIcon` (cờ lau).
- Tiếp theo: prompt Codex `DBL_ART_01` (skill `/codex-prompt`), rồi DBL-L1.
