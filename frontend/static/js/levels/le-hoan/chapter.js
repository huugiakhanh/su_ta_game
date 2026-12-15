// Định nghĩa chương Lê Hoàn (chương 9) cho engine màn chơi. Hợp đồng các
// trường: engine/chapter.js. Màn 1 (LH-L1), màn 2 (LH-L2), màn 3 (LH-L3).

import { CHUNK_W } from '../../engine/config.js';
import {
  SPRITE_ROOT, SPRITE_MANIFEST_FILE, MAP_ROOT, MAP_MANIFEST_FILE, BORROWED_MAPS, TILES, FAR_HILLS, PORTRAITS, LEVEL_SPRITES, LEVEL_URLS,
  LEVEL1_CHUNKS, LEVEL1_ZONES, LEVEL1_FINISH_X, LEVEL2_CHUNKS, LEVEL2_ZONES, LEVEL2_FINISH_X, LEVEL3_CHUNKS, LEVEL3_ZONES,
  LEVEL3_START_X, LEVEL3_TIDE, STAKES, BURDEN_ANIMS,
  OBSTACLE_TYPES, QUIZ_STELE_ID, MAP_PROPS_IN_GAME, HAZARD_SPRITES, ENEMY_SPRITES, PROJECTILE_SPRITES, NPC_SPRITES,
  ITEM, PICKUPS, REWARD_NAMES, TEXT, GUIDE_LOCAL_X, LEVEL2_TIDE, EXTRA_ITEMS
} from './config.js';
import { QUESTIONS } from './questions-data.js';
import { NPC_DIALOGUES, CHAPTER_END, STORY_LH_INTRO } from './dialogue-data.js';
import { SFX, MUSIC, MUSIC_FILES } from './audio-data.js';
import { level1Content, level1Events, updateFinale, level1StateFields, LEVEL1_DRAW } from './level1.js';
import { level2Content, level2Events, level2StateFields, onCallHelp, LEVEL2_DRAW } from './level2.js';
import { level3Content } from './level3.js';
import { updateBattle, updateCutscene, updateBossHud, ENEMY_KINDS } from './boss.js';
import { LH_SKILLS } from './skills.js';
import { LEVEL3_DRAW } from './render-extras.js';

// Gộp lớp vẽ của 3 màn: trùng tên lớp thì vẽ lần lượt (lớp của màn khác tự thoát).
function mergeLayers(...layers) {
  const names = new Set(layers.flatMap(Object.keys));
  return Object.fromEntries([...names].map(name => [name, time => layers.forEach(layer => layer[name]?.(time))]));
}

