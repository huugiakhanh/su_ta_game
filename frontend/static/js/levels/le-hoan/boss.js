// Trận màn 3 "Phá Tống" (LH-L3, docs/SUTA_LH_TASK_L3_01.md §2, §3, §5):
//   GĐ 0 — Bạch Đằng, nước ròng: vác cọc cắm 6 mốc trên bãi (cần ≥ 3).
//   GĐ 1 — nước lớn: 3 chiến thuyền Tống lần lượt đuổi bắn; dụ mũi thuyền đi qua cọc ngầm
//          -> mắc cọc, chìm. Chìm đủ 3 -> câu §5.2-1 -> sang Chi Lăng.
//   GĐ 2 — Chi Lăng: Hầu Nhân Bảo cưỡi ngựa đuổi, chém sóng xung kích, gạt mọi đòn.
//   GĐ 3 — tâm Bảo vào giữa hẻm -> mưa tên -> ngã ngựa, choáng 4 s: Liên hoàn đao. Đứng
//          dậy, lên ngựa, về đồng trống chờ; lặp lại tới khi hết máu.
//   Hết máu -> ngã hẳn -> Lê Hoàn + cờ Đại Cồ Việt -> câu §5.2-2, -3 -> panel kết chương.
// Gắn vào engine qua LEVEL.update, LEVEL.cutscene, CHAPTER.enemyKinds, CHAPTER.hooks.

import { state } from '../../engine/state.js';
import { clearInput } from '../../engine/input.js';
import { ui, showMessage, tickMessage, updateHud, setSpriteImage } from '../../engine/ui.js';
import { aabb, makeHazard, makeProjectile } from '../../engine/geometry.js';
import { setAnim, tickAnim, getAnimMeta, hitTime, animLength } from '../../engine/animation.js';
import { VIEW_W, GROUND_Y, HEAL_PICKUP } from '../../engine/config.js';
import { openStory } from '../../engine/dialogue.js';
import { playSfx, stopMusic } from '../../engine/audio.js';
import { hurtPlayer, playerImmune } from '../../engine/damage.js';
import { releaseBurden } from '../../engine/player.js';
import { makeEnemy } from '../../engine/entities.js';
import { updateEnemies } from '../../engine/enemies.js';
import { shakeCamera } from '../../engine/level-flow.js';
import { forceTide } from '../../engine/tide.js';
import { endGame } from '../../engine/end-game.js';
import {
  STAKE_FIELD, PLAYER_BOAT, WATER_SURFACE, WARSHIP, CROSSING, CHI_LANG, GORGE, RAIN, HORSE, BLADE_WAVE, BOSS, LH_CUTSCENE as CUT, BOSS_TEXT
} from './config.js';
import { STORY_LH_BACH_DANG, STORY_LH_VICTORY } from './dialogue-data.js';
import { frozen, stopSkills } from './skills.js';

const centerOf = body => body.x + body.w / 2;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

function animSeconds(id, name) {
  const meta = getAnimMeta(id, name);
  return meta ? animLength(meta) : 0;
}

function hitSeconds(id, name) {
  const meta = getAnimMeta(id, name);
  return meta ? hitTime(meta) : 0;
}

// ---- Hiệu ứng chỉ vẽ (render-extras.js) ----
function addFx(id, anim, x, footY) {
  state.battle.fxs.push({ id, anim, x, footY, time: 0, length: animSeconds(id, anim) || .5 });
}

function updateFxs(dt) {
  const battle = state.battle;
  battle.fxs.forEach(fx => { fx.time += dt; });
  battle.fxs = battle.fxs.filter(fx => fx.time < fx.length);
  if (battle.rain) {
    battle.rain.time += dt;
    if (battle.rain.time >= RAIN.time) battle.rain = null;
  }
  // Ngựa mờ đi xong thì bỏ; hiện ra xong thì giữ tới lúc Bảo lên ngựa (mount).
  if (battle.ghost) {
    battle.ghost.time += dt;
    if (battle.ghost.time >= HORSE.fade && !battle.ghost.show) battle.ghost = null;
  }
}

