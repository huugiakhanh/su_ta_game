// Màn 2 "Thuận lòng người" — LCU-SKELETON, toàn bộ PLACEHOLDER (thay ở LCU-L2):
// 4 chunk, 2 lính, 3 câu hỏi chặn đường lần lượt từ pool Vạn Hạnh -> Đào
// Cam Mộc -> Lý Khánh Văn (LCU-00 §3.3). Chưa có NPC, sách, trang kinh, đố chữ.

import { makeQuiz, pick } from '../../engine/entities.js';
import { QUIZ, LEVEL2 } from './config.js';
import { NPC_QUESTION_POOLS } from './questions-data.js';
import { makeSoldier } from './level1.js';

export function level2Content() {
  return {
    obstacles: [],
    hazards: [],
    holes: [],
    items: [],
    enemies: LEVEL2.soldiers.map(spot => makeSoldier(...spot)),
    npcs: [],
    quizzes: Object.entries(QUIZ.level2Spots).map(([pool, spot]) => makeQuiz(...spot, pick(NPC_QUESTION_POOLS[pool])))
  };
}
