// Màn 1 "Thập đạo tướng quân" (LH-L1, docs/SUTA_LH_TASK_L1_01.md), 12 chunk cố định (Q5):
//   - rừng Thanh Hóa 1–4: Lê Hoàn dẫn màn, sói vồ, gió chướng + hố; cuối vùng thăng chức 1;
//   - núi đá vôi Hoa Lư 5–8: cung thủ nỏ trên gờ đá, đá lăn, nghỉ chân, gió 2, sói 4;
//     cuối vùng thăng chức 2;
//   - châu thổ có trại tàn quân 9–12: tàn quân giáo ngắn, cung thủ trên gò, gió đồng;
//     Lê Hoàn chờ trước đích -> giơ đao + thăng chức 3 (cảnh cố định — Q1) -> về đích.
//   5 Quyển Sách Tinh Hoa, 4 câu hỏi, 1 nghỉ chân. Thăng chức chỉ là thoại + huy hiệu
//   HUD (#rankBadge trong le-hoan.html), không đổi sức mạnh.
// Layout thử `?layout=engine` (LH-ENGINE). Mọi số DESIGN_BASELINE.

import { GROUND_Y } from '../../engine/config.js';
import { worldX, makeHazard, setTerrain, buildTerrain, terrainHoles, flatSpan, groundYAt } from '../../engine/geometry.js';
import { makeEnemy, makeQuiz, makeItem, makeRestHeal, shuffle, checkTerrainFootprints } from '../../engine/entities.js';
import { state } from '../../engine/state.js';
import { LEVEL } from '../../engine/chapter.js';
import { showMessage, setSpriteImage } from '../../engine/ui.js';
import { openStory } from '../../engine/dialogue.js';
import { playSfx } from '../../engine/audio.js';
import { getAnimMeta, animLength, frameIndex, setAnim, tickAnim } from '../../engine/animation.js';
import { drawSprite, spriteImage } from '../../engine/render/canvas.js';
import {
  QUIZ, SOLDIER, LEVEL1, LEVEL1_CHUNKS, LEVEL1_TERRAIN, LEVEL1_FINISH_X, BOULDER, WOLF, ARCHER, FINALE,
  RANK_ICONS, ENGINE_TEST
} from './config.js';
import { STORY_LH_RANKS, RANK_NAMES } from './dialogue-data.js';
import { LEVEL1_QUESTION_POOL } from './questions-data.js';

export function makeSoldier(chunk, localX) {
  return makeEnemy(worldX(chunk, localX) - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false);
}

// Đá lăn tới từ phải khi người chơi cách BOULDER.trigger px.
function makeBoulder(chunk, localX) {
  return makeHazard('roller', 'boulder', chunk, localX, {
    speed: BOULDER.speed, triggerX: worldX(chunk, localX) - BOULDER.trigger, hp: BOULDER.hp
  });
}

// Sói vồ: điểm rơi kẹp trong đoạn đất phẳng chứa sói (không vồ xuống hố / lên bậc).
function makeWolf(chunk, localX) {
  const center = worldX(chunk, localX);
  const [x0, x1] = flatSpan(center);
  return makeHazard('pounce', 'wolf', chunk, localX, {
    hp: WOLF.hp, triggerRange: WOLF.triggerRange,
    span: [Math.max(x0 + 20, center - WOLF.spanMax), Math.min(x1 - 20, center + WOLF.spanMax)]
  });
}

// Cung thủ nỏ đứng trên gờ đá / gò đất (makeHazard lấy mặt đất tại tâm).
function makeArcher(chunk, localX) {
  return makeHazard('thrower', 'archer', chunk, localX, {
    projectile: 'crossbowBolt', aim: true, hp: ARCHER.hp, fireInterval: ARCHER.fireInterval, fireRange: ARCHER.fireRange
  });
}

export const makeGust = (chunk, localX) => makeHazard('gust', 'gust', chunk, localX);

// Mỗi lượt rút QUIZ.level1Count câu KHÔNG trùng, đặt lần lượt vào level1Spots.
function level1Quizzes() {
  const chosen = shuffle(LEVEL1_QUESTION_POOL).slice(0, QUIZ.level1Count);
  return chosen.map((stt, index) => makeQuiz(...QUIZ.level1Spots[index], stt));
}

// Layout thử `?layout=engine` (LH-ENGINE): chunk 1–2 lính thủy ném lao móc (thẳng /
// nhắm lên bờ cao), chunk 3 vùng gió + hố, chunk 4 sói vồ (thay rắn hang — LH-L1).
function engineTestLayout() {
  const t = ENGINE_TEST;
  setTerrain(buildTerrain(t.terrain, LEVEL1_CHUNKS));
  const waterSoldier = ([chunk, localX, aim], index) => makeHazard('lurker', 'waterSoldier', chunk, localX, {
    id: `waterSoldier${index + 1}`, groundY: GROUND_Y, floatY: t.waterFloatY, hp: 2,
    triggerRange: t.waterTrigger, projectile: 'hookSpear', aim
  });
  return {
    layoutTest: 'engine',
    obstacles: [],
    hazards: [...t.waterSoldiers.map(waterSoldier), makeGust(...t.gust), makeWolf(...t.wolf)],
    holes: terrainHoles(),
    items: [],
    enemies: [],
    npcs: [],
    quizzes: []
  };
}

