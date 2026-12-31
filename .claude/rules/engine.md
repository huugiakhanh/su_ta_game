---
paths:
  - "frontend/static/js/engine/**"
  - "frontend/templates/gameplay/base.html"
  - "frontend/static/css/game/**"
---

# Engine màn chơi dùng chung (ENGINE-01)

Engine ở `frontend/static/js/engine/` chạy **mọi chương**. Phần riêng chương nằm trong `js/levels/<chương>/` (mẫu: rule `trung-trac-gameplay.md`). Lý do tách: `docs/REPORT_ENGINE-01.md` (chuyển vào `docs/archive/` khi đóng việc).

## Nguyên tắc

- **Engine không import file nào của chương.** Chương tạo một object định nghĩa (`js/levels/<chương>/chapter.js`), `main.js` của chương gọi `boot(chapter)`. Engine đọc qua `CHAPTER` / `LEVEL` (`engine/chapter.js`, `export let`).
- Chỉ đọc `CHAPTER`/`LEVEL` **bên trong hàm**, không đọc ở top-level module (lúc module nạp chưa có chương).
- Hợp đồng các trường của object chương ghi ở đầu `engine/chapter.js` — thêm trường mới thì cập nhật chú thích đó.
- Module là DAG, không phụ thuộc vòng: `damage` → `end-game`; `combat`; `hazards`/`enemies` → `damage` (`hazards` → thêm `combat` + `entities` cho lính gọi viện); `player` → `damage` + `combat` + `carry`; `carry` → `combat`; `render/player` + `render/debug` → `damage` (`playerHidden`); `level-flow` → tất cả; `main` → `level-flow`. Code chương được import engine thoải mái.
- Câu chữ có tên riêng chương (quân Hán, sách, kiệu quan...) **không** ghi trong engine: lấy từ `CHAPTER.text`, hoặc từ thông báo gắn trên sprite (`breakMessage`, `attackMessage`...).
- Thay đổi engine ảnh hưởng mọi chương. Đổi hành vi engine thì kiểm cả 3 màn Trưng Trắc (+ `?layout=p2`, `?layout=skills`, `?viewer=1`), layout thử cơ chế `?layout=engine` ở màn 1 Bà Triệu (bục, bục trên hố, chướng khí, voi rừng, đá lăn), `?layout=engine` ở màn 1 Lý Nam Đế (bẫy lưới, sông + thuyền, cung thủ bắn chéo, xe chở sách, chó săn, bình máu) và `?layout=engine` ở màn 1 Triệu Việt Vương (sình, khói trôi, cá sấu, thuyền gọi viện, lính giáo dài + đòn bổ, ẩn nấp + đánh úp, NPC khoá sách, 7 máu) , `?layout=engine` ở màn 1 Mai Hắc Đế (gánh nặng, xe chặn đường thả người, hổ vồ, hòm rỗng nằm lại, ném hũ dầu) và `?layout=engine` ở màn 1 Phùng Hưng (đòn gồng, thu phục + cưỡi, xe đẩy, mồi nhử, hào chông, vật phẩm phụ) và `?layout=engine` ở màn 1 Ngô Quyền (thuyền lái, xoáy, gió + đá nấp, bãi triều + cọc ngầm, đống cọc + mốc cắm, lưới choáng) và `?layout=engine` ở màn 1 Đinh Bộ Lĩnh (khiên lá + thu phục thrower, thuần trâu bằng cưỡi, thân cây trôi, tầm nhìn một phía + đánh sau lưng, cắm cờ có quân giữ, rượt đuổi) và `?layout=engine` ở màn 1 Lê Hoàn (lính thủy ném lao móc kéo thẳng / nhắm lên bờ cao, gió + hố, rắn hang lurker cũ).
- Hazard có `action` bị `hazards.js` coi là đang ném (bắn `hazard.projectile` ở hit_frame): vật chỉ vẽ cần animation riêng thì tự đặt `anim` sau `updateHazards` (vd. lâu thuyền NQ-L3 `ship.pose`).
- Ô trình duyệt ẩn thì `requestAnimationFrame` không chạy: kiểm luồng bằng cách `import()` module engine trong console rồi gọi `update(1/60)` + `setKey()` (đồng hồ màn không chạy trong cách này).
- **Khung nhìn dời 30 px (TERRAIN-01)**: canvas vẫn cao `VIEW_H` 270 nhưng cho thấy thế giới từ `VIEW_TOP` (30) tới `VIEW_BOTTOM` (300), tức 52 px dưới `GROUND_Y`. `render/index.js` dời `-VIEW_TOP` cho mọi lớp thế giới và hook vẽ của chương; vật lý không đổi. Vẽ đất/nước phải phủ tới `VIEW_BOTTOM`; vật dán theo màn hình (thanh, lớp phủ) vẽ trong hook thì cộng `VIEW_TOP`. `VIEW_H` chỉ còn là cỡ canvas và ngưỡng rơi `VIEW_H + 96`.
- **Nền đất chung (TERRAIN-02)**: `render/terrain.js` lát `TILESET_GROUND_SOIL` (một bức liền 8×4 ô, chọn ô theo toạ độ thế giới) rồi vẽ đè `TILESET_GROUND_TOP` (cỏ, góc, sườn) theo `terrainTileRole()`. Ô `inner-*` cố ý không phủ (ảnh vẽ trọn dải cỏ sẽ lẹm vào thân bậc). Thiếu ảnh thì lùi về `TILESET_TT_TERRAIN`. Cỏ, lau trang trí vẫn lấy từ `TILESET_TT_GROUND`.
- **Hố, sông bằng prop chung (TERRAIN-01)**: `shared-terrain.js` khai báo bộ mặc định cho **mọi chương** (`tiles.pit`, `riverBank`, `soil`, `top`, `waterDeep`), `setLevel` trộn vào dưới `CHAPTER.tiles`/`LEVEL.tiles`, `assets.js` tự nạp từ `images/shared/maps-32bit/` — chương mới không phải khai báo, chỉ ghi đè khoá muốn khác. Vẽ ở `render/hole-props.js`; thiếu ảnh thì vẽ như cũ. Thứ tự: nền → đất → vách bờ xa (`riverBank.back`) → (vật nổi) → nước → hai bờ. Hào chông dùng mép của `pit`, bãi triều lúc lộ dùng `riverBank`; bên nào không phải đất ngang `GROUND_Y` (bậc cao, hố khác, bãi triều) thì không vẽ mép. Vùng có nền là mặt sông thì khai báo `zone.farWater` (màu nước ở chân ảnh nền) để thay vách bờ xa. Sông **chỉ vẽ phần nước dưới mặt đất**; mặt sông lùi về xa đã thử và người dùng bỏ 31/12, không làm lại. Mép prop đặt theo `edge_x` trong manifest. Prop map có `frames` > 1 mà không có `frame_w` là strip động (`w` = một ô, `prop.strip` = số ô): vẽ bằng `drawPropCell`, không dùng `mapWidth(image)`.

