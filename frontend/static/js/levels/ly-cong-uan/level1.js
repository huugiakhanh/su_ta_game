// Màn 1 "Từ mái chùa đến kinh đô" — LCU-SKELETON, toàn bộ PLACEHOLDER (thay ở LCU-L1):
// 6 chunk nền phẳng, 3 lính, 1 đá lăn, 5 Quyển Sách cố định, 4 câu hỏi chặn
// đường rút từ LEVEL1_QUESTION_POOL. Đích cuối màn, cần đủ 5 sách.

import { worldX, makeHazard } from '../../engine/geometry.js';
import { makeEnemy, makeQuiz, makeItem, shuffle } from '../../engine/entities.js';
import { QUIZ, SOLDIER, LEVEL1, BOULDER } from './config.js';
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

export function level1Content() {
  const chosen = shuffle(LEVEL1_QUESTION_POOL).slice(0, QUIZ.level1Count);
  return {
    obstacles: [],
    hazards: [makeBoulder(...LEVEL1.boulder)],
    holes: [],
    items: LEVEL1.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
    enemies: LEVEL1.soldiers.map(spot => makeSoldier(...spot)),
    npcs: [],
    quizzes: QUIZ.level1Spots.map((spot, index) => makeQuiz(...spot, chosen[index]))
  };
}
