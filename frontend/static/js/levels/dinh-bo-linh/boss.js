// Trận màn 3 "Phá thành Đỗ Động" (DBL-L3, docs/archive/SUTA_DBL_TASK_L3_01.md §2, §4):
//   GĐ 1 — Thạc trên đài bắn nỏ loạt (vạch báo + 3 tên tới đất), lính khiên giáo canh;
//          ném thùng đuốc vào 2 kho lương.
//   GĐ 2 — lính rút đi chữa cháy; Thạc cưỡi ngựa phi qua lại. Ngựa vấp khi lao qua
//          hào chông (người chơi đứng bên kia hào để dụ) hoặc đâm khiên viện binh (K).
//   GĐ 3 — Thạc đánh bộ: chém quét đại đao, gạt đòn trực diện, chém sau lưng ×2.
//   Hết máu -> khuỵu -> rút chạy -> Đinh Bộ Lĩnh giơ cờ -> 3 câu §5.2 -> panel kết chương.
// Enemy kind riêng: `thac` (Thạc đi bộ/cưỡi ngựa — đổi `art`), `ddGuard`, `granary`.

import { state } from '../../engine/state.js';
import { clearInput } from '../../engine/input.js';
import { ui, showMessage, tickMessage, updateHud } from '../../engine/ui.js';
import { aabb } from '../../engine/geometry.js';
import { setAnim, tickAnim, getAnimMeta, hitTime, animLength } from '../../engine/animation.js';
import { GROUND_Y, HEAL_PICKUP } from '../../engine/config.js';
import { openStory } from '../../engine/dialogue.js';
import { playSfx, stopMusic } from '../../engine/audio.js';
import { hurtPlayer, playerImmune } from '../../engine/damage.js';
import { spawnCarry } from '../../engine/combat.js';
import { shakeCamera } from '../../engine/level-flow.js';
import { endGame } from '../../engine/end-game.js';
import { updateEnemies } from '../../engine/enemies.js';
import {
  ARENA, TRENCH, TORCH_RACK, GRANARY, TOWER, VOLLEY, SHIELD_GUARD, BOSS, HORSE, PHASE2_INTRO, DBL_CUTSCENE as CUT, BOSS_TEXT
} from './config.js';
import { STORY_DBL_VICTORY } from './dialogue-data.js';
import { shieldBoxes, markShieldBlock, stopSkills } from './skills.js';

const centerOf = body => body.x + body.w / 2;
const feetOf = body => body.y + body.h;

function animSeconds(id, name) {
  const meta = getAnimMeta(id, name);
  return meta ? animLength(meta) : 0;
}

function hitSeconds(id, name) {
  const meta = getAnimMeta(id, name);
  return meta ? hitTime(meta) : 0;
}

function showHint(text) {
  const battle = state.battle;
  if (battle.hintTimer > 0) return;
  battle.hintTimer = BOSS.hintInterval;
  showMessage(text, 2400);
}

// Hộp đòn trước mặt `entity` (near/reach tính từ tâm, low/high từ chân).
function strikeBox(entity, facing, box) {
  const center = centerOf(entity);
  const x0 = facing > 0 ? center + box.near : center - box.reach;
  return { x: x0, y: feetOf(entity) - box.high, w: box.reach - box.near, h: box.high - box.low };
}

const sideOfPlayer = entity => Math.sign(centerOf(state.player) - centerOf(entity)) || entity.facing || -1;

// ---- FX chỉ vẽ (render-extras.js): tia lửa gạt đòn, choáng ----
export function addFx(id, anim, x, footY, length = null) {
  state.battle.fxs.push({ id, anim, x, footY, time: 0, length: length ?? (animSeconds(id, anim) || .5) });
}

function updateFxs(dt) {
  const battle = state.battle;
  battle.fxs.forEach(fx => { fx.time += dt; });
  battle.fxs = battle.fxs.filter(fx => fx.time < fx.length);
}

function spark(x, y) {
  addFx('FX_BT_ARMOR_SPARK', 'impact', x, y + 8);
  playSfx('armorClank');
}

// ---- Thùng đuốc (GĐ 1): giá luôn có 1 thùng ----
function torchExists() {
  return state.player.carrying === 'torch'
    || state.thrown.some(item => item.kind === 'torch')
    || state.pickups.some(pickup => pickup.carry === 'torch');
}

