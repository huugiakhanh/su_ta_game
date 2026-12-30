// Màn 1 "Từ mái chùa đến kinh đô" (LCU-L1, docs/SUTA_LCU_TASK_L1_01.md), 12 chunk cố định (Q5):
//   - chùa Cổ Pháp 1–3: Lý Công Uẩn dẫn màn, mộc nhân xoay (dạy căn nhịp);
//   - Tràng An 4–7: hổ vồ, đá lở + hố, thuyền tự trôi + sóng trên sông Hoàng Long, nghỉ chân;
//   - Hoa Lư ban đêm 8–12: ngự lâm (Điểm huyệt), thích khách, gác ngục cầm đuốc, 3 cửa
//     ngục (cứu trung thần, không bắt buộc — Q2); Lý Công Uẩn chờ trước đích.
//   5 Quyển Sách Tinh Hoa, 4 câu hỏi.
// `?layout=engine`: layout thử cơ chế LCU-ENGINE (ENGINE_TEST trong config.js).

import { worldX, makeHazard, setTerrain, buildTerrain, terrainHoles, flatSpan, groundYAt } from '../../engine/geometry.js';
import { state } from '../../engine/state.js';
import { LEVEL } from '../../engine/chapter.js';
import { showMessage } from '../../engine/ui.js';
import { openStory } from '../../engine/dialogue.js';
import { GROUND_Y, CHUNK_W } from '../../engine/config.js';
import { getAnimMeta, animLength, frameIndex, setAnim, tickAnim } from '../../engine/animation.js';
import { drawSprite, spriteImage } from '../../engine/render/canvas.js';
import { makeEnemy, makeQuiz, makeItem, makeRestHeal, makePuzzleGate, shuffle, checkTerrainFootprints } from '../../engine/entities.js';
import {
  QUIZ, SOLDIER, LEVEL1, LEVEL1_CHUNKS, LEVEL1_TERRAIN, LEVEL1_FINISH_X, DUMMY, TIGER, ROCKFALL, ASSASSIN, JAILER,
  PRISON_GATE_HP, FINALE, STUN_FX, TEXT, WORD_PUZZLES, ENGINE_TEST
} from './config.js';
import { STORY_LCU_FINALE } from './dialogue-data.js';
import { LEVEL1_QUESTION_POOL } from './questions-data.js';

export function makeSoldier(chunk, localX, size = SOLDIER, options = {}) {
  return makeEnemy(worldX(chunk, localX) - size.w / 2, size.w, size.h, size.hp, false, options);
}

// Ngự lâm tuần trong [from, to] (local), dựng ra quay mặt sang phải.
export function makeGuard([chunk, localX, from, to]) {
  const options = { patrolMin: worldX(chunk, from), patrolMax: worldX(chunk, to) };
  return { ...makeSoldier(chunk, localX, SOLDIER, options), facing: 1 };
}

function makeJailer([chunk, localX]) {
  const center = worldX(chunk, localX);
  const options = { patrolMin: center - JAILER.patrol / 2, patrolMax: center + JAILER.patrol / 2 };
  return { ...makeSoldier(chunk, localX, JAILER, options), art: 'jailer' };
}

export function makeAssassin([chunk, localX]) {
  const center = worldX(chunk, localX);
  return { ...makeSoldier(chunk, localX, ASSASSIN), art: 'assassin', span: [center - ASSASSIN.span, center + ASSASSIN.span] };
}

const makeDummy = ([chunk, localX, phase]) => makeHazard('spinner', 'dummy', chunk, localX, { phase, hp: DUMMY.hp });
export const makeLantern = spot => makeHazard('prop', 'lantern', ...spot);
const makePrisonGate = spot => makeHazard('prop', 'prisonGate', ...spot, { hp: PRISON_GATE_HP, frees: 1 });
export const makeRockfall = spot => makeHazard('snare', 'rockfall', ...spot, ROCKFALL);

// Thuyền tự trôi + sóng ngược chiều.
function makeCrossing({ boat, wave: { at, ...wave }, floatY }) {
  return [
    makeHazard('log', 'driftBoat', ...boat, { groundY: GROUND_Y, floatY }),
    makeHazard('drift', 'wave', ...at, { groundY: GROUND_Y, floatY, ...wave })
  ];
}

