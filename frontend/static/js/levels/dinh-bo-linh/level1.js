// Màn 1 "Cờ lau Hoa Lư" (DBL-L1, docs/SUTA_DBL_TASK_L1_01.md), 12 chunk cố định (Q4):
//   - bãi chăn trâu 1–3: Đinh Bộ Lĩnh dẫn màn, khiên lá, 3 trẻ chăn trâu ném bùn
//     (đỡ đủ 3 lần thì chịu phục), trâu mộng thuần bằng cưỡi (không bắt buộc — Q3);
//   - núi đá vôi Hoa Lư 4–8: rắn hang, đá lăn, dòng nước xiết + thân cây trôi,
//     nghỉ chân, heo rừng;
//   - đồi sách Bông 9–12: lính tuần + bụi lau, cung thủ trên đài canh, người chú
//     đuổi tới cầu Đàm Gia -> cầu gãy, rồng vàng (kịch bản cố định — Q1).
//   5 Quyển Sách Tinh Hoa (4 trên đường + cung thủ đài canh 1), 4 câu hỏi. Thiếu sách
//   thì bị giữ trước đoạn đuổi (Q2).
// Layout thử `?layout=engine` (DBL-ENGINE). Mọi số DESIGN_BASELINE.

import { GROUND_Y } from '../../engine/config.js';
import { worldX, makeHazard, setTerrain, buildTerrain, terrainHoles } from '../../engine/geometry.js';
import {
  makeEnemy, makeQuiz, makeItem, makeGear, makeStakeSpot, makeRestHeal, shuffle, checkTerrainFootprints
} from '../../engine/entities.js';
import { state } from '../../engine/state.js';
import { showMessage } from '../../engine/ui.js';
import { openStory } from '../../engine/dialogue.js';
import { endGame } from '../../engine/end-game.js';
import { getAnimMeta, animLength, setAnim, tickAnim } from '../../engine/animation.js';
import {
  QUIZ, SOLDIER, LEVEL1, LEVEL1_CHUNKS, LEVEL1_TERRAIN, BOULDER, BOAR, WATCH, CAVE, RUNNER, BRIDGE,
  ENGINE_TEST, LOG_FLOAT, TAME_SCORE, TEXT
} from './config.js';
import { STORY_DBL_KID, STORY_DBL_UNCLE, STORY_DBL_DRAGON } from './dialogue-data.js';
import { LEVEL1_QUESTION_POOL } from './questions-data.js';

const ARCHER_ID = 'dbl-archer-1';
// Thông báo "thiếu sách" lặp lại tối đa mỗi `BLOCK_HINT` giây khi bị giữ lại.
const BLOCK_HINT = 2.5;

export function makeSoldier(chunk, localX) {
  return makeEnemy(worldX(chunk, localX) - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false);
}

// Mỗi lượt rút QUIZ.level1Count câu KHÔNG trùng, đặt lần lượt vào level1Spots.
function level1Quizzes() {
  const chosen = shuffle(LEVEL1_QUESTION_POOL).slice(0, QUIZ.level1Count);
  return chosen.map((stt, index) => makeQuiz(...QUIZ.level1Spots[index], stt));
}

// Trẻ ném bùn vòng cung (không chém được, đỡ khiên đủ 3 lần thì chịu phục).
function makeKid(sprite, spot) {
  return makeHazard('thrower', sprite, ...spot, {
    projectile: 'mud', fireInterval: 2, fireRange: 260, aim: false, hp: sprite === 'slinger' ? 1 : 0
  });
}

export function makeRoller(sprite, [chunk, localX], { speed, trigger, hp }) {
  return makeHazard('roller', sprite, chunk, localX, { speed, triggerX: worldX(chunk, localX) - trigger, hp });
}

function makeBuffalo([chunk, localX], trigger = LEVEL1.buffalo.trigger) {
  return makeRoller('buffalo', [chunk, localX], { ...LEVEL1.buffalo, trigger });
}

export const makeLog = spot => makeHazard('log', 'log', ...spot, { floatY: LOG_FLOAT, groundY: GROUND_Y });

// Rắn hang: lurker trên đất trước miệng hang, quay trái về phía người chơi tới.
function makeSnake([chunk, localX]) {
  const snake = makeHazard('lurker', 'caveSnake', chunk, localX + CAVE.snakeDx, {
    groundY: GROUND_Y, hp: 1, triggerRange: CAVE.triggerRange
  });
  return { ...snake, facing: -1 };
}

// Cung thủ đứng trên sàn đài canh (đài chỉ vẽ — lớp `beforeNpcs`). Màn 2 dùng sprite
// cung thủ sứ quân (`sqArcher`).
export function makeArcher([chunk, localX], options = {}, sprite = 'archer') {
  return makeHazard('thrower', sprite, chunk, localX + WATCH.archerDx, {
    groundY: GROUND_Y - WATCH.deck, projectile: 'crossbowBolt', aim: true, hp: WATCH.hp,
    fireInterval: WATCH.fireInterval, fireRange: WATCH.fireRange, ...options
  });
}

