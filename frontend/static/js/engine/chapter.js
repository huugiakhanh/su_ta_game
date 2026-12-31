// Chương + màn đang chơi (ENGINE-01). Engine dùng chung mọi chương; phần
// riêng của chương (asset, quân địch, nội dung màn, boss, kỹ năng, thoại) nằm
// trong MỘT object định nghĩa chương do `js/levels/<chương>/chapter.js` tạo,
// truyền vào boot() (main.js) -> setChapter(). Mọi module engine đọc qua
// `CHAPTER` / `LEVEL` (`export let` — live-binding như VIEW_W), KHÔNG import
// file nào của chương. Chỉ đọc CHAPTER/LEVEL bên trong hàm (không ở top-level
// module — lúc module nạp chưa có chương).
//
// Hợp đồng object chương (trường không bắt buộc ghi `?`):
//   id            số chương (kỷ lục gửi server: level_id = 100 × id + màn)
//   key           khoá ngắn, dùng cho sessionStorage tiến trình (`suta.<key>.progress`)
//   spriteRoot / spriteManifest   manifest sprite của chương
//   mapRoot / mapManifest         manifest môi trường (nền, tile, prop)
//   borrowedMaps? [{ root, manifest, ids }] — asset map mượn của chương khác (chỉ các
//                 ID liệt kê; trùng ID thì manifest chương thắng)
//   tiles         { ground, groundRegion, terrain?, water?, waterLift?, waterDeep?, mud?, mudLift?, spikes?, spikesTop? } — ID
//                 tileset mặt đất, vùng tile dùng chung, bộ tile ghép địa hình; water =
//                 prop mặt nước lát trong khe sông (cột '~' của lưới địa hình — LND-ENGINE
//                 E1; có trong mapProps); waterLift = nâng ảnh nước lên bao nhiêu px (ảnh
//                 có hàng trống ở trên); waterDeep = màu phủ khe phía dưới/sau ảnh nước
//                 (mặc định xanh sẫm); mud = prop mặt sình lát trên dải sình (cột '='
//                 — TQP-ENGINE E1), mudLift = nâng ảnh bao nhiêu px trên GROUND_Y
//                 Mặc định mọi chương lấy từ engine/shared-terrain.js (TERRAIN-01/02): soil = tileset thân đất
//                 (một bức liền 8×4 ô), top = tileset cỏ/góc/sườn trong suốt vẽ đè lên soil;
//                 pit { back, floor, left, right, rocks? } = hố đất; riverBank { left, right,
//                 back? } = hai bờ sông + vách bờ xa (cần mặt nước ở GROUND_Y + 8). Hào chông dùng mép của `pit`
//   farHills?     { id, parallax, bottomY, hiddenUnderSky: [id trời] }
//   mapProps      ID prop môi trường cần nạp (vật cản, vật phẩm, cổng, cờ, bia)
//   domSprites    ID ảnh DOM riêng chương (chân dung)
//   sprites       { obstacles, hazards, enemies, projectiles, npcs } — bảng ánh xạ
//                 loại -> asset/animation/hitbox (xem config.js của chương).
//                 Số máu người chơi mất mỗi lần trúng (mặc định 1): `damage` của
//                 hazards[…]/projectiles[…], `rules.damage` của enemies[…] (cú đánh).
//                 hazards[…] thêm (BT-ENGINE): `ride: { top, inset }` = bục một chiều
//                 trên lưng (voi rừng); kind `vent`: `cycle: { off, warn, active }` (giây),
//                 anims idle/warn/active; `ignoreDash` = lướt không miễn sát thương.
//                 kind `snare` (LND-ENGINE E3): anims idle/warn/fall/landed, `warnTime`,
//                 `stun` (giây choáng khi trúng), springMessage/hitMessage.
//                 projectiles[…].speed? = tốc độ riêng (px/s). Hazard option `aim: true`
//                 = đạn nhắm vào người chơi lúc nhả (E2, ảnh xoay theo góc bay)
//                 TQP-ENGINE: kind `drift` (khói trôi — `lanes: { low, high }` px, option
//                 lane/speed/travel/gap/triggerRange); kind `lurker` (cá sấu — `warnTime`,
//                 `upTime`, `diveTime`, `leap` px, anims hidden?/warn/attack/dive/death;
//                 option triggerRange/rest/hp, đặt trong khe sông như thuyền); hazard option
//                 `callHelp: { after, range, spawnAt: [worldX], enemy?: { art, w, h, hp } }` +
//                 sprite `signalMessage`/anims.signal/`signalTime` (thuyền gọi viện).
//                 Cờ `plungeOnly` trên enemies[…]/hazards[…] = chỉ trúng đòn bổ (lính giáo dài);
//                 gạt đòn thì phát anims.blocked (nếu có) 0,2 s.
//                 TQP-L1: enemies[art].behavior trên enemy `boss: true` = boss vẫn chạy hành
//                 vi chung (mini-boss đội trưởng giáo dài); enemy có `id` = `carrier` của
//                 vật phẩm — chết thì hiện vật phẩm (như hazard); `noBar` = không vẽ thanh máu.
//                 MHD-ENGINE: kind `pounce` (thú vồ — `warnTime`, `leapTime`, `leapHeight`, `leapRange`,
//                 `recoverTime`, anims warn/leap/recover/hurt/death; option triggerRange/span/hp);
//                 hazards[…].blocking = chặn ngang người chơi như obstacle `blocking`, chém được;
//                 hazards[…].life/maxLanded = vật nằm lại; projectiles[…].lob = { flightTime, gravity }
//                 đạn vòng cung, `landAs` = khoá hazard sinh ra khi chạm đất; option hazard `frees`.
//   pickups?      { heal?: { id, anim } } — sprite bình máu rơi (E4b); thiếu = icon tim chung
//   carry?        { kind: { sprite, anim, w, h, pickup: { w, h, life }, range, flightTime, gravity, damage?,
//                 impact?: { id, anim, w, h, time } } } — vật nhặt và ném (MHD-ENGINE E1)
//   rescue?       { max, score, runner: { id, anim, speed, life, w?, h? } } — giải cứu (MHD-ENGINE E5)
//   mud?          ghi đè số sình MUD { speed, jump, sink, limit } (TQP-ENGINE E1)
//   plunge?       bật đòn bổ từ trên (TQP-ENGINE E5): đang rơi bấm Đánh = bổ; ghi đè số
//                 PLUNGE { damage, bounce, speed, forward, boxH, grace } ({} = mặc định;
//                 forward > 0 = bổ chéo về trước — TQP-L1)
//   charge?       bật đòn gồng (PH-ENGINE E1): giữ Đánh rồi thả; ghi đè số CHARGE
//                 { hold, delay, damage, moveSpeed, hintInterval } ({} = mặc định). Cờ `chargeOnly` trên
//                 enemies[…]/hazards[…] = chỉ trúng đòn gồng; text.chargeHint = câu nhắc khi bị gạt.
//                 hazards[…] thêm (PH-ENGINE): `tameable: { speed, time, damage, rideTop, anims: { ride } }`
//                 (E2, đòn gồng thu phục rồi cưỡi; cần hp > 0), `rammable` (húc đổ khi cưỡi),
//                 `pushable: { speed, damage }` (E3, cần `blocking`), `stuckOnly` + `stuckTime` +
//                 anims.stuck? (E4, kind `pounce`: chỉ chịu đòn khi khựng vì vồ trúng mồi `state.decoys`).
//                 NQ-ENGINE: hazard kind `boat` (sprite `boat: { speed, drag }` + `ride`; đặt trong khe
//                 sông với `floatY`, người đứng trên bục thì ←/→ lái — E1), `whirl` (`radius`, `core`,
//                 `pull` — E4), `gust` (`cycle`, `force`, `dir`, `warnMessage?` — E3); cờ sprite
//                 `tideOnly: 'low'|'high'` + anims.submerged? (E2), `burdenSource: { message? }` (E5);
//                 projectiles[…].stun (giây choáng, `damage` 0 = chỉ choáng — E6), `hitMessage?`.
//                 DBL-ENGINE: hazard kind `log` (sprite `log: { speed, dir, sinkTime, dockTime? }` +
//                 `ride`; đặt trong khe sông với `floatY` — E4; `dockTime` + `ride.carryJump` = đậu
//                 bờ trước khi chìm, nhảy mang theo vận tốc bục — LCU-L1); thrower `convert: { blocks }` + `convertMessage?`
//                 + anims.convert? (E1, đỡ khiên đủ thì chịu phục), cờ `unhittable` (hp 0, chém chỉ nhắc
//                 text.unhittableHint), `contact: false` (chạm thân không mất máu);
//                 `tameable.by: 'mount'` + `tameable.buck: { every, warn, stun, toss }` + `hint?`,
//                 `tossMessage?`, anims.buck? (E2 — cần `ride`: đứng trên lưng đủ `time` giây thì cưỡi).
//                 enemies[…]: `backstab` (bội số đánh sau lưng, cả boss/đã phát hiện — E6),
//                 rules.vision { front, back } (E3), rules.turnDelay (giây — E6).
//                 LH-ENGINE: lurker cờ sprite `lurkThrow` + `throwAt?` (phần `upTime`, mặc định .5)
//                 + anims.throw? (E1 — nổi tại chỗ, thân vô hại, ném `projectile` 1 lần mỗi lần nổi;
//                 dựng bằng makeHazard('lurker', …, { projectile, aim? })); projectiles[…].pull
//                 { dist, time } (E1 — trúng thì −máu + kéo người chơi về phía người ném, dừng ở mép hố).
//                 LH-L2: enemies[…].callHelp { after, message? } + anims.signal (E1 — lính thấy người
//                 chơi liên tục `after` giây thì phát `signal` 1 lượt + báo động, gọi hooks.onCallHelp).
//                 LCU-ENGINE: enemies[…]: `yields: true` + anims.yield? + `yieldTime?` (giây — E1, hết
//                 máu thì quỳ chịu phục, nằm lại; thiếu anim thì giữ ô cuối `death`), `light: { r, dy? }`
//                 (E2, cả hazards[…]), behavior `blink` (E3) với rules { triggerRange, warnTime, lockTime,
//                 appearGap, exposeTime, vanishTime, rest } + số cú đâm của guard, anims.appear?/vanish?;
//                 enemy.span? = [minX, maxX]. Hazard kind `spinner` (E4): `cycle: { spin, stop, warn }`,
//                 anims spin/idle/warn?/blocked?/hurt?/death, option phase/hp; text.spinnerHint.
//                 npcs[…].anims.bow? (E5). text.darkEnter = câu báo khi vào vùng tối lần đầu.
//   darkness?     { alpha, edge, color: 'r, g, b', playerRadius, itemRadius } — ghi đè số lớp tối (E2)
//   shield?       { sprite?, anim?, blockAnim?, w, h, offsetX, offsetY, fx?: { id, anim, w, h, time } }
//                 — khiên trên tay khi `p.shield` (DBL-ENGINE E1; thiếu ảnh = bầu dục lá)
//   gear?         { kind: { sprite, anim?, w, h, picked? } } — đồ nhặt được (content.gear — makeGear)
//   burdenAnims?  { idle, run } — strip vác riêng của chương (NQ-L2, vd. stake_idle/stake_run);
//                 thiếu trong manifest thì dùng burden_idle/burden_run -> idle/run
//   stakes?       { sprite?, w, h } — mốc cắm cọc (NQ-ENGINE E5, anim `spot`/`planted`; thiếu = hộp)
//   stakeIcon?    ID prop map làm icon ô đếm cọc (dùng chung ô vật phẩm phụ #extraHud)
//   extraItems?   { kind: { sprite, fps?, picked(count, total) } } — vật phẩm phụ (PH-ENGINE E6):
//                 content.extras (makeExtra), makeNpc(..., { extras: { kind: số } }),
//                 text.npcLocked(requires, có, extras)
//   stealth?      { ambush } — đánh úp lính chưa phát hiện từ sau lưng × ambush (E7)
//   item?         { sprite, fps } — vật phẩm thu thập (ô HUD + vẽ)
//   quizStele?    ID prop bia câu hỏi chặn đường
//   questions     bộ câu hỏi (stt -> câu); dialogues: thoại NPC (id -> thoại; `memorial: true`
//                 = chân dung trắng đen — hồi tưởng, NQ-L2; sprites.npcs[id].memorial = vẽ NPC xám mờ)
//                 dòng `lines[i]` là chuỗi hoặc { text, portrait } — đổi chân dung theo dòng (LH-L2 E3)
//   rewards       id phần thưởng -> tên (nhận khi trả lời đúng câu NPC)
//   chapterEnd    { title, text(score) } — panel hết chương
//   text          câu chữ thông báo chung (xem TEXT trong config.js của chương)
//   audio         { sfx?, music?, musicFiles? } — gộp vào bảng âm thanh engine
//   skills?       khe kỹ năng (ENGINE-01 — engine lo phím, HUD, nút cảm ứng, sở hữu;
//                 hiệu ứng do chương): { defs: { id: { slot: 'skill1'|'skill2'|null,
//                 portrait, timer(skills) -> { left, total, active } } },
//                 createState(owned), update(dt, triggered: Set<id>),
//                 onPlayerHurt?(), onAttackStart?(),
//                 blockHurt?(reason) -> true = chặn đòn/choáng này (BT-L3 E1 — damage.js),
//                 attackDamage?(target) -> số | { damage, crit } — sát thương đòn chém
//                 của người chơi (chí mạng); không có = 1,
//                 bonusHealth?(owned) -> số máu tối đa cộng thêm ở màn bật kỹ năng (TQP-ENGINE E8) }
//   enemyKinds?   { kind: { update(enemy, dt), blockStrike?(enemy) -> true = đòn bị chặn,
//                 onStruck?(enemy, damage), onContact?(enemy, player), shake?(enemy),
//                 debugLabel?(enemy, label) } } — enemy có `kind` riêng của chương
//   hooks?        { updateHud?(), keepDashing?(player), onAttackWindow?(box),
//                 onCrit?(target) — đòn chém chí mạng (chương vẽ hiệu ứng; tiếng `crit`
//                 phát nếu audio.sfx có),
//                 dropHeal?(target) -> true = enemy/hazard vừa bị hạ rơi 1 bình máu (LND-ENGINE E4b),
//                 onPlunge?(target) — đòn bổ trúng; onAmbush?(target) — đòn đánh úp trúng (TQP-ENGINE),
//                 dropCarry?(target) -> kind | null, onThrownHit?(thrown, target) -> true = chương đã xử lý,
//                 onThrownLand?(thrown), onBurdenAttack?(player) -> true = đập sọt, hết gánh,
//                 onHazardBroken?(hazard) (MHD-ENGINE),
//                 onChargedHit?(target), onPushHit?(body, enemy) -> true = chương đã xử lý (PH-ENGINE),
//                 onStakePlanted?(spot) (NQ-ENGINE E5),
//                 onShieldBlock?(projectile), onConvert?(hazard), onChaseStart?(), onChaseEnd?() (DBL-ENGINE),
//                 onCallHelp?(enemy) — lính gọi viện (LH-L2 E1: chương sinh lính viện, vẽ tín hiệu),
//                 onYield?(enemy) (E1), onProjectileCut?(projectile) — chém tan đạn (E7) (LCU-ENGINE),
//                 debugEntities?() -> [hộp], draw?: { beforeNpcs?(time) (vd. rồng sau lưng NPC — TQP-L2), beforeEnemies?(time),
//                 beforePlayer?(time), afterPlayer?(time) } }
//   levels        { [id]: LEVEL } — mỗi màn:
//     id, title, url, chunks, worldWidth, zones, finishX
//     gate?        { closed, open, worldX, flag?, sink? } — cổng vẽ tại worldX (null = không cổng);
//                  sink = px chìm thêm xuống đất khi đáy hình cách đáy ảnh
//     zones[i].midAlt? lớp giữa thay thế, hoà sang theo `state.midAlt` (0..1, chương đặt — NQ-L3)
//     zones[i].farWater? màu nước ở chân ảnh nền khi nền là mặt sông (thay vách bờ xa — TERRAIN-01)
//     zones[i].skyAlt? trời thay thế, hoà theo cùng `state.midAlt` (LCU-L3)
//     content(options): options = { layout, score, rewards, stakes (số cọc tiến trình — NQ-L3) }
//     (khe kỹ năng) CHAPTER.skills.moveFactor?() -> hệ số tốc độ chạy + chèo thuyền (NQ-L3)
//     arena?       true = đấu trường: tường 2 đầu, không về đích, camera neo tâm
//                  `state.arenaBounds = { x0, x1 }` (content trả về, chương đổi giữa trận — LH-L3 E1):
//                  kẹp camera + người chơi trong 1 trận địa của đấu trường; không có = cả màn
//     playerStartX? mép trái hitbox người chơi lúc vào màn (mặc định PLAYER_START_X)
//     tiles?       ghi đè từng khoá của CHAPTER.tiles cho riêng màn này (vd. ảnh nước — TQP-L2)
//     farHills?    đồi xa riêng màn (cùng dạng CHAPTER.farHills, thay cho bản của chương)
//     sprites      ID sprite canvas màn này cần nạp (ngoài sprite người chơi)
//     content(options) -> { obstacles, hazards, holes, items, enemies, npcs, quizzes, platforms?, ...thêm }
//                  (platforms: bục một chiều — entities.js makePlatform; bục lưng hazard `ride` tự thêm;
//                  covers?: [{ x, w }] vùng ẩn nấp — TQP-ENGINE E7; bonusHealth?: máu tối đa cộng thêm
//                  (layout thử); npcs: makeNpc(id, chunk, localX, { requires, story, hint }) — E6
//                  (`story` = cốt truyện ngắn thay hội thoại câu hỏi, `hint` = câu nhắc khi còn
//                  quân vây `captorOf` — TQP-L1); dải sình tự lấy
//                  từ địa hình)
//                  (đặt địa hình bằng setTerrain/buildTerrain trước khi dựng nội dung; cột ','
//                  = bãi triều — NQ-ENGINE E2)
//                  NQ-ENGINE: `shelters: [{ x, w }]` vùng nấp gió (E3), `stakeSpots` (makeStakeSpot — E5),
//                  `tideSpec`/`stakesRequired` ghi đè LEVEL.tide/LEVEL.stakesRequired (layout thử)
//                  DBL-ENGINE: `gear` (makeGear — E1), `chaseSpec` ghi đè LEVEL.chase (layout thử),
//                  makeStakeSpot(..., { requiresClear: [id] }) — đồn còn quân giữ thì chưa cắm (E7)
//                  LCU-ENGINE: `darkZones: [{ x, w, alpha?, edge? }]`, `lights: [{ x, y, r }]` (E2),
//                  `puzzles` (makePuzzleGate — E5), `backdropDriftSpeed` ghi đè LEVEL.backdropDrift
//     backdropDrift? px/s nền tự trôi (E6); chương đổi `state.backdropDrift.speed` giữa trận được
//     events?(player, dt)  sự kiện riêng mỗi frame (sau câu hỏi + gặp NPC)
//     update?(dt)  chạy mỗi frame sau quân/đạn (trận boss)
//     cutscene?(dt) thay update() khi state.cutscene khác null
//     guide?       { npc, localX, story } — NPC đứng chờ nói chuyện sau cảnh vào màn
//     introMessage, introMessageTime?  thông báo nhiệm vụ đầu màn
//     testLayout?  tên layout thử `?layout=` của màn
//     skills?      true = bật khe kỹ năng (phần thưởng đã nhận) ở màn này
//     tide?        { low, warn, high, rise, offset? } — thủy triều (NQ-ENGINE E2 — tide.js): giây
//                  nước ròng / báo trước / nước lớn, px mặt nước hạ lúc ròng; ô HUD #tideHud
//     stakesRequired? số cọc tối thiểu phải cắm mới về đích (NQ-ENGINE E5; `stakes` ghi vào tiến trình)
//     saveStakes?(state) -> số ghi vào tiến trình `stakes` khi qua màn (LH-L2 E2 — bao lương thảo)
//     chase?       { startX, endX, speed, gap?, catchGap?, stagger?, w?, h?, sprite?, anims?: { run,
//                  stagger?, idle? }, caughtMessage? } — rượt đuổi (DBL-ENGINE E5 — level-flow.js);
//                  text.chaseStart / chaseCaught
//     burden?      { speed?, jump? } — vào màn đang gánh nặng (MHD-ENGINE E4; content.burden ghi đè cho layout thử)
//     summary(state)  câu tổng kết panel qua màn
//     blockedMessage?(state)  thông báo khi chạm đích mà boss còn sống

import { SHARED_TERRAIN } from './shared-terrain.js';

export let CHAPTER = null;
export let LEVEL = null;

export function setChapter(definition) {
  CHAPTER = definition;
  chapterTiles = null;
  return CHAPTER;
}

// Bản `tiles` gốc của chương: màn có `tiles` riêng chỉ ghi đè khoá của nó.
let chapterTiles = null;

export function setLevel(id) {
  LEVEL = CHAPTER.levels[id] || CHAPTER.levels[1];
  chapterTiles ??= CHAPTER.tiles;
  CHAPTER.tiles = { ...SHARED_TERRAIN.tiles, ...chapterTiles, ...LEVEL.tiles };
  return LEVEL;
}

// Id các màn của chương, tăng dần.
export function levelIds() {
  return Object.keys(CHAPTER.levels).map(Number).sort((a, b) => a - b);
}

export function isLastLevel(id = LEVEL.id) {
  const ids = levelIds();
  return id === ids[ids.length - 1];
}