## Module

- `config.js`: hằng số chung gồm độ phân giải (`VIEW_W` live), vật lý, lướt/đánh, `MAX_HEALTH` (máu tối đa của lượt là `state.maxHealth` — TQP-ENGINE E8), `MUD`, `STEALTH`, `PLUNGE`, người chơi nam/nữ (`PLAYER_SPRITES`, `PLAYER_ANIMATIONS`, `INTRO`), parallax, địa hình ô, đạn, `NPC_RULES`, `NPC_RESCUE`, `QUESTION_SCORE`, `QUIZ_SCORE`, `SHARED_*` (asset chung).
- `chapter.js`: `CHAPTER`, `LEVEL`, `setChapter`, `setLevel`, `levelIds`, `isLastLevel` + hợp đồng object chương.
- `main.js`: `boot(chapter)` làm các việc sau:
  - đặt chương và màn từ `<body data-level>`;
  - đồng bộ tiến trình, `requireLevel`;
  - chạy vòng `frame()`, `resetGame()`;
  - nút panel;
  - xử lý `?viewer=1`, `?debug=1`, `?layout=<LEVEL.testLayout>`.
- Mô phỏng:
  - `level-flow.js`: `update(dt)`, cảnh vào màn + NPC dẫn (`LEVEL.guide`), câu hỏi chặn đường, gặp/giải cứu NPC (quân vây = enemy **hoặc hazard** `captorOf`; NPC to khai báo `sprites.npcs[id].holdGap` — BT-L2), vật phẩm, **bình máu rơi** (`state.pickups`: rơi tới đất, nằm `HEAL_PICKUP.life` giây, thiếu máu mới nhặt — LND-ENGINE E4b), về đích, camera, khe kỹ năng. Đồi xa: `LEVEL.farHills ?? CHAPTER.farHills`. **Rung màn hình** `shakeCamera(time, amp)` (BT-L3 E3): `state.cameraShake`, lệch camera ngang giảm dần, vẽ ở `render/index.js`.
  - `player.js`: điều khiển/vật lý người chơi, đánh, lướt, animation; **sình** (TQP-ENGINE E1: chân giữa trên cột `'='` → đi ×`MUD.speed`, nhảy ×`MUD.jump`, `p.mudTime` cộng dồn, chìm `p.mudSink`, đủ `MUD.limit` giây −1 máu + đẩy ra mép dải); **đòn bổ** (E5, chương bật `CHAPTER.plunge`: đang rơi bấm Đánh → `p.plunging`, rơi `speed` (`forward` > 0: đường chéo đều về hướng mặt lúc bấm `p.plungeDir` — TQP-L1), hộp dưới chân `plungeBox`, trúng đỉnh mục tiêu −`damage` + nảy `bounce` + `p.plungeGrace`; mục tiêu `plungeOnly` gạt đòn chém ngang + `text.plungeHint`; animation `plunge`, thiếu thì `fallback` ô cuối attack_01); **đánh úp** (E7: lúc bắt đầu vung ghi `p.ambushTargets` = lính chưa `alerted` đang quay lưng → sát thương × `CHAPTER.stealth.ambush`); đánh/lướt/bổ đặt `p.revealTimer`; **gánh nặng** (MHD-ENGINE E4: `LEVEL.burden` → `p.burden`, số `state.burden`; đi/nhảy chậm, khoá lướt; bấm Đánh hỏi `hooks.onBurdenAttack`, true thì `releaseBurden()` + vung đòn, không thì nhắc `text.burdenHint`; animation `burdenIdle/burdenRun` có `fallback`, cả lúc chạy vào màn — `level-flow.js` `updateIntro`; trên không hoặc trúng đòn vẫn `burdenIdle` vì chưa có strip nhảy/trúng đòn khi gánh); hazard sprite **`blocking`** (E3) theo luật vật chặn (`standOn`, `pushOut`); đứng trên **bục một chiều** `state.platforms` (BT-ENGINE E6: tiếp đất từ trên khi `vy ≥ 0` và chân frame trước ≤ mặt bục + `GROUND_SNAP_DISTANCE`; nhảy từ dưới / đi ngang xuyên qua; không có thao tác rơi xuyên — ↓ là lướt; `p.platform` = bục đang đứng, bục gắn hazard chở người chơi theo `dx`). Nhớ **chỗ đứng vững** `p.safeSpot` (đất/bục tĩnh, cách mép khe ≥ `RESPAWN_EDGE_MARGIN`; bục hẹp: tâm trong nửa giữa) — LND-ENGINE E1.
  - `carry.js` (MHD-ENGINE E1): mang và ném — `throwCarried()` (bấm Đánh khi `p.carrying`, dùng `attackCooldown` để phát `attack`, `p.throwSwing` tắt hộp chém), `updateThrown(dt)` (`state.thrown`, `state.impacts`). Chương khai báo `CHAPTER.carry[kind]`; trúng địch gọi `hooks.onThrownHit` (true = chương đã xử lý), không thì `strike`. Hũ dầu chương 1 vẫn là code riêng `trung-trac/boss.js`.
  - `combat.js`: `strikeEnemy(enemy, damage)`, `strikeHazard(hazard, damage)`, `strike(target, damage)`, `breakHazard` (hiện vật phẩm `carrier` = hazard — E4a; enemy có `id` chết cũng hiện vật phẩm `carrier` = id đó — TQP-L1; quân/hazard bị hạ hỏi `CHAPTER.hooks.dropHeal(target)` → rơi bình máu `state.pickups` — E4b; `hooks.dropCarry(target)` → `spawnCarry(kind, x, y)` rơi vật để ném — MHD-ENGINE E1; hazard option `frees` → `state.rescued`, `state.runners` theo `CHAPTER.rescue`, rồi `hooks.onHazardBroken` — E5), `revealCarriedItems`, `spearBox`, `playerStrike`/`attackDamage` (đòn chém người chơi: sát thương + chí mạng do `CHAPTER.skills.attackDamage`, chí mạng gọi `hooks.onCrit` — BT-ENGINE).
  - `damage.js`: `hurtPlayer(reason, amount = 1)`, `stunPlayer(reason, time)` (BT-L3 E2: `p.stun` giây — `player.js` bỏ qua phím, vẫn rơi), `respawnAfterFall` (hố thường: đầu chunk +72; **khe sông** `hole.water`: về `p.safeSpot` — LND-ENGINE E1), `playerImmune` (+ `plungeGrace`), `playerHidden` (TQP-ENGINE E7: tâm thân trong `state.covers`, đứng đất, không đánh/lướt/bổ, hết `revealTimer`). Kỹ năng chặn đòn của chương `CHAPTER.skills.blockHurt(reason)` trả `true` thì bỏ qua cả sát thương lẫn choáng (BT-L3 E1 — khiên mây tre). Số máu mất lấy từ dữ liệu chương: `damage` của hazard/đạn, `rules.damage` của lính (cú đánh); không khai báo = 1.
  - `hazards.js`: roller, patrol, thrower, trap, prop, **vent** (vùng phun theo nhịp `cycle` off/warn/active, `phase` lệch nhịp; `ignoreDash` = lướt không miễn), **drift** (TQP-ENGINE E2 — khói trôi: wait → move hết `travel` → gap; làn `lanes.low/high`; `invisible` khi nghỉ), **lurker** (E3 — cá sấu trong khe sông: hidden → warn → attack (chồm `leap`, `exposed`, chém được) → dive, nghỉ `rest`), **pounce** (MHD-ENGINE E2 — thú vồ: hidden → warn → leap vòng cung → recover → leap tiếp; `span` kẹp điểm rơi, tránh khe hố), đạn **`lob`** + `landAs` (E3 — đạn vòng cung, chạm đất thành hazard `prop` `life` giây, tối đa `maxLanded`), tuỳ chọn **`callHelp`** (E4 — người chơi ở gần liên tục `after` giây → tín hiệu + lính ở `spawnAt`, 1 lần), thrower không bắn khi `playerHidden`, **snare** (LND-ENGINE E3 — bẫy rơi: công tắc ẩn `triggerWidth` → `warn` `warnTime` giây bám theo đầu người chơi → rơi vận tốc đầu `fallSpeed` + trọng lực; trúng −`damage` + choáng `stun` 1 lần; `landed` nằm lại) + đạn. Thrower `aim: true` (E2) nhắm đạn vào thân người chơi lúc nhả: đạn có `vx, vy, angle`, ảnh xoay theo góc bay; bay trên khe hố/sông không bị "chạm đất"; ra khỏi đỉnh/đáy khung thì tan. Hazard nổi `floatY` (thuyền) đặt trong khe sông với `groundY: GROUND_Y`, vẽ chìm dưới mặt nước. Roller chở vật phẩm rời màn mà chưa bị phá → `revealCarriedItems`. Sprite hazard có `ride: { top, inset }` mang bục trên lưng (E7 — voi rừng): bục đồng bộ cuối `updateHazards`, đứng trên lưng thì không tính va chạm thân; roller có `hp` thì chém vỡ được (đá lăn).
  - `enemies.js`: hành vi `guard`/`rusher` theo `sprites.enemies[art].behavior` + `rules` (enemy `boss` có art mang `behavior` cũng chạy hành vi — mini-boss TQP-L1), chạm thân, sinh quân theo đợt; `blockTimer` → animation `blocked` khi gạt đòn (`plungeOnly`, cả hazard). `guard` đặt `enemy.alerted` (trong `aggroRange` và người chơi không ẩn — TQP-ENGINE E7); lính đã `alerted` đuổi tới tầm đánh, được ra khỏi `patrolMin/patrolMax`, chỉ dừng ở mép đoạn đất phẳng đang đứng (`flatSpan` lúc chạy) hoặc mép màn, mất dấu thì về đoạn tuần tra; người chơi đang ẩn thì lính thường không phát hiện và đi ngang không va trúng.
  - `end-game.js`: thắng/thua, tiến trình, panel, kỷ lục. Ghi `stakes` khi qua màn có `stakeSpots` (NQ-ENGINE E5).
  - `tide.js` (NQ-ENGINE E2): đồng hồ triều `updateTide` (gọi đầu `level-flow.js update`), `forceTide('low'|'high'|null)` cho chương, `tideActive(phase)` cho hazard `tideOnly`.
