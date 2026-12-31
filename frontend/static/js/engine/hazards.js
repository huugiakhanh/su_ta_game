// Hazard (vật cản/kẻ địch CÓ TRẠNG THÁI) + đạn. Mỗi `kind` là một hành vi
// tách bạch, dùng chung mọi chương; asset/hitbox/câu thông báo theo
// CHAPTER.sprites.hazards[sprite]:
//   roller  — nằm chờ tới khi người chơi vượt triggerX (hoặc bị gọi bằng báo
//             động) rồi lao sang trái, ra khỏi tầm thì xoá.
//   thrower — đứng yên, vào tầm thì bắn đạn theo chu kỳ.
//   trap    — đứng yên, vô hại tới khi người chơi tới sát thì bật (animation
//             `sprung`) và bắt đầu gây sát thương.
//   prop    — chỉ để vẽ, không va chạm.
//   patrol  — mini-boss đi tuần, vào tầm thì đứng lại ném.
//   vent    — vùng phun theo nhịp (chướng khí — BT-ENGINE E8): off -> warn ->
//             active -> off theo `cycle` của sprite, chỉ gây sát thương lúc active.
//   snare   — bẫy rơi từ trên (lưới trúc — LND-ENGINE E3): công tắc ẩn trên mặt
//             đất, chạm thì báo hiệu `warnTime` rồi rơi; trúng thì −máu + choáng
//             `stun` giây; chạm đất thì nằm lại vô hại. Mỗi lượt 1 lần.
//   drift   — khói trôi ngang (chướng khí — TQP-ENGINE E2): làn thấp/cao, vào tầm
//             thì trôi hết quãng `travel`, nghỉ `gap` giây rồi trôi lại.
//   lurker  — vật ngoi lên từ khe nước (cá sấu — TQP-ENGINE E3): báo bọt -> ngoi
//             đớp (chỉ lúc này gây sát thương + chém được) -> lặn, nghỉ `rest`.
//             Sprite `lurkThrow` (LH-ENGINE E1 — lính thủy): nổi tại chỗ, thân vô hại,
//             ném `hazard.projectile` 1 lần mỗi lần nổi rồi lặn.
//   pounce  — thú vồ từ chỗ ẩn (hổ — MHD-ENGINE E2): báo trước -> bay vòng cung tới
//             chỗ người chơi -> đứng nghỉ -> vồ tiếp nếu người chơi còn trong tầm.
//             Có mồi nhử trong tầm (PH-ENGINE E4) thì vồ mồi, trúng thì khựng `stuck`.
// Tuỳ chọn `callHelp` (E4 — thuyền tuần tiễu): người chơi ở gần đủ lâu mà
// hazard chưa bị phá thì phát tín hiệu, gọi lính lên bờ (1 lần mỗi lượt).
// Đạn có `lob` (MHD-ENGINE E3) bay vòng cung, có `landAs` thì chạm đất thành hazard
// `prop` nằm lại (`life` giây, tối đa `maxLanded` vật). Sprite `blocking`: chặn ngang
// người chơi (player.js).
// Hazard có `ride` (sprite) mang một bục một chiều trên lưng (E7 — voi rừng):
// bục đi theo hazard; người chơi đứng trên lưng thì không bị va chạm thân.
// Hazard đang chết (dying) chỉ phát nốt animation, không va chạm/di chuyển.
// NQ-ENGINE:
//   boat  — thuyền lái (E1): người chơi đứng trên bục `ride` thì ←/→ (player.js gán
//           `boat.drive`) đẩy thuyền trong khúc nước chứa nó; thả phím thì trôi chậm lại.
//           Nổi theo triều (tide.level). Ra khỏi nước (bãi vừa lộ) thì trôi về lòng sông.
//   whirl — xoáy nước (E4): kéo thuyền trong `radius` về tâm `pull` px/s; tâm thuyền
//           vào `core` thì người trên thuyền −1 máu về chỗ đứng vững, thuyền về chỗ cũ.
//   gust  — gió ngược (E3): nhịp `cycle` như vent; lúc active đẩy người chơi trong vùng
//           (không trong state.shelters, không trên thuyền) `dir × force` px/s.
//   Cờ sprite `tideOnly: 'low'|'high'` (E2): ngoài pha triều đó thì vô hại, vẽ
//   `anims.submerged` (thiếu thì ẩn) — cọc ngầm.
// DBL-ENGINE:
//   log   — thân cây trôi (E4): nổi trong khe sông, trôi `log.dir × log.speed` px/s; mép
//           trước chạm bờ thì chìm `log.sinkTime` giây (bục lưng tắt) rồi hiện lại ở
//           đầu nguồn của khúc nước. Có `ride` thì người chơi đứng lên được.
// LCU-ENGINE:
//   spinner — vật xoay theo nhịp (E4 — mộc nhân): `cycle { spin, stop, warn }` của sprite,
//   lệch nhịp `phase`. spin: chạm mất máu, gạt mọi đòn (combat.js spinning); stop/warn:
//   vô hại, chém được (cần `hp`); warn = rung báo sắp xoay.
//   Thrower có sprite `convert: { blocks }` (E1): người chơi cầm khiên đỡ đủ `blocks`
//   viên đạn của nó thì nó chịu phục (`converted`), ngừng ném. Cờ `contact: false`:
//   chạm thân không mất máu.

import { state } from './state.js';
import { showMessage } from './ui.js';
import { aabb, groundYAt, makeHazard, makeProjectile } from './geometry.js';
import { setAnim, tickAnim, getAnimMeta, hitTime, animLength } from './animation.js';
import {
  CHUNK_W, VIEW_W, VIEW_BOTTOM, GRAVITY, PROJECTILE_SPEED, PROJECTILE_MAX_RANGE, HAZARD_DESPAWN_MARGIN, GROUND_SNAP_DISTANCE
} from './config.js';
import { CHAPTER } from './chapter.js';
import { playSfx } from './audio.js';
import { hurtPlayer, stunPlayer, playerImmune, playerHidden, respawnAfterFall } from './damage.js';
import { tideActive } from './tide.js';
import { revealCarriedItems } from './combat.js';
import { makeEnemy } from './entities.js';

const spriteOf = hazard => CHAPTER.sprites.hazards[hazard.sprite];

