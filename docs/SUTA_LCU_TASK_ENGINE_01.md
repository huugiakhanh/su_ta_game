# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN
# TASK CARD: LCU-ENGINE — CƠ CHẾ CHUNG MỚI CHO CHƯƠNG 10

TASK_ID: LCU-ENGINE • Version 1.0 • 29/12/2026 • **ĐÃ DUYỆT 29/12/2026, ĐÃ LÀM** ([report](REPORT_LCU-ENGINE.md))
Task card tổng: [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) (mục 3.5) • Trước đó: [LCU-SKELETON](REPORT_LCU-SKELETON.md)
Mẫu: [SUTA_LH_TASK_ENGINE_01.md](SUTA_LH_TASK_ENGINE_01.md) • Rule: `engine.md`, `ly-cong-uan-gameplay.md`

---

## 0. MỤC TIÊU

Thêm vào `js/engine/` các cơ chế chương 10 cần mà engine chưa có.
- Viết **chung cho mọi chương**, **chỉ bật khi chương khai báo dữ liệu**: chương 1–9 không đổi hành vi.
- Thử bằng `?layout=engine` ở màn 1 chương 10.
- **Không đụng backend, không thêm asset.**

Đã đọc code 29/12:

| LCU-00 | Engine hiện có | Việc |
|---|---|---|
| E1 Chịu phục, Điểm huyệt | `strikeEnemy` hết máu → `dying` → `updateEnemies` xoá. `backstab` và `hooks.onAmbush` đã chạy | Thêm trạng thái `yielded` |
| E2 Đêm tối | Chưa có lớp phủ hay nguồn sáng | Làm mới |
| E3 Thích khách | `behavior` chỉ có `guard`, `rusher`; quân chưa có trạng thái "không đánh trúng được" | Thêm `blink` |
| E4 Mộc nhân | `vent` có nhịp nhưng không chém được; `blockedByGuard` đã lo phần gạt đòn | Thêm kind `spinner` |
| E5 Ghép tiếng | `dialogue.js` chỉ có 4 đáp án, chọn 1 | Thêm loại khung `puzzle` + trạm chặn đường |
| E6 Nền tự trôi | `drawTiledLayer` chỉ theo camera | Cộng độ lệch |
| E7 Chém rơi đạn | **Đã có sẵn**: `updateAttack` chém tan **mọi** đạn đang bay, +30 điểm (`player.js`) | Bỏ cờ `cuttable`; chỉ thêm hook (Q5) |
| Sóng khi đứng trên thuyền | `log` + `ride` và `drift` đã có, chưa từng dùng chung | Chỉ đo (G9) |

**Không làm:** nội dung màn thật (LCU-L1/L2), thanh bình an, đợt cướp, thủy quái, bay, ném kinh, cảnh rồng (code chương, LCU-L3), asset. Prompt Codex `LCU_ART_01` soạn **sau** task này.

## 1. QUYẾT ĐỊNH (người dùng duyệt cả 5 đề xuất, 29/12/2026)

| # | Câu hỏi | Đã chốt |
|---|---|---|
| Q1 | Lính chịu phục nằm lại bao lâu? | **Ở lại hết màn** (đúng LCU-00). Có thêm `yieldTime` không bắt buộc: hết giờ thì mờ dần rồi mất, dành cho màn 3 để boong thuyền không chật người |
| Q2 | Đêm tối tới mức nào? | Phủ đen xanh **70%**, vẫn lờ mờ thấy cảnh. Quanh người chơi sáng bán kính 110 px. Sách, bia câu hỏi, NPC tự sáng nhẹ (40 px) để trẻ không bỏ sót |
| Q3 | Thích khách bị lộ trong vùng đèn thì sao? | **Đánh như lính thường, không ẩn được** tới khi ra khỏi vùng sáng. Ánh sáng quanh người chơi **không** tính là làm lộ, nếu không thì chúng không bao giờ ẩn được |
| Q4 | Đố chữ có tính vào "trả lời đúng hết" (thành tựu) và điểm không? | **Không tính** vào thống kê câu hỏi. Ghép đúng được điểm như câu hỏi chặn đường: +500, từng sai thì +250 |
| Q5 | E7 đã có sẵn, còn làm gì? | **Không thêm cờ `cuttable`** (thêm thì phải khai báo lại đạn của 9 chương). Chỉ thêm `hooks.onProjectileCut` để màn 3 hiện hiệu ứng và cộng điểm bảo vệ quan văn |