- Dữ liệu:
  - `state.js`: `state` + `createLevelState` (khung chung + `LEVEL.content()` + `CHAPTER.stateFields()`).
  - `entities.js`: bộ dựng cho chương gồm `makeEnemy`, `makeNpc` (`{ requires, story, hint }` — `requires`: NPC khoá theo số vật phẩm, TQP-ENGINE E6: thiếu thì giữ lại, vẽ mờ, nhắc `text.npcLocked`; `story`: cốt truyện ngắn nói khi gặp thay hội thoại câu hỏi; `hint`: câu nhắc riêng khi còn quân vây `captorOf` — TQP-L1; NPC không thoại, không `story` thì coi như đã gặp + cảnh báo), `makeCaptors`, `makeQuiz`, `makeItem` (`{ carrier }` = vật phẩm giấu trong hazard: ẩn nhưng tính vào tổng), `makeRestHeal(chunk, localX)` (điểm nghỉ chân = bình máu nằm sẵn trên đất, `life: Infinity`, chương đưa vào `pickups` của nội dung màn; nhặt/vẽ như bình máu rơi — NQ-REST-01: mốc nghỉ chân vô hình cũ làm người chơi tưởng nhặt vật phẩm không hiện), `makeSpawner`, `makePlatform` (+ `makeRidePlatform`, `platformActive` — `state.js` tự gắn bục cho hazard `ride`), `shuffle`, `pick` và các hàm kiểm bố cục (`checkPlatformReach`: bục cao quá tầm nhảy ≈ 83px / chồng NPC, bia).
  - `geometry.js`: hàm thuần + địa hình (lưới chữ: `'#'` đất, `'.'` trống/hố, **`'~'` ở hàng cuối = cột nước** → `terrainHoles()` trả `{ x, w, water }` — LND-ENGINE E1; **`'='` ở hàng cuối = cột sình** (mặt đất) → `terrainMud()` → `state.mud`, `inMud(x)` — TQP-ENGINE E1) + `makeObstacle`, `makeHazard`, `makeProjectile(sprite, x, y, direction, aim?)`.
  - `animation.js`: registry manifest gộp, mỗi asset có `root`.
