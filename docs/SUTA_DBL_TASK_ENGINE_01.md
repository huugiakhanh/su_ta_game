# SỬ TA — CHƯƠNG 8: ĐINH BỘ LĨNH
# TASK CARD: DBL-ENGINE — CƠ CHẾ CHUNG MỚI CHO CHƯƠNG 8

TASK_ID: DBL-ENGINE • Version 1.0 • 14/11/2026 • **ĐÃ DUYỆT 14/11/2026** (người dùng), **ĐÃ LÀM** — report [REPORT_DBL-ENGINE.md](REPORT_DBL-ENGINE.md)
Task card tổng: [SUTA_DBL_TASK_00.md](SUTA_DBL_TASK_00.md) (mục 3.1, 3.4, 3.5) • Trước đó: [DBL-SKELETON](REPORT_DBL-SKELETON.md)
Mẫu: [SUTA_NQ_TASK_ENGINE_01.md](SUTA_NQ_TASK_ENGINE_01.md) • Rule: `engine.md`, `dinh-bo-linh-gameplay.md`

---

## 0. MỤC TIÊU

Thêm vào engine `js/engine/` các cơ chế chương 8 cần mà engine chưa có.
- Mọi cơ chế viết **chung cho mọi chương** và **chỉ bật khi chương khai báo dữ liệu**, nên chương 1–7 không đổi hành vi.
- Thử bằng layout `?layout=engine` ở màn 1 chương 8.
- **Không cần backend:** số đồn cắm cờ dùng lại cột `stakes` (0–6) có sẵn.

Đã đọc code 14/11:

| DBL-00 | Engine hiện có | Việc |
|---|---|---|
| Trẻ chăn trâu ném bùn, đỡ bằng khiên lá, đỡ đủ thì trẻ chịu phục | Thrower ném đạn thẳng hoặc vòng cung (`lob`). Đạn trúng → `hitPlayer` → `hurtPlayer`. Chặn đòn chỉ có `skills.blockHurt` (kỹ năng màn 3). Đạn không nhớ ai ném | **E1 khiên lá + thu phục thrower** |
| Nhảy lên lưng trâu nổi điên, trụ được thì thuần phục | Trâu chương 6: `roller` + `tameable`, chỉ thu phục bằng đòn gồng (`chargedHit` → `startMount`). Bục `ride` trên lưng roller đã có (voi rừng chương 2) | **E2 thuần phục bằng cưỡi** |
| Lính tuần chỉ thấy phía trước, lẻn qua sau lưng | `guard` phát hiện theo khoảng cách `aggroRange` cả hai phía; núp `covers` đã có | **E3 tầm nhìn một phía** |
| Nhảy qua thân cây trôi trên dòng nước xiết | Thuyền `boat` nổi trong khe sông, người chơi lái; `drift` chỉ là khói | **E4 thân cây trôi** |
| Cuối màn 1: người chú đuổi, màn tự cuộn | Camera chỉ đi theo người chơi; không có kẻ đuổi | **E5 rượt đuổi** |
| Màn 3 GĐ 3: lướt ra sau lưng boss, đánh úp ×2 | Lính không chặn đường, lướt miễn chạm thân (`playerImmune`) → **lướt xuyên đã có**. Đánh úp chỉ tính lính **chưa phát hiện**, không tính `boss`. Lính đã phát hiện quay mặt theo người chơi ngay lập tức | **E6 đánh sau lưng + quay mặt chậm** |
| Cắm cờ lau chiếm đồn (màn 2) | Cắm cọc NQ-ENGINE E5 (`burdenSource`, `stakeSpots`, `stakesRequired`, cột `stakes`) | Dùng lại; **E7 nhỏ**: mốc cắm trên đất thường không cần triều, chữ lấy từ `CHAPTER.text` |
| Rắn hang, đá lăn, heo rừng, cung thủ đài | `lurker`, `roller`, `pounce`/`roller`, `thrower aim` | **Không sửa engine** (rắn trên đất kiểm ở DBL-L1) |

