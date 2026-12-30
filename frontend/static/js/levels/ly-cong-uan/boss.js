// Trận trên thuyền rồng — màn 3 "Rồng bay lên" (LCU-L3, docs/SUTA_LCU_TASK_L3_01.md):
//   GĐ 1 cướp sông: 4 đợt { thuyền tấp vào -> phóng lao vào quan văn -> nhảy lên boong };
//   GĐ 2 thủy quái: 3 hồi × 4 nấc giận, ném trang kinh để xoa dịu;
//   GĐ 3 cảnh cuối (state.cutscene): trời quang, rồng vàng bay lên -> panel kết chương.
// Toàn bộ trạng thái ở `state.battle`; vẽ ở render-extras.js; kỹ năng ở skills.js.

import { state } from '../../engine/state.js';
import { LEVEL } from '../../engine/chapter.js';
import { ui, showMessage, tickMessage, updateHud, setSpriteImage } from '../../engine/ui.js';
import { spriteUrl } from '../../engine/assets.js';
import { aabb, makeProjectile } from '../../engine/geometry.js';
import { makeEnemy } from '../../engine/entities.js';
import { getAnimMeta, animLength, hitTime, setAnim, tickAnim } from '../../engine/animation.js';
import { hurtPlayer, playerImmune } from '../../engine/damage.js';
import { endGame } from '../../engine/end-game.js';
import { openStory } from '../../engine/dialogue.js';
import { playSfx, stopMusic } from '../../engine/audio.js';
import { shakeCamera } from '../../engine/level-flow.js';
import { GROUND_Y, MID_PARALLAX, VIEW_W } from '../../engine/config.js';
import {
  DECK, PEACE, OFFICIALS, PIRATE, PIRATE_BOAT, PIRATE_WAVES, SPEAR, LIGHTNING, MONSTER, SUTRA, RIVER_WAVE, WHIRL, FINALE3, BATTLE_TEXT
} from './config.js';
import { STORY_LCU_CALM, STORY_LCU_DRAGON, STORY_LCU_KING } from './dialogue-data.js';
import { blessed, canRide, riding, resetSkills } from './skills.js';

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const centerOf = body => body.x + body.w / 2;
const animSeconds = (id, name) => {
  const meta = getAnimMeta(id, name);
  return meta ? animLength(meta) : 0;
};

export function createBattle({ rescued = 0, stakes = 0, start = null } = {}) {
  const peace = PEACE.base + PEACE.perRescue * clamp(rescued, 0, 3);
  return {
    // `start`: layout thử 'monster' | 'finale'.
    started: false, start, phase: 1,
    peace, maxPeace: peace,
    officials: OFFICIALS.map(x => ({ x, panic: 0, facing: 1 })),
    wave: 0, step: 'gap', time: 0, boats: [], throws: 0, bolts: 0, leapers: [],
    // Cú lao sắp phóng { boat, official, time } — chỉ 1 tại một thời điểm.
    aim: null, fallen: [], bolt: null,
    monster: null, waves: [], whirl: null, toss: null,
    throwsLeft: SUTRA.base + clamp(stakes, 0, 6), regen: 0, throwCd: 0, lastSwing: 0, hintCd: 0, pages: [],
    fxs: [], dragon: null, kingTime: null
  };
}

function addFx(id, anim, x, footY) {
  state.battle.fxs.push({ id, anim, x, footY, time: 0, life: animSeconds(id, anim) });
}

function setStep(step) {
  Object.assign(state.battle, { step, time: 0 });
}

// ---- GĐ 1: cướp sông ----
const boatSpot = side => (side < 0 ? PIRATE_BOAT.left : PIRATE_BOAT.right);

function startWave() {
  const battle = state.battle;
  const spec = PIRATE_WAVES[battle.wave];
  battle.boats = spec.boats.map(side => ({
    side, x: side < 0 ? -PIRATE_BOAT.offscreen : LEVEL.worldWidth + PIRATE_BOAT.offscreen,
    leaving: false, crew: true, throwTime: null, age: 0
  }));
  battle.throws = 0;
  battle.bolts = 0;
  setStep('enter');
  playSfx('waveStart');
}