// Animation manifest (+ thời lượng ép, nếu có) của một trạng thái hazard.
function hazardAnim(hazard, animState) {
  const sprite = spriteOf(hazard);
  const name = sprite?.anims[animState];
  const meta = name ? getAnimMeta(sprite.id, name) : null;
  return { meta, duration: sprite?.durations?.[animState] ?? null };
}

function fireProjectile(hazard) {
  const player = state.player;
  const originX = hazard.x + hazard.w / 2;
  const direction = Math.sign(player.x + player.w / 2 - originX) || -1;
  // Đạn sinh ở độ cao `muzzle` so với chân — ngang tay ném; cách tâm `muzzleX`
  // (mặc định ngay ngoài mép hitbox).
  const spec = spriteOf(hazard);
  const muzzle = spec?.muzzle ?? hazard.h * .7;
  playSfx('throw');
  // `aim` (LND-ENGINE E2 — cung thủ tháp canh, thuyền): bay thẳng tới tâm thân người chơi.
  const aim = hazard.aim ? { x: player.x + player.w / 2, y: player.y + player.h / 2 } : null;
  const projectile = makeProjectile(
    hazard.projectile,
    originX + direction * (spec?.muzzleX ?? hazard.w / 2 + 4),
    hazard.baseY - muzzle,
    direction,
    aim
  );
  const lob = CHAPTER.sprites.projectiles[hazard.projectile]?.lob;
  if (lob) startLob(projectile, lob, player.x + player.w / 2);
  // Đạn nhớ người ném (DBL-ENGINE E1 — thu phục thrower khi bị khiên đỡ đủ số lần).
  projectile.owner = hazard;
  state.projectiles.push(projectile);
}

// Đạn vòng cung (MHD-ENGINE E3): rơi đúng `targetX` sau `flightTime` giây.
function startLob(projectile, lob, targetX) {
  const time = lob.flightTime;
  const centerX = projectile.x + projectile.w / 2;
  const centerY = projectile.y + projectile.h / 2;
  projectile.lob = {
    gravity: lob.gravity,
    vx: (targetX - centerX) / time,
    vy: (groundYAt(targetX) - centerY - .5 * lob.gravity * time * time) / time
  };
}

// Bắt đầu hành động của lính: 'throw' (ném) hoặc 'alarm' (thổi tù và).
function startAction(hazard, name) {
  hazard.action = { name, time: 0, released: false };
}

// Chạy tiếp hành động đang diễn. `throw`: đạn rời tay đúng lúc animation tới ô
// hit_frame của manifest (trải trên `durations.throw` nếu có), hết animation
// thì về đứng yên và bắt đầu đếm lại fireInterval. `alarm` kéo dài alarmTime.
// Thiếu manifest -> ném ngay (như bản cũ không có animation).
function advanceAction(hazard, dt) {
  const action = hazard.action;
  action.time += dt;
  // Báo động (tù và) / phát tín hiệu gọi viện (E4): chỉ phát animation `<tên>Time` giây.
  if (action.name === 'alarm' || action.name === 'signal') {
    if (action.time >= (spriteOf(hazard)?.[`${action.name}Time`] ?? 0)) hazard.action = null;
    return;
  }
  const { meta, duration } = hazardAnim(hazard, 'throw');
  const releaseAt = meta ? hitTime(meta, duration) : 0;
  const total = meta ? animLength(meta, duration) : 0;
  if (!action.released && action.time >= releaseAt) {
    action.released = true;
    fireProjectile(hazard);
  }
  if (action.time >= total) {
    hazard.fireTimer = hazard.fireInterval;
    hazard.action = null;
  }
}

// Trạng thái animation của hazard: death > hurt > hành động (ném/báo động) >
// bẫy đã bật > di chuyển/đứng. Hành động dùng đúng đồng hồ của action để ô vẽ
// khớp thời điểm nhả đạn kể cả khi vừa bị ngắt bởi `hurt`.
function updateHazardAnimation(hazard, dt) {
  const anims = spriteOf(hazard)?.anims || {};
  let next;
  hazard.blockTimer = Math.max(0, (hazard.blockTimer || 0) - dt);
  if (hazard.dying) next = 'death';
  // Cọc ngầm đang ngập (NQ-ENGINE E2).
  else if (hazard.submerged && anims.submerged) next = 'submerged';
  // Vừa gạt đòn chém ngang (plungeOnly — player.js blockedByGuard).
  else if (hazard.blockTimer > 0 && anims.blocked) next = 'blocked';
  else if (hazard.hitTimer > 0 && anims.hurt) next = 'hurt';
  else if (hazard.action && anims[hazard.action.name]) next = hazard.action.name;
  else if (hazard.sprung) next = 'sprung';
  else if (hazard.kind === 'vent') next = hazard.ventState === 'off' ? 'idle' : hazard.ventState;
  else if (hazard.kind === 'spinner') next = hazard.spinnerState === 'spin' ? 'spin' : hazard.spinnerState === 'warn' && anims.warn ? 'warn' : 'idle';
  else if (hazard.kind === 'snare') next = hazard.snareState;
  else if (hazard.kind === 'drift') next = 'move';
  // Lính thủy (LH-ENGINE E1): lúc nổi phát `throw` (thiếu thì `attack`).
  else if (hazard.kind === 'lurker') next = hazard.lurkState === 'attack' && spriteOf(hazard)?.lurkThrow && anims.throw ? 'throw' : hazard.lurkState;
  else if (hazard.kind === 'pounce') next = hazard.pounceState === 'stuck' && !anims.stuck ? 'recover' : hazard.pounceState;
  else if (hazard.kind === 'patrol') next = hazard.walking ? 'move' : 'idle';
  else if (hazard.kind === 'gust') next = hazard.gustState === 'off' ? 'idle' : hazard.gustState;
  else if (hazard.kind === 'boat') next = Math.abs(hazard.vx || 0) > 4 && anims.move ? 'move' : 'idle';
  // DBL-ENGINE: thrower đã chịu phục (E1), thân cây đang chìm (E4), trâu báo hất (E2).
  else if (hazard.converted) next = anims.convert ? 'convert' : 'idle';
  else if (hazard.kind === 'log') next = hazard.sinking !== null && hazard.sinking !== undefined && anims.sink ? 'sink' : 'idle';
  else if (hazard.bucking && anims.buck) next = 'buck';
  else next = hazard.kind === 'roller' && hazard.active ? 'move' : 'idle';
  setAnim(hazard, next);
  tickAnim(hazard, dt);
  // Asset không có `idle` riêng (vd. kiệu quan): đứng ở ô 1 của strip thay vì chạy chân.
  if (next === 'idle' && spriteOf(hazard)?.idleHold) hazard.anim.time = 0;
  if (hazard.action && next === hazard.action.name) hazard.anim.time = hazard.action.time;
}

