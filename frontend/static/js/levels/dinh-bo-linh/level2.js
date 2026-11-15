// Màn 2 "Chiêu mộ hiền tài" (DBL-L2, docs/SUTA_DBL_TASK_L2_01.md): 10 chunk ĐẶT CỐ ĐỊNH —
// Bố Hải Khẩu (1–3) -> châu thổ Đằng Châu (4–7) -> doanh trại Hoa Lư (8–10).
//   - 3 NPC: Trần Lãm (chunk 2, cần 3 sách), Phạm Bạch Hổ (chunk 6, cần 6), Đinh Điền &
//     Nguyễn Bặc (chunk 10, cần 10); mỗi NPC 2 lính sứ quân vây + 1 bia rút câu từ
//     pool của NPC đó (DBL-00 §3.3).
//   - 5 đồn sứ quân (DBL-ENGINE E7): hạ hết quân giữ đồn thì đống cờ trước cổng mở,
//     vác cờ lau tới mốc trước đồn, bấm Đánh để cắm; cần 3 mới về đích (`stakes`).
//   - Lính tuần (tầm nhìn một phía) + bụi lau, cung thủ trên đài, heo rừng, 2 khe
//     sông có thân cây trôi, 1 điểm nghỉ chân.
// Mọi số DESIGN_BASELINE.

import { worldX, setTerrain, buildTerrain, terrainHoles, makeHazard } from '../../engine/geometry.js';
import {
  makeEnemy, makeNpc, makeQuiz, makeItem, makeStakeSpot, makeRestHeal, pick, checkTerrainFootprints, checkNpcClearance
} from '../../engine/entities.js';
import { state } from '../../engine/state.js';
import { showMessage } from '../../engine/ui.js';
import { QUIZ, SOLDIER, LEVEL2, LEVEL2_CHUNKS, LEVEL2_TERRAIN, LEVEL2_NPCS, CAPTORS, FORT, BOAR, TEXT } from './config.js';
import { NPC_QUESTION_POOLS } from './questions-data.js';
import { makeSoldier, makeRoller, makeLog, makeArcher, coverZone } from './level1.js';

const soldier = (spot, art, id) => ({ ...makeSoldier(...spot), art, ...(id ? { id } : {}) });

// 2 lính sứ quân vây NPC: tuần trong đoạn [min, max] quanh tâm NPC, `captorOf` giữ hội thoại.
function makeCaptors(npc) {
  return CAPTORS.map(side => ({
    ...makeEnemy(npc.centerX + side.dx - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false, {
      patrolMin: npc.centerX + side.patrol[0], patrolMax: npc.centerX + side.patrol[1]
    }),
    art: 'sq',
    captorOf: npc.id
  }));
}

// Mỗi đồn: mốc cắm ở chân cột cờ, quân giữ đồn có id riêng -> `requiresClear` (E7).
function buildForts() {
  const forts = [];
  const stakeSpots = [];
  const enemies = [];
  const hazards = [];
  const watchTowers = [];
  LEVEL2.forts.forEach((fort, index) => {
    const [chunk, localX] = fort.at;
    const keep = [];
    (fort.guards || []).forEach((spot, k) => {
      const id = `fort${index + 1}-guard${k + 1}`;
      enemies.push(soldier(spot, 'sq', id));
      keep.push(id);
    });
    (fort.patrols || []).forEach((spot, k) => {
      const id = `fort${index + 1}-patrol${k + 1}`;
      enemies.push(soldier(spot, 'sqPatrol', id));
      keep.push(id);
    });
    if (fort.archer) {
      const id = `fort${index + 1}-archer`;
      hazards.push(makeArcher(fort.archer, { id }, 'sqArcher'));
      watchTowers.push(worldX(...fort.archer));
      keep.push(id);
    }
    const spot = makeStakeSpot(chunk, localX + FORT.flagX, { requiresClear: keep });
    stakeSpots.push(spot);
    // Đống cờ ngoài mép trái đồn: khoá (`flagPileLocked`) tới khi hạ hết quân giữ đồn.
    const pile = makeHazard('prop', 'flagPileLocked', chunk, localX + FORT.pileDx);
    hazards.push(pile);
    forts.push({ x: worldX(chunk, localX), spot, pile, keep, done: false });
  });
  return { forts, stakeSpots, enemies, hazards, watchTowers };
}