- Nạp và hiển thị:
  - `assets.js`: nạp manifest chung + manifest chương, nền/tile/prop của chương + asset map **mượn** chương khác (`CHAPTER.borrowedMaps = [{ root, manifest, ids }]`, chỉ các ID liệt kê, trùng ID thì chương thắng); mỗi mục map nhớ `asset.root` (ảnh, metadata tileset, `state_files` đọc theo đó). Nền, tileset, prop tải **song song**; `loadProgress` đếm ảnh đã yêu cầu/xong. Khi `images.loaded` còn false, `render/index.js` chỉ tô nền tối (không vẽ màn bằng hộp tạm) và `#loadingPanel.loading-note--blocking` che khung chơi với "Đang tải bản đồ... x/y" + thanh tiến độ (`main.js updateLoadingProgress`); tải xong thì bỏ lớp `--blocking`, thiếu asset thì còn dòng báo nhỏ ở đáy.
  - `render/`: gồm `canvas.js` (fitCanvas + công cụ vẽ cho chương dùng: `drawSprite`, `drawAnimated`, `drawMapImage`, `spriteImage`...), `backdrop.js`, `terrain.js` (dải sình `drawMud` — `CHAPTER.tiles.mud` hoặc dải bùn dự phòng; khe sông: `drawWaterBanks` phủ vách bờ tối **trước** vật nổi — ảnh nước trong suốt vài hàng trên — rồi `drawHoles` vẽ mặt nước `CHAPTER.tiles.water` hoặc dải nước dự phòng — LND-L1), `entities.js` (đạn nhắm xoay theo góc; bình máu `CHAPTER.pickups.heal` hoặc icon tim chung), `player.js`, `debug.js` và `index.js` (`draw()` + lớp vẽ chương `CHAPTER.hooks.draw`: `beforeNpcs` — thêm TQP-L2 cho rồng sau lưng NPC —, `beforeEnemies`, `beforePlayer`, `afterPlayer`). Màn có `tiles` riêng (`LEVEL.tiles`) thì `setLevel()` ghép đè lên `CHAPTER.tiles` của chương (TQP-L2: nước đầm riêng màn 2).
  - `ui.js`: HUD, ô vật phẩm, khe kỹ năng. Ô boss do chương cập nhật qua `hooks.updateHud`.
  - `dialogue.js`: hội thoại NPC, cốt truyện, câu hỏi.