// ---- Bình máu: 6 thời điểm cố định (3 thuyền chìm, 3 lần phục kích đầu); số thời điểm
// đầu có bình = số bao lương thảo màn 2 ----
function dropHeal(x) {
  state.pickups.push({
    x: x - HEAL_PICKUP.w / 2, y: GROUND_Y - 60, w: HEAL_PICKUP.w, h: HEAL_PICKUP.h, vy: 0, life: Infinity
  });
}

function dropRiceHeal(moment, x) {
  if (moment < state.battle.rice) dropHeal(x);
}

// ---- GĐ 0: cắm cọc ----
function updateStakePhase() {
  const battle = state.battle;
  const tide = state.tide;
  state.midAlt = tide.level;
  if (tide.phase !== battle.tidePhase) {
    battle.tidePhase = tide.phase;
    if (tide.phase === 'rising') {
      battle.tides += 1;
      showMessage(BOSS_TEXT.tideRising, 2400);
      if (battle.tides >= STAKE_FIELD.tides && state.stakesPlanted >= STAKE_FIELD.required) startShipPhase();
    } else if (tide.phase === 'falling' && state.stakesPlanted < STAKE_FIELD.required) {
      showMessage(BOSS_TEXT.needStakes, 2600);
    }
  }
  if (battle.phase === 0 && state.stakesPlanted >= state.stakeSpots.length) startShipPhase();
}

// Thuyền nhỏ mắc cạn lúc nước ròng: nhấc lên nằm trên mặt bãi cho thấy (nổi ở `float` thì
// lớp bùn che hết), không chèo được; bục chỉ đứng được từ lúc báo triều lên (nước ròng
// đứng trên thuyền thì ←/→ thành chèo, không đi bộ được).
function beachBoat() {
  const { boat } = state.battle;
  const { phase, time, level } = state.tide;
  const afloat = phase === 'high' || phase === 'falling';
  const lift = afloat ? 0 : phase === 'low' ? Math.min(1, time / .3) : 1 - level;
  boat.floatBase = GROUND_Y + PLAYER_BOAT.float - PLAYER_BOAT.beach * lift;
  boat.active = phase !== 'low';
  if (afloat) {
    boat.beachX = boat.x;
    // Thuyền bỏ trống thì trôi về gần bờ để người chơi với tới được.
    const home = PLAYER_BOAT.x - centerOf(boat);
    const alone = Math.abs(centerOf(state.player) - centerOf(boat)) > PLAYER_BOAT.alone;
    if (alone && Math.abs(home) > 4) boat.drive = Math.sign(home);
    return;
  }
  boat.beachX ??= boat.x;
  boat.x = boat.beachX;
  boat.vx = 0;
  const deck = state.platforms.find(platform => platform.attached === boat);
  if (deck) Object.assign(deck, { x: boat.x + (boat.w - deck.w) / 2, dx: 0 });
}

// ---- GĐ 1: đoàn chiến thuyền ----
// Triều ép lớn: bãi còn lộ `warn` giây cho người chơi kịp lên bờ / xuống thuyền.
function startShipPhase() {
  const battle = state.battle;
  battle.phase = 1;
  releaseBurden();
  state.hazards = state.hazards.filter(hazard => hazard !== battle.pile);
  forceTide('high');
  showMessage(BOSS_TEXT.tideRising, 2400);
}

// Nước đã ngập bãi: cọc đã cắm thành cọc ngầm, thuyền Tống bắt đầu vào.
function floodStakes() {
  const battle = state.battle;
  battle.flooded = true;
  battle.stakes = state.stakeSpots.filter(spot => spot.planted).map(spot => ({ x: spot.x, broken: false }));
  state.stakeSpots = [];
  battle.shipTimer = WARSHIP.first;
  showMessage(BOSS_TEXT.ships, 3600);
}

// `ship.x` = pivot (tâm thân), mũi quay trái ở x − WARSHIP.bow. Hình là hazard `prop`
// nổi nên engine vẽ trước lớp nước.
function spawnShip() {
  const body = {
    ...makeHazard('prop', 'warship', 1, WARSHIP.spawnX, { groundY: GROUND_Y, floatY: WATER_SURFACE + WARSHIP.sink }),
    facing: -1
  };
  const ship = { body, x: WARSHIP.spawnX, mode: 'sail', time: 0, shootTimer: WARSHIP.firstShot, shot: null, pose: null, aim: null };
  state.hazards.push(body);
  state.battle.ship = ship;
  placeShip(ship);
}