function updateTorchRack(dt) {
  const battle = state.battle;
  if (state.player.carrying === 'torch' && !battle.torchHintShown) {
    battle.torchHintShown = true;
    showMessage(BOSS_TEXT.torch, 2400);
  }
  if (battle.phase !== 1 || battle.intro) return;
  if (torchExists()) {
    battle.torchTimer = 0;
    return;
  }
  battle.torchTimer += dt;
  if (battle.torchTimer >= TORCH_RACK.respawn || !battle.torchSpawned) {
    battle.torchSpawned = true;
    battle.torchTimer = 0;
    spawnCarry('torch', TORCH_RACK.x, GROUND_Y - 8);
  }
}

// ---- Kho lương (enemy kind `granary`) ----
function setGranary(granary, name) {
  granary.state = name;
  granary.stateTime = 0;
}

function updateGranary(granary, dt) {
  granary.stateTime += dt;
  // Bén lửa (`ignite` giữ ô cuối) tới khi đủ số thùng; đủ thì `ignite` phát xong sang `burn`.
  if (granary.state === 'ignite' && granary.lit && granary.stateTime >= animSeconds(GRANARY.id, 'ignite')) setGranary(granary, 'burn');
  const previous = granary.anim.name;
  setAnim(granary, granary.state);
  if (previous !== granary.state) granary.anim.time = 0;
  tickAnim(granary, dt);
}

function igniteGranary(granary) {
  const battle = state.battle;
  if (granary.lit || battle.phase !== 1) return;
  granary.hits = (granary.hits || 0) + 1;
  if (granary.state === 'idle') setGranary(granary, 'ignite');
  playSfx('fire');
  if (granary.hits < GRANARY.hits) return;
  granary.lit = true;
  // Thùng cuối trúng khi `ignite` đã giữ ô cuối: chạy lại từ đầu cho thấy lửa bùng.
  if (granary.stateTime >= animSeconds(GRANARY.id, 'ignite')) setGranary(granary, 'burn');
  battle.lit += 1;
  shakeCamera(.2, 2);
  showMessage(BOSS_TEXT.granaryLit(battle.lit), 2200);
  if (battle.lit >= battle.granaries.length) startPhase2Intro();
}

// Thùng đuốc trúng mục tiêu (CHAPTER.hooks.onThrownHit): kho bắt lửa; lính choáng;
// Thạc trên đài/ngựa nuốt đòn. Trả true = đã xử lý (engine không trừ máu).
export function onThrownHit(item, target) {
  if (item.kind !== 'torch') return false;
  if (target.kind === 'granary') {
    igniteGranary(target);
    return true;
  }
  if (target.kind === 'ddGuard') {
    stunGuard(target);
    return true;
  }
  return target.kind === 'thac';
}

// ---- Lính khiên giáo (enemy kind `ddGuard`) ----
function stunGuard(guard) {
  if (!guard.alive) return;
  guard.stun = SHIELD_GUARD.stun;
  guard.action = null;
  playSfx('stun');
}

function guardTarget(guard) {
  const p = state.player;
  const [from, to] = guard.post.leash;
  return Math.max(from, Math.min(to, centerOf(p)));
}