- Hạ tầng:
  - `input.js`: phím; khe kỹ năng là `skill1` (K) và `skill2` (L).
  - `audio.js` + `sfx-data.js`: tiếng chung, nhạc thắng/thua; chương gộp thêm bằng `registerAudio(CHAPTER.audio)`.
  - `progress.js`: khoá `suta.<CHAPTER.key>.progress`, `level_id` = 100 × `CHAPTER.id` + màn; `rescued` (số dân phu chương 5, mặc định 0; `end-game.js` ghi lúc qua màn 1).
  - Còn lại: `timer.js`, `settings.js`, `hero.js` (chọn nam/nữ), `viewer.js`.

## Cơ chế PH-ENGINE (chỉ bật khi chương khai báo)

- **Đòn gồng** (`CHAPTER.charge`, số `CHARGE`, `player.js updateCharge`): bấm Đánh vẫn chém ngay; giữ trên đất đủ `hold` giây rồi thả thì `startChargedAttack` (`p.chargedSwing`). Sau `delay` giây giữ mới đi chậm, để bấm nhanh không bị ảnh hưởng. Nhảy, lướt, trúng đòn huỷ và đặt `p.chargeBlocked` tới khi thả phím. Cờ sprite `chargeOnly` gạt đòn thường qua `blockedByGuard` (`text.chargeHint`); đòn gồng nhân với `attackDamage` nên phần thưởng tăng sát thương vẫn có tác dụng. Hiệu ứng tích lực là sprite `FX_CHARGE_AURA` (`CHARGE_FX_SPRITE`, manifest chung, `assets.js` chỉ nạp khi chương có `CHAPTER.charge`), vẽ ở `render/player.js`: lớp `back` sau và `front` trước nhân vật. `build_*` chọn ô theo lực (`chargeTime` từ `delay` tới `hold`), không theo fps; đủ lực thì lặp `hold_*` và phát `ready_burst` một lượt. Lửa tính theo `chargeTime >= delay` chứ không theo animation, vì 0,36 s đầu nhân vật còn vung nhát chém.
- **Thu phục + cưỡi** (sprite `tameable`, cần `hp > 0`, `state.mount`, `p.mounted`): đòn gồng trúng thì hazard biến mất. Khi cưỡi: `playerImmune` true và `hurtPlayer` bỏ qua, chỉ nhảy được; húc enemy không `boss` và hazard `rammable`. Xuống khi hết `time`, gặp mép hố, hoặc không nhích được so với đầu frame. `rammable` có `blocking` thì không chặn lúc cưỡi.
- **Đẩy vật** (sprite `pushable`, cần `blocking`, `player.js pushBody`): chạy trong vòng va chạm `blocking`. Dừng khi mép trước gặp hố, khác `baseY`, vật chặn khác. `p.pushing` chỉ bật ở frame vật thật sự nhích, chọn animation `push` (strip ở `manifest_shared.json`, ô 64 logic, không kiếm). `hooks.onPushHit` trả true = chương đã xử lý.
- **Mồi nhử** (`makeDecoy`, `state.decoys`): `startLeap` ưu tiên mồi đang dựng trong `leapRange` + `span`; rơi trúng thì `pounceState = 'stuck'`. Sprite `stuckOnly` chỉ `exposed` lúc khựng; không có cờ thì `recover` vẫn chém được như chương 5.
- **Hào chông**: cột `'^'` → `hole.spikes`; `respawnAfterFall` về `p.safeSpot` như sông, câu `text.spikeFell`; ảnh `tiles.spikes` (+ `spikesTop`), thiếu thì răng dự phòng.
- **Vật phẩm phụ** (`CHAPTER.extraItems`, `makeExtra`, `state.extras`, `state.extraCollected`): danh sách riêng nên không đụng logic về đích và `books`. NPC `extras: { kind: số }`, kiểm bằng `npcLocked(npc)` ở `state.js`. HUD `#extraHud` ẩn ở màn không có.

## Cơ chế NQ-ENGINE (chỉ bật khi chương khai báo)