function moveBoats(dt) {
  const battle = state.battle;
  battle.boats.forEach(boat => {
    boat.age += dt;
    if (boat.throwTime !== null) {
      boat.throwTime += dt;
      if (boat.throwTime >= animSeconds(PIRATE.id, 'throw')) boat.throwTime = null;
    }
    const target = boat.leaving
      ? (boat.side < 0 ? -PIRATE_BOAT.offscreen : LEVEL.worldWidth + PIRATE_BOAT.offscreen) : boatSpot(boat.side);
    boat.x += clamp(target - boat.x, -PIRATE_BOAT.speed * dt, PIRATE_BOAT.speed * dt);
  });
}

// Tay cướp đứng trên thuyền lúc lao rời tay.
export const handOf = boat => ({
  x: boat.x - boat.side * PIRATE_BOAT.hand.x, y: PIRATE_BOAT.footY - PIRATE_BOAT.deck - PIRATE_BOAT.hand.y
});

function startAim() {
  const battle = state.battle;
  const boat = battle.boats[battle.throws % battle.boats.length];
  const targets = battle.officials.filter(official => Math.abs(official.x - boat.x) <= SPEAR.reach);
  const official = targets[Math.floor(Math.random() * targets.length)];
  official.facing = boat.side;
  battle.aim = { boat, official, time: 0 };
  battle.throws += 1;
}

function updateAim(dt) {
  const battle = state.battle;
  const aim = battle.aim;
  if (!aim) return;
  aim.time += dt;
  const lead = hitTime(getAnimMeta(PIRATE.id, 'throw'));
  if (aim.boat.throwTime === null && aim.time >= SPEAR.warn - lead) aim.boat.throwTime = 0;
  if (aim.time < SPEAR.warn) return;
  const hand = handOf(aim.boat);
  const spear = makeProjectile('spear', hand.x, hand.y, -aim.boat.side, { x: aim.official.x, y: GROUND_Y - SPEAR.aimY });
  state.projectiles.push(Object.assign(spear, { official: aim.official }));
  battle.aim = null;
  playSfx('throw');
}

// Lao tới quan văn bị nhắm: mất bình an, lao rơi xuống sàn.
function updateSpears() {
  const battle = state.battle;
  state.projectiles.forEach(spear => {
    const official = spear.official;
    if (!official || !spear.alive) return;
    if (!aabb(spear, { x: official.x - 6, y: GROUND_Y - 38, w: 12, h: 38 })) return;
    spear.alive = false;
    official.panic = PEACE.panic;
    battle.peace = Math.max(0, battle.peace - PEACE.hit);
    battle.fallen.push({ x: official.x - spear.direction * 14, y: centerY(spear), dir: spear.direction, time: 0 });
    playSfx('hurt');
    showMessage(BATTLE_TEXT.officialHit, 2200);
  });
  state.projectiles = state.projectiles.filter(spear => spear.alive);
  if (battle.peace > 0) return;
  endGame(false);
  ui.endText.textContent = BATTLE_TEXT.peaceLost;
}
const centerY = body => body.y + body.h / 2;

// Chém rơi lao (CHAPTER.hooks.onProjectileCut).
export function onSpearCut(projectile) {
  if (state.battle && projectile.official) addFx('FX_NQ_SPLASH', 'burst', centerOf(projectile), centerY(projectile) + 12);
}

function startBoarding() {
  const battle = state.battle;
  const { boarders } = PIRATE_WAVES[battle.wave];
  for (let i = 0; i < boarders; i++) {
    const boat = battle.boats[i % battle.boats.length];
    // Hai tên từ cùng một thuyền: tên sau nhảy trễ, đáp xa hơn.
    const nth = Math.floor(i / battle.boats.length);
    battle.leapers.push({
      time: -nth * .5, from: boat.x, to: boat.x - boat.side * (PIRATE_BOAT.landing + nth * 40), facing: -boat.side
    });
  }
  battle.boats.forEach(boat => Object.assign(boat, { leaving: true, crew: false }));
  setStep('fight');
  playSfx('jump');
}