const muzzleOf = ship => ({
  x: ship.x - WARSHIP.muzzle.dx, y: GROUND_Y + WATER_SURFACE + WARSHIP.sink - WARSHIP.muzzle.up
});

// Chèo tới khi cách người chơi `keep`; người chơi áp sát thì lùi. Mũi đi qua cọc ngầm
// chưa gãy -> mắc cọc.
function sailShip(ship, dt) {
  const target = Math.min(WARSHIP.maxX, centerOf(state.player) + WARSHIP.keep);
  const before = ship.x - WARSHIP.bow;
  ship.x += clamp(target - ship.x, -WARSHIP.speed * dt, WARSHIP.speed * dt);
  const bow = ship.x - WARSHIP.bow;
  const stake = state.battle.stakes.find(item => !item.broken && before > item.x && bow <= item.x);
  if (stake) impaleShip(ship, stake);
}

function impaleShip(ship, stake) {
  const battle = state.battle;
  stake.broken = true;
  Object.assign(ship, { x: stake.x + WARSHIP.bow, mode: 'impale', time: 0, aim: null, shot: null, pose: null });
  battle.impaled += 1;
  addFx('FX_NQ_WOOD_SPLINTER', 'burst', stake.x, GROUND_Y + WATER_SURFACE + 8);
  addFx('FX_NQ_SPLASH', 'burst', stake.x + 14, GROUND_Y + WATER_SURFACE + 4);
  playSfx('woodBreak');
  shakeCamera(.3, 3);
  showMessage(BOSS_TEXT.impaled(battle.impaled), 2400);
}

// Vạch báo `warn` giây (bám người chơi) -> tên rời cung đúng ô hit của `shoot`.
function shootFromShip(ship, dt) {
  const shot = ship.shot;
  if (!shot) {
    if (ship.x > WARSHIP.shootFrom) return;
    ship.shootTimer -= dt;
    if (ship.shootTimer <= 0) ship.shot = { time: 0, fired: false };
    return;
  }
  shot.time += dt;
  const drawAt = WARSHIP.warn - hitSeconds(WARSHIP.id, 'shoot');
  ship.pose = shot.time >= drawAt ? { name: 'shoot', time: shot.time - drawAt } : null;
  ship.aim = shot.fired ? null : muzzleOf(ship);
  if (!shot.fired && shot.time >= WARSHIP.warn) {
    shot.fired = true;
    const p = state.player;
    const from = ship.aim;
    ship.aim = null;
    state.projectiles.push(makeProjectile('fireArrow', from.x, from.y, -1, { x: centerOf(p), y: p.y + p.h / 2 }));
    playSfx('throw');
  }
  const total = drawAt + animSeconds(WARSHIP.id, 'shoot');
  if (shot.time >= total) Object.assign(ship, { shot: null, pose: null, shootTimer: WARSHIP.shootInterval - total });
}

function updateShip(dt) {
  const battle = state.battle;
  const ship = battle.ship;
  if (!ship) {
    battle.shipTimer -= dt;
    if (battle.shipTimer <= 0) spawnShip();
    return;
  }
  if (ship.mode === 'sail') {
    if (!frozen()) {
      ship.time += dt;
      shootFromShip(ship, dt);
      sailShip(ship, dt);
    }
    placeShip(ship);
    return;
  }
  ship.time += dt;
  if (ship.mode === 'impale' && ship.time >= animSeconds(WARSHIP.id, 'impale')) {
    Object.assign(ship, { mode: 'sink', time: 0 });
    addFx('FX_NQ_SPLASH', 'burst', ship.x - 20, GROUND_Y + WATER_SURFACE + 4);
    addFx('FX_NQ_SPLASH', 'burst', ship.x + 24, GROUND_Y + WATER_SURFACE + 4);
    playSfx('splash');
  } else if (ship.mode === 'sink' && ship.time >= animSeconds(WARSHIP.id, 'sink')) {
    state.hazards = state.hazards.filter(hazard => hazard !== ship.body);
    battle.ship = null;
    dropRiceHeal(battle.sunk, 28 + battle.sunk * 22);
    battle.sunk += 1;
    battle.shipTimer = WARSHIP.next;
    if (battle.sunk >= WARSHIP.count) startCrossing();
    return;
  }
  placeShip(ship);
}