export function level1Content(options = {}) {
  if (options.layout === 'engine') return engineTestLayout();
  const L = LEVEL1;
  setTerrain(buildTerrain(LEVEL1_TERRAIN, LEVEL1_CHUNKS));
  const content = {
    obstacles: [],
    hazards: [
      ...L.wolves.map(spot => makeWolf(...spot)),
      ...L.gusts.map(spot => makeGust(...spot)),
      ...L.archers.map(spot => makeArcher(...spot)),
      ...L.boulders.map(spot => makeBoulder(...spot))
    ],
    holes: terrainHoles(),
    items: L.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
    enemies: L.soldiers.map(spot => makeSoldier(...spot)),
    npcs: [],
    quizzes: level1Quizzes(),
    pickups: [makeRestHeal(...L.rest)]
  };
  // Vùng gió cố ý phủ qua hố (bài học nhảy bị đẩy lệch) — không kiểm vùng gió.
  checkTerrainFootprints({ ...content, hazards: content.hazards.filter(hazard => hazard.kind !== 'gust') });
  return content;
}

// ---- Huy hiệu thăng chức trên HUD (mục 3.1, Q4) ----
// `state.rank` 0..3; phần tử #rankBadge chỉ có ở template le-hoan.html. Đồng bộ mỗi
// frame (rẻ: chỉ đổi DOM khi bậc khác bậc đang hiện) — chơi lại màn thì tự ẩn.
function syncRankBadge() {
  const box = document.getElementById('rankBadge');
  if (!box) return;
  const rank = state.rank || 0;
  if (Number(box.dataset.rank || 0) === rank) return;
  box.dataset.rank = String(rank);
  box.hidden = rank === 0;
  if (rank === 0) return;
  const img = box.querySelector('img');
  if (img) setSpriteImage(img, RANK_ICONS[rank - 1]);
  box.title = RANK_NAMES[rank - 1];
  box.setAttribute('aria-label', `Thăng chức: ${RANK_NAMES[rank - 1]}`);
}

// Mở panel thăng chức bậc `rank` (1..3); đóng panel thì huy hiệu lên bậc.
function promote(rank, onDone = () => {}) {
  openStory(STORY_LH_RANKS[rank - 1], () => {
    state.rank = Math.max(state.rank, rank);
    playSfx('reward');
    syncRankBadge();
    onDone();
  });
}

// ---- Sự kiện mỗi frame (LEVEL.events) ----
export function level1Events(p) {
  syncRankBadge();
  if (state.layoutTest) return;
  const center = p.x + p.w / 2;
  const tip = LEVEL1.tips[state.tipIndex];
  if (tip && center > worldX(tip[0], tip[1])) {
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
  // Thăng chức bậc 1 / 2 khi qua cuối vùng rừng / núi đá vôi (mỗi mốc 1 lần).
  const next = state.promoted;
  if (next < LEVEL1.promotions.length && center > LEVEL1.promotions[next]) {
    state.promoted += 1;
    promote(next + 1);
    return;
  }
  // Cảnh cuối (Q1): tới sát Lê Hoàn thì dừng, giơ đao, thăng chức 3.
  const finale = state.finale;
  if (finale.phase === 'wait' && center >= finale.x - FINALE.reach) {
    finale.phase = 'victory';
    finale.time = 0;
    p.vx = 0;
    setAnim(p, 'idle');
    state.cutscene = { phase: 'victory' };
  }
}

// LEVEL.cutscene: Lê Hoàn phát `victory`, giữ FINALE.hold s rồi panel bậc 3; đóng
// panel thì trả điều khiển, người chơi tự đi qua đích (thiếu sách thì engine giữ lại).
export function updateFinale(dt) {
  const finale = state.finale;
  finale.time += dt;
  tickAnim(state.player, dt);
  if (finale.phase !== 'victory') return;
  const meta = getAnimMeta(FINALE.id, 'victory');
  if (finale.time < (meta ? animLength(meta) : 0) + FINALE.hold) return;
  finale.phase = 'story';
  promote(3, () => {
    finale.phase = 'done';
    state.cutscene = null;
  });
}

// Lớp vẽ beforePlayer: Lê Hoàn đứng chờ trước đích (`idle`), giơ đao (`victory`,
// giữ ô cuối). Quay trái nhìn người chơi tới.
function drawFinale(time) {
  const finale = state.finale;
  if (!finale || LEVEL.id !== 1 || state.layoutTest) return;
  const name = finale.phase === 'wait' ? 'idle' : 'victory';
  const meta = getAnimMeta(FINALE.id, name);
  const image = spriteImage(FINALE.id, name);
  if (!meta || !image) return;
  const length = animLength(meta);
  const t = name === 'idle' ? time % length : Math.min(finale.time, length);
  const screenX = Math.round(finale.x - state.cameraX);
  drawSprite(image, meta, frameIndex(meta, t), screenX, Math.round(finale.footY), -1);
}

export const LEVEL1_DRAW = { beforePlayer: drawFinale };

// Trường state riêng màn 1 (CHAPTER.stateFields).
export function level1StateFields() {
  const x = LEVEL1_FINISH_X - FINALE.before;
  return {
    tipIndex: 0, promoted: 0, rank: 0,
    finale: { phase: 'wait', time: 0, x, footY: groundYAt(x) }
  };
}