function updateGuard(guard, dt) {
  if (!guard.alive) {
    setAnim(guard, 'death');
    tickAnim(guard, dt);
    if (guard.anim.time >= animSeconds(SHIELD_GUARD.id, 'death') + .6) guard.dying = false;
    return;
  }
  guard.stun = Math.max(0, guard.stun - dt);
  guard.blockedTime = Math.max(0, guard.blockedTime - dt);
  guard.attackCooldown = Math.max(0, guard.attackCooldown - dt);
  guard.walking = false;
  // Rút đi chữa cháy (chuyển GĐ 2): đi ra mép phải rồi biến mất.
  if (guard.leaving) {
    guard.facing = 1;
    guard.x += PHASE2_INTRO.guardRun * dt;
    guard.walking = true;
    if (guard.x > ARENA.width + 30) Object.assign(guard, { alive: false, dying: false });
  } else if (guard.stun <= 0) {
    // Khiên viện binh (kỹ năng K): chạm vào thì khựng.
    const shield = shieldBoxes().find(box => aabb(box, guard));
    if (shield) {
      markShieldBlock(shield);
      stunGuard(guard);
    }
  }
  if (!guard.leaving && guard.stun <= 0) {
    const desired = sideOfPlayer(guard);
    if (desired !== guard.facing && !guard.action) {
      guard.turnTimer += dt;
      if (guard.turnTimer >= SHIELD_GUARD.turnDelay) {
        guard.facing = desired;
        guard.turnTimer = 0;
      }
    } else {
      guard.turnTimer = 0;
    }
    if (guard.action) {
      guard.action.time += dt;
      if (!guard.action.hit && guard.action.time >= hitSeconds(SHIELD_GUARD.id, 'attack_01')) {
        guard.action.hit = true;
        const p = state.player;
        if (!playerImmune(p) && aabb(p, strikeBox(guard, guard.facing, SHIELD_GUARD.spear))) hurtPlayer(BOSS_TEXT.guardHit);
      }
      if (guard.action.time >= animSeconds(SHIELD_GUARD.id, 'attack_01')) {
        guard.action = null;
        guard.attackCooldown = SHIELD_GUARD.attackCooldown;
      }
    } else if (guard.blockedTime <= 0 && guard.hitTimer <= 0 && guard.facing === desired) {
      const p = state.player;
      const gap = Math.abs(centerOf(p) - centerOf(guard)) - (p.w + guard.w) / 2;
      if (gap <= SHIELD_GUARD.attackRange && guard.attackCooldown <= 0) {
        guard.action = { time: 0, hit: false };
        playSfx('spearThrust');
      } else {
        const target = guardTarget(guard);
        if (Math.abs(target - centerOf(guard)) > 4 && gap > 4) {
          guard.x += Math.sign(target - centerOf(guard)) * SHIELD_GUARD.speed * dt;
          guard.walking = true;
        }
      }
    }
  }
  let next = 'idle';
  if (guard.action) next = 'attack_01';
  else if (guard.blockedTime > 0) next = 'blocked';
  else if (guard.hitTimer > 0) next = 'hurt';
  else if (guard.walking) next = 'walk';
  const previous = guard.anim.name;
  setAnim(guard, next);
  if (previous !== next) guard.anim.time = 0;
  tickAnim(guard, dt);
  if (next === 'attack_01') guard.anim.time = guard.action.time;
}

// Đòn chém từ phía lính đang quay mặt -> khiên chặn (đang choáng thì không chặn).
function blockGuardStrike(guard) {
  if (!guard.alive) return true;
  if (guard.stun > 0 || sideOfPlayer(guard) !== guard.facing) return false;
  guard.blockedTime = animSeconds(SHIELD_GUARD.id, 'blocked');
  guard.action = null;
  spark(centerOf(guard) + guard.facing * 9, state.player.y + 6);
  showHint(BOSS_TEXT.guardBlock);
  return true;
}

// ---- Nỏ loạt (GĐ 1): vạch báo -> `volley` -> 3 tên tới đất ----
function muzzleOf(boss) {
  return { x: centerOf(boss) + boss.facing * VOLLEY.muzzle.dx, y: feetOf(boss) - VOLLEY.muzzle.up };
}

function releaseBolts(boss, targetX) {
  const battle = state.battle;
  const from = muzzleOf(boss);
  for (let i = 0; i < VOLLEY.count; i++) {
    const tx = targetX + (i - (VOLLEY.count - 1) / 2) * VOLLEY.spread;
    const dx = tx - from.x;
    const dy = GROUND_Y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    battle.bolts.push({ x: from.x, y: from.y, vx: dx / length * VOLLEY.speed, vy: dy / length * VOLLEY.speed, angle: Math.atan2(dy, dx), age: 0 });
  }
  playSfx('throw');
}

export const boltBox = bolt => ({ x: bolt.x - VOLLEY.h / 2, y: bolt.y - VOLLEY.h / 2, w: VOLLEY.h, h: VOLLEY.h });

function updateBolts(dt) {
  const battle = state.battle;
  const p = state.player;
  battle.bolts.forEach(bolt => {
    bolt.age += dt;
    bolt.x += bolt.vx * dt;
    bolt.y += bolt.vy * dt;
    const box = boltBox(bolt);
    const shield = shieldBoxes().find(item => aabb(item, box));
    if (shield) {
      bolt.dead = true;
      markShieldBlock(shield);
      spark(bolt.x, bolt.y);
      return;
    }
    if (!playerImmune(p) && aabb(p, box)) {
      bolt.dead = true;
      hurtPlayer(BOSS_TEXT.boltHit);
      return;
    }
    if (bolt.y >= GROUND_Y - 1) bolt.dead = true;
  });
  battle.bolts = battle.bolts.filter(bolt => !bolt.dead);
  // Vạch báo tắt khi tên đã chạm đất hết.
  const volley = battle.volley;
  if (volley.targetX != null && volley.warn == null && battle.boss.mode !== 'volley' && !battle.bolts.length) volley.targetX = null;
}

