// Định nghĩa chương Đinh Bộ Lĩnh (chương 8) cho engine màn chơi. Hợp đồng các
// trường: engine/chapter.js. Màn 1 (DBL-L1), màn 2 (DBL-L2), màn 3 trận Đỗ Động +
// kỹ năng 3 phần thưởng (DBL-L3).

import { CHUNK_W } from '../../engine/config.js';
import {
  SPRITE_ROOT, SPRITE_MANIFEST_FILE, MAP_ROOT, MAP_MANIFEST_FILE, BORROWED_MAPS, TILES, FAR_HILLS, PORTRAITS, LEVEL_SPRITES, LEVEL_URLS,
  LEVEL1_CHUNKS, LEVEL1_ZONES, LEVEL1_FINISH_X, GUIDE_LOCAL_X, CHASE, LEVEL2_CHUNKS, LEVEL2_ZONES, LEVEL2_FINISH_X, LEVEL2_FAR_HILLS, LEVEL2_STAKES_REQUIRED, ARENA, LEVEL3_ZONES,
  LEVEL3_FAR_HILLS, LEVEL3_TILES, LEVEL3_TEST_LAYOUT, CARRY,
  OBSTACLE_TYPES, QUIZ_STELE_ID, MAP_PROPS_IN_GAME, HAZARD_SPRITES, ENEMY_SPRITES, PROJECTILE_SPRITES, NPC_SPRITES,
  ITEM, PICKUPS, REWARD_NAMES, TEXT, STAKES, BURDEN_ANIMS, GEAR, SHIELD
} from './config.js';
import { QUESTIONS } from './questions-data.js';
import { NPC_DIALOGUES, CHAPTER_END, STORY_DBL_INTRO } from './dialogue-data.js';
import { SFX, MUSIC, MUSIC_FILES } from './audio-data.js';
import { level1Content, level1Events, level1StateFields, onConvert, onChaseEnd, updateBridgeScene } from './level1.js';
import { level2Content, level2Events, onStakePlanted } from './level2.js';
import { level3Content } from './level3.js';
import { updateBattle, updateCutscene, updateBossHud, onThrownHit, ENEMY_KINDS } from './boss.js';
import { DBL_SKILLS } from './skills.js';
import { DRAW_LAYERS } from './render-extras.js';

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
  // DBL-ENGINE: mốc cắm cờ (cơ chế cắm cọc), khiên lá. Vác cờ phát strip riêng
  // flag_idle/flag_run (NQ-L2 L2-E1).
  stakes: STAKES,
  burdenAnims: BURDEN_ANIMS,
  gear: GEAR,
  shield: SHIELD,
  stateFields: level1StateFields,
  // Màn 3: thùng đuốc mang + ném (MHD-ENGINE E1), kỹ năng, enemy kind của trận.
  carry: CARRY,
  skills: DBL_SKILLS,
  enemyKinds: ENEMY_KINDS,
  hooks: { onConvert, onChaseEnd, onStakePlanted, onThrownHit, updateHud: updateBossHud, draw: DRAW_LAYERS },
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
      events: level1Events,
      // Người chú đuổi tới cầu Đàm Gia (DBL-ENGINE E5); tới đầu cầu thì cảnh cầu gãy.
      chase: CHASE,
      cutscene: updateBridgeScene,
      // Đinh Bộ Lĩnh chờ người chơi ở đầu màn (thoại DBL-00 §5.1).
      guide: { npc: 'dinhBoLinh', localX: GUIDE_LOCAL_X, story: STORY_DBL_INTRO },
      testLayout: 'engine',
      introMessage: 'Màn 1: Cờ lau Hoa Lư — Cha mất sớm, cậu bé Đinh Bộ Lĩnh theo mẹ về Hoa Lư, chăn trâu cùng lũ trẻ trong vùng. Hãy cùng cậu thu đủ 5 Quyển Sách Tinh Hoa.',
      introMessageTime: 4200,
      summary: state => `Bạn thu thập ${state.itemsCollected}/5 Quyển Sách Tinh Hoa và đạt ${state.score} điểm.`
    },
    2: {
      id: 2, title: 'Màn 2: Chiêu mộ hiền tài', url: LEVEL_URLS[2],
      chunks: LEVEL2_CHUNKS, worldWidth: CHUNK_W * LEVEL2_CHUNKS, zones: LEVEL2_ZONES, finishX: LEVEL2_FINISH_X, gate: null,
      sprites: LEVEL_SPRITES[2],
      // Đồi xa đồng trũng chương 2 (DBL-L2 Q3).
      farHills: LEVEL2_FAR_HILLS,
      content: level2Content,
      events: level2Events,
      // Cắm cờ lau chiếm đồn (DBL-ENGINE E7): đủ 3/5 mới về đích.
      stakesRequired: LEVEL2_STAKES_REQUIRED,
      introMessage: 'Màn 2: Chiêu mộ hiền tài',
      summary: state => `Bạn thu thập ${state.itemsCollected}/10 Quyển Sách Tinh Hoa, cắm ${state.stakesPlanted}/5 cờ lau và đạt ${state.score} điểm.`
    },
    3: {
      id: 3, title: 'Màn 3: Phá thành Đỗ Động', url: LEVEL_URLS[3],
      chunks: 1, worldWidth: ARENA.width, zones: LEVEL3_ZONES, finishX: ARENA.width, arena: true,
      playerStartX: ARENA.playerStartX, gate: null,
      sprites: LEVEL_SPRITES[3],
      // Tường thành che đồi xa: đồi đồng trũng như màn 2; hào chông của chương 6.
      farHills: LEVEL3_FAR_HILLS,
      tiles: LEVEL3_TILES,
      content: level3Content,
      update: updateBattle,
      cutscene: updateCutscene,
      introMessage: 'Màn 3: Phá thành Đỗ Động',
      // Layout thử: ?layout=horse (vào thẳng GĐ 2; thêm ?debug=1 để đủ phần thưởng).
      testLayout: LEVEL3_TEST_LAYOUT,
      skills: true,
      summary: state => `Bạn đạt ${state.score} điểm.`
    }
  }
};
