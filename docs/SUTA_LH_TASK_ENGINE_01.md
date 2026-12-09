# SỬ TA — CHƯƠNG 9: LÊ HOÀN
# TASK CARD: LH-ENGINE — CƠ CHẾ CHUNG MỚI CHO CHƯƠNG 9

TASK_ID: LH-ENGINE • Version 1.0 • 30/11/2026 • **ĐÃ DUYỆT 30/11/2026** (người dùng: Q1–Q3 theo đề xuất), **ĐÃ LÀM** — report [REPORT_LH-ENGINE.md](REPORT_LH-ENGINE.md)
Task card tổng: [SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md) (mục 3.2, 3.5) • Trước đó: [LH-SKELETON](REPORT_LH-SKELETON.md)
Mẫu: [SUTA_DBL_TASK_ENGINE_01.md](SUTA_DBL_TASK_ENGINE_01.md) • Rule: `engine.md`, `le-hoan-gameplay.md`

---

## 0. MỤC TIÊU

Thêm vào engine `js/engine/` các cơ chế chương 9 cần mà engine chưa có.
- Mọi cơ chế viết **chung cho mọi chương** và **chỉ bật khi chương khai báo dữ liệu**, nên chương 1–8 không đổi hành vi.
- Thử bằng layout `?layout=engine` ở màn 1 chương 9.
- **Không cần backend.**

Đã đọc code 30/11:

| LH-00 | Engine hiện có | Việc |
|---|---|---|
| Lính thủy Chiêm lặn dưới nước, nổi lên phóng lao móc **kéo** người chơi về phía mình | `lurker` (`hazards.js updateLurker`): hidden → warn → attack (chồm `leap`, thân gây sát thương, chém được) → dive. Lurker **không ném đạn**. Đạn trúng → `hitPlayer` → `hurtPlayer`/`stunPlayer`; không có đạn nào kéo/đẩy người chơi | **E1 lurker ném đạn + đạn kéo** |
| Gió chướng đẩy chậm và **đẩy lệch cú nhảy** | `updateGust` cộng `dir × force` vào `p.windVx` khi tâm người chơi trong vùng, **không kiểm `grounded`**; `player.js` (dòng ~687–691) tính lại `p.vx` từ phím mỗi frame cả lúc trên không rồi cộng `windVx` → **đang nhảy vẫn bị đẩy** | **E2 không sửa code**, chỉ đo xác nhận (G3) |

**Không làm:** nội dung màn thật (LH-L1/L2), thăng chức, lương thảo, boss + kỹ năng (code chương, LH-L1/L2/L3), asset. Prompt Codex `LH_ART_01` soạn **sau** task này.

## 1. QUYẾT ĐỊNH ĐÃ CHỐT (30/11/2026, người dùng: theo đề xuất)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | Lao móc trúng thì sao? | **−1 máu + bị kéo** 64 px về phía người ném trong 0,25 s (không điều khiển được trong lúc kéo). Kéo dừng ở **mép hố/khe sông** (không kéo rơi xuống nước) và dừng cách người ném ≥ 8 px. Sau đó miễn sát thương như mọi lần trúng đòn. Ý: lính thủy không giết ngay mà lôi người chơi về sát mép nước, phải chạy ra xa |
| Q2 | Lính thủy nổi lên thì còn chồm cắn như cá sấu không? | **Không.** Lính `throw` nổi lên, đứng ngoi ở mặt nước ném 1 lao rồi lặn. Thân không gây sát thương, nhưng **chém được** trong lúc nổi (−máu, hết máu thì chết). Nổi lâu hơn cá sấu một chút (`upTime` ≈ 1,2 s) để người chơi kịp phản đòn |
| Q3 | Gió có cần đẩy mạnh hơn lúc đang nhảy không? | **Không** — engine đã đẩy cả lúc trên không với cùng lực; chỉ đo xác nhận. Màn 1 muốn gió "chệch hướng nhảy" rõ hơn thì tăng `force` ở dữ liệu màn (LH-L1), không thêm cờ `air` |