function updateVolley(boss, dt) {
  const battle = state.battle;
  const volley = battle.volley;
  boss.facing = sideOfPlayer(boss);
  if (boss.mode === 'volley') {
    if (!boss.hit && boss.modeTime >= hitSeconds(BOSS.id, 'volley')) {
      boss.hit = true;
      releaseBolts(boss, volley.targetX);
    }
    if (boss.modeTime >= animSeconds(BOSS.id, 'volley')) setMode(boss, 'idle');
    return;
  }
  if (volley.warn != null) {
    volley.warn += dt;
    if (volley.warn >= VOLLEY.warn) {
      volley.warn = null;
      setMode(boss, 'volley');
    }
    return;
  }
  volley.timer -= dt;
  if (volley.timer > 0) return;
  volley.timer = VOLLEY.interval;
  volley.warn = 0;
  volley.targetX = Math.max(ARENA.edge, Math.min(TOWER.x - 40, centerOf(state.player)));
}

// ---- Chuyển GĐ 1 -> 2 ----
function startPhase2Intro() {
  const battle = state.battle;
  battle.intro = { time: 0 };
  battle.volley.warn = null;
  battle.volley.targetX = null;
  battle.bolts = [];
  battle.guards.forEach(guard => {
    if (!guard.alive) return;
    Object.assign(guard, { leaving: true, action: null, stun: 0 });
  });
}

function updatePhase2Intro(dt) {
  const battle = state.battle;
  battle.intro.time += dt;
  const p = state.player;
  p.invulnerable = Math.max(p.invulnerable || 0, PHASE2_INTRO.time - battle.intro.time + .3);
  if (battle.intro.time < PHASE2_INTRO.time) return;
  battle.intro = null;
  startPhase2();
}

// Thạc lên ngựa, phi vào từ mép phải.
function startPhase2() {
  const battle = state.battle;
  const boss = battle.boss;
  battle.phase = 2;
  battle.guards.forEach(guard => { if (guard.alive) Object.assign(guard, { alive: false, dying: false }); });
  Object.assign(boss, {
    art: 'thacHorse', w: HORSE.w, h: HORSE.h, x: HORSE.enterX - HORSE.w / 2, y: GROUND_Y - HORSE.h, facing: -1
  });
  setMode(boss, 'gallop');
  boss.turnX = chargeTarget(boss);
  showMessage(BOSS_TEXT.phase2, 3000);
  playSfx('horse');
}

// ---- Ngựa (GĐ 2) ----
function setMode(boss, mode) {
  boss.mode = mode;
  boss.modeTime = 0;
  boss.hit = false;
}

// Điểm quay đầu (tâm ngựa): quá người chơi `overshoot` px, phi ít nhất `minRun` px về
// trước, trong đấu trường.
function chargeTarget(boss) {
  const half = boss.w / 2;
  const center = centerOf(boss);
  let target = centerOf(state.player) + boss.facing * HORSE.overshoot;
  target = boss.facing > 0 ? Math.max(target, center + HORSE.minRun) : Math.min(target, center - HORSE.minRun);
  return Math.max(ARENA.edge + half, Math.min(ARENA.width - ARENA.edge - half, target));
}

// Người chơi đứng bên kia hào (so với ngựa) trong `lure` px -> ngựa lao qua hào.
function lured(boss) {
  const p = centerOf(state.player);
  if (boss.facing < 0) return p < TRENCH.from && TRENCH.from - p <= HORSE.lure;
  return p > TRENCH.to && p - TRENCH.to <= HORSE.lure;
}

function stumble(boss) {
  setMode(boss, 'stumble');
  playSfx('horseFall');
  shakeCamera(.4, 3);
  showMessage(BOSS_TEXT.stumble, 2400);
}