// Hổ vồ: điểm rơi kẹp trong đoạn đất phẳng chứa hổ (không vồ xuống hố / sông).
function makeTiger([chunk, localX]) {
  const center = worldX(chunk, localX);
  const [x0, x1] = flatSpan(center);
  return makeHazard('pounce', 'tiger', chunk, localX, {
    hp: TIGER.hp, triggerRange: TIGER.triggerRange,
    span: [Math.max(x0 + 28, center - TIGER.spanMax), Math.min(x1 - 28, center + TIGER.spanMax)]
  });
}

// Đòn từ sau lưng (hooks.onAmbush).
export function showAmbush() {
  showMessage(TEXT.ambush);
}

// chunk 1 mộc nhân; 2 thuyền trôi + sóng; 3 lính chịu phục; 4–5 đêm tối, thích khách,
// lính cầm đuốc; 6 cung thủ (chém tên), nền trôi, sứ giả đố chữ.
function engineTestLayout() {
  const t = ENGINE_TEST;
  setTerrain(buildTerrain(t.terrain, LEVEL1_CHUNKS));
  const soldier = ([chunk, localX, art, facing]) => ({ ...makeSoldier(chunk, localX), art, facing });
  return {
    layoutTest: 'engine',
    obstacles: [],
    hazards: [
      ...t.dummies.map(makeDummy),
      ...makeCrossing(t),
      makeHazard('thrower', 'archer', ...t.archer, { projectile: 'crossbowBolt', hp: 2 })
    ],
    holes: terrainHoles(),
    items: [makeItem(...t.book)],
    enemies: [
      ...t.soldiers.map(soldier),
      ...t.assassins.map(([chunk, localX]) => ({ ...makeSoldier(chunk, localX, ASSASSIN), art: 'assassin' }))
    ],
    npcs: [],
    quizzes: [],
    darkZones: [{ x: worldX(t.dark.chunk, 0), w: t.dark.w }],
    lights: t.lights.map(([chunk, localX, lift, r]) => ({ x: worldX(chunk, localX), y: groundYAt(worldX(chunk, localX)) - lift, r })),
    puzzles: [makePuzzleGate(...t.gate, { npc: 'suTong', puzzle: WORD_PUZZLES.daiCoViet })]
  };
}

export function level1Content(options = {}) {
  if (options.layout === 'engine') return engineTestLayout();
  const L = LEVEL1;
  setTerrain(buildTerrain(LEVEL1_TERRAIN, LEVEL1_CHUNKS));
  const chosen = shuffle(LEVEL1_QUESTION_POOL).slice(0, QUIZ.level1Count);
  const darkX = worldX(...L.darkFrom);
  const onLand = [
    ...L.dummies.map(makeDummy),
    ...L.tigers.map(makeTiger),
    ...L.rockfalls.map(makeRockfall),
    ...L.lanterns.map(makeLantern),
    ...L.gates.map(makePrisonGate)
  ];
  const content = {
    obstacles: [],
    hazards: [...onLand, ...makeCrossing(L)],
    holes: terrainHoles(),
    items: L.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
    enemies: [...L.guards.map(makeGuard), ...L.assassins.map(makeAssassin), ...L.jailers.map(makeJailer)],
    npcs: [],
    quizzes: QUIZ.level1Spots.map((spot, index) => makeQuiz(...spot, chosen[index])),
    pickups: [makeRestHeal(...L.rest)],
    // Kéo quá mép phải màn để đoạn cuối không sáng dần lên.
    darkZones: [{ x: darkX, w: LEVEL1_CHUNKS * CHUNK_W + 128 - darkX }]
  };
  // Thuyền và sóng nằm trên khe sông — không kiểm.
  checkTerrainFootprints({ ...content, hazards: onLand });
  return content;
}

// Ngự lâm dựng từ `spot` (makeGuard; còn ngoài màn hình lúc này) về đầu đoạn tuần,
// quay lưng đi — để bài học Điểm huyệt luôn bắt đầu giống nhau.
export function turnGuardAway(spot) {
  const [chunk, localX, from] = spot;
  const guard = state.enemies.find(enemy => enemy.alive && !enemy.art && !enemy.alerted && enemy.patrolMin === worldX(chunk, from));
  if (!guard) return;
  guard.x = worldX(chunk, localX) - guard.w / 2;
  guard.facing = 1;
}