function updateLeapers(dt) {
  const battle = state.battle;
  battle.leapers.forEach(leaper => {
    leaper.time += dt;
    if (leaper.time < PIRATE.leapTime) return;
    const enemy = makeEnemy(leaper.to - PIRATE.w / 2, PIRATE.w, PIRATE.h, PIRATE.hp, false, {
      patrolMin: DECK.x0, patrolMax: DECK.x1, aggroRange: LEVEL.worldWidth
    });
    state.enemies.push({ ...enemy, art: 'pirate', facing: leaper.facing });
    playSfx('land');
  });
  battle.leapers = battle.leapers.filter(leaper => leaper.time < PIRATE.leapTime);
}

// Sét: vệt báo tại chỗ người chơi đang đứng, rồi đánh.
function updateBolt(dt) {
  const battle = state.battle;
  const times = PIRATE_WAVES[battle.wave]?.bolts ?? [];
  if (battle.step === 'throw' && battle.bolts < times.length && battle.time >= times[battle.bolts]) {
    battle.bolts += 1;
    battle.bolt = { x: centerOf(state.player), time: 0, struck: false };
    playSfx('trap');
  }
  const bolt = battle.bolt;
  if (!bolt) return;
  bolt.time += dt;
  if (!bolt.struck && bolt.time >= LIGHTNING.warn) {
    bolt.struck = true;
    playSfx('block');
    shakeCamera(.2, 2);
    const p = state.player;
    if (!blessed() && !playerImmune(p) && Math.abs(centerOf(p) - bolt.x) < (LIGHTNING.w + p.w) / 2) hurtPlayer(BATTLE_TEXT.boltHit);
  }
  if (bolt.time >= LIGHTNING.warn + animSeconds(LIGHTNING.id, 'strike')) battle.bolt = null;
}

function updatePirates(dt) {
  const battle = state.battle;
  const spec = PIRATE_WAVES[battle.wave];
  battle.time += dt;
  moveBoats(dt);
  updateAim(dt);
  updateBolt(dt);
  updateLeapers(dt);
  if (battle.step === 'gap' && battle.time >= PIRATE.gap) startWave();
  else if (battle.step === 'enter' && battle.boats.every(boat => boat.x === boatSpot(boat.side))) setStep('throw');
  else if (battle.step === 'throw') {
    if (battle.throws < spec.throws) {
      if (!battle.aim && battle.time >= battle.throws * spec.every) startAim();
    } else if (!battle.aim && !state.projectiles.length && !battle.bolt) startBoarding();
  } else if (battle.step === 'fight' && !battle.leapers.length && !state.enemies.some(enemy => enemy.alive)) {
    battle.wave += 1;
    setStep('gap');
    if (battle.wave >= PIRATE_WAVES.length) startMonster();
  }
}

// ---- GĐ 2: thủy quái ----
function setMode(monster, mode) {
  Object.assign(monster, { mode, time: 0, fired: 0 });
}

function startMonster() {
  const battle = state.battle;
  Object.assign(battle, { phase: 2, boats: [], bolt: null, aim: null });
  // Nổi lên ở phía gần người chơi để thấy ngay; hồi sau đổi bên.
  const side = centerOf(state.player) >= DECK.center ? 1 : -1;
  battle.monster = {
    side, x: side > 0 ? MONSTER.right : MONSTER.left, mode: 'rise', time: 0, fired: 0, clock: 0, anger: MONSTER.anger, attacks: 0, soothe: 0
  };
  resetSkills();
  shakeCamera(.5, 3);
  playSfx('bossDefeat');
  showMessage(BATTLE_TEXT.monster, 3600);
}

// Hồi 0..2 theo số nấc giận còn lại.
export const roundOf = monster => Math.min(2, Math.floor((MONSTER.anger - monster.anger) / MONSTER.perRound));