- **Thuyền lái** (hazard kind `boat`, sprite `boat` + `ride`, đặt trong khe sông với `floatY`): đứng trên bục của thuyền và đứng đất thì `player.js` gán `boat.drive = ←/→`, `p.vx = 0`, tắt lướt; `hazards.js updateBoat` chạy thuyền `speed`, thả phím thì trôi chậm (`drag`), kẹp trong khúc nước chứa tâm thuyền (`state.holes` có `water`, gồm bãi đang ngập). Bãi lộ dưới thuyền thì thuyền trôi về khúc nước gần nhất. Nổi theo triều (`floatBase` + mặt nước hạ). Người chơi được bục chở qua `platform.dx` như voi rừng. Animation `row` (fallback `idle`).
- **Thủy triều** (`LEVEL.tide` hoặc `content.tideSpec`, số trong `state.tide.spec`): pha low → rising (`warn` s, câu `text.tideRising`, ô `#tideHud` nhấp nháy) → high → falling → low. Hết rising cột bãi `','` thành nước, hết falling thành đất (`geometry.js setTide` + gán lại `state.holes`). Bãi không bao giờ làm `p.safeSpot`, nên đứng trên bãi lúc ngập thì rơi −1 máu về chỗ ngoài bãi. Mặt nước hạ `rise` px lúc ròng (`render/terrain.js tideDrop`); bãi lộ vẽ bằng `tiles.flat` hoặc dải cát ướt dự phòng. Hazard cờ `tideOnly` vô hại + ẩn (hoặc `anims.submerged`) ngoài pha của nó. `state.tide` khai báo trong `state.js` (không import `tide.js` để giữ DAG).
- **Gió ngược** (kind `gust`, vùng rộng `w` của sprite): nhịp `cycle` như vent; lúc `active` cộng `dir × force` vào `p.windVx`, `player.js` cộng vào `vx` frame sau. Không đẩy khi tâm người chơi trong `state.shelters` hoặc đang trên thuyền. Lướt vẫn bị đẩy. Đẩy cả lúc đang nhảy (LH-ENGINE E2 đo: nhảy tại chỗ lúc `active`, `force` 90 → lệch 54 px). Thiếu ảnh thì vệt gió vẽ bằng code.
- **Xoáy nước** (kind `whirl`): thuyền có tâm trong `radius` nhận thêm vận tốc `pull` về tâm (không tích vào `vx`, nên chèo ngược thoát được); tâm vào `core` thì người trên thuyền `respawnAfterFall` (−1 máu, về `p.safeSpot`), thuyền về `homeX`.
- **Cắm cọc**: hazard cờ `burdenSource` (đống cọc) — chạm khi tay không, đứng đất, không trên thuyền thì `startBurden()` (số `LEVEL.burden` hoặc `BURDEN`). Gánh + đứng trong 28 px của mốc chưa cắm + bấm Đánh: đất dưới mốc lộ thì cắm (`state.stakesPlanted`, `hooks.onStakePlanted`, `text.stakePlanted`), đang ngập thì `text.stakeFlooded`. Đích giữ lại khi thiếu `stakesRequired` (`text.stakesMissing`). Ô đếm dùng chung `#extraHud` khi màn không có vật phẩm phụ. Tiến trình `stakes` (0–6, cột `chapter_progress.stakes` — migration 013).
- **Đạn choáng**: `projectiles[…].stun` → `stunPlayer` thay `hurtPlayer` (có `damage` > 0 thì trừ máu rồi choáng); dùng được với `lob`.
- **Strip vác riêng** (NQ-L2): `CHAPTER.burdenAnims = { idle, run }` thay `burden_idle`/`burden_run` khi strip có trong manifest (`render/player.js`); chương không khai báo thì như cũ.
- **Số cọc sang màn sau** (NQ-L3): `main.js` truyền `stakes` (tiến trình) vào `LEVEL.content(options)`.
- **Lớp giữa thay thế** (NQ-L3): vùng có `midAlt` thì `assets.js` nạp thêm; chương đặt `state.midAlt` (0..1) để `backdrop.js` hoà lớp giữa sang đó (t ≥ 1 vẽ thẳng; canvas phụ cỡ 0 thì vẽ thẳng). **Trời thay thế** (LCU-L3): `zones[i].skyAlt` hoà theo cùng `state.midAlt`.
- **Hệ số tốc độ kỹ năng** (NQ-L3): `CHAPTER.skills.moveFactor?()` nhân tốc độ chạy (`player.js`) và chèo thuyền (`hazards.js updateBoat`).
- **NPC hồi tưởng** (NQ-L2): `sprites.npcs[id].memorial` vẽ NPC xám (`ctx.filter`) + alpha ×0,7; `dialogues[id].memorial: true` làm chân dung khung thoại NPC trắng đen (cốt truyện giữ quy ước `memorial !== false`).

## Cơ chế DBL-ENGINE (chỉ bật khi chương khai báo)

Task card + report đã xoá khỏi `docs/`, tra lịch sử git.

- **Khiên lá + thu phục thrower** (E1):
  - Nhặt: `content.gear` (`makeGear('shield', …)`, vẽ theo `CHAPTER.gear[kind]`) → `p.shield`.
  - Đỡ: `hazards.js hitPlayer` → `shieldBlocks` khi đứng đất, |vx| ≤ 20, không đánh/lướt/choáng/cưỡi, mặt quay về phía đạn (đạn thẳng lẫn `lob`). Đỡ được thì tiếng `block`, `CHAPTER.shield.fx` (cần `time`), `hooks.onShieldBlock`.
  - Đạn nhớ `owner` (thrower bắn ra). Thrower có `convert: { blocks }` bị đỡ đủ thì `converted` (ngừng ném, vô hại, anim `convert`, `hooks.onConvert`).
  - Cờ `unhittable`: hp 0, chém chỉ nhắc `text.unhittableHint`. Cờ `contact: false`: chạm thân không mất máu. Khiên vẽ ở `render/entities.js drawShield` (`CHAPTER.shield`, thiếu ảnh thì bầu dục lá).
- **Thuần phục bằng cưỡi** (E2, `player.js updateRideTame`):
  - Áp dụng cho hazard có `ride` + `tameable.by: 'mount'`. Đứng trên bục lưng, hoặc đang nhảy ngay phía trên lưng, thì cộng `tameTime`.
  - Nhịp `buck` { every 1.2, warn .4, stun .4, toss 220 }: `hazard.bucking = 'warn'` → anim `buck`. Lúc hất mà còn đứng trên lưng thì văng lên, choáng (gán `p.stun` thẳng, không qua `blockHurt`), đếm lại; đang nhảy thì né được.
  - Đủ `time` thì `startMount` như đòn gồng. Đòn gồng chương 6 không đổi.