// Hazard đang chết: phát nốt death; xong thì xoá (hoặc nằm lại nếu `corpse`).
function updateDyingHazard(hazard, dt) {
  updateHazardAnimation(hazard, dt);
  if (spriteOf(hazard)?.corpse) return;
  const { meta } = hazardAnim(hazard, 'death');
  if (!meta || hazard.anim.time >= animLength(meta)) hazard.dying = false;
}

// Vùng phun theo nhịp (kind `vent`): `phase` = giây lệch nhịp ban đầu (nhiều
// miệng phun không đồng bộ). Chu kỳ `cycle` { off, warn, active } (giây) của
// sprite; harmful chỉ khi active.
function updateVent(hazard, dt) {
  const { off, warn, active } = spriteOf(hazard).cycle;
  hazard.phase += dt;
  const t = hazard.phase % (off + warn + active);
  hazard.ventState = t < off ? 'off' : t < off + warn ? 'warn' : 'active';
  hazard.harmful = hazard.ventState === 'active';
}

// Vật xoay (kind `spinner` — LCU-ENGINE E4).
function updateSpinner(hazard, dt) {
  const { spin, stop, warn } = spriteOf(hazard).cycle;
  hazard.phase += dt;
  const t = hazard.phase % (spin + stop + warn);
  hazard.spinnerState = t < spin ? 'spin' : t < spin + stop ? 'stop' : 'warn';
  hazard.harmful = hazard.spinnerState === 'spin';
}

// Bẫy rơi (kind `snare`): `idle` treo trên cây, công tắc ẩn rộng triggerWidth
// quanh tâm trên mặt đất (chân người chơi chạm đất trong vùng) -> `warn` trong
// `warnTime` giây (springMessage), vật rung BÁM theo đầu người chơi -> `fall`
// thẳng xuống, vận tốc đầu `fallSpeed` + GRAVITY (đi bộ vẫn bị chụp, lướt thì
// thoát — LND-ENGINE Q3); lúc rơi chạm người chơi (lướt miễn như hazard thường)
// thì −`damage` máu + choáng `stun` giây, 1 lần; tới mặt đất -> `landed`, nằm lại vô hại.
function updateSnare(hazard, dt, player) {
  const spec = spriteOf(hazard);
  if (hazard.snareState === 'idle') {
    const center = hazard.x + hazard.w / 2;
    const playerCenter = player.x + player.w / 2;
    const onFloor = player.y + player.h >= hazard.floorY - GROUND_SNAP_DISTANCE;
    if (onFloor && Math.abs(playerCenter - center) <= hazard.triggerWidth / 2 + player.w / 2) {
      hazard.snareState = 'warn';
      hazard.snareTimer = spec?.warnTime ?? .35;
      playSfx('trap');
      if (spec?.springMessage) showMessage(spec.springMessage);
    }
    return;
  }
  if (hazard.snareState === 'warn') {
    hazard.x = player.x + player.w / 2 - hazard.w / 2;
    hazard.snareTimer -= dt;
    if (hazard.snareTimer <= 0) {
      hazard.snareState = 'fall';
      hazard.harmful = true;
      hazard.vy = spec?.fallSpeed ?? 300;
    }
    return;
  }
  if (hazard.snareState !== 'fall') return;
  hazard.vy += GRAVITY * dt;
  hazard.baseY = Math.min(hazard.floorY, hazard.baseY + hazard.vy * dt);
  hazard.y = hazard.baseY - hazard.h;
  if (hazard.harmful && !playerImmune(player) && aabb(player, hazard)) {
    hazard.harmful = false;
    const message = spec?.hitMessage || CHAPTER.text.hazardHit;
    hurtPlayer(message, spec?.damage ?? 1);
    if (!state.won) stunPlayer(message, spec?.stun ?? 1);
  }
  if (hazard.baseY >= hazard.floorY) {
    hazard.snareState = 'landed';
    hazard.harmful = false;
  }
}

// Khói trôi (kind `drift` — TQP-ENGINE E2): `wait` (ẩn) tới khi người chơi
// trong `triggerRange` quanh điểm xuất phát -> `move`: trôi theo `speed` (gây
// sát thương — lướt miễn như hazard thường) hết quãng `travel` -> `gap`: ẩn
// `gap` giây rồi về điểm xuất phát, xuất phát lại nếu người chơi còn trong tầm.
function updateDrift(hazard, dt, playerCenter) {
  const near = Math.abs(playerCenter - (hazard.originX + hazard.w / 2)) <= hazard.triggerRange;
  if (hazard.driftState === 'gap') {
    hazard.lurkTimer -= dt;
    if (hazard.lurkTimer > 0) return;
    hazard.x = hazard.originX;
    hazard.traveled = 0;
    hazard.driftState = 'wait';
  }
  if (hazard.driftState === 'wait') {
    if (!near) return;
    hazard.driftState = 'move';
    hazard.anim.time = 0;
  }
  const step = hazard.speed * dt;
  hazard.x += step;
  hazard.traveled += Math.abs(step);
  hazard.harmful = true;
  hazard.invisible = false;
  if (hazard.traveled >= hazard.travel) {
    hazard.driftState = 'gap';
    hazard.lurkTimer = hazard.gap;
    hazard.harmful = false;
    hazard.invisible = true;
  }
}