**Không làm:** nội dung màn thật (DBL-L1/L2), boss + kỹ năng + ngựa (DBL-L3), asset. Prompt Codex `DBL_ART_01` soạn **sau** task này.

## 1. QUYẾT ĐỊNH ĐÃ CHỐT (14/11/2026, người dùng: theo đề xuất)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | Trâu "hất" người chơi trên lưng thế nào để có thử thách? | Mỗi `buck.every` giây (vd. 1,2 s) trâu báo trước `buck.warn` (0,4 s, trâu chồm, `!` trên đầu) rồi hất. Lúc hất mà người chơi **đang đứng** trên lưng thì bị văng xuống phía sau, choáng 0,4 s, **không mất máu**, đếm lại từ đầu. **Đang nhảy** thì né được, đáp lại lên lưng. Trụ đủ `time` giây (vd. 3 s ≈ 2 lần hất) thì thuần phục rồi cưỡi như chương 6 |
| Q2 | Bị người chú bắt kịp trong cảnh rượt đuổi thì sao? | −1 máu (thua nếu hết máu như thường), kẻ đuổi khựng 1 s và lùi lại `catchGap`. Không về đầu đoạn |
| Q3 | Lính tuần có nghe thấy phía sau không? | Có một vùng nghe nhỏ `vision.back` (vd. 24 px) để không đứng sát lưng lính mãi được; phía trước `vision.front` = `aggroRange` cũ |

---

## 2. TRIỂN KHAI

### E1 — Khiên lá + thu phục thrower
- **Nhặt khiên:**
  - vật phẩm mới `content.gear = [{ x, y, kind: 'shield' }]`, dựng bằng `makeGear('shield', chunk, localX, lift)` (`entities.js`);
  - chạm thì `p.shield = true`, giữ suốt lượt chơi màn đó, câu `text.shieldPicked`;
  - không tính vào sách, không chặn về đích.
- **Tự đỡ:** trong `hitPlayer` (cả đạn thẳng lẫn `lob`), đỡ được khi đủ cả 5 điều kiện:
  - `p.shield`;
  - đang đứng đất;
  - không đánh, lướt hay choáng;
  - |vx| nhỏ (đứng yên hoặc gần yên);
  - mặt quay về phía đạn bay tới (`p.facing === -sign(vận tốc ngang của đạn)`).

  Đỡ được thì đạn tan, không mất máu, `playSfx('block')` (có sẵn hoặc thêm vào `sfx-data.js`), tia hiệu ứng `CHAPTER.shield.fx` (thiếu thì vẽ bằng code), gọi `hooks.onShieldBlock?.(projectile)`. Không đủ điều kiện thì trúng như cũ.
- **Đạn nhớ người ném:** `fireProjectile` gắn `projectile.owner = hazard`.
- **Thu phục:** sprite thrower có `convert: { blocks }`.
  - Mỗi lần đỡ đạn của nó thì `owner.blocked += 1`. Đủ `blocks` thì `owner.converted = true`.
  - Khi đã thu phục: ngừng ném, `harmful = false`, phát `anims.convert` (thiếu thì `idle`), câu `convertMessage`, gọi `hooks.onConvert?.(hazard)`.
- **Không chém được:** cờ sprite `unhittable: true`.
  - Đòn chém, đòn bổ, đạn ném của người chơi đều không trừ máu; nhắc `text.unhittableHint` (1 lần mỗi 2 s).
  - Chạm thân không mất máu (`contact: false`).
- **Vẽ khiên:** `CHAPTER.shield = { sprite, anim, offsetX, offsetY }` vẽ trước tay người chơi khi `p.shield`. Thiếu ảnh thì vẽ hình bầu dục lá bằng code.

### E2 — Thuần phục bằng cưỡi (`tameable.by = 'mount'`)
- Áp dụng cho hazard có cả `ride` (bục trên lưng) và `tameable` với `by: 'mount'`. Đòn gồng vẫn thu phục như chương 6 nếu chương bật `CHAPTER.charge`.
- Người chơi đứng trên bục lưng (`p.platform.attached === hazard`) thì cộng `hazard.tameTime`. Rời lưng mà không bị hất thì giữ số đã cộng.
- **Hất** theo Q1: `tameable.buck = { every, warn, stun, toss }`.
  - Báo trước: `hazard.bucking = 'warn'`, phát animation `anims.buck` (thiếu thì `move`), câu `tameHint` 1 lần.
  - Lúc hất mà người chơi đứng trên lưng: `p.vy = -toss`, `p.vx` về phía sau con vật, choáng `stun`, `tameTime = 0`.
