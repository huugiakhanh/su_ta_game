// Hằng số RIÊNG chương Đinh Bộ Lĩnh (chương 8) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// DBL-SKELETON (docs/SUTA_DBL_TASK_SKELETON_01.md): khung 3 màn chạy bằng asset
// MƯỢN — toàn bộ PLACEHOLDER, thay ở DBL-L1/L2/L3 khi có đợt Codex DBL_ART_01–03.
// Sprite + nền của chương Ngô Quyền (trỏ thẳng manifest chương 7, không chép
// ảnh); trời, tile, bia câu hỏi của chương 1, sách của chương 2, đồi xa của
// chương 3 qua BORROWED_MAPS. Không import file nào của chương 1–7. Mọi số
// DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
// PLACEHOLDER — asset chương 7, thay ở DBL-L1 (đợt DBL_ART_01 tạo images/dinh-bo-linh/).
export const SPRITE_ROOT = '/static/assets/images/ngo-quyen/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_nq.json';
export const MAP_ROOT = '/static/assets/images/ngo-quyen/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_nq.json';
// Asset map chương 1–3 (engine assets.js addBorrowedMaps).
export const BORROWED_MAPS = [{
  root: '/static/assets/images/trung-trac/maps-32bit/',
  manifest: 'maps_tt.json',
  ids: ['BG_TT_SKY_DAY', 'TILESET_TT_GROUND', 'TILESET_TT_TERRAIN', 'PROP_TT_QUIZ_STELE']
}, {
  root: '/static/assets/images/ba-trieu/maps-32bit/',
  manifest: 'maps_bt.json',
  ids: ['ITEM_BT_TINH_HOA']
}, {
  root: '/static/assets/images/ly-nam-de/maps-32bit/',
  manifest: 'maps_lnd.json',
  ids: ['BG_LND_FAR_MIDLANDS']
}];
export const TILES = { ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN' };
export const FAR_HILLS = { id: 'BG_LND_FAR_MIDLANDS', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };

// Ảnh DOM riêng chương (chân dung) — chưa có (DBL_ART_01).
export const PORTRAITS = [];

// Sprite canvas mỗi màn cần. ITEM_LND_HEAL ở mọi màn: engine drawPickups tra ảnh
// bình máu mỗi frame kể cả khi chưa có bình nào.
export const LEVEL_SPRITES = {
  1: ['EN_NQ_KCT_SPEARMAN', 'OB_BOULDER', 'ITEM_LND_HEAL'],
  2: ['EN_NQ_KCT_SPEARMAN', 'ITEM_LND_HEAL'],
  3: ['EN_NQ_KCT_SPEARMAN', 'ITEM_LND_HEAL']
};

// URL trang từng màn (route ở backend/routes/pages.py).
export const LEVEL_URLS = {
  1: '/gameplay/levels/dinh-bo-linh',
  2: '/gameplay/levels/dinh-bo-linh/2',
  3: '/gameplay/levels/dinh-bo-linh/3'
};

// ---- Màn 1 "Cờ lau Hoa Lư" — PLACEHOLDER, thay ở DBL-L1 ----
// 6 chunk nền phẳng, 1 vùng. Đích cuối chunk 6, không cổng.
export const LEVEL1_CHUNKS = 6;
export const LEVEL1_ZONES = [
  { id: 'DBL1', x0: 0, x1: CHUNK_W * LEVEL1_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_NQ_MID_NORTH_ROAD' }
];
export const LEVEL1_FINISH_X = CHUNK_W * 5 + 672;
// Điểm cố định [chunk, localX]; sách [chunk, localX, độ cao trên mặt đất].
export const LEVEL1 = {
  soldiers: [[2, 520], [4, 380], [5, 560]],
  boulder: [3, 700],
  books: [[1, 480, 40], [2, 260, 40], [3, 660, 40], [4, 620, 40], [5, 260, 40]]
};
// Đá lăn tới từ phải khi người chơi cách `trigger` px (số chép từ chương 7).
export const BOULDER = { speed: -150, trigger: 440, hp: 1 };

// ---- Màn 2 "Chiêu mộ hiền tài" — PLACEHOLDER, thay ở DBL-L2 ----
// 4 chunk, 2 lính, 3 câu hỏi chặn đường theo thứ tự pool NPC; chưa có NPC, đồn, cờ.
export const LEVEL2_CHUNKS = 4;
export const LEVEL2_ZONES = [
  { id: 'DBL2', x0: 0, x1: CHUNK_W * LEVEL2_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_NQ_MID_RIVERSIDE_FOREST' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 3 + 672;
export const LEVEL2 = { soldiers: [[2, 600], [3, 600]] };

// ---- Màn 3 "Phá thành Đỗ Động" — PLACEHOLDER, thay ở DBL-L3 ----
// Đấu trường 1 chunk, 3 đợt lính ra từ mép phải; hết đợt 3 + hết quân thì thắng.
export const ARENA = { width: CHUNK_W, playerStartX: 170, spawnX: CHUNK_W - 60, edge: 40 };
export const LEVEL3_ZONES = [
  { id: 'DBL3', x0: 0, x1: ARENA.width, sky: 'BG_TT_SKY_DAY', mid: 'BG_NQ_MID_DAI_LA_OUTSKIRTS' }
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
//   level2Spots  [chunk, localX] theo khoá pool, thứ tự Trần Lãm -> Phạm Bạch Hổ
//                -> Đinh Điền & Nguyễn Bặc (DBL-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[1, 700], [3, 160], [4, 160], [6, 160]],
  level2Spots: { tranLam: [1, 420], phamBachHo: [2, 420], dinhDienNguyenBac: [3, 420] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — PLACEHOLDER sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [ITEM.sprite, QUIZ_STELE_ID];

// ---- Quân địch, hazard, đạn ----
// PLACEHOLDER — lính giáo chương 7 EN_NQ_KCT_SPEARMAN, số đo chép từ ngo-quyen/config.js
// (mũi giáo ô hit 4 ở +44,5 từ pivot): thay bằng quân sách Bông ở DBL-L1.
export const SOLDIER = { w: 22, h: 34, hp: 2 };
export const GUARD = {
  patrolRange: 96, speed: 34, aggroRange: 150,
  attackReach: 34, attackBoxY: 10, attackBoxH: 9, attackCooldown: 1.4, damage: 1
};
const SOLDIER_ART = {
  id: 'EN_NQ_KCT_SPEARMAN', behavior: 'guard',
  anims: { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', death: 'death' },
  attackMessage: 'Bạn bị lính giặc đánh trúng!', contactMessage: 'Bạn va phải lính giặc!'
};
export const ENEMY_SPRITES = {
  normal: { ...SOLDIER_ART, rules: GUARD, defeatMessage: 'Đã đánh bại lính giặc.' },
  // Màn 3: lính đấu trường đuổi khắp đấu trường.
  arena: { ...SOLDIER_ART, rules: { ...GUARD, speed: 70, aggroRange: CHUNK_W }, defeatMessage: 'Đã đánh bại lính giặc.' }
};
export const HAZARD_SPRITES = {
  // PLACEHOLDER — đá lăn chương 7 (OB_BOULDER), số đo chép từ ngo-quyen/config.js.
  boulder: {
    id: 'OB_BOULDER', w: 18, h: 18, anims: { move: 'roll', idle: 'roll', death: 'break' },
    hitMessage: 'Bạn bị đá lăn trúng!', breakMessage: 'Đá tảng vỡ tan!'
  }
};
export const PROJECTILE_SPRITES = {};
export const NPC_SPRITES = {};
// Bình hồi máu (chương 3) — chưa có quân nào rơi.
export const PICKUPS = { heal: { id: 'ITEM_LND_HEAL', anim: 'idle' } };

// ---- Phần thưởng màn 2 (id khớp seed backend/migrations/014_dinh_bo_linh.sql) ----
// Tên theo docs/SUTA_DBL_TASK_00.md §3.4 (duyệt 14/11/2026); cơ chế ở DBL-L3.
export const REWARD_NAMES = {
  BUFF_DBL_BO_HAI: 'Binh Lực Bố Hải',
  SK_DBL_DANG_CHAU: 'Thần Tướng Đằng Châu',
  SK_DBL_CO_LAU: 'Kỵ Binh Cờ Lau'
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