// Vật ngoi từ khe nước (kind `lurker` — TQP-ENGINE E3): `hidden` (dưới nước,
// không vẽ, vô hại, không chém được) -> người chơi trong `triggerRange` + hết
// nghỉ -> `warn` (bọt, `warnTime`) -> `attack` (ngoi đớp `upTime` giây: gây sát
// thương, chém được) -> `dive` (`diveTime`) -> `hidden`, nghỉ `rest` giây.
function updateLurker(hazard, dt, playerCenter) {
  const spec = spriteOf(hazard) || {};
  hazard.lurkTimer -= dt;
  // Lúc đớp chồm lên theo nửa sóng sin, cao nhất `leap` px (sprite) giữa `upTime`.
  // Lính thủy `lurkThrow` (LH-ENGINE E1) nổi tại chỗ (lift 0).
  const upTime = spec.upTime ?? 1;
  if (spec.lurkThrow && hazard.lurkState === 'attack') updateLurkThrow(hazard, spec, upTime, playerCenter);
  hazard.lift = hazard.lurkState === 'attack' && !spec.lurkThrow
    ? (spec.leap ?? 0) * Math.sin(Math.PI * Math.min(1, Math.max(0, 1 - hazard.lurkTimer / upTime)))
    : 0;
  hazard.y = hazard.baseY - hazard.lift - hazard.h;
  if (hazard.lurkState === 'hidden') {
    hazard.restTimer = Math.max(0, hazard.restTimer - dt);
    const near = Math.abs(playerCenter - (hazard.x + hazard.w / 2)) <= hazard.triggerRange;
    if (!near || hazard.restTimer > 0) return;
    hazard.lurkState = 'warn';
    hazard.lurkTimer = spec.warnTime ?? .6;
    hazard.invisible = false;
  } else if (hazard.lurkState === 'warn' && hazard.lurkTimer <= 0) {
    hazard.lurkState = 'attack';
    hazard.lurkTimer = spec.upTime ?? 1;
    hazard.harmful = !spec.lurkThrow;
    hazard.exposed = true;
    hazard.thrownThisRise = false;
    if (!spec.lurkThrow) playSfx('trap');
  } else if (hazard.lurkState === 'attack' && hazard.lurkTimer <= 0) {
    hazard.lurkState = 'dive';
    hazard.lurkTimer = spec.diveTime ?? .3;
    hazard.harmful = false;
    hazard.exposed = false;
  } else if (hazard.lurkState === 'dive' && hazard.lurkTimer <= 0) {
    hazard.lurkState = 'hidden';
    hazard.restTimer = hazard.rest;
    hazard.invisible = true;
    return;
  } else {
    return;
  }
  hazard.anim.time = 0;
}

// Lính thủy nổi (LH-ENGINE E1): quay về người chơi, đạn rời tay 1 lần ở hit_frame
// của `throw` (manifest, trải trên `durations.throw` nếu có), không có animation
// thì ở `throwAt × upTime` (mặc định .5).
function updateLurkThrow(hazard, spec, upTime, playerCenter) {
  hazard.facing = Math.sign(playerCenter - (hazard.x + hazard.w / 2)) || hazard.facing || -1;
  if (hazard.thrownThisRise || !hazard.projectile) return;
  const { meta, duration } = hazardAnim(hazard, 'throw');
  const releaseAt = meta ? hitTime(meta, duration) : (spec.throwAt ?? .5) * upTime;
  if (upTime - hazard.lurkTimer < releaseAt) return;
  hazard.thrownThisRise = true;
  fireProjectile(hazard);
}

// Điểm rơi của cú vồ (tâm): về phía người chơi, xa nhất `leapRange`, kẹp trong
// `span`. Trúng khe hố thì rút về mép đất gần chỗ xuất phát.
function pounceTarget(hazard, playerCenter, range) {
  const center = hazard.x + hazard.w / 2;
  const direction = Math.sign(playerCenter - center) || -1;
  let target = center + direction * Math.min(range, Math.abs(playerCenter - center));
  if (hazard.span) target = Math.max(hazard.span[0], Math.min(hazard.span[1], target));
  const hole = state.holes.find(item => target > item.x - hazard.w / 2 && target < item.x + item.w + hazard.w / 2);
  if (hole) target = direction > 0 ? hole.x - hazard.w / 2 - 2 : hole.x + hole.w + hazard.w / 2 + 2;
  return target;
}

// Mồi nhử (PH-ENGINE E4): mồi đang dựng trong `leapRange` (và trong `span`), gần nhất.
function pounceDecoy(hazard, range) {
  const center = hazard.x + hazard.w / 2;
  return state.decoys
    .filter(decoy => decoy.up && Math.abs(decoy.x - center) <= range
      && (!hazard.span || (decoy.x >= hazard.span[0] && decoy.x <= hazard.span[1])))
    .sort((a, b) => Math.abs(a.x - center) - Math.abs(b.x - center))[0] || null;
}

function startLeap(hazard, playerCenter, spec) {
  const center = hazard.x + hazard.w / 2;
  const range = spec.leapRange ?? 200;
  hazard.pounceState = 'leap';
  hazard.pounceTimer = spec.leapTime ?? .7;
  hazard.leapFrom = center;
  hazard.leapDecoy = pounceDecoy(hazard, range);
  hazard.leapTo = hazard.leapDecoy ? hazard.leapDecoy.x : pounceTarget(hazard, playerCenter, range);
  hazard.facing = Math.sign(hazard.leapTo - center) || hazard.facing || -1;
  hazard.harmful = true;
  // `stuckOnly`: chỉ chịu đòn lúc khựng vì vồ trúng mồi.
  hazard.exposed = !spec.stuckOnly;
  hazard.anim.time = 0;
  playSfx('trap');
}