- **Tầm nhìn một phía + quay chậm** (E3/E6, `enemies.js`):
  - `rules.vision { front, back }`: chưa phát hiện thì chỉ thấy trước mặt trong `front`, sau lưng trong `back`; đã phát hiện thì giữ trong `front` cả hai phía.
  - `rules.turnDelay`: người chơi đổi bên thì lính đứng chờ rồi mới quay, không đâm ra sau lưng.
- **Đánh sau lưng** (E6): art `backstab` (bội số) — `player.js ambushTargets` trả Map enemy → bội số; tính cả boss và lính đã phát hiện. `stealth.ambush` giữ nghĩa cũ. Lướt xuyên lính/boss đã có sẵn (lính không chặn, lướt miễn chạm thân).
- **Thân cây trôi** (E4, kind `log`): `log { speed, dir, sinkTime }` + `ride`, đặt trong khe sông với `floatY`.
  - Trôi trong khúc nước lúc dựng (`hazard.span`). Chạm bờ thì `sinking` + `active = false`: bục tắt, người trên đó rơi sông. Hết `sinkTime` thì hiện ở đầu nguồn.
  - Thiếu anim `sink` thì mờ dần. Mặc định vô hại.
  - `log.dockTime` (giây, LCU-L1): chạm bờ thì đậu lại đủ giờ rồi mới chìm. `ride.carryJump`: nhảy lên từ bục thì mang theo vận tốc bục (`p.carryVx`) tới khi tiếp đất hoặc lướt. Không khai báo thì như cũ.
- **Rượt đuổi** (E5, `level-flow.js updateChase`): `LEVEL.chase` (layout thử: `content.chaseSpec`) → `state.chase`.
  - Qua `startX` thì kẻ đuổi hiện ở `startX − gap`, chạy `speed` trên mặt đất (đi thẳng qua hố).
  - Chạm người chơi → `hurtPlayer(text.chaseCaught)`, khựng `stagger`, lùi `catchGap`.
  - Camera không lùi, mép trái ≥ kẻ đuổi − 40; người chơi bị kẹp trong khung.
  - Qua `endX` → `hooks.onChaseEnd` (1 lần), kẻ đuổi đứng `idle`. Vẽ `drawChaser` (`sprite` + `anims { run, stagger, idle }`, thiếu thì hộp).
- **Cắm cờ** (E7): cắm cọc NQ-ENGINE E5 dùng nguyên (mốc trên đất thường luôn cắm được — `pointHasGround`). `makeStakeSpot(…, { requiresClear: [id] })`: còn enemy/hazard id đó sống thì nhắc `text.stakeGuarded`. Không có chữ "cọc" ghi cứng trong engine.

## Cơ chế LH-ENGINE (chỉ bật khi chương khai báo)

Task card [SUTA_LH_TASK_ENGINE_01.md](../../docs/SUTA_LH_TASK_ENGINE_01.md), report [REPORT_LH-ENGINE.md](../../docs/REPORT_LH-ENGINE.md).

- **Lính thủy ném** (E1, cờ sprite lurker `lurkThrow`, dựng `makeHazard('lurker', …, { projectile, aim? })`): `warn` như cũ → `attack` nổi tại chỗ (`lift` 0), thân vô hại (`harmful` false), chém được (`exposed`), quay về người chơi, ném **1** viên mỗi lần nổi ở hit_frame của `anims.throw` (thiếu thì `throwAt × upTime`, mặc định .5) qua `fireProjectile` → `dive`. Lurker không đi nhánh ném chung của thrower (`hazard.kind !== 'lurker'`).
- **Đạn kéo** (E1, `projectiles[…].pull { dist, time }`): `hitPlayer` trừ máu xong (máu thật sự giảm, chưa thua) thì `startPull` đặt `p.pull { dir, speed, left, stopX }` về phía `owner` (không có thì ngược hướng bay), dừng cách người ném 8 px. `player.js limitPull`: bỏ qua phím (như choáng), không cộng gió, bước kẹp theo `left`, `stopX` và mép hố/khe sông phía trước (không kéo rơi xuống nước). Không kéo lúc cưỡi/trên thuyền; `respawnAfterFall` xoá `p.pull`.

## Bổ sung LH-L2 (chỉ bật khi chương khai báo)

Task card [SUTA_LH_TASK_L2_01.md](../../docs/SUTA_LH_TASK_L2_01.md), report [REPORT_LH-L2.md](../../docs/REPORT_LH-L2.md).

- **Lính gọi viện** (E1, `ENEMY_SPRITES[art].callHelp { after, message? }` + `anims.signal`): lính `guard` bị thấy (`alerted`) **liên tục** `after` giây → đứng lại phát `signal` 1 lượt (không đánh), `playSfx('alarm')`, câu `message`, gọi `CHAPTER.hooks.onCallHelp(enemy)`. 1 lần/lính. Engine **không** tự sinh lính — chương sinh trong hook (chỗ xuất hiện là luật riêng của chương). Khác `callHelp` của hazard (theo khoảng cách, engine sinh lính ở `spawnAt`).
- **Lưu số khác vào `stakes`** (E2): `LEVEL.saveStakes(state)` trả số → ghi `stakes` khi qua màn, ưu tiên hơn số mốc cắm cọc.
- **Đổi chân dung theo dòng thoại** (E3): `dialogues[id].lines[i]` là chuỗi hoặc `{ text, portrait }` (NPC đôi). Bước câu hỏi/giải thích/thưởng dùng chân dung mặc định của NPC.
- **Vật phẩm phụ lấy ảnh sprite** (E4): `extraItems[kind].sprite` không phải prop map thì vẽ strip `anim` (mặc định `idle`) của manifest sprite (sprite phải có trong `LEVEL.sprites`); icon HUD lấy strip đầu. Prop map vẫn ưu tiên.

