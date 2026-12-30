// Màn 2 "Thuận lòng người" (LCU-L2, docs/SUTA_LCU_TASK_L2_01.md), 10 chunk cố định (Q4):
//   - làng Diên Uẩn 1–3 (ngày): ngự lâm, hố, cây gạo; Vạn Hạnh (cần 3 sách);
//   - cung điện Hoa Lư 4–7 (đêm): 2 thích khách, sứ giả Tống; Đào Cam Mộc (cần 6);
//   - bến thuyền Hoàng Long 8–10 (ngày): đá lở, sứ giả Tống, hố; Lý Khánh Văn (cần 10).
//   Mỗi NPC 2 lính vây + 1 bia rút câu từ pool của NPC đó. 6 trang kinh không bắt buộc,
//   số trang ghi vào `stakes` khi qua màn (dùng ở màn 3).

import { worldX, setTerrain, buildTerrain, terrainHoles, groundYAt } from '../../engine/geometry.js';
import {
  makeEnemy, makeNpc, makeQuiz, makeItem, makeExtra, makeRestHeal, makePuzzleGate, pick, checkTerrainFootprints, checkNpcClearance
} from '../../engine/entities.js';
import { state } from '../../engine/state.js';
import { LEVEL } from '../../engine/chapter.js';
import { images } from '../../engine/assets.js';
import { showMessage } from '../../engine/ui.js';
import { VIEW_W } from '../../engine/config.js';
import { ctx, drawMapImage, mapWidth, mapHeight } from '../../engine/render/canvas.js';
import {
  QUIZ, SOLDIER, LEVEL2, LEVEL2_CHUNKS, LEVEL2_TERRAIN, LEVEL2_NPCS, CAPTORS, WORD_PUZZLES, KAPOK_TREE_ID
} from './config.js';
import { NPC_QUESTION_POOLS } from './questions-data.js';
import { makeGuard, makeAssassin, makeLantern, makeRockfall, turnGuardAway } from './level1.js';

// 2 ngự lâm vây NPC: chịu phục (alive = false) là NPC nói chuyện được.
function makeCaptors(npc) {
  return CAPTORS.map(side => ({
    ...makeEnemy(npc.centerX + side.dx - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false, {
      patrolMin: npc.centerX + side.patrol[0], patrolMax: npc.centerX + side.patrol[1]
    }),
    captorOf: npc.id
  }));
}

// Sứ giả đố chữ: gợi ý hiện ngay trong lời thách đố (Q1).
function makeEnvoy([chunk, localX, key]) {
  const puzzle = WORD_PUZZLES[key];
  return makePuzzleGate(chunk, localX, { npc: 'suTong', puzzle: { ...puzzle, intro: `${puzzle.intro} — ${puzzle.hint}` } });
}

export function level2Content() {
  const L = LEVEL2;
  setTerrain(buildTerrain(LEVEL2_TERRAIN, LEVEL2_CHUNKS));
  const npcs = Object.entries(LEVEL2_NPCS).map(([id, [chunk, localX, requires]]) => makeNpc(id, chunk, localX, { requires }));
  const content = {
    obstacles: [],
    hazards: [...L.lanterns.map(makeLantern), ...L.rockfalls.map(makeRockfall)],
    holes: terrainHoles(),
    items: L.books.map(spot => makeItem(...spot)),
    extras: L.sutras.map(spot => makeExtra('sutra', ...spot)),
    pickups: [makeRestHeal(...L.rest)],
    enemies: [...L.guards.map(makeGuard), ...L.assassins.map(makeAssassin), ...npcs.flatMap(makeCaptors)],
    npcs,
    puzzles: L.envoys.map(makeEnvoy),
    quizzes: npcs.map(npc => makeQuiz(...QUIZ.level2Spots[npc.id], pick(NPC_QUESTION_POOLS[npc.id]), npc.id)),
    darkZones: [{ x: worldX(L.dark.chunk, 0), w: L.dark.w, alpha: L.dark.alpha }]
  };
  // Sứ giả cũng chặn đường như NPC nên cùng luật khoảng trống.
  checkNpcClearance({ ...content, hazards: L.rockfalls.map(makeRockfall), npcs: [...npcs, ...content.puzzles] });
  checkTerrainFootprints({ ...content, npcs: [...npcs, ...content.puzzles] });
  return content;
}

// ---- Sự kiện mỗi frame (LEVEL.events) ----
export function level2Events(p) {
  const center = p.x + p.w / 2;
  const away = LEVEL2.away[state.awayIndex];
  if (away && center > worldX(...away.at)) {
    state.awayIndex += 1;
    turnGuardAway(LEVEL2.guards[away.guard]);
  }
  const tip = LEVEL2.tips[state.tipIndex];
  if (tip && center > worldX(tip[0], tip[1])) {
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
}

// Cây gạo sét đánh: chỉ để ngắm, đứng sau mọi nhân vật.
function drawKapokTree() {
  if (LEVEL.id !== 2) return;
  const image = images.maps.props[KAPOK_TREE_ID]?.image;
  if (!image) return;
  const w = mapWidth(image);
  const h = mapHeight(image);
  const x = worldX(...LEVEL2.kapok);
  const left = Math.round(x - w / 2 - state.cameraX);
  if (left < -w || left > VIEW_W) return;
  drawMapImage(ctx, image, 0, 0, w, h, left, groundYAt(x) - h + 1);
}

export const LEVEL2_DRAW = { beforeNpcs: drawKapokTree };

// Trường state riêng màn 2 (gộp vào CHAPTER.stateFields).
export function level2StateFields() {
  return { awayIndex: 0 };
}