// Engine đặt `idle` cho hazard prop mỗi frame trước LEVEL.update -> ghi đè ở đây.
function placeShip(ship) {
  const { body } = ship;
  const still = ship.mode === 'sail' ? ship.pose || { name: 'move', time: ship.time } : { name: ship.mode, time: ship.time };
  body.x = ship.x - body.w / 2;
  setAnim(body, still.name);
  body.anim.time = still.time;
}

// Thuyền nhỏ không chèo vào thân chiến thuyền.
function clampBoat() {
  const { boat, ship } = state.battle;
  if (!ship) return;
  const limit = ship.x - WARSHIP.bow - boat.w - 6;
  if (boat.x <= limit) return;
  boat.x = limit;
  boat.vx = Math.min(0, boat.vx || 0);
}

// ---- Chuyển trận địa (cutscene): giữ -> câu §5.2-1 -> tối -> Chi Lăng -> sáng ----
function stopPlayer() {
  Object.assign(state.player, {
    dashing: false, dashTimer: 0, attackCooldown: 0, attacking: false, hurtTimer: 0, invulnerable: 0, vx: 0, stun: 0, pull: null
  });
  clearInput();
}

function startCrossing() {
  state.projectiles = [];
  stopPlayer();
  stopSkills();
  state.cutscene = { step: 'crossHold', time: 0, fade: 0 };
}

// Dời mọi thứ sang Chi Lăng. Bình máu chưa nhặt trên bờ được mang theo.
function enterChiLang() {
  const battle = state.battle;
  const p = state.player;
  Object.assign(battle, { phase: 2, ship: null, stakes: [], fxs: [], boss: makeBao() });
  Object.assign(state, {
    stakeSpots: [], hazards: [], platforms: [], projectiles: [], enemies: [battle.boss],
    tide: null, midAlt: 0, arenaBounds: CHI_LANG
  });
  releaseBurden();
  Object.assign(p, {
    x: GORGE.playerX - p.w / 2, y: GROUND_Y - p.h, vx: 0, vy: 0, facing: 1, grounded: true, platform: null, safeSpot: null
  });
  state.cameraX = clamp(centerOf(p) - VIEW_W / 2, CHI_LANG.x0, CHI_LANG.x1 - VIEW_W);
  state.pickups.forEach((pickup, index) => { pickup.x = GORGE.healX + 24 * (index + 1) - pickup.w / 2; });
  // 1 bình luôn có, để vào màn bằng URL (0 bao lương thảo) vẫn qua được.
  dropHeal(GORGE.healX);
}

// ---- Hầu Nhân Bảo (enemy kind `bao`) ----
function makeBao() {
  return {
    ...makeEnemy(HORSE.enterX - HORSE.w / 2, HORSE.w, HORSE.h, BOSS.hp, true),
    y: GROUND_Y - HORSE.h, art: 'baoHorse', kind: 'bao', facing: -1, noBar: true,
    mode: 'gallop', modeTime: 0, hit: false, rest: HORSE.firstRest, parryTime: 0, hurtTime: 0
  };
}

function setMode(boss, mode) {
  Object.assign(boss, { mode, modeTime: 0, hit: false });
}

// `turn` (LH_ART_03): ô 1 đã là ảnh gương của ô cuối -> lật `facing` lúc BẮT ĐẦU quay.
function turnAround(boss, mode = 'turn') {
  boss.facing = -boss.facing;
  setMode(boss, mode);
}

const CHASE_MODES = ['gallop', 'turn', 'slash'];
const inAmbush = x => x >= GORGE.ambush.x0 && x <= GORGE.ambush.x1;