export function level2Content() {
  const L = LEVEL2;
  setTerrain(buildTerrain(LEVEL2_TERRAIN, LEVEL2_CHUNKS));
  const npcs = Object.entries(LEVEL2_NPCS).map(([id, [chunk, localX, requires]]) => makeNpc(id, chunk, localX, { requires }));
  const fortContent = buildForts();
  const content = {
    obstacles: [],
    hazards: [
      ...fortContent.hazards,
      ...L.logs.map(makeLog),
      ...L.boars.map(({ at, trigger }) => makeRoller('boar', at, { ...BOAR, trigger }))
    ],
    covers: L.covers.map(coverZone),
    // Lớp vẽ riêng (render-extras.js): đồn (`held`/`taken` theo mốc), đài canh.
    forts: fortContent.forts,
    watchTowers: fortContent.watchTowers,
    stakeSpots: fortContent.stakeSpots,
    holes: terrainHoles(),
    items: L.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
    pickups: [makeRestHeal(...L.rest)],
    enemies: [
      ...L.patrols.map(spot => soldier(spot, 'sqPatrol')),
      ...fortContent.enemies,
      ...npcs.flatMap(makeCaptors)
    ],
    npcs,
    // Bia trước mỗi NPC: 1 câu rút ngẫu nhiên trong pool của NPC (DBL-00 §3.3).
    quizzes: npcs.map(npc => makeQuiz(...QUIZ.level2Spots[npc.id], pick(NPC_QUESTION_POOLS[npc.id]), npc.id))
  };
  checkNpcClearance(content);
  checkTerrainFootprints(content);
  return content;
}

const alive = id => [...state.enemies, ...state.hazards].some(item => item.id === id && item.alive);
const overlaps = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

// Đồn hết quân giữ thì mở đống cờ trước cổng; chạm đống còn khoá thì nhắc (mỗi
// PILE_HINT giây). Đang vác thì không đánh được, engine không cho bỏ cờ -> chỉ cho
// vác khi đồn đã sạch quân để người chơi không bị kẹt giữa quân giữ đồn.
const PILE_HINT = 2.5;
function updateFlagPiles(p, dt) {
  state.pileHintTimer = Math.max(0, (state.pileHintTimer || 0) - dt);
  state.forts?.forEach(fort => {
    if (fort.done || fort.pile.sprite !== 'flagPileLocked') return;
    if (!fort.keep.some(alive)) {
      fort.pile.sprite = 'flagPile';
    } else if (!p.burden && state.pileHintTimer <= 0 && overlaps(p, fort.pile)) {
      state.pileHintTimer = PILE_HINT;
      showMessage(TEXT.pileGuarded);
    }
  });
}

// CHAPTER.hooks.onStakePlanted (chơi thử 15/11):
//   - cờ lên ngọn cọc tre của đồn: render-extras.js vẽ cờ ở `flagFootY` (bỏ hố + đá kê
//     ở chân sprite); bản engine tự vẽ (theo spot.footY) đẩy ra ngoài khung để khỏi
//     vẽ trùng một cờ thấp có hố đất lơ lửng giữa cột;
//   - đống cờ của đồn hết dùng — không cho vác thêm, vì cờ thừa không còn chỗ cắm (đồn
//     khác còn quân giữ) mà đang vác thì không đánh được.
const OFFSCREEN_Y = 4000;
export function onStakePlanted(spot) {
  const fort = state.forts?.find(item => item.spot === spot);
  if (!fort) return;
  spot.flagFootY = spot.footY - FORT.poleLift;
  spot.footY = OFFSCREEN_Y;
  fort.done = true;
  fort.pile.sprite = 'flagPileLocked';
}

// Sự kiện mỗi frame: mở đống cờ, câu hướng dẫn (1 lần mỗi câu, theo thứ tự x).
export function level2Events(p, dt) {
  updateFlagPiles(p, dt);
  const tip = LEVEL2.tips[state.tipIndex];
  if (tip && p.x > worldX(tip[0], tip[1])) {
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
}