## 2. TRIỂN KHAI

Mọi số dưới đây là `DESIGN_BASELINE`.

### E1 — Chịu phục
- Khai báo trên `sprites.enemies[art]`: `yields: true`, `anims.yield` (quỳ, phát 1 lần rồi giữ ô cuối), `yieldTime?` (giây).
- `combat.js strikeEnemy`: hết máu mà art có `yields` → `alive = false`, `dying = false`, `yielded = true`, `setAnim('yield')`. Điểm, `defeatMessage`, `revealCarriedItems`, `dropHeal`, `dropCarry` **giữ nguyên thứ tự như chết**. Gọi thêm `hooks.onYield?.(enemy)`. Tiếng: `yield` nếu chương khai báo, không thì `enemyDie`.
- `enemies.js`: enemy `yielded` chỉ chạy animation (và đếm `yieldTime`, mờ 0,8 s cuối); dòng `filter` cuối giữ lại quân `yielded`. Vì `alive = false` nên không va chạm, không chặn đợt quân, không giữ NPC (`captorOf`).
- `render/entities.js drawEnemies`: vẽ cả quân `yielded`, không vẽ thanh máu. Thiếu `anims.yield` → giữ ô cuối của `death`; thiếu cả hai → hộp tạm.
- **Điểm huyệt**: không sửa engine. Chương đặt `backstab: 99` cho lính thường và hiện "Điểm huyệt!" trong `hooks.onAmbush`. Boss/mini-boss không đặt số này.
- Enemy có `kind` riêng (`onStruck`) không đi qua nhánh này.

### E2 — Đêm tối và nguồn sáng
- Dữ liệu màn: `darkZones: [{ x, w, alpha?, edge? }]` (mặc định `.7`, mép chuyển dần 64 px), `lights: [{ x, y, r }]` (đèn lồng). Nguồn sáng đi theo: `light: { r, dy? }` trên `sprites.enemies[…]` hoặc `sprites.hazards[…]`. Số chung ở `CHAPTER.darkness? { alpha, playerRadius, itemRadius, color }`.
- `engine/light.js` (mới, chỉ logic, đọc `state` + `CHAPTER`): `lightSources()`, `litAt(x, y)`. `litAt` = true khi ở ngoài mọi vùng tối, hoặc trong 85% bán kính của một nguồn sáng **không phải** người chơi/vật phẩm. Lính cầm đuốc đã chịu phục vẫn sáng (đuốc rơi xuống đất).
- `render/darkness.js` (mới): canvas phụ cỡ **logic** `VIEW_W × VIEW_H` (không nhân `backingScale`), tô tối theo vùng rồi khoét bằng gradient tròn (`destination-out`), phóng lên canvas chính 1 lần `drawImage`. Màn không có `darkZones`, hoặc vùng tối ngoài khung nhìn → thoát ngay.
- `render/index.js`: vẽ **sau** `drawCarried`, **trước** `layers.afterPlayer` để chữ và hiệu ứng của chương ("Điểm huyệt!") không bị tối. HUD là DOM nên không ảnh hưởng.
- Vào vùng tối lần đầu: `text.darkEnter` (nếu có) hiện 1 lần.