export const coverZone = ([chunk, localX]) => ({ x: worldX(chunk, localX) - 32, w: 64 });

// Layout thử `?layout=engine` (DBL-ENGINE): mỗi chunk một cơ chế E1–E7.
function engineTestLayout() {
  const t = ENGINE_TEST;
  setTerrain(buildTerrain(t.terrain, LEVEL1_CHUNKS));
  const fortGuard = { ...makeSoldier(...t.fortGuard), id: 'fortGuard' };
  return {
    layoutTest: 'engine',
    stakesRequired: t.stakesRequired,
    chaseSpec: t.chase,
    obstacles: [],
    hazards: [
      makeKid('herdKid', t.kid),
      makeKid('slinger', t.slinger),
      makeBuffalo(t.buffalo, t.buffaloTrigger),
      ...t.logs.map(makeLog),
      makeHazard('prop', 'flagPile', ...t.pile)
    ],
    gear: [makeGear('shield', ...t.shield, 12)],
    covers: t.covers.map(coverZone),
    stakeSpots: [makeStakeSpot(...t.flagSpots[0]), makeStakeSpot(...t.flagSpots[1], { requiresClear: ['fortGuard'] })],
    holes: terrainHoles(),
    items: [],
    enemies: [...t.patrols.map(spot => ({ ...makeSoldier(...spot), art: 'patrol' })), fortGuard],
    npcs: [],
    quizzes: []
  };
}

export function level1Content(options = {}) {
  if (options.layout === 'engine') return engineTestLayout();
  const L = LEVEL1;
  setTerrain(buildTerrain(LEVEL1_TERRAIN, LEVEL1_CHUNKS));
  const [platform1, platform2] = L.platforms;
  const content = {
    obstacles: [],
    hazards: [
      ...L.kids.map(spot => makeKid('herdKid', spot)),
      makeBuffalo(L.buffalo.at),
      ...L.caves.map(makeSnake),
      ...L.boulders.map(spot => makeRoller('boulder', spot, BOULDER)),
      ...L.logs.map(makeLog),
      ...L.boars.map(spot => makeRoller('boar', spot, BOAR)),
      makeArcher(platform1, { id: ARCHER_ID }),
      makeArcher(platform2)
    ],
    gear: [makeGear('shield', ...L.shield, 12)],
    covers: L.covers.map(coverZone),
    // Lớp vẽ riêng (render-extras.js): tâm world miệng hang, đài canh; cầu Đàm Gia.
    caves: L.caves.map(spot => worldX(...spot)),
    watchTowers: L.platforms.map(spot => worldX(...spot)),
    bridge: { broken: false },
    holes: terrainHoles(),
    items: [
      ...L.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
      makeItem(...platform1, WATCH.deck + L.bookLift, { carrier: ARCHER_ID })
    ],
    enemies: L.patrols.map(spot => ({ ...makeSoldier(...spot), art: 'patrol' })),
    npcs: [],
    quizzes: level1Quizzes(),
    pickups: [makeRestHeal(...L.rest)]
  };
  checkTerrainFootprints(content);
  return content;
}

// ---- Sự kiện mỗi frame (LEVEL.events) ----

// Trẻ đã chịu phục: phát hết `convert` thì đổi sang `herdKidCheer` (`cheer` lặp).
function updateConvertedKids() {
  const meta = getAnimMeta('EN_DBL_HERD_KID', 'convert');
  const length = meta ? animLength(meta) : 0;
  state.hazards.forEach(hazard => {
    if (hazard.sprite === 'herdKid' && hazard.converted && hazard.anim.name === 'convert' && hazard.anim.time >= length) {
      hazard.sprite = 'herdKidCheer';
    }
  });
}

// Thuần trâu xong (lần đầu): cộng điểm (Q3). Trâu lao từ phải sang trái nên lúc
// thuần người chơi thường đang quay trái — cưỡi luôn về phía trước (phải) để băng
// qua chunk 2–3 thay vì chạy ngược về đầu màn.
function updateTameBonus() {
  if (!state.mount || state.tameScored) return;
  state.mount.dir = 1;
  state.player.facing = 1;
  state.tameScored = true;
  state.score += TAME_SCORE;
  showMessage(TEXT.tameBonus(TAME_SCORE), 2400);
}

// Mốc người chú lên tiếng: thiếu sách thì giữ lại (Q2), đủ thì thoại rồi bắt đầu đuổi
// (kẻ đuổi hiện khi người chơi qua CHASE.startX ngay sau mốc).
function updateUncleTalk(p, dt) {
  if (state.uncleTalked) return;
  const talkX = worldX(...LEVEL1.uncleTalk);
  state.blockHintTimer = Math.max(0, (state.blockHintTimer || 0) - dt);
  if (p.x + p.w / 2 < talkX) return;
  const missing = state.items.length - state.itemsCollected;
  if (missing > 0) {
    p.x = talkX - p.w / 2 - 2;
    p.vx = Math.min(0, p.vx);
    if (state.blockHintTimer <= 0) {
      state.blockHintTimer = BLOCK_HINT;
      showMessage(TEXT.itemsMissing(missing));
    }
    return;
  }
  state.uncleTalked = true;
  openStory(STORY_DBL_UNCLE, () => {});
}