- Đủ `tameable.time` thì gọi `startMount(hazard, spec)` (hàm có sẵn): hazard biến mất, người chơi cưỡi.
- Roller đang lao vẫn chở người chơi qua `platform.dx` (đã có). Khi người chơi đứng trên lưng, thân con vật không gây sát thương (luật `ridingOn` đã có).

### E3 — Tầm nhìn một phía (`rules.vision`)
- `rules.vision = { front, back }`: `enemy.alerted` chỉ bật khi người chơi ở phía trước mặt trong `front` px, hoặc ở phía sau trong `back` px, và không ẩn.
- Đã phát hiện thì quay mặt về người chơi như cũ; mất dấu khi ra ngoài `front`.
- Không khai báo `vision` → giữ luật cũ (`aggroRange` cả hai phía).
- F2 vẽ hình quạt tầm nhìn (đoạn trước mặt, đoạn sau lưng).

### E4 — Thân cây trôi (kind `log`)
- Khai báo:
  - sprite hazard `log: { speed, dir }` + `ride` (bục trên thân cây);
  - đặt bằng `makeHazard('log', id, chunk, localX, { floatY })` trong khe sông như thuyền.
- **Trôi:** `x += dir × speed × dt` trong khúc nước chứa nó (`waterSpanAt`).
  - Mép trước chạm bờ: chìm `sinkTime` giây (animation `sink`, thiếu thì mờ dần), rồi hiện lại ở đầu nguồn của khúc.
  - Bục lưng tắt lúc chìm; người đứng trên thì rơi xuống nước → `respawnAfterFall` có sẵn.
- **Nhiều thân cây:** `phase` lệch nhau (đặt `x` khác nhau), mỗi cây độc lập.
- Nổi theo triều như thuyền nếu màn có triều (dùng `waterDrop()` có sẵn).

### E5 — Rượt đuổi (`LEVEL.chase`)
- Khai báo: `LEVEL.chase = { startX, endX, speed, gap, catchGap, stagger, sprite, anims }`.
- **Bắt đầu:** người chơi qua `startX` → `state.chase` bật, kẻ đuổi hiện ở `startX − gap`, câu `text.chaseStart`, gọi `hooks.onChaseStart?.()`.
- **Kẻ đuổi:**
  - chạy `speed` px/s trên mặt đất theo `groundYAt`, nhảy qua hố bằng cách đi thẳng (không rơi);
  - vô hại với lính, không chém được.
- **Camera:** trong lúc đuổi, camera không lùi và tự cuộn tối thiểu theo kẻ đuổi (`cameraX ≥ chaser.x − 40`), nên người chơi không quay lại được quá xa.
- **Bị bắt** (theo Q2): thân kẻ đuổi chạm người chơi và người chơi không miễn sát thương → `hurtPlayer(text.chaseCaught)`, rồi kẻ đuổi khựng `stagger` giây và lùi `catchGap`.
- **Kết thúc:** tâm người chơi qua `endX` → `state.chase.done`, gọi `hooks.onChaseEnd?.()`. Chương tự chạy cảnh rồng vàng rồi về đích (DBL-L1).
- F2 vẽ `startX`, `endX`, hộp kẻ đuổi.

### E6 — Đánh sau lưng + quay mặt chậm
- **Đánh sau lưng:** cờ art `backstab: bội số` (vd. 2).
  - Lúc bắt đầu vung, lính hoặc boss có cờ này đang quay lưng về người chơi thì nhân sát thương, **kể cả đã phát hiện và kể cả `boss`**.
  - Gộp vào `ambushTargets` hiện có; cờ cũ `CHAPTER.stealth.ambush` giữ nguyên nghĩa.