## Bổ sung LH-L3 (chỉ bật khi chương khai báo)

- **Nhiều trận địa trong 1 đấu trường** (E1): `state.arenaBounds = { x0, x1 }` (content trả về, chương đổi giữa trận) kẹp camera (`level-flow.js updateCamera`) và người chơi (`player.js`) trong trận địa đang đánh; không đặt = cả `worldWidth`. Chỉ có tác dụng ở màn `arena`.

## Cơ chế LCU-ENGINE (chỉ bật khi chương khai báo)

Task card [SUTA_LCU_TASK_ENGINE_01.md](../../docs/SUTA_LCU_TASK_ENGINE_01.md), report [REPORT_LCU-ENGINE.md](../../docs/REPORT_LCU-ENGINE.md).

- **Chịu phục** (E1, `ENEMY_SPRITES[art].yields`, `anims.yield`, `yieldTime?`): hết máu thì `alive = false`, `yielded = true`, quỳ và ở lại `state.enemies` hết màn (có `yieldTime` thì mờ rồi mất). Điểm, đồ rơi như chết; thêm `hooks.onYield`. Vì vậy đếm quân còn sống phải xét `alive`, **không** dùng `state.enemies.length`. Kind có `onStruck` không đi nhánh này.
- **Đêm tối** (E2, content `darkZones [{ x, w, alpha?, edge? }]`, `lights [{ x, y, r }]`; `light { r, dy? }` trên sprite quân/hazard; số chung `CHAPTER.darkness`): `light.js litAt(x, y)` không tính quầng sáng của người chơi và vật phẩm. `render/darkness.js` vẽ trên canvas phụ cỡ logic, trước `layers.afterPlayer`. `text.darkEnter` hiện 1 lần.
- **Thích khách** (E3, `behavior: 'blink'`): `hidden → warn → attack → expose → vanish`, hiện sau lưng người chơi, hết chỗ thì trước mặt, không trên hố. `enemy.exposed === false` = không đánh trúng, không va chạm. **Mọi chỗ gây sát thương mới lên quân phải kiểm cờ này** (`strikeEnemy` là chốt chặn cuối). Màn có `darkZones`: đứng chỗ sáng thì lộ (`lit`), đánh như lính canh.
- **Mộc nhân** (E4, hazard kind `spinner`, `cycle { spin, stop, warn }`): xoay thì gây hại + gạt đòn (`text.spinnerHint`), khựng/báo thì vô hại và chém được.
- **Đố ghép tiếng** (E5): `openWordPuzzle(puzzle, { npc, onDone })`, trạm chặn đường `content.puzzles: [makePuzzleGate(chunk, localX, { npc, puzzle })]`. Tối đa 6 ô, phím 1–6 + Backspace. Không tính vào thống kê câu hỏi. Còn trạm chưa giải thì chưa về đích.
- **Nền tự trôi** (E6, `LEVEL.backdropDrift` hoặc content `backdropDriftSpeed`, px logic/giây): `state.backdropDrift { x, speed }`, chương đổi `speed` giữa trận được. Chỉ lớp nền trôi.
- **Chém rơi đạn** (E7): engine chém tan mọi loại đạn sẵn; thêm `hooks.onProjectileCut(projectile)`.

## Khe kỹ năng

Engine lo phần chung:
- phím K/L (`skill1`/`skill2`);
- ô HUD (`.skill[data-skill]`) và nút cảm ứng (`data-control="skill1|skill2"`);
- dòng trợ giúp;
- kỹ năng nào đã sở hữu (`state.skills.owned` = phần thưởng có trong `CHAPTER.skills.defs`).

Chương lo phần riêng:
- `defs[id]` = `{ slot, portrait, timer(skills) }`;
- `createState(owned)`;
- `update(dt, triggered)`;
- `onPlayerHurt()`, `onAttackStart()`, `attackDamage(target)` (chí mạng), `blockHurt(reason)` (chặn đòn) — không bắt buộc.

Màn bật khe kỹ năng bằng `LEVEL.skills: true`.

## Asset dùng chung

Nhân vật `PLAYER_MALE`/`PLAYER_FEMALE` và icon `ICON_SK_DASH`, `ICON_SK_ATTACK`, `ICON_HUD_HEART` nằm ở `assets/images/shared/sprites-32bit/` (`manifest_shared.json`). Manifest chương **không** được có các ID này (trùng ID thì `animation.js` cảnh báo).

## Template + CSS

- `templates/gameplay/base.html`: khung chung. Template chương `{% extends %}` và điền các block `chapter_name`, `brand`, `canvas_label`, `item_label`, `item_glyph`, `skill_slots`, `skill_controls`, `skill_help`, `chapter_css`, `chapter_script`.
- `css/game/game.css`: CSS khung chung. Khe nút cảm ứng dùng class `.control--skill-1` / `.control--skill-2`. CSS riêng chương (nếu cần) đặt ở `css/levels/<chương>.css` qua block `chapter_css`.