function updateHorse(boss, dt) {
  if (boss.mode === 'stumble') {
    if (boss.modeTime >= animSeconds(HORSE.id, 'stumble')) dismount(boss);
    return;
  }
  if (boss.mode === 'turn') {
    if (boss.modeTime >= animSeconds(HORSE.id, 'turn')) {
      boss.facing = -boss.facing;
      setMode(boss, 'gallop');
      boss.turnX = chargeTarget(boss);
    }
    return;
  }
  // Phi nước đại về điểm quay đầu.
  const center = centerOf(boss);
  const nose = center + boss.facing * boss.w / 2;
  const step = boss.facing * HORSE.speed * dt;
  // Khiên viện binh (K): đâm vào thì vấp.
  const shield = shieldBoxes().find(box => aabb(box, boss));
  if (shield) {
    markShieldBlock(shield);
    stumble(boss);
    return;
  }
  // Hào chông phía trước: mũi ngựa tới mép hào — dụ được thì lao xuống (vấp ở mép),
  // không thì quay đầu ngay trước hào.
  const edge = boss.facing < 0 ? TRENCH.to : TRENCH.from;
  const ahead = boss.facing < 0 ? nose > edge && nose + step <= edge : nose < edge && nose + step >= edge;
  if (ahead) {
    boss.x = edge - boss.facing * boss.w / 2 - boss.w / 2;
    if (lured(boss)) stumble(boss);
    else setMode(boss, 'turn');
    return;
  }
  const reached = boss.facing < 0 ? center + step <= boss.turnX : center + step >= boss.turnX;
  if (reached) {
    setMode(boss, 'turn');
    return;
  }
  boss.x += step;
}

// Ô cuối `stumble`: Thạc ngã khỏi ngựa tại chân người cưỡi -> đánh bộ (GĐ 3).
function dismount(boss) {
  const battle = state.battle;
  const riderX = centerOf(boss) + boss.facing * HORSE.riderDx;
  Object.assign(boss, { art: 'thac', w: BOSS.w, h: BOSS.h, x: riderX - BOSS.w / 2, y: GROUND_Y - BOSS.h });
  setMode(boss, 'hurt');
  boss.waitTime = .8;
  battle.phase = 3;
  battle.granaries.forEach(granary => setGranary(granary, 'ash'));
  addFx('FX_BT_STUN', 'loop', riderX, boss.y + 4, 1.2);
  if (!battle.healDropped) {
    battle.healDropped = true;
    state.pickups.push({
      x: riderX - boss.facing * 30 - HEAL_PICKUP.w / 2, y: GROUND_Y - 40, w: HEAL_PICKUP.w, h: HEAL_PICKUP.h, vy: 0, life: Infinity
    });
  }
}

// ---- Thạc đánh bộ (GĐ 3) ----
function updateFoot(boss, dt) {
  const p = state.player;
  if (boss.waitTime > 0) {
    boss.waitTime -= dt;
    return;
  }
  if (boss.mode === 'hurt') setMode(boss, 'idle');
  if (boss.mode === 'swing') {
    if (!boss.hit && boss.modeTime >= hitSeconds(BOSS.id, 'attack_01')) {
      boss.hit = true;
      playSfx('bladeSwing');
      if (!playerImmune(p) && aabb(p, strikeBox(boss, boss.facing, BOSS.blade))) hurtPlayer(BOSS_TEXT.bladeHit);
    }
    if (boss.modeTime >= animSeconds(BOSS.id, 'attack_01')) {
      boss.waitTime = BOSS.rest;
      setMode(boss, 'idle');
    }
    return;
  }
  // Người chơi sau lưng: đợi `turnDelay` mới quay (khe đánh sau lưng).
  const desired = sideOfPlayer(boss);
  if (desired !== boss.facing) {
    boss.turnTimer += dt;
    boss.mode = 'idle';
    if (boss.turnTimer >= BOSS.turnDelay) {
      boss.facing = desired;
      boss.turnTimer = 0;
    }
    return;
  }
  boss.turnTimer = 0;
  if (boss.blockedTime > 0) return;
  const gap = Math.abs(centerOf(p) - centerOf(boss));
  if (gap <= BOSS.reach) {
    setMode(boss, 'swing');
    return;
  }
  const before = boss.x;
  boss.x = clampFoot(boss, boss.x + boss.facing * BOSS.speed * dt);
  boss.mode = Math.abs(boss.x - before) > .01 ? 'walk' : 'idle';
}