// Đinh Bộ Lĩnh chạy trước người chơi trong lúc đuổi (tới giữa cầu thì dừng).
function updateRunner(p, dt) {
  const runner = state.runner;
  if (!state.chase?.active || runner.phase !== 'hidden' && runner.phase !== 'run') return;
  runner.phase = 'run';
  runner.time += dt;
  runner.x = Math.min(BRIDGE.centerX, p.x + p.w / 2 + RUNNER.lead);
  runner.footY = GROUND_Y;
}

export function level1Events(p, dt) {
  updateConvertedKids();
  updateTameBonus();
  if (state.layoutTest) return;
  const tip = LEVEL1.tips[state.tipIndex];
  if (tip && p.x > worldX(tip[0], tip[1])) {
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
  updateUncleTalk(p, dt);
  updateRunner(p, dt);
}

// CHAPTER.hooks.onConvert: trẻ đầu tiên chịu phục thì nói (DBL-00 §5.1).
export function onConvert() {
  if (state.kidTalked) return;
  state.kidTalked = true;
  openStory(STORY_DBL_KID, () => {});
}

// ---- Cảnh cầu Đàm Gia (Q1, LEVEL.cutscene) ----
// CHAPTER.hooks.onChaseEnd: người chơi tới đầu cầu -> dừng điều khiển, chạy cảnh.
export function onChaseEnd() {
  if (state.layoutTest) return;
  const p = state.player;
  p.vx = 0;
  setAnim(p, 'idle');
  // Người chú thường bị bỏ xa ngoài khung: đưa tới sát mép trái khung rồi chạy vào
  // (drawChaser phát `run` khi active), tới chỗ dừng thì phát `fear` (anim `idle` khi
  // done, đồng hồ chase.age).
  const chase = state.chase;
  chase.done = false;
  chase.active = true;
  chase.stagger = 0;
  chase.x = Math.max(chase.x, state.cameraX - 30);
  state.runner.phase = 'toBridge';
  state.runner.from = state.runner.x;
  state.runner.time = 0;
  state.cutscene = { phase: 'toBridge', time: 0 };
}

// Người chú chạy tới cách người chơi BRIDGE.uncleStop px rồi đứng sợ hãi.
function updateUncleStop(p, dt) {
  const chase = state.chase;
  chase.age += dt;
  if (chase.done) return;
  const stopX = p.x + p.w / 2 - BRIDGE.uncleStop;
  chase.x = Math.min(stopX, chase.x + BRIDGE.uncleSpeed * dt);
  if (chase.x < stopX) return;
  chase.active = false;
  chase.done = true;
  chase.age = 0;
}

export function updateBridgeScene(dt) {
  const scene = state.cutscene;
  const runner = state.runner;
  const dragon = state.dragon;
  const p = state.player;
  scene.time += dt;
  runner.time += dt;
  tickAnim(p, dt);
  updateUncleStop(p, dt);
  if (scene.phase === 'toBridge') {
    const t = Math.min(1, scene.time / BRIDGE.toBridge);
    runner.x = runner.from + (BRIDGE.centerX - runner.from) * t;
    if (t < 1) return;
    // Cầu gãy, Bộ Lĩnh rơi xuống lạch.
    state.bridge.broken = true;
    runner.phase = 'fall';
    runner.vy = 0;
    scene.phase = 'fall';
    scene.time = 0;
  } else if (scene.phase === 'fall') {
    runner.vy += BRIDGE.gravity * dt;
    runner.footY += runner.vy * dt;
    if (scene.time < BRIDGE.fall) return;
    runner.phase = 'gone';
    dragon.phase = 'appear';
    dragon.time = 0;
    scene.phase = 'dragon';
    scene.time = 0;
  } else if (scene.phase === 'dragon') {
    dragon.time += dt;
    if (scene.time < BRIDGE.hold) return;
    scene.phase = 'story';
    openStory(STORY_DBL_DRAGON, () => {
      dragon.phase = 'vanish';
      dragon.time = 0;
      scene.phase = 'vanish';
      scene.time = 0;
    });
  } else if (scene.phase === 'vanish') {
    dragon.time += dt;
    const meta = getAnimMeta(BRIDGE.dragon, 'vanish');
    if (dragon.time < (meta ? animLength(meta) : 0) + .2) return;
    dragon.phase = 'hidden';
    scene.phase = 'done';
    state.cutscene = null;
    endGame(true);
  }
}

// Trường state riêng màn 1 (CHAPTER.stateFields).
export const level1StateFields = () => ({
  tipIndex: 0, uncleTalked: false, kidTalked: false, tameScored: false, blockHintTimer: 0,
  runner: { phase: 'hidden', x: 0, footY: GROUND_Y, vy: 0, time: 0, from: 0 },
  dragon: { phase: 'hidden', time: 0 }
});