export const LE_HOAN = {
  id: 9,
  key: 'lh',
  spriteRoot: SPRITE_ROOT,
  spriteManifest: SPRITE_MANIFEST_FILE,
  mapRoot: MAP_ROOT,
  mapManifest: MAP_MANIFEST_FILE,
  borrowedMaps: BORROWED_MAPS,
  tiles: TILES,
  farHills: FAR_HILLS,
  mapProps: MAP_PROPS_IN_GAME,
  domSprites: PORTRAITS,
  sprites: {
    obstacles: OBSTACLE_TYPES,
    hazards: HAZARD_SPRITES,
    enemies: ENEMY_SPRITES,
    projectiles: PROJECTILE_SPRITES,
    npcs: NPC_SPRITES
  },
  item: ITEM,
  pickups: PICKUPS,
  quizStele: QUIZ_STELE_ID,
  questions: QUESTIONS,
  dialogues: NPC_DIALOGUES,
  rewards: REWARD_NAMES,
  chapterEnd: CHAPTER_END,
  text: TEXT,
  audio: { sfx: SFX, music: MUSIC, musicFiles: MUSIC_FILES },
  // Bao lương thảo màn 2 (LH-L2, PH-ENGINE E6) — HUD #extraHud.
  extraItems: EXTRA_ITEMS,
  // Trường state riêng: màn 1 thăng chức + cảnh cuối (LH-L1), màn 2 bồ câu (LH-L2).
  stateFields: () => ({ ...level1StateFields(), ...level2StateFields() }),
  // Lớp vẽ: Lê Hoàn chờ trước đích (màn 1), bồ câu thám báo (màn 2). Thám báo gọi viện
  // -> chương sinh lính giáo Tống sau lưng người chơi (LH-L2 E1).
  // Màn 3 (LH-L3): lớp vẽ trận + ô boss trên HUD.
  hooks: { draw: mergeLayers(LEVEL1_DRAW, LEVEL2_DRAW, LEVEL3_DRAW), onCallHelp, updateHud: updateBossHud },
  // Màn 3: Hầu Nhân Bảo, kỹ năng từ phần thưởng màn 2, cắm cọc (NQ-ENGINE E5).
  enemyKinds: ENEMY_KINDS,
  skills: LH_SKILLS,
  stakes: STAKES,
  burdenAnims: BURDEN_ANIMS,
  // Tên màn + câu mô tả màn 1: LH-00 §5.1 (duyệt 30/11/2026).
  levels: {
    1: {
      id: 1, title: 'Màn 1: Thập đạo tướng quân', url: LEVEL_URLS[1],
      chunks: LEVEL1_CHUNKS, worldWidth: CHUNK_W * LEVEL1_CHUNKS, zones: LEVEL1_ZONES, finishX: LEVEL1_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[1],
      content: level1Content,
      events: level1Events,
      // Cảnh cuối: Lê Hoàn giơ đao + thăng chức Thập đạo tướng quân (LH-L1 Q1).
      cutscene: updateFinale,
      // Lê Hoàn chờ người chơi ở đầu màn (thoại LH-00 §5.1).
      guide: { npc: 'leHoan', localX: GUIDE_LOCAL_X, story: STORY_LH_INTRO },
      // Layout thử cơ chế LH-ENGINE: ?layout=engine.
      testLayout: 'engine',
      introMessage: 'Màn 1: Thập đạo tướng quân — Cậu bé Lê Hoàn mồ côi cha mẹ, được một vị quan họ Lê nhận nuôi. Lớn lên, chàng theo Đinh Liễn đi dẹp loạn. Hãy cùng chàng thu đủ 5 Quyển Sách Tinh Hoa.',
      introMessageTime: 4200,
      summary: state => `Bạn thu thập ${state.itemsCollected}/5 Quyển Sách Tinh Hoa và đạt ${state.score} điểm.`
    },
    2: {
      id: 2, title: 'Màn 2: Chiêu mộ hiền tài', url: LEVEL_URLS[2],
      chunks: LEVEL2_CHUNKS, worldWidth: CHUNK_W * LEVEL2_CHUNKS, zones: LEVEL2_ZONES, finishX: LEVEL2_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[2],
      content: level2Content,
      events: level2Events,
      // Thủy triều bãi cửa biển chunk 4–6 (NQ-ENGINE E2).
      tide: LEVEL2_TIDE,
      // Số bao lương thảo ghi vào cột `stakes` (LH-L2 E2) -> bình máu rơi thêm ở màn 3.
      saveStakes: state => state.extraCollected.rice || 0,
      introMessage: 'Màn 2: Chiêu mộ hiền tài',
      summary: state => `Bạn thu thập ${state.itemsCollected}/10 Quyển Sách Tinh Hoa, ${state.extraCollected.rice || 0}/6 bao lương thảo và đạt ${state.score} điểm.`
    },
    3: {
      id: 3, title: 'Màn 3: Phá Tống', url: LEVEL_URLS[3],
      chunks: LEVEL3_CHUNKS, worldWidth: CHUNK_W * LEVEL3_CHUNKS, zones: LEVEL3_ZONES, finishX: CHUNK_W * LEVEL3_CHUNKS,
      arena: true, playerStartX: LEVEL3_START_X, gate: null,
      sprites: LEVEL_SPRITES[3],
      // Layout thử: ?layout=ships, ?layout=chilang (level3.js; thêm ?debug=1 để đủ phần thưởng).
      content: level3Content,
      update: updateBattle,
      cutscene: updateCutscene,
      tide: LEVEL3_TIDE,
      skills: true,
      introMessage: 'Màn 3: Phá Tống',
      summary: state => `Bạn đạt ${state.score} điểm.`
    }
  }
};