// Tâm đầu thủy quái (toạ độ thế giới); lúc cúi thì hạ dần theo strip `bow`.
export function headOf(monster) {
  const { up, bow, bowTime } = MONSTER.head;
  const t = monster.mode === 'bow' ? Math.min(1, monster.time / bowTime) : 0;
  return {
    x: monster.x - monster.side * (up.x + (bow.x - up.x) * t),
    y: MONSTER.footY - (up.y + (bow.y - up.y) * t)
  };
}

// Đòn của lượt này: hồi 1 sóng, hồi 2 xoáy, hồi 3 luân phiên (sóng đôi).
function attackPlan(monster) {
  const round = roundOf(monster);
  const whirl = round === 1 || (round === 2 && monster.attacks % 2 === 1);
  if (whirl) return { whirl: true, waves: 0, length: MONSTER.warn + 2.2 };
  const waves = round === 2 ? 2 : 1;
  return { whirl: false, waves, length: MONSTER.warn + .9 + (waves - 1) * RIVER_WAVE.gap };
}

function runAttack(monster) {
  const battle = state.battle;
  const plan = monster.plan;
  if (plan.whirl) {
    if (monster.fired || monster.time < MONSTER.warn) return;
    monster.fired = 1;
    // Xoáy ở đầu thuyền gần người chơi hơn.
    battle.whirl = { side: centerOf(state.player) >= DECK.center ? 1 : -1, time: 0 };
    playSfx('trap');
  } else if (monster.fired < plan.waves && monster.time >= MONSTER.warn + monster.fired * RIVER_WAVE.gap) {
    monster.fired += 1;
    battle.waves.push({ x: monster.side > 0 ? DECK.x1 : DECK.x0, dir: -monster.side, time: 0 });
    playSfx('fall');
  }
}

function updateMonsterMode(dt) {
  const { monster } = state.battle;
  monster.time += dt;
  monster.clock += dt;
  monster.soothe = Math.max(0, monster.soothe - dt);
  const { mode, time } = monster;
  if (mode === 'rise' && time >= animSeconds(MONSTER.id, 'rise')) setMode(monster, 'idle');
  else if (mode === 'idle' && time >= MONSTER.idle) {
    setMode(monster, 'attack');
    monster.plan = attackPlan(monster);
    monster.attacks += 1;
    playSfx('alarm');
  } else if (mode === 'attack') {
    runAttack(monster);
    if (time >= monster.plan.length) setMode(monster, 'bow');
  } else if (mode === 'bow' && time >= MONSTER.bow) setMode(monster, 'idle');
  else if (mode === 'dive' && time >= MONSTER.dive) {
    monster.side *= -1;
    monster.x = monster.side > 0 ? MONSTER.right : MONSTER.left;
    setMode(monster, 'rise');
    playSfx('fall');
  }
}

function updateWaves(dt) {
  const battle = state.battle;
  const p = state.player;
  battle.waves.forEach(wave => {
    wave.time += dt;
    wave.x += wave.dir * RIVER_WAVE.speed * dt;
    const box = { x: wave.x - RIVER_WAVE.w / 2, y: GROUND_Y - RIVER_WAVE.h, w: RIVER_WAVE.w, h: RIVER_WAVE.h };
    if (!blessed() && !playerImmune(p) && aabb(p, box)) hurtPlayer(BATTLE_TEXT.waveHit);
  });
  battle.waves = battle.waves.filter(wave => (wave.dir > 0 ? wave.x < DECK.x1 : wave.x > DECK.x0));
}

// Xoáy nước kéo về mũi/đuôi; tới sát mép thì −1 máu và bị hất vào trong (không rơi khỏi thuyền).
function updateWhirl(dt) {
  const battle = state.battle;
  const p = state.player;
  if (battle.toss) {
    battle.toss.time -= dt;
    p.x += battle.toss.dir * WHIRL.toss * dt;
    if (battle.toss.time <= 0) battle.toss = null;
  }
  const whirl = battle.whirl;
  if (!whirl) return;
  whirl.time += dt;
  if (whirl.time >= WHIRL.time) {
    battle.whirl = null;
    return;
  }
  if (riding()) return;
  p.x += whirl.side * WHIRL.pull * (blessed() ? .5 : 1) * dt;
  const gap = whirl.side > 0 ? DECK.x1 - (p.x + p.w) : p.x - DECK.x0;
  if (gap > WHIRL.edge || blessed() || playerImmune(p)) return;
  hurtPlayer(BATTLE_TEXT.whirlHit);
  p.vy = -240;
  battle.toss = { dir: -whirl.side, time: WHIRL.tossTime };
  battle.whirl = null;
}

