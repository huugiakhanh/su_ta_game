// Hằng số RIÊNG chương Lý Công Uẩn (chương 10) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// LCU-SKELETON (docs/SUTA_LCU_TASK_SKELETON_01.md): khung 3 màn chạy bằng asset
// MƯỢN — toàn bộ PLACEHOLDER, thay ở LCU-L1/L2/L3 khi có đợt Codex LCU_ART_01–03.
// Sprite + nền của chương Lê Hoàn (trỏ thẳng manifest chương 9, không chép ảnh);
// trời, tile, bia của chương 1, sách của chương 2, đồi xa chương 8 qua BORROWED_MAPS.
// Không import file nào của chương 1–9. Mọi số DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
// PLACEHOLDER — asset chương 9, thay ở LCU-L1 (đợt LCU_ART_01 tạo images/ly-cong-uan/).
export const SPRITE_ROOT = '/static/assets/images/le-hoan/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_lh.json';
export const MAP_ROOT = '/static/assets/images/le-hoan/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_lh.json';
// Asset map chương 1, 2, 8 (engine assets.js addBorrowedMaps).
export const BORROWED_MAPS = [{
  root: '/static/assets/images/trung-trac/maps-32bit/',
  manifest: 'maps_tt.json',
  ids: ['BG_TT_SKY_DAY', 'TILESET_TT_GROUND', 'TILESET_TT_TERRAIN', 'PROP_TT_QUIZ_STELE']
}, {
  root: '/static/assets/images/ba-trieu/maps-32bit/',
  manifest: 'maps_bt.json',
  ids: ['ITEM_BT_TINH_HOA']
}, {
  root: '/static/assets/images/dinh-bo-linh/maps-32bit/',
  manifest: 'maps_dbl.json',
  ids: ['BG_DBL_FAR_HOA_LU']
}];
export const TILES = { ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN' };
// PLACEHOLDER — đồi xa đá vôi Hoa Lư của chương 8 (ảnh 960×120, đáy y 230).
export const FAR_HILLS = { id: 'BG_DBL_FAR_HOA_LU', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };

// Ảnh DOM riêng chương (chân dung) — chưa có (LCU_ART_01).
export const PORTRAITS = [];

// Sprite canvas mỗi màn cần. ITEM_LND_HEAL ở mọi màn: engine drawPickups tra ảnh
// bình máu mỗi frame kể cả khi chưa có bình nào.
export const LEVEL_SPRITES = {
  1: ['EN_DBL_SQ_SPEARMAN', 'OB_BOULDER', 'ITEM_LND_HEAL'],
  2: ['EN_DBL_SQ_SPEARMAN', 'ITEM_LND_HEAL'],
  3: ['EN_DBL_SQ_SPEARMAN', 'ITEM_LND_HEAL']
};

// URL trang từng màn (route ở backend/routes/pages.py).
export const LEVEL_URLS = {
  1: '/gameplay/levels/ly-cong-uan',
  2: '/gameplay/levels/ly-cong-uan/2',
  3: '/gameplay/levels/ly-cong-uan/3'
};

// ---- Màn 1 "Từ mái chùa đến kinh đô" — PLACEHOLDER, thay ở LCU-L1 ----
// 6 chunk nền phẳng, 1 vùng. Đích cuối chunk 6, không cổng.
export const LEVEL1_CHUNKS = 6;
export const LEVEL1_ZONES = [
  { id: 'LCU1', x0: 0, x1: CHUNK_W * LEVEL1_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_THANH_HOA_FOREST' }
];
export const LEVEL1_FINISH_X = CHUNK_W * 5 + 672;
// Điểm cố định [chunk, localX]; sách [chunk, localX, độ cao trên mặt đất].
export const LEVEL1 = {
  soldiers: [[2, 520], [4, 380], [5, 560]],
  boulder: [3, 700],
  books: [[1, 480, 40], [2, 260, 40], [3, 660, 40], [4, 620, 40], [5, 260, 40]]
};
// Đá lăn tới từ phải khi người chơi cách `trigger` px (số chép từ chương 9).
export const BOULDER = { speed: -150, trigger: 440, hp: 1 };

// ---- Màn 2 "Thuận lòng người" — PLACEHOLDER, thay ở LCU-L2 ----
// 4 chunk, 2 lính, 3 câu hỏi chặn đường theo thứ tự pool NPC; chưa có NPC,
// trang kinh, đố chữ.
export const LEVEL2_CHUNKS = 4;
export const LEVEL2_ZONES = [
  { id: 'LCU2', x0: 0, x1: CHUNK_W * LEVEL2_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_HOA_LU_CAPITAL' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 3 + 672;
export const LEVEL2 = { soldiers: [[2, 600], [3, 600]] };

// ---- Màn 3 "Rồng bay lên" — PLACEHOLDER, thay ở LCU-L3 ----
// Đấu trường 1 chunk, 3 đợt lính ra từ mép phải; hết đợt 3 + hết quân thì thắng.
export const ARENA = { width: CHUNK_W, playerStartX: 170, spawnX: CHUNK_W - 60, edge: 40 };
export const LEVEL3_ZONES = [
  { id: 'LCU3', x0: 0, x1: ARENA.width, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_THAN_PHU_ESTUARY' }
];
// Mỗi đợt: quân ra ở giây `at` tính từ đầu đợt, lệch `dx` so với spawnX.
export const WAVES = {
  gap: 1.5,
  groups: [
    [{ at: 0 }, { at: 1.2, dx: -40 }],
    [{ at: 0 }, { at: 1, dx: -40 }, { at: 2 }],
    [{ at: 0 }, { at: .8, dx: -40 }, { at: 1.6 }]
  ]
};

// Câu hỏi chặn đường (điểm + luật ở engine):
//   level1Count  số câu mỗi lượt màn 1 (rút ngẫu nhiên, không trùng).
//   level1Spots  [chunk, localX] — chạm x này thì hỏi (theo thứ tự).
//   level2Spots  [chunk, localX] theo khoá pool, thứ tự Vạn Hạnh -> Đào Cam
//                Mộc -> Lý Khánh Văn (LCU-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[1, 700], [3, 160], [4, 160], [6, 160]],
  level2Spots: { vanHanh: [1, 420], daoCamMoc: [2, 420], lyKhanhVan: [3, 420] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [ITEM.sprite, QUIZ_STELE_ID];

// ---- Quân địch, hazard, đạn ----
// PLACEHOLDER — lính sứ quân EN_DBL_SQ_SPEARMAN, số đo chép từ
// le-hoan/config.js (mũi giáo ô hit 4 cách pivot +43,5; hộp đâm Y 9, cao 9).
// Thay bằng quân từng màn ở LCU-L1/L2/L3.
export const SOLDIER = { w: 22, h: 34, hp: 2 };
export const GUARD = {
  patrolRange: 96, speed: 34, aggroRange: 150,
  attackReach: 33, attackBoxY: 9, attackBoxH: 9, attackCooldown: 1.4, damage: 1
};
const SOLDIER_ART = {
  id: 'EN_DBL_SQ_SPEARMAN', behavior: 'guard',
  anims: { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', death: 'death' },
  attackMessage: 'Bạn bị lính giặc đâm trúng!', contactMessage: 'Bạn va phải lính giặc!'
};
export const ENEMY_SPRITES = {
  normal: { ...SOLDIER_ART, rules: GUARD, defeatMessage: 'Đã đánh bại lính giặc.' },
  // Màn 3: lính đấu trường đuổi khắp đấu trường.
  arena: { ...SOLDIER_ART, rules: { ...GUARD, speed: 70, aggroRange: CHUNK_W }, defeatMessage: 'Đã đánh bại lính giặc.' }
};
export const HAZARD_SPRITES = {
  // Đá lăn OB_BOULDER (có ở manifest chương 9), số đo chép từ le-hoan/config.js.
  boulder: {
    id: 'OB_BOULDER', w: 18, h: 18, anims: { move: 'roll', idle: 'roll', death: 'break' },
    hitMessage: 'Bạn bị đá lăn trúng!', breakMessage: 'Đá tảng vỡ tan!'
  }
};
export const PROJECTILE_SPRITES = {};
export const NPC_SPRITES = {};
// Bình hồi máu (chương 3, có ở manifest chương 9) — chưa có quân nào rơi.
export const PICKUPS = { heal: { id: 'ITEM_LND_HEAL', anim: 'idle' } };

// ---- Phần thưởng màn 2 (id khớp seed backend/migrations/016_ly_cong_uan.sql) ----
// Tên theo docs/SUTA_LCU_TASK_00.md §3.4 (duyệt 29/12/2026); cơ chế ở LCU-L3.
export const REWARD_NAMES = {
  BUFF_LCU_CHAN_MENH: 'Chân Mệnh Thiên Tử',
  BUFF_LCU_LONG_DAN: 'Lòng Dân',
  SK_LCU_RONG_CUON: 'Rồng Cuộn'
};

// ---- Câu chữ thông báo dùng trong engine (CHAPTER.text) ----
export const TEXT = {
  obstacleHit: 'Hãy nhảy hoặc lướt qua chướng ngại vật.',
  trapHit: 'Bạn va vào bẫy!',
  fell: 'Bạn rơi xuống hố và mất 1 máu.',
  hazardHit: 'Bạn va phải quân giặc!',
  hazardDefeated: 'Đã hạ chướng ngại vật!',
  projectileHit: 'Bạn trúng đòn của quân giặc!',
  bossContact: 'Quân giặc phản công!',
  bossDefeated: 'Đã đánh bại quân giặc!',
  bossBlocksFinish: 'Hãy hạ hết quân giặc trước.',
  rest: 'Nghỉ chân: hồi 1 máu.',
  itemPicked: (count, total) => `Đã thu thập Quyển Sách Tinh Hoa ${count}/${total}`,
  itemsMissing: count => `Bạn còn thiếu ${count} Quyển Sách Tinh Hoa.`,
  rescueHint: name => `Hãy hạ quân giặc đang vây ${name}!`,
  npcLocked: (requires, have) => `Cần ${requires} Quyển Sách Tinh Hoa (đã có ${have}).`
};