// Hổ thua lúc đang vồ trên không: hạ dần xuống đất (xác nằm lại nên không được lơ lửng).
function settleTigers(dt) {
  state.hazards.forEach(hazard => {
    if (hazard.sprite !== 'tiger' || hazard.alive || !hazard.lift) return;
    hazard.lift = Math.max(0, hazard.lift - TIGER.dropSpeed * dt);
  });
}

// Sóng chỉ xuất phát khi thuyền vừa rời bờ (xem LEVEL1.launch).
function launchWave() {
  const boat = state.hazards.find(hazard => hazard.sprite === 'driftBoat');
  const wave = state.hazards.find(hazard => hazard.sprite === 'wave');
  if (!boat?.span || !wave) return;
  const leaving = boat.sinking === null && boat.x - boat.span.x0 <= LEVEL1.launch;
  wave.triggerRange = leaving ? LEVEL1.wave.triggerRange : 0;
}

// ---- Sự kiện mỗi frame (LEVEL.events) ----
export function level1Events(p, dt) {
  if (state.layoutTest) {
    // Layout thử: nền chỉ tự trôi ở chunk 6.
    state.backdropDrift.speed = p.x >= ENGINE_TEST.driftFrom ? ENGINE_TEST.driftSpeed : 0;
    return;
  }
  settleTigers(dt);
  launchWave();
  const center = p.x + p.w / 2;
  const tip = LEVEL1.tips[state.tipIndex];
  if (tip && center > worldX(tip[0], tip[1])) {
    if (state.tipIndex === LEVEL1.ambushTip) turnGuardAway(LEVEL1.guards[0]);
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
  // Cảnh cuối: tới sát Lý Công Uẩn thì dừng.
  const finale = state.finale;
  if (finale.phase === 'wait' && center >= finale.x - FINALE.reach) {
    finale.phase = 'victory';
    finale.time = 0;
    p.vx = 0;
    setAnim(p, 'idle');
    state.cutscene = { phase: 'victory' };
  }
}

// LEVEL.cutscene: Lý Công Uẩn phát `victory`, giữ FINALE.hold s rồi mở thoại; đóng thoại
// thì trả điều khiển, người chơi tự đi qua đích (thiếu sách thì engine giữ lại).
export function updateFinale(dt) {
  const finale = state.finale;
  finale.time += dt;
  tickAnim(state.player, dt);
  if (finale.phase !== 'victory') return;
  const meta = getAnimMeta(FINALE.id, 'victory');
  if (finale.time < (meta ? animLength(meta) : 0) + FINALE.hold) return;
  finale.phase = 'story';
  openStory(STORY_LCU_FINALE, () => {
    finale.phase = 'done';
    state.cutscene = null;
  });
}

// Vẽ 1 ô của strip `id.name` tại (x, footY) thế giới.
function drawStrip(id, name, time, x, footY, facing = 1, loop = true) {
  const meta = getAnimMeta(id, name);
  const image = spriteImage(id, name);
  if (!meta || !image) return;
  const length = animLength(meta);
  const frame = frameIndex(meta, loop ? time % length : Math.min(time, length));
  drawSprite(image, meta, frame, Math.round(x - state.cameraX), Math.round(footY), facing);
}

// Lý Công Uẩn đứng chờ trước đích, quay trái nhìn người chơi tới.
function drawFinale(time) {
  const finale = state.finale;
  if (!finale || LEVEL.id !== 1 || state.layoutTest) return;
  const waiting = finale.phase === 'wait';
  drawStrip(FINALE.id, waiting ? 'idle' : 'victory', waiting ? time : finale.time, finale.x, finale.footY, -1, waiting);
}

// Vòng choáng trên đầu người chơi (trúng đá lở).
function drawStun(time) {
  const p = state.player;
  if (p.stun > 0) drawStrip(STUN_FX.id, STUN_FX.anim, time, p.x + p.w / 2, p.y + 4);
}

export const LEVEL1_DRAW = { beforePlayer: drawFinale, afterPlayer: drawStun };

// Trường state riêng màn 1 (CHAPTER.stateFields).
export function level1StateFields() {
  const x = LEVEL1_FINISH_X - FINALE.before;
  return { tipIndex: 0, finale: { phase: 'wait', time: 0, x, footY: groundYAt(x) } };
}