- **Quay mặt chậm:** `rules.turnDelay` (giây) cho `guard`. Người chơi đổi bên thì lính chờ `turnDelay` giây mới quay lại. Đây là cửa sổ để đánh sau lưng sau khi lướt xuyên.
- Không khai báo → quay ngay như cũ.
- **Lướt xuyên:** đã có. Kiểm lại trong G7: lướt qua thân lính/boss không mất máu, không bị chặn.

### E7 — Cắm cờ trên đất thường (mở rộng NQ-ENGINE E5)
- Mốc cắm `stakeSpots` hiện chỉ cắm được khi đất dưới mốc lộ (bãi triều nước ròng). Màn không có triều thì mốc trên đất thường **luôn cắm được**. Kiểm code: nếu đã đúng thì không sửa, ghi vào report.
- Thêm `spot.requiresClear = [id lính]`: còn lính giữ đồn sống thì chưa cắm được, nhắc `text.stakeGuarded`.
- Rà engine tìm chữ "cọc" ghi cứng; có thì chuyển sang `CHAPTER.text`.

### Hợp đồng + layout thử
- `engine/chapter.js` thêm:
  - kind `log`, `content.gear`, `LEVEL.chase`;
  - cờ sprite `convert`/`unhittable`/`contact`/`tameable.by`/`tameable.buck`/`backstab`;
  - `rules.vision`, `rules.turnDelay`, `spot.requiresClear`;
  - `CHAPTER.shield`, hook `onShieldBlock`/`onConvert`/`onChaseStart`/`onChaseEnd`, câu `text.*` mới.
- `engine.md` cập nhật.
- **`?layout=engine`** (màn 1 chương 8, `ENGINE_TEST` trong `dinh-bo-linh/config.js`): asset là `PLACEHOLDER` mượn chương 7, thiếu thì hộp dự phòng tới `DBL_ART_01`.
  - chunk 1: khiên lá + 2 thrower ném vòng cung (một `convert: { blocks: 3 }` + `unhittable`);
  - chunk 2: roller có bục lưng + `tameable.by: 'mount'` (hộp tạm, chưa có ảnh trâu);
  - chunk 3: khe sông 384 px + 3 thân cây trôi lệch nhịp;
  - chunk 4: 2 lính `vision` + `turnDelay` + bụi lau `covers`; 1 lính `backstab: 2`;
  - chunk 5: đống cờ + 2 mốc trên đất thường, 1 mốc có `requiresClear`, `stakesRequired` 1;
  - chunk 6: đoạn rượt đuổi 600 px, kẻ đuổi là hộp tạm.

---

## 3. TEST