function hint(text) {
  const battle = state.battle;
  if (battle.hintCd > 0) return;
  battle.hintCd = 2.5;
  showMessage(text, 2400);
}

// Bấm Đánh ở GĐ 2: ném 1 trang kinh nếu với tới đầu thủy quái. Không với tới thì không tốn lượt.
function tryThrow() {
  const battle = state.battle;
  const { monster } = battle;
  const p = state.player;
  if (battle.throwCd > 0 || monster.mode === 'dive' || monster.mode === 'rise') return;
  // Trang đang bay đã đủ cho hồi này thì thôi, khỏi phí lượt.
  const leftInRound = monster.anger - (MONSTER.anger - (roundOf(monster) + 1) * MONSTER.perRound);
  if (battle.pages.length >= leftInRound) return;
  if (!riding()) {
    if (monster.mode !== 'bow') {
      hint(canRide() ? BATTLE_TEXT.tooHighRide : BATTLE_TEXT.tooHighWait);
      return;
    }
    if (Math.abs(headOf(monster).x - centerOf(p)) > SUTRA.reach) return;
  }
  if (battle.throwsLeft <= 0) {
    hint(BATTLE_TEXT.noPages);
    return;
  }
  battle.throwsLeft -= 1;
  battle.throwCd = SUTRA.gap;
  p.facing = Math.sign(headOf(monster).x - centerOf(p)) || p.facing;
  battle.pages.push({ x: centerOf(p) + p.facing * 12, y: p.y + 14, time: 0 });
  playSfx('throw');
}

function sootheMonster() {
  const battle = state.battle;
  const { monster } = battle;
  const head = headOf(monster);
  monster.anger -= 1;
  monster.soothe = animSeconds(MONSTER.id, 'soothed');
  state.score += SUTRA.score;
  addFx('FX_LCU_LOTUS', 'burst', head.x, head.y + 24);
  playSfx('heal');
  if (monster.anger % MONSTER.perRound) return;
  battle.pages = [];
  battle.waves = [];
  battle.whirl = null;
  if (monster.anger <= 0) startFinale();
  else {
    setMode(monster, 'dive');
    playSfx('fall');
  }
}

function updateSutras(dt) {
  const battle = state.battle;
  const p = state.player;
  battle.throwCd = Math.max(0, battle.throwCd - dt);
  battle.hintCd = Math.max(0, battle.hintCd - dt);
  battle.regen = battle.throwsLeft < SUTRA.base ? battle.regen + dt : 0;
  if (battle.regen >= SUTRA.regen) {
    battle.regen = 0;
    battle.throwsLeft += 1;
  }
  // attackCooldown tăng = vừa bắt đầu một cú vung mới.
  if (p.attackCooldown > battle.lastSwing) tryThrow();
  battle.lastSwing = p.attackCooldown;
  // Trang kinh bay đuổi theo đầu nên luôn trúng.
  const arrived = battle.pages.filter(page => {
    page.time += dt;
    const head = headOf(battle.monster);
    const dx = head.x - page.x;
    const dy = head.y - page.y;
    const distance = Math.hypot(dx, dy);
    if (distance <= SUTRA.speed * dt + 6) return true;
    page.x += dx / distance * SUTRA.speed * dt;
    page.y += dy / distance * SUTRA.speed * dt;
    return false;
  });
  battle.pages = battle.pages.filter(page => !arrived.includes(page));
  arrived.forEach(() => { if (!state.cutscene) sootheMonster(); });
}

