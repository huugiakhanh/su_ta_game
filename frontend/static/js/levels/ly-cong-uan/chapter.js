// Định nghĩa chương Lý Công Uẩn (chương 10) cho engine màn chơi. Hợp đồng các
// trường: engine/chapter.js. Màn 1 (LCU-L1), màn 2 (LCU-L2) thật; màn 3 còn là khung
// LCU-SKELETON (PLACEHOLDER), thay ở LCU-L3.

import { CHUNK_W } from '../../engine/config.js';
import {
  SPRITE_ROOT, SPRITE_MANIFEST_FILE, MAP_ROOT, MAP_MANIFEST_FILE, BORROWED_MAPS, TILES, FAR_HILLS, PORTRAITS, LEVEL_SPRITES, LEVEL_URLS,
  LEVEL1_CHUNKS, LEVEL1_ZONES, LEVEL1_FINISH_X, LEVEL2_CHUNKS, LEVEL2_ZONES, LEVEL2_FINISH_X, ARENA, LEVEL3_ZONES,
  OBSTACLE_TYPES, QUIZ_STELE_ID, MAP_PROPS_IN_GAME, HAZARD_SPRITES, ENEMY_SPRITES, PROJECTILE_SPRITES, NPC_SPRITES,
  ITEM, EXTRA_ITEMS, PICKUPS, REWARD_NAMES, TEXT, RESCUE, GUIDE_LOCAL_X
} from './config.js';
import { QUESTIONS } from './questions-data.js';
import { NPC_DIALOGUES, CHAPTER_END, STORY_LCU_INTRO } from './dialogue-data.js';
import { SFX, MUSIC, MUSIC_FILES } from './audio-data.js';
import { level1Content, level1Events, level1StateFields, updateFinale, showAmbush, LEVEL1_DRAW } from './level1.js';
import { level2Content, level2Events, level2StateFields, LEVEL2_DRAW } from './level2.js';
import { level3Content, updateArena } from './level3.js';

export const LY_CONG_UAN = {
  id: 10,
  key: 'lcu',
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
  extraItems: EXTRA_ITEMS,
  pickups: PICKUPS,
  quizStele: QUIZ_STELE_ID,
  questions: QUESTIONS,
  dialogues: NPC_DIALOGUES,
  rewards: REWARD_NAMES,
  chapterEnd: CHAPTER_END,
  text: TEXT,
  // Trung thần cứu ở màn 1 (`rescued`) -> bình an cộng thêm ở màn 3 (LCU-L3).
  rescue: RESCUE,
  stateFields: () => ({ ...level1StateFields(), ...level2StateFields() }),
  hooks: { draw: { ...LEVEL1_DRAW, ...LEVEL2_DRAW }, onAmbush: showAmbush },
  audio: { sfx: SFX, music: MUSIC, musicFiles: MUSIC_FILES },
  // Tên màn + câu mô tả màn 1: LCU-00 §5.1 (duyệt 29/12/2026).
  levels: {
    1: {
      id: 1, title: 'Màn 1: Từ mái chùa đến kinh đô', url: LEVEL_URLS[1],
      chunks: LEVEL1_CHUNKS, worldWidth: CHUNK_W * LEVEL1_CHUNKS, zones: LEVEL1_ZONES, finishX: LEVEL1_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[1],
      testLayout: 'engine',
      content: level1Content,
      events: level1Events,
      // Cảnh cuối: Lý Công Uẩn nhận việc canh giữ cung vua.
      cutscene: updateFinale,
      guide: { npc: 'lyCongUan', localX: GUIDE_LOCAL_X, story: STORY_LCU_INTRO },
      introMessage: 'Màn 1: Từ mái chùa đến kinh đô — Cậu bé Lý Công Uẩn được nhà sư Lý Khánh Văn nuôi dạy trong chùa. Lớn lên, chàng vào kinh đô Hoa Lư giúp nước. Hãy cùng chàng thu đủ 5 Quyển Sách Tinh Hoa.',
      introMessageTime: 4200,
      summary: state => `Bạn thu thập ${state.itemsCollected}/5 Quyển Sách Tinh Hoa, cứu được ${state.rescued}/${RESCUE.max} trung thần và đạt ${state.score} điểm.`
    },
    2: {
      id: 2, title: 'Màn 2: Thuận lòng người', url: LEVEL_URLS[2],
      chunks: LEVEL2_CHUNKS, worldWidth: CHUNK_W * LEVEL2_CHUNKS, zones: LEVEL2_ZONES, finishX: LEVEL2_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[2],
      content: level2Content,
      events: level2Events,
      // Trang kinh mang sang màn 3: thêm lượt ném kinh (LCU-L3).
      saveStakes: state => state.extraCollected.sutra || 0,
      introMessage: 'Màn 2: Thuận lòng người',
      summary: state => `Bạn thu thập ${state.itemsCollected}/10 Quyển Sách Tinh Hoa, ${state.extraCollected.sutra || 0}/6 trang kinh và đạt ${state.score} điểm.`
    },
    3: {
      id: 3, title: 'Màn 3: Rồng bay lên', url: LEVEL_URLS[3],
      chunks: 1, worldWidth: ARENA.width, zones: LEVEL3_ZONES, finishX: ARENA.width, arena: true,
      playerStartX: ARENA.playerStartX, gate: null,
      sprites: LEVEL_SPRITES[3],
      content: level3Content,
      update: updateArena,
      introMessage: 'Màn 3: Rồng bay lên',
      summary: state => `Bạn đạt ${state.score} điểm.`
    }
  }
};