| # | Test |
|---|---|
| G1 | `pytest tests` PASS (không đổi backend; số test giữ nguyên) |
| G2 | Khiên: chưa nhặt thì trúng như cũ. Nhặt rồi, đứng yên quay mặt về đạn thì đỡ (máu không đổi, đạn tan). Quay lưng, đang chạy, đang đánh, đang nhảy thì vẫn trúng. Đỡ đủ 3 lần của 1 thrower thì nó ngừng ném và gọi `onConvert`. Chém, bổ, ném vào thrower `unhittable` không trừ máu nó; chạm thân không mất máu |
| G3 | Thuần trâu: đứng trên lưng thì đếm thời gian. Đứng lúc hất thì văng, choáng ≈ `stun`, máu không đổi, đếm lại. Nhảy lúc hất thì giữ được. Đủ `time` thì cưỡi (`p.mounted`), cưỡi như chương 6. Trâu chương 6 vẫn chỉ thu phục bằng đòn gồng |
| G4 | Tầm nhìn: đứng sau lưng lính ngoài `back` thì không bị phát hiện (đo khoảng cách). Trước mặt trong `front` thì bị phát hiện. Lính không có `vision` giữ luật cũ (kiểm `?layout=engine` chương 4) |
| G5 | Thân cây: trôi đúng hướng ≈ `speed`. Đứng lên được, bị chở theo. Tới bờ thì chìm, người trên đó rơi −1 máu về chỗ đứng vững. Hiện lại ở đầu nguồn. Thuyền chương 7 không đổi |
| G6 | Rượt đuổi: qua `startX` thì kẻ đuổi hiện. Camera không lùi (đo `cameraX` không giảm). Đứng yên thì bị bắt −1 máu, kẻ đuổi khựng + lùi `catchGap`. Qua `endX` thì `onChaseEnd` gọi đúng 1 lần, kẻ đuổi dừng |
| G7 | Sau lưng: lướt xuyên lính/boss không mất máu, không bị chặn. Đánh lính `backstab: 2` đang quay lưng (đã phát hiện) thì sát thương ×2, trước mặt ×1. `turnDelay` đo ≈ khai báo. Đánh úp chương 4 (`stealth.ambush`) không đổi |
| G8 | Cắm cờ: mốc trên đất thường cắm được không cần triều. Mốc `requiresClear` còn lính thì nhắc, hạ lính rồi cắm được. Thiếu `stakesRequired` bị giữ trước đích. Qua màn ghi `stakes`. Cắm cọc chương 7 (`?layout=engine` + màn 2) không đổi |
| G9 | F2 vẽ quạt tầm nhìn, đoạn rượt đuổi, khúc trôi. `?viewer=1` chạy. Console sạch, trừ 401 khách, cảnh báo asset mượn và thiếu ảnh của layout thử |
| G10 | Hồi quy:<br>• 3 màn Trưng Trắc + `?layout=p2` + `?layout=skills`;<br>• `?layout=engine` màn 1 chương 2–7;<br>• chương 6 thuần trâu bằng đòn gồng;<br>• chương 7 thuyền, triều, cọc;<br>• 3 màn khung chương 8 |
| G11 | `/verify-ui` màn 1 chương 8 `?layout=engine` ở desktop + điện thoại ngang: khiên vẽ đúng tay, kẻ đuổi không che HUD |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | `docs/REPORT_DBL-ENGINE.md` |
| Sửa | • `js/engine/{chapter,state,entities,hazards,player,enemies,combat,level-flow,sfx-data}.js`<br>• `js/engine/render/{entities,player,debug}.js`<br>• `js/levels/dinh-bo-linh/{chapter,config,level1}.js` (layout thử, câu `TEXT` mới)<br>• `.claude/rules/{engine,dinh-bo-linh-gameplay}.md`<br>• `docs/SUTA_DBL_TASK_00.md` (link) |
| Chỉ đọc | `js/levels/{trung-trac,ba-trieu,ly-nam-de,trieu-quang-phuc,mai-hac-de,phung-hung,ngo-quyen}/*` (không sửa) |

Câu `TEXT` mới (`shieldPicked`, `unhittableHint`, `chaseStart`, `chaseCaught`, `stakeGuarded`...) là câu kỹ thuật, không phải nội dung lịch sử; chốt nguyên văn khi làm, ghi trong report. Câu thoại trẻ chịu phục, người chú, rồng vàng đã duyệt ở DBL-00 §5.1, đưa vào ở DBL-L1.

## 5. GATE

1. Không đổi hành vi chương 1–7: mọi cơ chế mới chỉ bật khi dữ liệu chương khai báo; không sửa file chương 1–7.
2. Số mới (nhịp hất, tốc độ thân cây, tốc độ kẻ đuổi, tầm nhìn, `turnDelay`, bội số sau lưng...) là `DESIGN_BASELINE`; số riêng chương ở `dinh-bo-linh/config.js`.
3. Test G1–G11 ghi PASS/FAIL có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
4. Report `/task-report`; chỉ commit khi người dùng yêu cầu.
5. Sau đó: prompt Codex `DBL_ART_01` — Đinh Bộ Lĩnh nhỏ (NPC) + chân dung, trẻ chăn trâu (ném, chịu phục) + bùn, khiên lá, trâu (chép từ chương 6, kèm strip `buck` nếu thiếu), rắn, heo rừng, thân cây trôi, quân sách Bông + cung thủ + đài canh, bụi lau, người chú + chân dung, rồng vàng, cầu gãy, nền màn 1.