function gallop(boss, dt) {
  const pc = centerOf(state.player);
  const center = centerOf(boss);
  const margin = boss.w / 2 + HORSE.edge;
  // Người chơi ngoài đồng trống thì Bảo không vào hẻm.
  const min = pc < GORGE.x1 ? CHI_LANG.x0 + margin : GORGE.x1 + margin;
  const max = CHI_LANG.x1 - margin;
  const ahead = (pc - center) * boss.facing;
  boss.rest = Math.max(0, boss.rest - dt);
  if (ahead <= -HORSE.overshoot || (boss.facing < 0 ? center <= min : center >= max)) {
    turnAround(boss);
    return;
  }
  if (boss.rest <= 0 && ahead >= HORSE.slashMin && ahead <= HORSE.slashRange) {
    setMode(boss, 'slash');
    return;
  }
  boss.x += boss.facing * HORSE.speed * dt;
}

function slash(boss) {
  if (!boss.hit && boss.modeTime >= hitSeconds(HORSE.id, 'slash')) {
    boss.hit = true;
    state.battle.waves.push({ x: centerOf(boss) + boss.facing * BLADE_WAVE.from, dir: boss.facing, traveled: 0, age: 0 });
    playSfx('bladeSwing');
  }
  if (boss.modeTime < animSeconds(HORSE.id, 'slash')) return;
  boss.rest = HORSE.rest;
  setMode(boss, 'gallop');
}

function updateWaves(dt) {
  const battle = state.battle;
  const p = state.player;
  battle.waves.forEach(wave => {
    wave.age += dt;
    wave.x += wave.dir * BLADE_WAVE.speed * dt;
    wave.traveled += BLADE_WAVE.speed * dt;
    const box = { x: wave.x - BLADE_WAVE.w / 2, y: GROUND_Y - BLADE_WAVE.h, w: BLADE_WAVE.w, h: BLADE_WAVE.h };
    if (playerImmune(p) || !aabb(p, box)) return;
    wave.traveled = Infinity;
    hurtPlayer(BOSS_TEXT.waveHit);
  });
  battle.waves = battle.waves.filter(wave => wave.traveled < BLADE_WAVE.range);
}

// Tâm Bảo vào giữa hẻm: phục binh bắn tên (không trúng người chơi), ngựa hoảng.
function startAmbush(boss) {
  const battle = state.battle;
  battle.ambushes += 1;
  battle.rain = { time: 0 };
  battle.waves = [];
  setMode(boss, 'panic');
  playSfx('horseFall');
  shakeCamera(.4, 3);
  showMessage(BOSS_TEXT.ambush, 3200);
}

// Ngựa mờ đi / hiện ra quanh lúc ngã và lên ngựa (không có sprite ngựa không người cưỡi).
function showGhost(boss, anim, frameTime, show) {
  state.battle.ghost = { anim, frameTime, show, x: centerOf(boss), facing: boss.facing, time: 0 };
}

// Bảo rơi đúng chỗ chân người ở ô cuối `panic` (ô 1 `fall` trùng hình).
function dismount(boss) {
  const battle = state.battle;
  showGhost(boss, 'panic', animSeconds(HORSE.id, 'panic'), false);
  const footX = centerOf(boss) - boss.facing * HORSE.fallDx;
  Object.assign(boss, { art: 'bao', w: BOSS.w, h: BOSS.h, x: footX - BOSS.w / 2, y: GROUND_Y - BOSS.h });
  setMode(boss, 'fall');
  battle.phase = 3;
  battle.combo = 0;
  dropRiceHeal(WARSHIP.count - 1 + battle.ambushes, footX + 44);
}

function mount(boss) {
  const battle = state.battle;
  Object.assign(boss, {
    art: 'baoHorse', w: HORSE.w, h: HORSE.h, x: centerOf(boss) - HORSE.w / 2, y: GROUND_Y - HORSE.h, rest: HORSE.firstRest
  });
  battle.ghost = null;
  battle.phase = 2;
  // Về đồng trống ở bên phải.
  if (boss.facing < 0) turnAround(boss, 'retreatTurn');
  else setMode(boss, 'retreat');
  playSfx('horse');
  showMessage(BOSS_TEXT.remount, 3000);
}