### E3 — `behavior: 'blink'`
- `rules`: `triggerRange` 200, `warnTime` .7, `lockTime` .2, `appearGap` 30, `exposeTime` 1.1, `vanishTime` .3, `rest` 1.6 + các số cú đâm của `guard`. Enemy có thể kèm `span: [minX, maxX]`.
- Chu trình: `hidden` (không vẽ) → người chơi trong tầm **và đang đứng đất** → `warn`: bóng mờ + dấu báo ở **sau lưng** người chơi, bám theo tới `lockTime` cuối thì đứng yên (đi tiếp là thoát) → `attack` (`advanceMeleeAttack` có sẵn, 1 lần trúng) → `expose` (đứng thở, chém được) → `vanish` → `hidden` + `rest`.
- Điểm hiện: tâm người chơi − `facing × appearGap`, kẹp trong `flatSpan` của người chơi, `span` và mép màn. Không đủ chỗ sau lưng thì hiện trước mặt. Không bao giờ hiện trên hố/sông.
- **Vùng sáng** (`litAt` tại chỗ đứng): đang `hidden`/`vanish` thì hiện ra; chạy `updateGuard` như lính thường tới khi ra khỏi vùng sáng. Điểm hiện rơi vào vùng sáng thì vẫn hiện, và không ẩn lại được.
- **Không đánh trúng lúc ẩn**: dùng lại tên cờ `exposed === false` như hazard (đặt cho `hidden`, `warn`, `vanish`). Chỗ phải kiểm cờ: `player.js` (`updateAttack`, `updatePlunge`, `ambushTargets`, 2 chỗ húc/đẩy), `carry.js`, `enemies.js touchEnemies`, `combat.js strikeEnemy` (chốt chặn cuối cho đòn kỹ năng), `drawEnemies`. Quân cũ không có cờ (`undefined`) nên không đổi.
- Bị chém trong `attack`/`expose` thì trừ máu bình thường; có `yields` thì chịu phục (E1).
- Dấu báo và bóng vẽ **trên** lớp tối để luôn thấy. Animation: `anims.appear?`, `anims.vanish?`; thiếu thì đổi độ mờ.

### E4 — Hazard kind `spinner`
- Sprite: `cycle: { spin, stop, warn }` (1,8 / 1,5 / .4 s), anims `spin`, `idle` (khựng), `warn?` (rung báo sắp xoay), `blocked?`, `hurt?`, `death`. Option `phase`, `hp` (2).
- `spin`: `harmful = true`, chạm vào −1 máu (lướt qua được như hazard thường); chém thì bị gạt, không trừ máu. `stop` + `warn`: vô hại, chém được.
- Gạt đòn: thêm nhánh `spinnerState === 'spin'` trong `player.js blockedByGuard` (dùng lại `blockTimer`, tiếng, câu nhắc giãn 3 s qua `text.spinnerHint`). Đòn gồng và đòn bổ cũng bị gạt; bổ trúng lúc xoay vẫn nảy lên, không mất máu.
- Đang bị chém mà chuyển sang `spin` thì đòn đã trúng vẫn tính.

### E5 — Đố ghép tiếng
- **Khung** `openWordPuzzle(puzzle, { onDone })` trong `dialogue.js`, `kind: 'puzzle'`:
  - Dữ liệu `{ name, portrait?, intro, hint, answer: ['ĐẠI', 'CỒ', 'VIỆT'], extra: ['NAM', 'XUÂN'], done }`, tối đa 6 ô.
  - Trên: các ô trống theo số tiếng. Dưới: các ô tiếng xáo trộn (`#dialogueAnswers`, thêm lớp `answers--tiles`, mỗi ô cao ≥ 44 px để chạm).
  - Bấm ô → vào chỗ trống kế tiếp. Bấm ô đã đặt, hoặc phím Backspace → lấy ra. Phím `1`–`6` chọn ô theo số ghi trên ô.
  - Đủ ô thì **tự chấm**: đúng → điểm, "Chính xác!", dòng `done`, nút Đóng. Sai → −1 máu, hiện gợi ý, trả hết ô về, làm lại; hết máu thì `onDefeat` như câu hỏi.
  - So theo **chữ**, không theo vị trí ô, nên hai ô trùng chữ vẫn đúng.
  - Phím số `1`–`4` của câu hỏi cũ giữ nguyên; `5`–`6` chỉ có tác dụng trong `puzzle`.