// Thạc đi bộ trong đấu trường, không bước xuống hào chông (đứng chờ ở mép hào bên mình).
function clampFoot(boss, x) {
  const clamped = Math.max(ARENA.edge, Math.min(ARENA.width - ARENA.edge - boss.w, x));
  if (centerOf(boss) < TRENCH.from) return Math.min(clamped, TRENCH.from - boss.w);
  return Math.max(clamped, TRENCH.to);
}

// Animation theo GĐ + mode.
function bossAnim(boss) {
  const battle = state.battle;
  if (boss.defeated) return boss.mode;
  if (battle.phase === 2) return boss.mode === 'stumble' ? 'stumble' : boss.mode === 'turn' ? 'turn' : 'gallop';
  if (boss.mode === 'swing') return 'attack_01';
  if (boss.blockedTime > 0) return 'blocked';
  if (boss.mode === 'hurt' || boss.hurtTime > 0) return 'hurt';
  if (boss.mode === 'volley') return 'volley';
  return boss.mode === 'walk' ? 'walk' : 'idle';
}

function updateThac(boss, dt) {
  boss.modeTime += dt;
  boss.hurtTime = Math.max(0, boss.hurtTime - dt);
  boss.blockedTime = Math.max(0, boss.blockedTime - dt);
  const battle = state.battle;
  if (boss.defeated) updateDefeated(boss, dt);
  else if (battle.phase === 1 && !battle.intro) updateVolley(boss, dt);
  else if (battle.phase === 2) updateHorse(boss, dt);
  else if (battle.phase === 3) updateFoot(boss, dt);
  const next = bossAnim(boss);
  const previous = boss.anim.name;
  setAnim(boss, next);
  if (previous !== next) boss.anim.time = 0;
  tickAnim(boss, dt);
  if (['attack_01', 'volley', 'turn', 'stumble', 'kneel'].includes(next)) boss.anim.time = boss.modeTime;
}

// Chém Thạc: trên đài / trên ngựa không tới; đi bộ thì gạt đòn từ phía trước.
function blockBossStrike(boss) {
  const battle = state.battle;
  if (!boss.alive || battle.phase !== 3) return true;
  if (sideOfPlayer(boss) !== boss.facing || boss.mode === 'hurt') return false;
  boss.blockedTime = animSeconds(BOSS.id, 'blocked');
  spark(centerOf(boss) + boss.facing * boss.w / 2, state.player.y + 6);
  showHint(BOSS_TEXT.bossGuard);
  return true;
}

function onBossStruck(boss) {
  boss.hurtTime = animSeconds(BOSS.id, 'hurt');
  shakeCamera(.12, 2);
  if (boss.hp <= 0) defeatBoss(boss);
}

// Ngựa chạm thân người chơi: −1 máu (engine đẩy lùi). Thạc đi bộ chỉ gây sát thương bằng đao.
function onBossContact(boss) {
  if (state.battle.phase === 2 && boss.mode !== 'stumble') hurtPlayer(BOSS_TEXT.horseHit);
}

// ---- Tiến trình trận (LEVEL.update) ----
export function updateBattle(dt) {
  const battle = state.battle;
  if (!battle || state.cutscene) return;
  if (!battle.started) {
    battle.started = true;
    if (battle.test) {
      battle.granaries.forEach(granary => {
        granary.lit = true;
        setGranary(granary, 'burn');
      });
      battle.lit = battle.granaries.length;
      startPhase2();
    } else {
      showMessage(BOSS_TEXT.phase1, 3200);
    }
  }
  battle.hintTimer = Math.max(0, battle.hintTimer - dt);
  updateFxs(dt);
  updateTorchRack(dt);
  updateBolts(dt);
  if (battle.intro) updatePhase2Intro(dt);
}

// ---- Enemy `kind` riêng của trận (CHAPTER.enemyKinds) ----
export const ENEMY_KINDS = {
  thac: {
    update: updateThac,
    blockStrike: blockBossStrike,
    onStruck: onBossStruck,
    onContact: onBossContact,
    debugLabel: (enemy, label) => `${label} ${enemy.mode} hp ${enemy.hp}`
  },
  ddGuard: {
    update: updateGuard,
    blockStrike: blockGuardStrike,
    onContact() {},
    debugLabel: (enemy, label) => `${label} hp ${enemy.hp}${enemy.stun > 0 ? ' stun' : ''}`
  },
  granary: {
    update: updateGranary,
    blockStrike: () => true,
    onContact() {},
    debugLabel: (enemy, label) => `${label} ${enemy.state}`
  }
};