function updateFoot(boss) {
  const battle = state.battle;
  if (boss.mode === 'fall') {
    if (boss.modeTime >= animSeconds(BOSS.id, 'fall')) setMode(boss, 'stunned');
  } else if (boss.mode === 'stunned') {
    if (boss.modeTime < BOSS.stun) return;
    battle.combo = 0;
    setMode(boss, 'rise');
  } else if (boss.mode === 'rise') {
    const standing = boss.modeTime - animSeconds(BOSS.id, 'rise');
    if (standing >= 0 && !battle.ghost) showGhost(boss, 'gallop', 0, true);
    if (standing >= HORSE.fade) mount(boss);
  }
}

function updateHorse(boss, dt) {
  if (CHASE_MODES.includes(boss.mode) && inAmbush(centerOf(boss))) startAmbush(boss);
  const turned = boss.modeTime >= animSeconds(HORSE.id, 'turn');
  switch (boss.mode) {
    case 'gallop': gallop(boss, dt); break;
    case 'slash': slash(boss); break;
    case 'turn': if (turned) setMode(boss, 'gallop'); break;
    case 'panic': if (boss.modeTime >= animSeconds(HORSE.id, 'panic')) dismount(boss); break;
    case 'retreatTurn': if (turned) setMode(boss, 'retreat'); break;
    case 'retreat':
      boss.x += HORSE.speed * dt;
      if (centerOf(boss) >= HORSE.waitX) turnAround(boss, 'waitTurn');
      break;
    case 'waitTurn': if (turned) setMode(boss, 'wait'); break;
    case 'wait':
      if (Math.abs(centerOf(state.player) - centerOf(boss)) <= HORSE.engage) setMode(boss, 'gallop');
      break;
  }
}

const HORSE_ANIMS = { retreat: 'gallop', wait: 'gallop', retreatTurn: 'turn', waitTurn: 'turn' };
// Animation vẽ theo đồng hồ của `mode` (một lượt, giữ ô cuối).
const ONE_SHOT = ['turn', 'slash', 'panic', 'fall', 'rise', 'defeat'];

function bossAnim(boss) {
  if (boss.art === 'bao') return boss.mode === 'stunned' && boss.hurtTime > 0 ? 'hurt' : boss.mode;
  if (boss.parryTime > 0 && boss.mode !== 'panic') return 'parry';
  return HORSE_ANIMS[boss.mode] || boss.mode;
}

function updateBao(boss, dt) {
  const still = frozen() && freezable() === 'ready';
  boss.parryTime = Math.max(0, boss.parryTime - dt);
  boss.hurtTime = Math.max(0, boss.hurtTime - dt);
  if (!still) {
    boss.modeTime += dt;
    if (boss.alive && boss.art === 'bao') updateFoot(boss);
    else if (boss.alive) updateHorse(boss, dt);
  }
  const next = bossAnim(boss);
  if (boss.anim.name !== next) {
    setAnim(boss, next);
    boss.anim.time = 0;
  }
  if (!still || next === 'parry') tickAnim(boss, dt);
  if (ONE_SHOT.includes(next)) boss.anim.time = boss.modeTime;
  // Đứng chờ: giữ ô 1 của `gallop` (trùng ô cuối `turn`).
  if (boss.mode === 'wait' && next === 'gallop') boss.anim.time = 0;
}

// Trên ngựa gạt mọi đòn (Q3); ngã ngựa chỉ trúng đòn lúc choáng.
function blockStrike(boss) {
  const battle = state.battle;
  if (!boss.alive) return true;
  if (boss.art === 'bao') return boss.mode !== 'stunned';
  if (boss.mode === 'panic') return true;
  const p = state.player;
  const side = Math.sign(centerOf(p) - centerOf(boss)) || boss.facing;
  boss.parryTime = animSeconds(HORSE.id, 'parry');
  addFx('FX_BT_ARMOR_SPARK', 'impact', centerOf(boss) + side * boss.w / 2, p.y + 22);
  playSfx('armorClank');
  if (battle.hintTimer <= 0) {
    battle.hintTimer = BOSS.hintInterval;
    showMessage(BOSS_TEXT.parry, 2400);
  }
  return true;
}

