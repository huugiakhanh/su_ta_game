// Định nghĩa chương Đinh Bộ Lĩnh (chương 8) cho engine màn chơi. Hợp đồng các
// trường: engine/chapter.js. DBL-SKELETON: 3 màn tối giản bằng asset mượn
// (PLACEHOLDER) — DBL-ENGINE + DBL-L1/L2/L3 thay nội dung.

import { CHUNK_W } from '../../engine/config.js';
import {
  SPRITE_ROOT, SPRITE_MANIFEST_FILE, MAP_ROOT, MAP_MANIFEST_FILE, BORROWED_MAPS, TILES, FAR_HILLS, PORTRAITS, LEVEL_SPRITES, LEVEL_URLS,
  LEVEL1_CHUNKS, LEVEL1_ZONES, LEVEL1_FINISH_X, LEVEL2_CHUNKS, LEVEL2_ZONES, LEVEL2_FINISH_X, ARENA, LEVEL3_ZONES,
  OBSTACLE_TYPES, QUIZ_STELE_ID, MAP_PROPS_IN_GAME, HAZARD_SPRITES, ENEMY_SPRITES, PROJECTILE_SPRITES, NPC_SPRITES,
  ITEM, PICKUPS, REWARD_NAMES, TEXT
} from './config.js';
import { QUESTIONS } from './questions-data.js';
import { NPC_DIALOGUES, CHAPTER_END } from './dialogue-data.js';
import { SFX, MUSIC, MUSIC_FILES } from './audio-data.js';
import { level1Content } from './level1.js';
import { level2Content } from './level2.js';
import { level3Content, updateArena } from './level3.js';

export const DINH_BO_LINH = {
  id: 8,
  key: 'dbl',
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
  // Tên màn + câu mô tả màn 1: DBL-00 §5.1 (duyệt 14/11/2026).
  levels: {
    1: {
      id: 1, title: 'Màn 1: Cờ lau Hoa Lư', url: LEVEL_URLS[1],
      chunks: LEVEL1_CHUNKS, worldWidth: CHUNK_W * LEVEL1_CHUNKS, zones: LEVEL1_ZONES, finishX: LEVEL1_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[1],
      content: level1Content,
      introMessage: 'Màn 1: Cờ lau Hoa Lư — Cha mất sớm, cậu bé Đinh Bộ Lĩnh theo mẹ về Hoa Lư, chăn trâu cùng lũ trẻ trong vùng. Hãy cùng cậu thu đủ 5 Quyển Sách Tinh Hoa.',
      introMessageTime: 4200,
      summary: state => `Bạn thu thập ${state.itemsCollected}/5 Quyển Sách Tinh Hoa và đạt ${state.score} điểm.`
    },
    2: {
      id: 2, title: 'Màn 2: Chiêu mộ hiền tài', url: LEVEL_URLS[2],
      chunks: LEVEL2_CHUNKS, worldWidth: CHUNK_W * LEVEL2_CHUNKS, zones: LEVEL2_ZONES, finishX: LEVEL2_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[2],
      content: level2Content,
      introMessage: 'Màn 2: Chiêu mộ hiền tài',
      summary: state => `Bạn đạt ${state.score} điểm.`
    },
    3: {
      id: 3, title: 'Màn 3: Phá thành Đỗ Động', url: LEVEL_URLS[3],
      chunks: 1, worldWidth: ARENA.width, zones: LEVEL3_ZONES, finishX: ARENA.width, arena: true,
      playerStartX: ARENA.playerStartX, gate: null,
      sprites: LEVEL_SPRITES[3],
      content: level3Content,
      update: updateArena,
      introMessage: 'Màn 3: Phá thành Đỗ Động',
      summary: state => `Bạn đạt ${state.score} điểm.`
    }
  }
};