// ---- Vòng trận ----
function tickCommon(dt) {
  const battle = state.battle;
  battle.officials.forEach(official => { official.panic = Math.max(0, official.panic - dt); });
  battle.fallen.forEach(spear => {
    spear.time += dt;
    spear.y = Math.min(GROUND_Y - 3, spear.y + 160 * dt);
  });
  battle.fallen = battle.fallen.filter(spear => spear.time < SPEAR.fallenLife);
  battle.fxs.forEach(fx => { fx.time += dt; });
  battle.fxs = battle.fxs.filter(fx => fx.time < fx.life);
}

function clampToDeck() {
  const p = state.player;
  p.x = clamp(p.x, DECK.x0, DECK.x1 - p.w);
  state.enemies.forEach(enemy => { enemy.x = clamp(enemy.x, DECK.x0, DECK.x1 - enemy.w); });
}

function beginBattle() {
  const battle = state.battle;
  battle.started = true;
  if (battle.start) startMonster();
  if (battle.start === 'finale') {
    Object.assign(battle.monster, { mode: 'idle', anger: 0 });
    startFinale();
  }
}

// LEVEL.update
export function updateBattle(dt) {
  if (state.won) return;
  const battle = state.battle;
  if (!battle.started) {
    // Không có cảnh chạy vào màn (người chơi không đi trên mặt nước): đứng sẵn trên boong.
    state.player.x = LEVEL.playerStartX;
    beginBattle();
    if (state.cutscene) return;
  }
  tickCommon(dt);
  if (battle.phase === 1) {
    updatePirates(dt);
    updateSpears();
  } else {
    updateMonsterMode(dt);
    updateWaves(dt);
    updateWhirl(dt);
    updateSutras(dt);
  }
  clampToDeck();
}

// Câu mở trận hiện sau tên màn (LEVEL.events chạy mỗi frame).
export function battleEvents() {
  const battle = state.battle;
  if (battle.hinted || battle.phase !== 1 || battle.step !== 'enter') return;
  battle.hinted = true;
  showMessage(BATTLE_TEXT.pirates, 3600);
}

// ---- GĐ 3: cảnh cuối ----
const smooth = t => t * t * (3 - 2 * t);

function startFinale() {
  const battle = state.battle;
  const p = state.player;
  stopMusic();
  resetSkills();
  Object.assign(p, { vx: 0, vy: 0, dashing: false, dashTimer: 0, attackCooldown: 0, attacking: false, hurtTimer: 0, invulnerable: 0 });
  Object.assign(battle, { phase: 3, pages: [], waves: [], whirl: null, toss: null });
  setMode(battle.monster, 'calm');
  state.enemies = [];
  state.projectiles = [];
  // Nền trôi tới lúc cổng thành Đại La nằm bên phải rồng vàng rồi dừng.
  const camera = clamp(DECK.center - VIEW_W / 2, 0, LEVEL.worldWidth - VIEW_W);
  const stop = (FINALE3.gateX - FINALE3.gateDx - VIEW_W / 2) / MID_PARALLAX - camera;
  const loop = FINALE3.midWidth / MID_PARALLAX;
  const from = state.backdropDrift.x;
  const turns = Math.ceil((from + FINALE3.minDrift - stop) / loop);
  state.backdropDrift.speed = 0;
  state.cutscene = {
    step: 'calm', time: 0, fade: 0,
    drift: { from, to: stop + turns * loop }, camera: { from: state.cameraX, to: camera }
  };
}

function cutsceneStep(step) {
  Object.assign(state.cutscene, { step, time: 0 });
}

function updateSail(cut) {
  const t = smooth(Math.min(1, cut.time / FINALE3.sail));
  state.backdropDrift.x = cut.drift.from + (cut.drift.to - cut.drift.from) * t;
  state.cameraX = cut.camera.from + (cut.camera.to - cut.camera.from) * t;
  state.midAlt = Math.min(1, cut.time / FINALE3.clear);
}

