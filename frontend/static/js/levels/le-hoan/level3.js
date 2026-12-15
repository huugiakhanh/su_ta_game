// Màn 3 "Phá Tống" (LH-L3, docs/SUTA_LH_TASK_L3_01.md): dựng 2 trận địa trong 1 thế giới
// 3 chunk — cửa sông Bạch Đằng (bờ, bãi triều, đống cọc, 6 mốc, thuyền nhỏ) và ải Chi
// Lăng (đất phẳng). Diễn biến GĐ 0–3 + cutscene ở boss.js. Mọi số DESIGN_BASELINE.

import { makeHazard, setTerrain, buildTerrain, terrainHoles } from '../../engine/geometry.js';
import { makeStakeSpot } from '../../engine/entities.js';
import { GROUND_Y } from '../../engine/config.js';
import { LEVEL3_CHUNKS, LEVEL3_TERRAIN, BACH_DANG, STAKE_FIELD, PLAYER_BOAT } from './config.js';

// Layout thử: `?layout=ships` (vào thẳng GĐ 1 với 3 cọc), `?layout=chilang` (vào thẳng
// GĐ 2). Đọc ở đây vì LEVEL.testLayout của engine chỉ nhận 1 tên mỗi màn.
const TEST_LAYOUTS = ['ships', 'chilang'];
const TEST_STAKES = [1, 3, 5];

function testLayout() {
  const layout = new URLSearchParams(window.location.search).get('layout');
  return TEST_LAYOUTS.includes(layout) ? layout : null;
}

// `options.stakes` = số bao lương thảo màn 2 (LH-L2 E2) -> số lần rơi bình máu.
export function level3Content(options = {}) {
  setTerrain(buildTerrain(LEVEL3_TERRAIN, LEVEL3_CHUNKS));
  const test = testLayout();
  const pile = makeHazard('prop', 'stakePile', 1, STAKE_FIELD.pileX);
  const boat = makeHazard('boat', 'boat', 1, PLAYER_BOAT.x, { floatY: PLAYER_BOAT.float, groundY: GROUND_Y });
  const stakeSpots = STAKE_FIELD.spots.map(x => makeStakeSpot(1, x));
  if (test) TEST_STAKES.forEach(index => { stakeSpots[index].planted = true; });
  return {
    obstacles: [], items: [], npcs: [], quizzes: [], enemies: [],
    holes: terrainHoles(),
    hazards: [pile, boat],
    stakeSpots,
    stakesPlanted: test ? TEST_STAKES.length : 0,
    arenaBounds: BACH_DANG,
    battle: {
      test, phase: 0, started: false,
      rice: Math.max(0, Math.min(6, options.stakes || 0)),
      pile, boat,
      // GĐ 0: pha triều frame trước, số lần đã báo triều lên.
      tidePhase: 'low', tides: 0,
      // GĐ 1: cọc ngầm { x, broken }, thuyền đang trên sông, số thuyền đã mắc cọc / chìm.
      flooded: false, stakes: [], ship: null, shipTimer: 0, impaled: 0, sunk: 0,
      // GĐ 2–3.
      boss: null, waves: [], rain: null, ambushes: 0, combo: 0, ghost: null,
      fxs: [], hintTimer: 0, king: null, flag: null, flagX: 0
    }
  };
}
