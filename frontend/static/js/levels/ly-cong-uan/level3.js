// Màn 3 "Rồng bay lên" (LCU-L3): đấu trường 1 chunk là boong thuyền rồng. Trận ở
// boss.js, kỹ năng ở skills.js, lớp vẽ ở render-extras.js.
// Layout thử (kèm ?debug=1): `?layout=monster` vào thẳng GĐ 2, `?layout=finale` vào thẳng GĐ 3.

import { readProgress } from '../../engine/progress.js';
import { createBattle } from './boss.js';

export function level3Content(options) {
  const layout = new URLSearchParams(window.location.search).get('layout');
  return {
    obstacles: [], hazards: [], holes: [], items: [], enemies: [], npcs: [], quizzes: [],
    // Không chạy bộ vào màn: người chơi không đi trên mặt nước.
    ...(options.intro ? { intro: { phase: 'done', onDone: null } } : {}),
    battle: createBattle({
      rescued: readProgress().rescued, stakes: options.stakes,
      start: ['monster', 'finale'].includes(layout) ? layout : null
    })
  };
}