// Ô boss góc trên-phải (CHAPTER.hooks.updateHud). Ẩn ở màn khác và trong cutscene.
export function updateBossHud() {
  const battle = state.battle;
  ui.bossHud.hidden = !battle || Boolean(state.cutscene);
  if (ui.bossHud.hidden) return;
  ui.bossPips.forEach(pip => { pip.hidden = true; });
  if (battle.phase === 1) ui.bossLabel.textContent = `Kho lương ${battle.lit}/${battle.granaries.length}`;
  else if (battle.phase === 2) ui.bossLabel.textContent = 'Đỗ Cảnh Thạc (kỵ mã)';
  else ui.bossLabel.textContent = `Đỗ Cảnh Thạc ${Math.max(0, Math.ceil(battle.boss.hp))}/${BOSS.hp}`;
}

// ---- Hết máu -> khuỵu -> rút chạy -> cutscene (DBL-00 §5.2) -> panel (§5.3) ----
function defeatBoss(boss) {
  const battle = state.battle;
  playSfx('bossDefeat');
  stopMusic();
  state.score += BOSS.defeatScore;
  Object.assign(boss, { alive: false, dying: true, defeated: true, hitTimer: 0, blockedTime: 0, hurtTime: 0 });
  setMode(boss, 'kneel');
  battle.bolts = [];
  state.projectiles = [];
  state.thrown = [];
  stopSkills();
  const p = state.player;
  Object.assign(p, {
    dashing: false, dashTimer: 0, attackCooldown: 0, attacking: false, hurtTimer: 0, invulnerable: 0, vx: 0, stun: 0, carrying: null
  });
  clearInput();
  shakeCamera(.5, 3);
  state.cutscene = { step: 'kneel', time: 0, fade: 0 };
}

// Khuỵu `kneel` giữ `kneelHold` s, rồi quay lưng chạy khỏi người chơi tới khi ra khỏi đấu trường.
function updateDefeated(boss, dt) {
  if (boss.mode === 'kneel') {
    if (boss.modeTime >= animSeconds(BOSS.id, 'kneel') + BOSS.kneelHold) {
      boss.facing = -sideOfPlayer(boss);
      setMode(boss, 'flee');
    }
    return;
  }
  boss.x += boss.facing * BOSS.fleeSpeed * dt;
  if (boss.x > ARENA.width + 40 || boss.x + boss.w < -40) boss.dying = false;
}

function cutsceneStep(step) {
  state.cutscene.step = step;
  state.cutscene.time = 0;
}

export function updateCutscene(dt) {
  const cut = state.cutscene;
  const battle = state.battle;
  const p = state.player;
  cut.time += dt;
  tickMessage(dt);
  updateEnemies(dt);
  updateFxs(dt);
  if (cut.step === 'kneel' && battle.boss.mode === 'flee') cutsceneStep('flee');
  else if (cut.step === 'flee' && !battle.boss.dying) {
    // Đinh Bộ Lĩnh hiện sau lưng người chơi, giơ cờ.
    const side = p.facing < 0 ? -1 : 1;
    const x = Math.max(ARENA.edge + 12, Math.min(ARENA.width - ARENA.edge - 12, centerOf(p) + side * CUT.dx));
    battle.adult = { x, facing: Math.sign(centerOf(p) - x) || 1, alpha: 0, time: 0 };
    cutsceneStep('enter');
  } else if (cut.step === 'enter') {
    battle.adult.time += dt;
    battle.adult.alpha = Math.min(1, battle.adult.time / CUT.fadeIn);
    if (battle.adult.time >= CUT.fadeIn + animSeconds(CUT.npc, 'victory') + CUT.hold) {
      cutsceneStep('story');
      openStory(STORY_DBL_VICTORY, () => cutsceneStep('end'));
    }
  } else if (cut.step === 'end') {
    state.cutscene = null;
    endGame(true);
    return;
  }
  if (battle.adult && cut.step !== 'enter') battle.adult.time += dt;
  if (!p.grounded) {
    p.y = Math.min(p.y + 200 * dt, GROUND_Y - p.h);
    if (p.y >= GROUND_Y - p.h) p.grounded = true;
  }
  setAnim(p, p.grounded ? 'victory' : 'idle');
  tickAnim(p, dt);
  updateHud();
}