// Sát thương Liên hoàn đao tính ở skills.js attackDamage (theo `battle.combo`).
function onStruck(boss) {
  const battle = state.battle;
  battle.combo += 1;
  boss.hurtTime = animSeconds(BOSS.id, 'hurt');
  shakeCamera(.12, 2);
  if (battle.combo > 1) showMessage(BOSS_TEXT.combo(battle.combo), 1000);
  if (boss.hp <= 0) defeatBoss(boss);
}

// Ngựa đang đuổi húc trúng: −1 máu + đẩy lùi theo hướng ngựa chạy (lướt xuyên thì miễn —
// engine playerImmune). Đẩy bằng `p.pull` của engine nên khoá phím trong lúc văng.
function onContact(boss, p) {
  if (!CHASE_MODES.includes(boss.mode) || frozen()) return;
  hurtPlayer(BOSS_TEXT.horseHit);
  if (state.won) return;
  p.pull = { dir: boss.facing, speed: HORSE.push.speed, left: HORSE.push.dist, stopX: boss.facing * Infinity };
}

export const ENEMY_KINDS = {
  bao: {
    update: updateBao,
    blockStrike,
    onStruck,
    onContact,
    debugLabel: (enemy, label) => `${label} ${enemy.mode} hp ${enemy.hp}`
  }
};

// Kỹ năng K dùng được không (skills.js castTamLy): 'ready' | 'stunned' | 'none'.
function freezable() {
  const { ship, boss } = state.battle;
  if (ship?.mode === 'sail') return 'ready';
  if (!boss?.alive) return 'none';
  return boss.art === 'baoHorse' && boss.mode !== 'panic' ? 'ready' : 'stunned';
}

// ---- Tiến trình trận (LEVEL.update) ----
function startBattle() {
  const battle = state.battle;
  battle.started = true;
  battle.freezable = freezable;
  if (battle.test === 'ships') startShipPhase();
  else if (battle.test === 'chilang') {
    enterChiLang();
    showMessage(BOSS_TEXT.lure, 3600);
  } else showMessage(BOSS_TEXT.stakes, 3600);
}

export function updateBattle(dt) {
  const battle = state.battle;
  if (!battle.started) startBattle();
  battle.hintTimer = Math.max(0, battle.hintTimer - dt);
  updateFxs(dt);
  if (battle.phase < 2) beachBoat();
  if (battle.phase === 0) updateStakePhase();
  else if (battle.phase === 1) {
    state.midAlt = state.tide.level;
    if (!battle.flooded && state.tide.phase === 'high') floodStakes();
    if (battle.flooded) updateShip(dt);
    clampBoat();
  } else if (!state.cutscene) updateWaves(dt);
}

// Ô boss góc trên-phải (CHAPTER.hooks.updateHud): chân dung Bảo chỉ hiện ở Chi Lăng.
export function updateBossHud() {
  const battle = state.battle;
  ui.bossHud.hidden = !battle || Boolean(state.cutscene);
  if (ui.bossHud.hidden) return;
  ui.bossPips.forEach(pip => { pip.hidden = true; });
  let portrait = ui.bossHud.querySelector('.boss-hud__portrait');
  if (!portrait) {
    portrait = document.createElement('img');
    portrait.className = 'boss-hud__portrait';
    portrait.alt = '';
    ui.bossHud.prepend(portrait);
  }
  portrait.hidden = battle.phase < 2;
  if (!portrait.hidden && !portrait.src) setSpriteImage(portrait, 'PORTRAIT_HAU_NHAN_BAO');
  if (battle.phase === 0) ui.bossLabel.textContent = `Cọc chặn cửa sông ${state.stakesPlanted}/${STAKE_FIELD.spots.length}`;
  else if (battle.phase === 1) ui.bossLabel.textContent = `Chiến thuyền Tống ${battle.impaled}/${WARSHIP.count}`;
  else ui.bossLabel.textContent = `Hầu Nhân Bảo ${Math.max(0, battle.boss.hp)}/${BOSS.hp}`;
}