// Thú vồ (kind `pounce` — MHD-ENGINE E2): `hidden` (không vẽ, vô hại, không chém
// được) -> người chơi trong `triggerRange` -> `warn` (`warnTime`) -> `leap` (bay
// vòng cung `leapTime` giây, cao `leapHeight`, gây sát thương) -> `recover`
// (`recoverTime`, vô hại, chém được) -> vồ tiếp nếu người chơi còn trong tầm.
function updatePounce(hazard, dt, playerCenter) {
  const spec = spriteOf(hazard) || {};
  const near = Math.abs(playerCenter - (hazard.x + hazard.w / 2)) <= hazard.triggerRange;
  hazard.pounceTimer -= dt;
  if (hazard.pounceState === 'hidden') {
    if (!near) return;
    hazard.pounceState = 'warn';
    hazard.pounceTimer = spec.warnTime ?? .6;
    hazard.invisible = false;
    hazard.anim.time = 0;
  } else if (hazard.pounceState === 'warn') {
    if (hazard.pounceTimer <= 0) startLeap(hazard, playerCenter, spec);
  } else if (hazard.pounceState === 'leap') {
    const total = spec.leapTime ?? .7;
    const t = Math.min(1, Math.max(0, 1 - hazard.pounceTimer / total));
    const center = hazard.leapFrom + (hazard.leapTo - hazard.leapFrom) * t;
    hazard.x = center - hazard.w / 2;
    hazard.baseY = groundYAt(center);
    hazard.lift = (spec.leapHeight ?? 60) * Math.sin(Math.PI * t);
    hazard.y = hazard.baseY - hazard.lift - hazard.h;
    if (hazard.pounceTimer > 0) return;
    hazard.lift = 0;
    hazard.y = hazard.baseY - hazard.h;
    hazard.harmful = false;
    hazard.anim.time = 0;
    const decoy = hazard.leapDecoy;
    hazard.leapDecoy = null;
    if (decoy?.up) {
      decoy.up = false;
      decoy.timer = decoy.respawn;
      playSfx('hit');
      hazard.pounceState = 'stuck';
      hazard.pounceTimer = spec.stuckTime ?? 2;
      hazard.exposed = true;
      return;
    }
    hazard.pounceState = 'recover';
    hazard.pounceTimer = spec.recoverTime ?? 1;
  } else if (hazard.pounceState === 'stuck') {
    if (hazard.pounceTimer > 0) return;
    hazard.pounceState = 'recover';
    hazard.pounceTimer = 0;
    hazard.exposed = !spec.stuckOnly;
  } else if (hazard.pounceTimer <= 0 && near) {
    startLeap(hazard, playerCenter, spec);
  }
}

// Gọi viện (tuỳ chọn `callHelp` — TQP-ENGINE E4): người chơi ở trong `range`
// LIÊN TỤC đủ `after` giây mà hazard còn sống -> phát tín hiệu (`signal`,
// tiếng báo động, `signalMessage`) và sinh lính ở các vị trí `spawnAt`. 1 lần.
function updateCallHelp(hazard, dt, playerCenter) {
  const help = hazard.callHelp;
  if (!help || hazard.helpCalled) return;
  const near = Math.abs(playerCenter - (hazard.x + hazard.w / 2)) <= help.range;
  hazard.helpTimer = near ? hazard.helpTimer + dt : 0;
  if (hazard.helpTimer < help.after) return;
  hazard.helpCalled = true;
  const spec = spriteOf(hazard);
  if (spec?.anims?.signal) startAction(hazard, 'signal');
  playSfx('alarm');
  if (spec?.signalMessage) showMessage(spec.signalMessage, 2600);
  const enemy = help.enemy || {};
  help.spawnAt.forEach(x => {
    const w = enemy.w ?? 22;
    const soldier = makeEnemy(x - w / 2, w, enemy.h ?? 34, enemy.hp ?? 2, false, { aggroRange: help.aggroRange });
    if (enemy.art) soldier.art = enemy.art;
    state.enemies.push(soldier);
  });
}

// Người chơi đang đứng trên lưng hazard `ride` (chân không thấp hơn mặt bục
// quá GROUND_SNAP_DISTANCE) -> không tính va chạm thân.
function ridingOn(hazard, player) {
  const ride = spriteOf(hazard)?.ride;
  return Boolean(ride) && player.y + player.h <= hazard.y + ride.top + GROUND_SNAP_DISTANCE;
}

// Bục gắn hazard (E7) đi theo hazard; `dx` = quãng dịch frame này — player.js
// chở người chơi đứng trên bục theo ở frame sau. Hazard đã mất thì bỏ bục.
function syncRidePlatforms() {
  state.platforms = state.platforms.filter(platform => {
    const hazard = platform.attached;
    if (!hazard) return true;
    if (!hazard.alive) return false;
    const ride = spriteOf(hazard).ride;
    const nextX = hazard.x + ride.inset;
    platform.dx = nextX - platform.x;
    platform.x = nextX;
    platform.y = hazard.y + ride.top;
    return true;
  });
}

// Mini-boss đi tuần (kind `patrol`): người chơi ngoài tầm fireRange và không
// đang ném -> đi qua lại trong [patrolMin, patrolMax], quay theo hướng đi;
// trong tầm hoặc đang ném -> đứng lại, quay về phía người chơi. Cú ném dùng
// chung cơ chế thrower trong updateHazards (đạn rời tay ở hit_frame, chu kỳ
// fireInterval tính từ lúc ném xong). Không bị đẩy lùi khi trúng đòn.
function updatePatrol(hazard, dt, playerCenter) {
  const center = hazard.x + hazard.w / 2;
  if (hazard.action || Math.abs(playerCenter - center) <= hazard.fireRange) {
    hazard.walking = false;
    hazard.facing = Math.sign(playerCenter - center) || -1;
    return;
  }
  hazard.walking = true;
  let direction = Math.sign(hazard.speed) || -1;
  if (center <= hazard.patrolMin) direction = 1;
  else if (center >= hazard.patrolMax) direction = -1;
  hazard.speed = direction * Math.abs(hazard.speed);
  hazard.facing = direction;
  hazard.x += hazard.speed * dt;
}

// ---- NQ-ENGINE E1/E3/E4 ----

// Khúc nước (khe sông, gồm bãi triều đang ngập) chứa x, hoặc null.
function waterSpanAt(x) {
  const hole = state.holes.find(item => item.water && x >= item.x && x <= item.x + item.w);
  return hole ? { x0: hole.x, x1: hole.x + hole.w } : null;
}

// Mặt nước hạ khi nước ròng (cùng công thức render/terrain.js tideDrop).
function waterDrop() {
  const rise = state.tide?.spec.rise;
  return state.tide && rise ? Math.round((1 - state.tide.level) * rise) : 0;
}

