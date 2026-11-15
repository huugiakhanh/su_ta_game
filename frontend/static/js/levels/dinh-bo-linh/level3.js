// Màn 3 "Phá thành Đỗ Động" (DBL-L3, docs/archive/SUTA_DBL_TASK_L3_01.md): đấu trường 1 chunk
// trước thành Đỗ Động lúc chạng vạng. Dựng hào chông, 2 kho lương, lính khiên giáo
// (số theo số đồn chiếm ở màn 2), Đỗ Cảnh Thạc trên đài, thùng đuốc đầu tiên; diễn
// biến ở boss.js. Mọi số DESIGN_BASELINE.

import { makeEnemy } from '../../engine/entities.js';
import { setTerrain, buildTerrain, terrainHoles } from '../../engine/geometry.js';
import { createAnim } from '../../engine/animation.js';
import { GROUND_Y } from '../../engine/config.js';
import { LEVEL3_TERRAIN, LEVEL3_TEST_LAYOUT, GRANARY, TOWER, SHIELD_GUARD, BOSS, VOLLEY } from './config.js';

// Số lính khiên giáo theo số đồn đã chiếm ở màn 2 (DBL-00 §3.4): mỗi đồn trên mức tối
// thiểu bớt 1 lính. Vào màn bằng URL (chưa có tiến trình) tính mức tối thiểu.
export function guardCount(stakes) {
  const forts = Math.max(SHIELD_GUARD.minForts, stakes || 0);
  return Math.max(SHIELD_GUARD.min, Math.min(SHIELD_GUARD.base, SHIELD_GUARD.base - (forts - SHIELD_GUARD.minForts)));
}

// Lính khiên giáo: enemy kind `ddGuard` (boss.js), gác quanh `post`.
export function makeShieldGuard(post, index) {
  return {
    ...makeEnemy(post.x - SHIELD_GUARD.w / 2, SHIELD_GUARD.w, SHIELD_GUARD.h, SHIELD_GUARD.hp, false, {}),
    art: 'ddGuard', kind: 'ddGuard', facing: -1, walking: false, post, slot: index,
    turnTimer: 0, attackCooldown: 1 + index * .4, blockedTime: 0, stun: 0, action: null, leaving: false
  };
}

// Kho lương: enemy kind `granary` (không có máu thật — chỉ thùng đuốc làm cháy).
function makeGranary(x, index) {
  return {
    ...makeEnemy(x - GRANARY.w / 2, GRANARY.w, GRANARY.h, 1, false, {}),
    art: 'granary', kind: 'granary', facing: 1, walking: false, passive: true, noBar: true, harmless: true,
    slot: index, state: 'idle', stateTime: 0
  };
}

// Đỗ Cảnh Thạc: enemy kind `thac` (boss.js đổi `art` thac <-> thacHorse theo GĐ).
// GĐ 1 đứng trên sàn đài (chân ở GROUND_Y − TOWER.deck), quay trái về phía người chơi.
function makeThac(onTower) {
  return {
    ...makeEnemy(TOWER.x - BOSS.w / 2, BOSS.w, BOSS.h, BOSS.hp, true),
    y: (onTower ? GROUND_Y - TOWER.deck : GROUND_Y) - BOSS.h,
    art: 'thac', kind: 'thac', facing: -1, noBar: true,
    mode: 'idle', modeTime: 0, hit: false, turnTimer: 0, hurtTime: 0, blockedTime: 0
  };
}

// `options.layout === 'horse'`: vào thẳng GĐ 2 (kho đã cháy, lính đã rút).
// `options.stakes` = số đồn đã chiếm ở màn 2 (engine NQ-L3).
export function level3Content(options = {}) {
  const test = options.layout === LEVEL3_TEST_LAYOUT;
  setTerrain(buildTerrain(LEVEL3_TERRAIN, 1));
  const granaries = GRANARY.xs.map((x, index) => makeGranary(x, index));
  const count = test ? 0 : guardCount(options.stakes);
  const guards = SHIELD_GUARD.posts.slice(0, count).map((post, index) => makeShieldGuard(post, index));
  const boss = makeThac(!test);
  return {
    obstacles: [], items: [], npcs: [], quizzes: [], hazards: [],
    holes: terrainHoles(),
    enemies: [...granaries, ...guards, boss],
    battle: {
      test, phase: test ? 2 : 1, started: false, stakes: options.stakes || 0, guardCount: count,
      granaries, guards, boss, lit: 0,
      volley: { timer: VOLLEY.interval * .6, warn: null }, bolts: [],
      torchTimer: 0, torchHintShown: false, intro: null, horse: null, healDropped: false,
      fxs: [], hintTimer: 0, anim: createAnim('idle')
    }
  };
}