- **Trạm chặn đường**: `content.puzzles: [makePuzzleGate(chunk, localX, { npc, puzzle })]` (`entities.js`). `level-flow.js updatePuzzles` chạy cạnh `updateQuizzes`: giữ người chơi trước mặt như NPC (`holdGap`), tới gần thì mở khung. Xong → `anims.bow?` 1 lượt → mờ dần, hết chặn. Không đánh được, không gây sát thương. Còn trạm chưa giải thì chưa về đích.
- Vẽ bằng `sprites.npcs[npc]` như NPC thường.

### E6 — Nền tự trôi
- `state.backdropDrift: { x: 0, speed }`; khởi tạo từ `content.backdropDriftSpeed ?? LEVEL.backdropDrift ?? 0` (px logic/giây). Chương đổi `speed` giữa trận được (thuyền cập bến thì chậm dần).
- `drawTiledLayer`: `offset = mod(round((cameraX + drift.x) × parallax), width)` nên lớp xa trôi chậm hơn lớp gần. Mặt đất, vật và quân không trôi.
- Tăng `x` ở `level-flow.js update()` **trước** nhánh cutscene, sau kiểm tra tạm dừng.

### E7 — Hook chém rơi đạn
- `player.js updateAttack`: sau khi đạn tan, gọi `hooks.onProjectileCut?.(projectile)`. Điểm +30 giữ nguyên.
- Màn 3 tự tạo lao bằng `makeProjectile` nhắm quan văn; engine đã bay, tan và chém được loại đạn này.

### Hợp đồng + layout thử
- `engine/chapter.js`, `engine.md` (mục "Cơ chế LCU-ENGINE"), `render/debug.js` (F2: vòng sáng, điểm hiện của thích khách, pha mộc nhân).
- **`?layout=engine`**: `testLayout: 'engine'` ở `chapter.js`, `ENGINE_TEST` ở `config.js`. Asset **PLACEHOLDER** từ `manifest_lh.json` đang trỏ tạm; mượn thêm ảnh nước `PROP_LND_RIVER_WATER` qua `BORROWED_MAPS` như chương 9.

| Chunk | Nội dung | Ảnh tạm |
|---|---|---|
| 1 | 2 mộc nhân lệch nhịp (`phase` 0 và 1,2) | hộp tạm |
| 2 | Khe sông 384 px, 1 thuyền trôi, sóng `drift` làn thấp lăn ngược chiều | thuyền `OB_NQ_BOAT`, sóng: hình vẽ bằng code sẵn có |
| 3 | 3 lính `yields`: 1 đi tuần quay lưng (Điểm huyệt), 1 mặt đối mặt, 1 có `yieldTime` 3 s | `EN_DBL_SQ_SPEARMAN` |
| 4–5 | Vùng tối; 2 đèn lồng, 1 hố 96 px, 2 thích khách, 1 lính cầm đuốc, 1 sách | `EN_SONG_SCOUT`, `EN_DBL_SQ_SPEARMAN`; đèn chỉ có quầng sáng |
| 6 | 1 cung thủ bắn để thử chém đạn, nền tự trôi 60 px/s, rồi trạm đố ĐẠI – CỒ – VIỆT trước đích | `EN_DBL_SQ_ARCHER`; sứ giả là hộp tạm |

Câu chữ trong layout thử lấy từ LCU-00 §5.1 (đã duyệt); câu chưa có thì để câu kỹ thuật ngắn.

## 3. TEST