function updateBoat(hazard, dt) {
  const spec = spriteOf(hazard).boat || {};
  if (hazard.homeX === undefined) hazard.homeX = hazard.x;
  if (hazard.floatBase === undefined) hazard.floatBase = hazard.baseY;
  const speed = spec.speed ?? 140;
  const drag = spec.drag ?? 3;
  const drive = hazard.drive || 0;
  hazard.drive = 0;
  hazard.vx = hazard.vx || 0;
  if (drive) {
    // Kỹ năng bị động tăng tốc của chương cũng nhân tốc độ chèo (NQ-L3).
    hazard.vx = drive * speed * (state.skills ? CHAPTER.skills.moveFactor?.() ?? 1 : 1);
    hazard.facing = drive;
  } else hazard.vx -= hazard.vx * Math.min(1, drag * dt);
  // Lực kéo của xoáy (E4) là vận tốc cộng thêm trong frame này, không tích vào vx.
  const pull = hazard.pull || 0;
  hazard.pull = 0;
  const center = hazard.x + hazard.w / 2;
  const span = waterSpanAt(center);
  if (!span) {
    // Bãi vừa lộ dưới thuyền: trôi về khúc nước gần nhất.
    const water = state.holes.filter(item => item.water);
    const nearest = water.sort((a, b) => Math.abs(a.x + a.w / 2 - center) - Math.abs(b.x + b.w / 2 - center))[0];
    if (nearest) hazard.vx = Math.sign(nearest.x + nearest.w / 2 - center) * speed;
    hazard.x += hazard.vx * dt;
  } else {
    hazard.x = Math.max(span.x0, Math.min(span.x1 - hazard.w, hazard.x + (hazard.vx + pull) * dt));
    if (hazard.x === span.x0 || hazard.x === span.x1 - hazard.w) hazard.vx = 0;
  }
  hazard.baseY = hazard.floatBase + waterDrop();
  hazard.y = hazard.baseY - hazard.h;
}

function updateWhirl(hazard, player) {
  const spec = spriteOf(hazard);
  const cx = hazard.x + hazard.w / 2;
  state.hazards.forEach(boat => {
    if (boat.kind !== 'boat' || !boat.alive) return;
    const gap = cx - (boat.x + boat.w / 2);
    if (Math.abs(gap) > spec.radius) return;
    boat.pull = (boat.pull || 0) + Math.sign(gap) * spec.pull;
    if (Math.abs(gap) > spec.core) return;
    if (player.platform?.attached === boat) {
      respawnAfterFall();
      if (spec.hitMessage || CHAPTER.text.whirlHit) showMessage(spec.hitMessage || CHAPTER.text.whirlHit);
    }
    boat.x = boat.homeX ?? boat.x;
    boat.vx = 0;
  });
}

// Thân cây trôi (DBL-ENGINE E4): trôi trong khúc nước lúc dựng; chạm bờ phía trước
// thì chìm `sinkTime` giây (bục lưng tắt — entities.js platformActive đọc `active`)
// rồi hiện lại ở đầu nguồn. Nổi theo triều như thuyền. `log.dockTime` (LCU-L1): đậu
// lại từng ấy giây ở bờ rồi mới chìm; thiếu thì chìm ngay.
function updateLog(hazard, dt) {
  const spec = spriteOf(hazard).log || {};
  const dir = spec.dir ?? 1;
  if (hazard.floatBase === undefined) {
    hazard.floatBase = hazard.baseY;
    hazard.span = waterSpanAt(hazard.x + hazard.w / 2);
    hazard.sinking = null;
    hazard.facing = dir;
  }
  const span = hazard.span;
  if (hazard.sinking !== null) {
    hazard.sinking += dt;
    if (hazard.sinking >= (spec.sinkTime ?? .8)) {
      hazard.sinking = null;
      hazard.docked = null;
      hazard.active = true;
      if (span) hazard.x = dir > 0 ? span.x0 : span.x1 - hazard.w;
    }
  } else if (span) {
    hazard.x += dir * (spec.speed ?? 50) * dt;
    if ((dir > 0 && hazard.x + hazard.w >= span.x1) || (dir < 0 && hazard.x <= span.x0)) {
      hazard.x = Math.max(span.x0, Math.min(span.x1 - hazard.w, hazard.x));
      hazard.docked = (hazard.docked ?? spec.dockTime ?? 0) - dt;
      if (hazard.docked <= 0) {
        hazard.sinking = 0;
        hazard.active = false;
      }
    }
  }
  hazard.baseY = hazard.floatBase + waterDrop();
  hazard.y = hazard.baseY - hazard.h;
}

// Nhịp gió như vent: off -> warn -> active.
function updateGust(hazard, dt, player) {
  const spec = spriteOf(hazard);
  const { off, warn, active } = spec.cycle;
  hazard.phase = (hazard.phase || 0) + dt;
  const t = hazard.phase % (off + warn + active);
  hazard.gustState = t < off ? 'off' : t < off + warn ? 'warn' : 'active';
  const center = player.x + player.w / 2;
  if (center < hazard.x || center > hazard.x + hazard.w) return;
  if (hazard.gustState === 'warn' && !hazard.warned) {
    hazard.warned = true;
    const message = spec.warnMessage || CHAPTER.text.gustWarn;
    if (message) showMessage(message);
  }
  if (hazard.gustState !== 'active') return;
  const sheltered = state.shelters.some(zone => center >= zone.x && center <= zone.x + zone.w);
  const boat = player.platform?.attached?.kind === 'boat';
  if (!sheltered && !boat) player.windVx = (player.windVx || 0) + (hazard.dir ?? spec.dir ?? -1) * spec.force;
}