// ---- Hết máu -> cutscene kết chương ----
function defeatBoss(boss) {
  const battle = state.battle;
  playSfx('bossDefeat');
  stopMusic();
  state.score += BOSS.defeatScore;
  Object.assign(boss, { alive: false, dying: true, hitTimer: 0, hurtTime: 0 });
  setMode(boss, 'defeat');
  battle.waves = [];
  stopPlayer();
  stopSkills();
  shakeCamera(.5, 3);
  state.cutscene = { step: 'fall', time: 0, fade: 0 };
}

function cutsceneStep(step) {
  Object.assign(state.cutscene, { step, time: 0 });
}

// Lê Hoàn đi vào từ phía không có Bảo nằm, đứng cạnh người chơi, cờ ở giữa.
function enterKing() {
  const battle = state.battle;
  const pc = centerOf(state.player);
  const side = centerOf(battle.boss) >= pc ? -1 : 1;
  battle.king = {
    x: side < 0 ? state.cameraX - 24 : state.cameraX + VIEW_W + 24,
    targetX: pc + side * CUT.kingDx, facing: -side, anim: 'walk', time: 0
  };
  battle.flagX = pc + side * CUT.flagDx;
}

function updateFinale(cut, dt) {
  const battle = state.battle;
  const { king, flag } = battle;
  if (king) king.time += dt;
  if (flag) {
    flag.time += dt;
    if (flag.time >= animSeconds(CUT.flag, 'raise')) flag.anim = 'wave';
  }
  if (cut.step === 'fall' && cut.time >= animSeconds(BOSS.id, 'defeat') + CUT.fallHold) {
    enterKing();
    cutsceneStep('enter');
  } else if (cut.step === 'enter') {
    const left = king.targetX - king.x;
    king.x += clamp(left, -CUT.walk * dt, CUT.walk * dt);
    if (Math.abs(left) > CUT.walk * dt) return;
    Object.assign(king, { anim: 'victory', time: 0 });
    battle.flag = { x: battle.flagX, anim: 'raise', time: 0 };
    playSfx('reward');
    cutsceneStep('flag');
  } else if (cut.step === 'flag' && cut.time >= animSeconds(CUT.flag, 'raise') + CUT.hold) {
    cutsceneStep('story');
    openStory(STORY_LH_VICTORY, () => cutsceneStep('end'));
  } else if (cut.step === 'end') {
    state.cutscene = null;
    endGame(true);
  }
}

const CROSS_STEPS = ['crossHold', 'crossStory', 'fadeOut', 'fadeIn'];

function updateCrossing(cut) {
  if (cut.step === 'crossHold' && cut.time >= CROSSING.hold) {
    cutsceneStep('crossStory');
    openStory(STORY_LH_BACH_DANG, () => cutsceneStep('fadeOut'));
  } else if (cut.step === 'fadeOut') {
    cut.fade = Math.min(1, cut.time / CROSSING.fade);
    if (cut.time < CROSSING.fade) return;
    enterChiLang();
    cutsceneStep('fadeIn');
  } else if (cut.step === 'fadeIn') {
    cut.fade = Math.max(0, 1 - cut.time / CROSSING.fade);
    if (cut.time < CROSSING.fade) return;
    state.cutscene = null;
    playSfx('horse');
    showMessage(BOSS_TEXT.lure, 3600);
  }
}

export function updateCutscene(dt) {
  const cut = state.cutscene;
  const p = state.player;
  const crossing = CROSS_STEPS.includes(cut.step);
  cut.time += dt;
  tickMessage(dt);
  updateFxs(dt);
  if (crossing) updateCrossing(cut);
  else {
    updateEnemies(dt);
    updateFinale(cut, dt);
    if (state.won) return;
  }
  // Cutscene không chạy vật lý: đang ở trên không thì hạ xuống đất (hoặc boong thuyền).
  if (!p.grounded) {
    const floor = p.platform ? p.platform.y : GROUND_Y;
    p.y = Math.min(p.y + 200 * dt, floor - p.h);
    p.grounded = p.y >= floor - p.h;
  }
  setAnim(p, p.grounded && !crossing ? 'victory' : 'idle');
  tickAnim(p, dt);
  updateHud();
}
