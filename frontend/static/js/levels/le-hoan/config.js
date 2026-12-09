// Hằng số RIÊNG chương Lê Hoàn (chương 9) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// LH-L1 (docs/SUTA_LH_TASK_L1_01.md): asset riêng images/le-hoan/ (đợt LH_ART_01);
// sprite chép cùng ID từ chương 7–8 nằm trong manifest_lh.json. Trời, tile, bia câu
// hỏi của chương 1, sách của chương 2, nền Hoa Lư + đồi xa của chương 8 qua
// BORROWED_MAPS. Màn 2–3 vẫn là khung LH-SKELETON (PLACEHOLDER tới LH-L2/L3).
// Không import file nào của chương 1–8. Mọi số DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
export const SPRITE_ROOT = '/static/assets/images/le-hoan/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_lh.json';
export const MAP_ROOT = '/static/assets/images/le-hoan/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_lh.json';
// Asset map mượn (engine assets.js addBorrowedMaps): chương 1–2 + chương 8 (núi đá
// vôi Hoa Lư giữa màn 1, đồi xa; nền tạm màn 2–3 — PLACEHOLDER tới LH-L2/L3).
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
  ids: ['BG_DBL_MID_HOA_LU_KARST', 'BG_DBL_FAR_HOA_LU', 'BG_DBL_MID_HOA_LU_CAMP', 'BG_DBL_MID_DANG_CHAU']
}];
export const TILES = { ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN' };
// Đồi xa đá vôi Hoa Lư mượn chương 8 (ảnh 960×120, đáy y 230).
export const FAR_HILLS = { id: 'BG_DBL_FAR_HOA_LU', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };

// Ảnh DOM riêng chương: chân dung + 3 huy hiệu thăng chức (HUD màn 1).
export const RANK_ICONS = ['ICON_LH_RANK_1', 'ICON_LH_RANK_2', 'ICON_LH_RANK_3'];
export const PORTRAITS = ['PORTRAIT_LE_HOAN_YOUNG', ...RANK_ICONS];

// Sprite canvas mỗi màn cần. ITEM_LND_HEAL ở mọi màn: engine drawPickups tra ảnh
// bình máu mỗi frame kể cả khi chưa có bình nào.
export const LEVEL_SPRITES = {
  1: ['NPC_LE_HOAN_YOUNG', 'EN_LH_WOLF', 'EN_DBL_SQ_SPEARMAN', 'EN_DBL_SQ_ARCHER', 'OB_BOULDER', 'PJ_CROSSBOW_BOLT',
    'FX_NQ_GUST', 'ITEM_LND_HEAL'],
  2: ['EN_DBL_SQ_SPEARMAN', 'ITEM_LND_HEAL'],
  3: ['EN_DBL_SQ_SPEARMAN', 'ITEM_LND_HEAL']
};

// URL trang từng màn (route ở backend/routes/pages.py).
export const LEVEL_URLS = {
  1: '/gameplay/levels/le-hoan',
  2: '/gameplay/levels/le-hoan/2',
  3: '/gameplay/levels/le-hoan/3'
};

// ---- Màn 1 "Thập đạo tướng quân" (LH-L1, docs/SUTA_LH_TASK_L1_01.md) ----
// 12 chunk ĐẶT CỐ ĐỊNH (Q5), 3 vùng: rừng Thanh Hóa 1–4, núi đá vôi Hoa Lư 5–8,
// châu thổ có trại tàn quân sứ quân 9–12. Hoà chéo 2 vùng kề nhau do engine.
export const LEVEL1_CHUNKS = 12;
export const LEVEL1_ZONES = [
  { id: 'LH1A', x0: 0, x1: CHUNK_W * 4, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_THANH_HOA_FOREST' },
  { id: 'LH1B', x0: CHUNK_W * 4, x1: CHUNK_W * 8, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_HOA_LU_KARST' },
  { id: 'LH1C', x0: CHUNK_W * 8, x1: CHUNK_W * LEVEL1_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_DELTA_CAMP' }
];
export const LEVEL1_FINISH_X = CHUNK_W * 11 + 672;
// Lê Hoàn đứng chờ ở đầu màn (guide).
export const GUIDE_LOCAL_X = 190;
// Địa hình (48 cột × 16 px; hàng cuối = GROUND_Y; mỗi hàng '#' trên = cao thêm 16 px):
//   chunk 3 cột 21–26 (x 336–432) — hố 96 px giữa vùng gió 1;
//   chunk 4 cột 16–23 (x 256–384) — bậc đất cao 16 chia hai sói;
//   chunk 5, 7 — gờ đá vôi cao 32 cho cung thủ (nhảy lên được, tầm nhảy ~83);
//   chunk 6 — bậc đất 2 tầng (16 / 32) dưới dốc đá lăn;
//   chunk 10 — gò đất cao 16 cho cung thủ 3.
export const LEVEL1_TERRAIN = [
  { chunk: 3, rows: ['#####################......#####################'] },
  { chunk: 4, rows: ['................########........................', '################################################'] },
  { chunk: 5, rows: [
    '........................########................',
    '........................########................',
    '################################################'
  ] },
  { chunk: 6, rows: [
    '............................########............',
    '....................################............',
    '################################################'
  ] },
  { chunk: 7, rows: [
    '..............................########..........',
    '..............................########..........',
    '################################################'
  ] },
  { chunk: 10, rows: ['..........................########..............', '################################################'] }
];
// Các điểm cố định màn 1 ([chunk, localX]; sách [chunk, localX, độ cao trên mặt đất]).
export const LEVEL1 = {
  soldiers: [[1, 420], [9, 300], [9, 600], [10, 200], [11, 200], [11, 620]],
  wolves: [[2, 450], [4, 140], [4, 600], [8, 300]],
  gusts: [[3, 384], [7, 200], [11, 400]],
  archers: [[5, 448], [7, 544], [10, 480]],
  boulders: [[6, 720], [8, 650]],
  books: [[2, 220, 40], [4, 320, 48], [6, 200, 40], [8, 140, 40], [10, 330, 40]],
  rest: [7, 40],
  // Thăng chức (mục 3.1): người chơi qua x thì mở panel bậc 1 / bậc 2.
  promotions: [CHUNK_W * 4 - 40, CHUNK_W * 8 - 40],
  tips: [
    [2, 200, 'Sói rình trong rừng! Thấy sói gầm gừ thì lướt né cú vồ, rồi chém.'],
    [5, 200, 'Cung thủ nỏ trên vách đá! Nhảy lên gờ mà chém, hoặc chạy nhanh qua.'],
    [6, 380, 'Đá lăn từ sườn núi! Nhảy hoặc lướt để né.'],
    [9, 100, 'Tàn quân sứ quân còn đóng trại. Hạ chúng để mở đường!']
  ]
};
// Cảnh cuối (mục 3.2, Q1): Lê Hoàn đứng `before` px trước đích; người chơi tới cách
// ≤ `reach` px thì dừng điều khiển, Lê Hoàn phát `victory`, giữ `hold` s rồi panel
// thăng chức bậc 3. NPC_LE_HOAN_YOUNG vẽ ở lớp beforePlayer (level1.js).
export const FINALE = { id: 'NPC_LE_HOAN_YOUNG', before: 96, reach: 40, hold: .5 };
// Sói EN_LH_WOLF (ô 64×48, thân ~38×23 logic bỏ đuôi): `pounce` như hổ chương 5,
// nhỏ hơn. `span` = đoạn đất phẳng chứa sói, kẹp thêm ±spanMax px.
export const WOLF = { hp: 2, triggerRange: 200, spanMax: 200 };
// Cung thủ nỏ sứ quân trên gờ đá / gò đất (đứng trên địa hình, không cần đài).
export const ARCHER = { hp: 1, fireInterval: 2.4, fireRange: 240 };
// Đá lăn tới từ phải khi người chơi cách `trigger` px (số chép từ chương 8).
export const BOULDER = { speed: -150, trigger: 440, hp: 1 };

// ---- Màn 2 "Chiêu mộ hiền tài" — PLACEHOLDER, thay ở LH-L2 ----
// 4 chunk, 2 lính, 3 câu hỏi chặn đường theo thứ tự pool NPC; chưa có NPC, thủy
// triều, lương thảo.
export const LEVEL2_CHUNKS = 4;
export const LEVEL2_ZONES = [
  { id: 'LH2', x0: 0, x1: CHUNK_W * LEVEL2_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_HOA_LU_CAMP' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 3 + 672;
export const LEVEL2 = { soldiers: [[2, 600], [3, 600]] };

// ---- Màn 3 "Phá Tống" — PLACEHOLDER, thay ở LH-L3 ----
// Đấu trường 1 chunk, 3 đợt lính ra từ mép phải; hết đợt 3 + hết quân thì thắng.
export const ARENA = { width: CHUNK_W, playerStartX: 170, spawnX: CHUNK_W - 60, edge: 40 };
export const LEVEL3_ZONES = [
  { id: 'LH3', x0: 0, x1: ARENA.width, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_DANG_CHAU' }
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
//   level2Spots  [chunk, localX] theo khoá pool, thứ tự Phạm Cự Lượng -> Dương
//                Vân Nga -> Khuông Việt (LH-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[1, 620], [4, 700], [7, 690], [10, 680]],
  level2Spots: { phamCuLuong: [1, 420], duongVanNga: [2, 420], khuongViet: [3, 420] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [ITEM.sprite, QUIZ_STELE_ID];

// ---- Quân địch, hazard, đạn ----
// PLACEHOLDER — lính sứ quân chương 8 EN_DBL_SQ_SPEARMAN, số đo chép từ
// dinh-bo-linh/config.js (mũi giáo ô hit 4 cách pivot +43,5; hộp đâm Y 9, cao 9).
// Thay bằng quân từng màn ở LH-L1/L2/L3.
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
  // Đá lăn OB_BOULDER (chép cùng ID ở chương 8), số đo chép từ dinh-bo-linh/config.js.
  boulder: {
    id: 'OB_BOULDER', w: 18, h: 18, anims: { move: 'roll', idle: 'roll', death: 'break' },
    hitMessage: 'Bạn bị đá lăn trúng!', breakMessage: 'Đá tảng vỡ tan!'
  },
  // Sói rừng EN_LH_WOLF (LH-L1): `pounce` — warn -> vồ vòng cung (strip `pounce`,
  // code nâng) -> nghỉ `idle`. Hitbox 36×20 quanh pivot.
  wolf: {
    id: 'EN_LH_WOLF', w: 36, h: 20, warnTime: .6, leapTime: .6, leapHeight: 50, leapRange: 160, recoverTime: .8,
    anims: { idle: 'idle', warn: 'warn', leap: 'pounce', recover: 'idle', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn bị sói vồ trúng!', breakMessage: 'Đã hạ sói rừng!'
  },
  // Cung thủ nỏ sứ quân EN_DBL_SQ_ARCHER (chép cùng ID, số đo chép từ chương 8).
  archer: {
    id: 'EN_DBL_SQ_ARCHER', w: 20, h: 34, muzzle: 20, muzzleX: 13,
    anims: { idle: 'idle', throw: 'throw', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn va phải cung thủ sứ quân!', breakMessage: 'Đã hạ cung thủ sứ quân!'
  },
  // Lính thủy Chiêm (LH-ENGINE E1, Q2): lurker `lurkThrow` — bọt (vẽ bằng code) -> nổi
  // tại chỗ ném 1 lao móc ở hit_frame của `throw` -> lặn. PLACEHOLDER ảnh cung thủ
  // EN_DBL_SQ_ARCHER (muzzle chép từ dinh-bo-linh/config.js) tới LH_ART_02.
  waterSoldier: {
    id: 'EN_DBL_SQ_ARCHER', w: 20, h: 34, muzzle: 20, muzzleX: 13,
    lurkThrow: true, warnTime: .6, upTime: 1.2, diveTime: .3,
    anims: { attack: 'idle', throw: 'throw', dive: 'idle', hurt: 'hurt', death: 'death' },
    breakMessage: 'Đã hạ lính thủy!'
  },
  // Gió chướng (NQ-ENGINE E3) FX_NQ_GUST (chép cùng ID chương 7, ô 256×96): vùng đẩy
  // rộng bằng ô FX, đẩy ngược (sang trái) cả lúc đang nhảy.
  gust: {
    id: 'FX_NQ_GUST', w: 256, h: 90, dir: -1, force: 100, cycle: { off: 1.4, warn: .6, active: 2 },
    anims: { idle: 'idle', warn: 'warn', active: 'active' }
  }
};

// ---- Layout thử `?layout=engine` màn 1 (LH-ENGINE, docs/SUTA_LH_TASK_ENGINE_01.md) ----
// [chunk, localX]; mọi số DESIGN_BASELINE. Ô địa hình 16 px, 48 ô / chunk.
export const ENGINE_TEST = {
  terrain: [
    // chunk 1: khe sông local 256–512.
    { chunk: 1, rows: ['################~~~~~~~~~~~~~~~~################'] },
    // chunk 2: bờ trái cao 1 bậc (local 128–256) sát khe sông 256–512.
    { chunk: 2, rows: ['........########................................', '################~~~~~~~~~~~~~~~~################'] },
    // chunk 3: hố 96 px (local 336–432) giữa vùng gió.
    { chunk: 3, rows: ['#####################......#####################'] }
  ],
  // Lính thủy nổi giữa sông (floatY: đáy chìm dưới mặt đất).
  waterSoldiers: [[1, 384, false], [2, 384, true]],
  waterFloatY: 18,
  waterTrigger: 220,
  gust: [3, 384],
  // chunk 4: sói vồ (LH-L1 — rắn hang chương 8 không có trong manifest_lh.json).
  wolf: [4, 400]
};
export const PROJECTILE_SPRITES = {
  // Lao móc lính thủy Chiêm (LH-ENGINE E1): trúng −1 máu + kéo 64 px trong .25 s về
  // phía người ném (Q1). PLACEHOLDER ảnh PJ_CROSSBOW_BOLT (chương 8) tới LH_ART_02.
  hookSpear: {
    id: 'PJ_CROSSBOW_BOLT', anim: 'idle', w: 12, h: 3, speed: 300,
    pull: { dist: 64, time: .25 }, hitMessage: 'Bạn bị lao móc kéo về phía mép nước!'
  },
  crossbowBolt: { id: 'PJ_CROSSBOW_BOLT', anim: 'idle', w: 12, h: 3, hitMessage: 'Bạn trúng tên nỏ!' }
};
export const NPC_SPRITES = {
  leHoan: { id: 'NPC_LE_HOAN_YOUNG', portrait: 'PORTRAIT_LE_HOAN_YOUNG', anims: { idle: 'idle', talk: 'talk' } }
};
// Bình hồi máu (chương 3, chép cùng ID) — điểm nghỉ chân màn 1.
export const PICKUPS = { heal: { id: 'ITEM_LND_HEAL', anim: 'idle' } };

// ---- Phần thưởng màn 2 (id khớp seed backend/migrations/015_le_hoan.sql) ----
// Tên theo docs/SUTA_LH_TASK_00.md §3.4 (duyệt 30/11/2026); cơ chế ở LH-L3.
export const REWARD_NAMES = {
  BUFF_LH_CHI_KHI: 'Gia Tăng Chí Khí',
  BUFF_LH_LUONG_THAO: 'Lương Thảo Dồi Dào',
  SK_LH_TAM_LY: 'Đánh Đòn Tâm Lý'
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
  npcLocked: (requires, have) => `Cần ${requires} Quyển Sách Tinh Hoa (đã có ${have}).`,
  // LH-L1 (câu kỹ thuật, chốt nguyên văn ở report LH-L1).
  gustWarn: 'Gió chướng sắp thổi! Canh lúc gió lặng mà nhảy.'
};