export function updateHazards(dt) {
  const player = state.player;
  const playerCenter = player.x + player.w / 2;

  // Mồi nhử đổ (PH-ENGINE E4) dựng lại sau `respawn` giây.
  state.decoys.forEach(decoy => {
    if (decoy.up) return;
    decoy.timer -= dt;
    if (decoy.timer <= 0) decoy.up = true;
  });

  state.hazards.forEach(hazard => {
    hazard.hitTimer = Math.max(0, hazard.hitTimer - dt);
    if (!hazard.alive) {
      if (hazard.dying) updateDyingHazard(hazard, dt);
      return;
    }
    // Vật nằm lại (E3) hết giờ thì mất, không điểm, không rơi đồ.
    if (hazard.life !== undefined) {
      hazard.life -= dt;
      if (hazard.life <= 0) {
        hazard.alive = false;
        return;
      }
    }

    if (hazard.kind === 'roller') {
      if (!hazard.active) {
        if (hazard.triggerX !== null && player.x >= hazard.triggerX) hazard.active = true;
        else return;
      }
      hazard.x += hazard.speed * dt;
      // Lăn/chạy theo bậc đất (TT-TERRAIN-01): đứng trên mặt đất tại tâm.
      if (hazard.grounded) hazard.baseY = groundYAt(hazard.x + hazard.w / 2);
      hazard.y = hazard.baseY - hazard.h;
      if (hazard.x + hazard.w < playerCenter - HAZARD_DESPAWN_MARGIN) {
        hazard.alive = false;
        // Xe chở sách lăn qua mà chưa bị phá: sách vẫn hiện để không kẹt màn (E4a).
        revealCarriedItems(hazard);
        return;
      }
    }

    if (hazard.kind === 'boat') updateBoat(hazard, dt);
    if (hazard.kind === 'log') updateLog(hazard, dt);
    if (hazard.kind === 'whirl') updateWhirl(hazard, player);
    if (hazard.kind === 'gust') updateGust(hazard, dt, player);
    if (hazard.kind === 'patrol') updatePatrol(hazard, dt, playerCenter);
    if (hazard.kind === 'vent') updateVent(hazard, dt);
    if (hazard.kind === 'spinner') updateSpinner(hazard, dt);
    if (hazard.kind === 'drift') updateDrift(hazard, dt, playerCenter);
    if (hazard.kind === 'lurker') updateLurker(hazard, dt, playerCenter);
    if (hazard.kind === 'pounce') updatePounce(hazard, dt, playerCenter);
    updateCallHelp(hazard, dt, playerCenter);
    if (hazard.kind === 'snare') {
      updateSnare(hazard, dt, player);
      updateHazardAnimation(hazard, dt);
      return;
    }

    if (hazard.kind === 'trap' && !hazard.sprung) {
      if (Math.abs(playerCenter - (hazard.x + hazard.w / 2)) <= hazard.triggerDistance) {
        hazard.sprung = true;
        hazard.harmful = true;
        playSfx('trap');
        const message = spriteOf(hazard)?.springMessage;
        if (message) showMessage(message);
      }
    }

    const distance = Math.abs(playerCenter - (hazard.x + hazard.w / 2));

    // Lính gác thấy người chơi thì báo động, đánh thức roller đang chờ
    // (hazard có id = alarmFor) — báo động chỉ kêu một lần mỗi lượt chơi.
    if (hazard.alarmFor && !hazard.alarmed && distance <= hazard.fireRange) {
      hazard.alarmed = true;
      const summoned = state.hazards.find(item => item.id === hazard.alarmFor);
      if (summoned) summoned.active = true;
      const message = spriteOf(hazard)?.alarmMessage;
      if (message) showMessage(message, 2600);
      startAction(hazard, 'alarm');
      playSfx('alarm');
    }

    // Đang diễn hành động thì diễn cho hết (kể cả khi người chơi vừa ra khỏi
    // tầm) để cú ném không bị cắt ngang giữa chừng.
    if (hazard.action) {
      advanceAction(hazard, dt);
    } else if (hazard.projectile && hazard.kind !== 'lurker' && !hazard.converted && distance <= hazard.fireRange && !playerHidden(player)) {
      // Người chơi đang ẩn trong lau sậy (TQP-ENGINE E7) thì không bắn.
      hazard.fireTimer -= dt;
      if (hazard.fireTimer <= 0) {
        startAction(hazard, 'throw');
        advanceAction(hazard, 0);
      }
    }

    updateHazardAnimation(hazard, dt);

    const spec = spriteOf(hazard);
    // Cọc ngầm theo triều (NQ-ENGINE E2): ngoài pha `tideOnly` thì vô hại.
    if (spec?.tideOnly) {
      hazard.submerged = !tideActive(spec.tideOnly);
      hazard.harmful = !hazard.submerged;
      hazard.invisible = hazard.submerged && !spec.anims.submerged;
    }
    // `ignoreDash` (vent): lướt KHÔNG miễn sát thương, chỉ còn nhấp nháy sau khi trúng đòn.
    const immune = spec?.ignoreDash ? player.invulnerable > 0 : playerImmune(player);
    if (hazard.harmful && spec?.contact !== false && !immune && aabb(player, hazard) && !ridingOn(hazard, player)) {
      hurtPlayer((hazard.sprung && spec?.sprungMessage) || spec?.hitMessage || CHAPTER.text.hazardHit, spec?.damage ?? 1);
    }
  });

  // Xác (`corpse`) giữ dying = true mãi nên nằm lại map.
  state.hazards = state.hazards.filter(hazard => hazard.alive || hazard.dying);
  syncRidePlatforms();
}

// Đạn chạm đất có `landAs`: sinh hazard `prop` tại tâm rơi; đủ `maxLanded` vật cùng
// loại thì vật cũ nhất mất trước.
function landProjectile(sprite, centerX) {
  const key = CHAPTER.sprites.projectiles[sprite]?.landAs;
  const spec = CHAPTER.sprites.hazards[key];
  if (!spec) return;
  const landed = state.hazards.filter(hazard => hazard.alive && hazard.sprite === key && hazard.life !== undefined);
  if (spec.maxLanded && landed.length >= spec.maxLanded) landed[0].alive = false;
  const chunk = Math.floor(centerX / CHUNK_W) + 1;
  const hazard = makeHazard('prop', key, chunk, centerX - (chunk - 1) * CHUNK_W, {
    id: `${key}-${state.hazards.length}-${Math.round(centerX)}`, hp: spec.hp ?? 1
  });
  hazard.life = spec.life ?? 8;
  state.hazards.push(hazard);
}