| # | Test |
|---|---|
| G1 | `pytest tests`: giữ 206 passed, 1 skipped |
| G2 | **E1**: lính 2 máu chém 2 nhát → quỳ, còn trong `state.enemies`, chạm không mất máu, chém tiếp không cộng điểm. Đánh sau lưng 1 nhát là chịu phục và gọi `onAmbush`. Loại `yieldTime` mất sau 3 s. NPC có `captorOf` được thả khi lính chịu phục |
| G3 | **E2**: `litAt` đúng ở 4 điểm (ngoài vùng, dưới đèn, trong tối, cạnh người chơi trong tối). Đứng ở mép hố trong vùng tối: chụp ảnh, thấy rõ cả hai mép hố. Màn không có vùng tối: không tạo canvas phụ |
| G4 | **E2 tốc độ**: đo thời gian vẽ 1 khung có/không có lớp tối, 300 khung, cỡ điện thoại ngang và desktop. Đạt khi lớp tối tốn thêm ≤ 2 ms. Số đo trên máy tính, **không thay cho điện thoại thật** |
| G5 | **E3**: đứng yên thì bị đánh từ sau lưng; đi tiếp sau khi thấy dấu báo thì thoát. Lúc ẩn: chém, bổ, chạm đều không tác dụng. Gần hố: không hiện trên hố. Dưới đèn: không ẩn. Đo từ báo tới trúng ≥ .7 s |
| G6 | **E4**: chém lúc xoay không trừ máu và có câu nhắc; lúc khựng 2 nhát thì vỡ; chạm lúc xoay −1 máu, lúc khựng không |
| G7 | **E5**: giải được bằng chuột, chỉ bàn phím, và chạm. Sai: −1 máu + gợi ý + làm lại. Sai tới hết máu: thua, chơi lại thì khung đã đóng. Phím 5–6 trong câu hỏi thường không có tác dụng. Thống kê câu hỏi không đổi |
| G8 | **E6 + E7**: nền trôi khi đứng yên, dừng khi tạm dừng; đo tỉ lệ trôi các lớp đúng `parallax`; không hở mép ảnh. Chém tên: tên tan, +30, hook gọi đúng 1 lần |
| G9 | **Sóng trên thuyền**: đứng yên thì trúng, nhảy thì né được. Đo xem trúng sóng có bị hất xuống sông (mất 2 máu một lần) không; có thì ghi vào report kèm đề xuất cho LCU-L1, **không tự sửa** |
| G10 | F2, `?viewer=1` chạy. Console sạch, trừ 401 khách và cảnh báo asset tạm đã biết |
| G11 | **Hồi quy**: 3 màn Trưng Trắc + `?layout=p2` + `?layout=skills`; `?layout=engine` màn 1 chương 2–9; 1 câu hỏi NPC và 1 câu chặn đường (vì sửa `dialogue.js`); 3 màn khung chương 10 |
| G12 | `/verify-ui` ở 5 cỡ: khung đố chữ không tràn, không che nút; ô chạm ≥ 44 px ở điện thoại dọc và ngang |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | `js/engine/light.js`, `js/engine/render/darkness.js`, `docs/REPORT_LCU-ENGINE.md` |
| Sửa engine | `js/engine/{chapter,combat,enemies,player,carry,hazards,geometry,entities,state,level-flow,dialogue}.js`, `js/engine/render/{index,backdrop,entities,debug}.js`, `css/game/game.css`; `templates/gameplay/base.html` (hàng ô trống của khung đố) |
| Sửa chương 10 | `js/levels/ly-cong-uan/{chapter,config,level1}.js` |
| Sửa tài liệu | `.claude/rules/{engine,ly-cong-uan-gameplay}.md`, `docs/SUTA_LCU_TASK_00.md` (lộ trình, E7) |
| Chỉ đọc | `js/levels/` của chương 1–9, `backend/`, `assets/` |

`light.js` chỉ import `state.js` + `chapter.js`, nên `enemies.js → light.js` không tạo vòng import.

## 5. GATE

1. Không sửa file chương 1–9; cơ chế mới chỉ bật khi chương khai báo.
2. Làm theo thứ tự E1 → E7 → E6 → E4 → E2 → E3 → E5; mỗi mục chạy được trong layout thử rồi mới sang mục sau.
3. G1–G12 ghi PASS/FAIL kèm số đo. FAIL hoặc phải sửa ngoài mục 4 → `BLOCKED`, dừng lại hỏi.
4. Report bằng `/task-report`; chỉ commit khi người dùng yêu cầu.
5. Sau đó: prompt Codex `LCU_ART_01` (LCU-00 §6). Animation E1–E5 cần thêm phải có trong prompt: `yield` (ngự lâm, gác ngục, thích khách), `appear`/`vanish` (thích khách), `spin`/`idle`/`warn`/`blocked`/`death` (mộc nhân); `bow` (sứ giả) để đợt `LCU_ART_02`.