// LEVEL.cutscene
export function updateBattleCutscene(dt) {
  const cut = state.cutscene;
  const battle = state.battle;
  const p = state.player;
  cut.time += dt;
  tickMessage(dt);
  tickCommon(dt);
  battle.monster.time += dt;
  battle.monster.clock += dt;
  if (battle.dragon) battle.dragon.time += dt;
  if (battle.kingTime !== null) battle.kingTime += dt;

  if (cut.step === 'calm') {
    updateSail(cut);
    if (cut.time >= FINALE3.sail) {
      cutsceneStep('calmStory');
      openStory(STORY_LCU_CALM, () => {
        battle.dragon = { time: 0 };
        playSfx('reward');
        cutsceneStep('dragon');
      });
    }
  } else if (cut.step === 'dragon' && cut.time >= FINALE3.dragon) {
    cutsceneStep('dragonStory');
    openStory(STORY_LCU_DRAGON, () => {
      battle.kingTime = 0;
      cutsceneStep('king');
    });
  } else if (cut.step === 'king' && cut.time >= FINALE3.king) {
    cutsceneStep('kingStory');
    openStory(STORY_LCU_KING, () => cutsceneStep('end'));
  } else if (cut.step === 'end') {
    state.cutscene = null;
    endGame(true);
    return;
  }

  // Cutscene không chạy vật lý: đang trên không thì hạ xuống boong.
  p.y = Math.min(GROUND_Y - p.h, p.y + 200 * dt);
  p.grounded = p.y >= GROUND_Y - p.h;
  setAnim(p, p.grounded && battle.kingTime !== null ? 'victory' : 'idle');
  tickAnim(p, dt);
  updateHud();
}

// ---- Ô HUD góc trên phải (CHAPTER.hooks.updateHud) ----
let hudNodes = null;
let hudKey = '';

function buildHud() {
  const make = (tag, className) => {
    const node = document.createElement(tag);
    node.className = className;
    return node;
  };
  const portrait = Object.assign(make('img', 'lcu-hud__portrait'), { alt: 'Thủy quái', width: 28, height: 28 });
  const bar = make('span', 'lcu-hud__bar');
  const fill = make('i', 'lcu-hud__fill');
  const pips = make('span', 'lcu-hud__pips');
  const note = make('span', 'lcu-hud__note');
  const page = make('i', 'lcu-hud__page');
  bar.append(fill);
  for (let i = 0; i < MONSTER.anger; i++) pips.append(document.createElement('i'));
  ui.bossHud.prepend(portrait);
  ui.bossHud.append(bar, pips, page, note);
  hudNodes = { portrait, bar, fill, pips, page, note };
}

export function updateBattleHud() {
  const battle = state.battle;
  if (!battle) return;
  if (!hudNodes) buildHud();
  const pirates = battle.phase === 1;
  const wave = Math.min(battle.wave + 1, PIRATE_WAVES.length);
  const key = [battle.phase, battle.peace, battle.maxPeace, wave, battle.monster?.anger, battle.throwsLeft, Boolean(spriteUrl(SUTRA.id))].join();
  if (key === hudKey) return;
  hudKey = key;
  const { portrait, bar, fill, pips, page, note } = hudNodes;
  ui.bossHud.hidden = battle.phase === 3;
  document.getElementById('bossHudPips').hidden = true;
  bar.hidden = !pirates;
  portrait.hidden = pips.hidden = page.hidden = pirates;
  if (pirates) {
    ui.bossLabel.textContent = BATTLE_TEXT.peaceLabel;
    fill.style.width = `${battle.peace / battle.maxPeace * 100}%`;
    fill.classList.toggle('is-low', battle.peace <= battle.maxPeace * .35);
    note.textContent = `${BATTLE_TEXT.pirateLabel} ${wave}/${PIRATE_WAVES.length}`;
    return;
  }
  setSpriteImage(portrait, MONSTER.portrait);
  ui.bossLabel.textContent = BATTLE_TEXT.angerLabel;
  [...pips.children].forEach((pip, index) => pip.classList.toggle('is-lost', index >= battle.monster.anger));
  const url = spriteUrl(SUTRA.id);
  if (url) page.style.backgroundImage = `url("${url}")`;
  note.textContent = `×${battle.throwsLeft}`;
}