// Đạn vòng cung (E3): bay theo trọng lực riêng, không xét tầm bay. Chạm đất thì
// tan hoặc thành vật nằm lại; rơi vào khe hố thì tan ở đáy màn hình.
function updateLob(projectile, dt) {
  const lob = projectile.lob;
  projectile.x += lob.vx * dt;
  projectile.y += lob.vy * dt + .5 * lob.gravity * dt * dt;
  lob.vy += lob.gravity * dt;
  projectile.age += dt;
  const centerX = projectile.x + projectile.w / 2;
  if (projectile.y > VIEW_BOTTOM) {
    projectile.alive = false;
    return;
  }
  const overHole = state.holes.some(hole => centerX > hole.x && centerX < hole.x + hole.w);
  if (!overHole && projectile.y + projectile.h / 2 >= groundYAt(centerX)) {
    projectile.alive = false;
    landProjectile(projectile.sprite, centerX);
  }
}

// Đạn trúng người chơi: −`damage` máu (mặc định 1). Đạn choáng (NQ-ENGINE E6 —
// `stun` giây, lưới): không có `damage` thì chỉ choáng; có thì trừ máu rồi choáng.
function hitPlayer(projectile) {
  if (shieldBlocks(projectile)) {
    blockWithShield(projectile);
    return;
  }
  const spec = CHAPTER.sprites.projectiles[projectile.sprite];
  const message = spec?.hitMessage || CHAPTER.text.projectileHit;
  if (spec?.stun) {
    if (spec.damage) hurtPlayer(message, spec.damage);
    stunPlayer(message, spec.stun);
    return;
  }
  const before = state.health;
  hurtPlayer(message, spec?.damage ?? 1);
  if (spec?.pull && state.health < before && state.health > 0) startPull(projectile, spec.pull);
}

// Lao móc (LH-ENGINE E1 — `projectiles[…].pull { dist, time }`): kéo người chơi
// `dist` px trong `time` giây về phía người ném (không có thì ngược hướng bay), dừng
// cách người ném 8 px; player.js limitPull kẹp ở mép hố. Không kéo lúc cưỡi/trên thuyền.
const PULL_STOP_GAP = 8;
function startPull(projectile, pull) {
  const p = state.player;
  if (p.mounted || p.platform?.attached?.kind === 'boat') return;
  const owner = projectile.owner;
  const center = p.x + p.w / 2;
  const flight = Math.sign(projectile.lob ? projectile.lob.vx : projectile.vx) || 1;
  const dir = owner ? Math.sign(owner.x + owner.w / 2 - center) || -flight : -flight;
  const stopX = owner
    ? (dir > 0 ? owner.x - PULL_STOP_GAP : owner.x + owner.w + PULL_STOP_GAP)
    : dir * Infinity;
  p.pull = { dir, speed: pull.dist / pull.time, left: pull.dist, stopX };
}

// Khiên (DBL-ENGINE E1 — `p.shield`, nhặt ở level-flow.js): đỡ được khi đứng đất,
// gần đứng yên, không đánh/lướt/choáng/cưỡi và mặt quay về phía đạn bay tới.
const SHIELD_MAX_SPEED = 20;
function shieldBlocks(projectile) {
  const p = state.player;
  if (!p.shield || !p.grounded || p.dashing || p.attackCooldown > 0 || p.stun > 0 || p.mounted) return false;
  if (Math.abs(p.vx) > SHIELD_MAX_SPEED) return false;
  const dir = Math.sign(projectile.lob ? projectile.lob.vx : projectile.vx);
  return dir === 0 || p.facing === -dir;
}

function blockWithShield(projectile) {
  const p = state.player;
  p.shieldFlash = .2;
  playSfx('block');
  const fx = CHAPTER.shield?.fx;
  if (fx) state.impacts.push({ ...fx, age: 0, x: p.x + p.w / 2 + p.facing * (p.w / 2 + 4), footY: p.y + p.h * .7 });
  CHAPTER.hooks?.onShieldBlock?.(projectile);
  const owner = projectile.owner;
  const convert = owner && spriteOf(owner)?.convert;
  if (!convert || !owner.alive || owner.converted) return;
  owner.blocked = (owner.blocked || 0) + 1;
  if (owner.blocked >= convert.blocks) convertThrower(owner);
}

// Thrower chịu phục: ngừng ném, vô hại; chương làm phần còn lại (đi theo, cờ lau...).
function convertThrower(hazard) {
  hazard.converted = true;
  hazard.harmful = false;
  hazard.action = null;
  playSfx('reward');
  const message = spriteOf(hazard).convertMessage;
  if (message) showMessage(message);
  CHAPTER.hooks?.onConvert?.(hazard);
}

export function updateProjectiles(dt) {
  const player = state.player;
  state.projectiles.forEach(projectile => {
    if (!projectile.alive) return;
    if (projectile.lob) {
      updateLob(projectile, dt);
      if (projectile.alive && !playerImmune(player) && aabb(player, projectile)) {
        projectile.alive = false;
        hitPlayer(projectile);
      }
      return;
    }
    // Đạn nhắm (E2) bay theo vector (vx, vy); đạn ngang vx = ±1, vy = 0.
    const speed = CHAPTER.sprites.projectiles[projectile.sprite]?.speed ?? PROJECTILE_SPEED;
    projectile.x += projectile.vx * speed * dt;
    projectile.y += projectile.vy * speed * dt;
    projectile.traveled += speed * dt;
    projectile.age += dt;
    if (projectile.traveled >= PROJECTILE_MAX_RANGE
      || Math.abs(projectile.x - state.cameraX) > VIEW_W + HAZARD_DESPAWN_MARGIN
      || projectile.y + projectile.h < 0 || projectile.y > VIEW_BOTTOM) {
      projectile.alive = false;
      return;
    }
    // Đập vào sườn bậc đất (TT-TERRAIN-01) thì tan. Trên khe hố/sông không có
    // đất (đạn của thuyền bắn từ dưới mặt nước lên — LND-ENGINE E2).
    const centerX = projectile.x + projectile.w / 2;
    const overHole = state.holes.some(hole => centerX > hole.x && centerX < hole.x + hole.w);
    if (!overHole && projectile.y + projectile.h / 2 > groundYAt(centerX)) {
      projectile.alive = false;
      return;
    }
    // Đang dash thì đạn bay xuyên qua (không tan, không trừ máu).
    if (!playerImmune(player) && aabb(player, projectile)) {
      projectile.alive = false;
      hitPlayer(projectile);
    }
  });
  state.projectiles = state.projectiles.filter(projectile => projectile.alive);
}