## 2. TRIỂN KHAI

### E1 — Lurker ném đạn + đạn kéo
- **Lurker ném** (cờ sprite hazard `lurkThrow: true`, cần `hazard.projectile` khai báo lúc dựng như thrower):
  - `warn` như cũ (bọt). Sang `attack`: `harmful = false` (thân không gây sát thương), `exposed = true` (chém được), `leap` bỏ qua (nổi tại chỗ, `lift = 0`), quay mặt về người chơi.
  - Đạn rời tay **1 lần** mỗi lần nổi, ở hit_frame của animation `throw` (manifest) nếu sprite có `anims.throw`; không có thì ở `throwAt × upTime` (mặc định 0,5). Dùng `fireProjectile(hazard)` có sẵn → có `aim`, `owner`, `lob` như thrower.
  - Animation lúc nổi: `anims.throw` (thiếu thì `attack`); `hidden`/`warn`/`dive` giữ như cá sấu.
  - Không khai báo `lurkThrow` → cá sấu/rắn chương 4, 7, 8 không đổi.
- **Đạn kéo** (`projectiles[id].pull = { dist, time }`):
  - Trong `hitPlayer`, sau khi trừ máu (khiên đỡ được thì không kéo): đặt `p.pull = { dir, speed: dist / time, left: dist, stopX }`, `dir` = phía người ném (`owner`), không có `owner` thì ngược hướng bay của đạn; `stopX` = mép người ném − 8 px.
  - `player.js`: khi `p.pull` còn: bỏ qua phím di chuyển/lướt/nhảy, `p.vx = dir × speed`, trừ `left`; dừng khi hết `left`, chân trước tới mép hố/khe sông (`state.holes`, dùng lại hàm kiểm mép đang có của lính `flatSpan`/`groundYAt` nếu hợp), tới `stopX`, hoặc bị vật `blocking` chặn. Gió không cộng trong lúc kéo.
  - Kéo không áp dụng khi đang cưỡi (`p.mounted`) hoặc đứng trên thuyền (`boat`) — `hurtPlayer` đã bỏ qua lúc cưỡi.
  - Animation người chơi lúc kéo: `hurt` (có sẵn).
- `hitMessage` của đạn dùng như cũ (câu do chương khai báo).

### E2 — Gió đẩy lúc nhảy
- Không sửa code. Đo trong `?layout=engine`: nhảy tại chỗ trong vùng gió `active` → `x` lúc đáp lệch ≈ `force × thời gian bay`; nhảy ngoài pha `active` → không lệch.
- Ghi kết quả vào report và chú thích 1 dòng trong `engine.md` (mục gió ngược: "đẩy cả lúc trên không").

### Hợp đồng + layout thử
- `engine/chapter.js`: thêm `lurkThrow`, `throwAt?`, anims.throw cho lurker; `projectiles[…].pull { dist, time }`.
- `engine.md` cập nhật (mục mới "Cơ chế LH-ENGINE").
- **`?layout=engine`** (màn 1 chương 9, `ENGINE_TEST` trong `le-hoan/config.js`, `testLayout: 'engine'` trong `chapter.js`). Asset `PLACEHOLDER` từ manifest chương 8 đang trỏ tạm: lính thủy = `EN_DBL_CAVE_SNAKE` (hộp tạm nếu lệch), lao móc = `PJ_CROSSBOW_BOLT`; gió vẽ bằng code (chưa có ảnh):
  - chunk 1: khe sông 256 px + 1 lính thủy `lurkThrow` ném lao kéo thẳng (`dist` 64);
  - chunk 2: khe sông + 1 lính thủy ném lao `aim` từ dưới nước lên bờ cao hơn;
  - chunk 3: vùng gió 480 px (`force` 90, nhịp off 1,4 / warn .6 / active 2) + 1 hố 96 px giữa vùng để thử nhảy bị đẩy lệch;
  - chunk 4: 1 cá sấu kiểu cũ (không `lurkThrow`) để đối chiếu.

## 3. TEST

| # | Test |
|---|---|
| G1 | `pytest tests` PASS (không đổi backend; số test giữ nguyên 194 passed, 1 skipped) |
| G2 | Lính thủy: ngoài `triggerRange` thì ẩn. Vào tầm → bọt → nổi, ném **đúng 1** lao rồi lặn, nghỉ `rest`. Chạm thân lúc nổi không mất máu; chém lúc nổi trừ máu nó, hết máu thì chết; lúc ẩn chém không trúng |
| G3 | Đạn kéo: trúng → −1 máu, `x` dịch về phía người ném ≈ `dist` (đo) trong ≈ `time`; phím không có tác dụng lúc kéo. Đứng sát mép nước thì kéo dừng ở mép, **không rơi sông**. Đạn không `pull` (cung thủ chương 4, 8) trúng như cũ, không kéo |
| G4 | Gió: nhảy tại chỗ lúc `active` lệch theo `dir` (đo px); lúc `off` không lệch; trong `shelters` không lệch. Kéo lúc gió `active` không cộng gió |
| G5 | Cá sấu chunk 4 (không `lurkThrow`) chồm cắn như cũ |
| G6 | F2, `?viewer=1` chạy. Console sạch, trừ 401 khách, cảnh báo asset mượn (`stage_length` của `maps_dbl.json`) và thiếu ảnh của layout thử |
| G7 | Hồi quy:<br>• 3 màn Trưng Trắc + `?layout=p2` + `?layout=skills`;<br>• `?layout=engine` màn 1 chương 2–8;<br>• cá sấu chương 4 + 7, rắn hang chương 8 (lurker cũ);<br>• gió + đá nấp chương 7;<br>• 3 màn khung chương 9 |
| G8 | `/verify-ui` màn 1 chương 9 `?layout=engine` ở desktop + điện thoại ngang: lao bay và người chơi bị kéo nhìn rõ, không che HUD |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | `docs/REPORT_LH-ENGINE.md` |
| Sửa | • `js/engine/{chapter,hazards,player}.js` (+ `render/debug.js` nếu cần vẽ tầm ném)<br>• `js/levels/le-hoan/{chapter,config,level1}.js` (layout thử, câu `TEXT` kỹ thuật mới nếu có)<br>• `.claude/rules/{engine,le-hoan-gameplay}.md`<br>• `docs/SUTA_LH_TASK_00.md` (link, lộ trình) |
| Chỉ đọc | `js/levels/{trung-trac,ba-trieu,ly-nam-de,trieu-quang-phuc,mai-hac-de,phung-hung,ngo-quyen,dinh-bo-linh}/*` (không sửa) |

Câu thoại lính thủy Chiêm, câu báo gió đã duyệt ở LH-00 §4–5 đưa vào ở LH-L1/L2; layout thử dùng câu kỹ thuật ngắn.

## 5. GATE

1. Không đổi hành vi chương 1–8: cơ chế mới chỉ bật khi dữ liệu chương khai báo; không sửa file chương 1–8.
2. Số mới (`dist`, `time`, `upTime`, `throwAt`, lực gió layout thử) là `DESIGN_BASELINE`; số riêng chương ở `le-hoan/config.js`.
3. Test G1–G8 ghi PASS/FAIL có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
4. Report `/task-report`; chỉ commit khi người dùng yêu cầu.
5. Sau đó: prompt Codex `LH_ART_01` (LH-00 §6) — Lê Hoàn trẻ (NPC) + chân dung, sói rừng, 3 huy hiệu thăng chức, FX gió chướng, nền rừng Thanh Hóa + châu thổ trại sứ quân.
