// Hằng số RIÊNG chương Lê Hoàn (chương 9) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// LH-L1 (docs/SUTA_LH_TASK_L1_01.md): asset riêng images/le-hoan/ (đợt LH_ART_01);
// sprite chép cùng ID từ chương 7–8 nằm trong manifest_lh.json. Trời, tile, bia câu
// hỏi của chương 1, sách của chương 2, nước chương 3, bãi triều chương 7, nền Hoa Lư +
// đồi xa của chương 8 qua BORROWED_MAPS. LH-L2 (docs/SUTA_LH_TASK_L2_01.md): màn 2
// (đợt LH_ART_02). LH-L3 (docs/SUTA_LH_TASK_L3_01.md): màn 3 (đợt LH_ART_03).
// Không import file nào của chương 1–8. Mọi số DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
export const SPRITE_ROOT = '/static/assets/images/le-hoan/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_lh.json';
export const MAP_ROOT = '/static/assets/images/le-hoan/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_lh.json';
// Asset map mượn (engine assets.js addBorrowedMaps): chương 1–2, nước chương 3, bãi
// triều chương 7, chương 8 (núi đá vôi Hoa Lư giữa màn 1, đồi xa).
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
  ids: ['PROP_LND_RIVER_WATER']
}, {
  root: '/static/assets/images/ngo-quyen/maps-32bit/',
  manifest: 'maps_nq.json',
  ids: ['PROP_NQ_TIDAL_FLAT']
}, {
  root: '/static/assets/images/dinh-bo-linh/maps-32bit/',
  manifest: 'maps_dbl.json',
  ids: ['BG_DBL_MID_HOA_LU_KARST', 'BG_DBL_FAR_HOA_LU']
}];
// Mặt nước khe sông `'~'` (ảnh nước PROP_LND_RIVER_WATER: 6 hàng trên trong suốt, số
// chép chương 7) + bãi triều `','` lúc nước ròng (PROP_NQ_TIDAL_FLAT, đỉnh ở GROUND_Y).
export const TILES = {
  ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN',
  water: 'PROP_LND_RIVER_WATER', waterLift: -2, waterDeep: '#56341f',
  flat: 'PROP_NQ_TIDAL_FLAT', flatLift: 0
};
// Đồi xa đá vôi Hoa Lư mượn chương 8 (ảnh 960×120, đáy y 230).
export const FAR_HILLS = { id: 'BG_DBL_FAR_HOA_LU', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };

// Ảnh DOM riêng chương: chân dung + 3 huy hiệu thăng chức (HUD màn 1) + chân dung 4 NPC
// màn 2 + icon 3 phần thưởng + chân dung Hầu Nhân Bảo (ô boss HUD) và Lê Hoàn làm vua.
export const RANK_ICONS = ['ICON_LH_RANK_1', 'ICON_LH_RANK_2', 'ICON_LH_RANK_3'];
export const PORTRAITS = [
  'PORTRAIT_LE_HOAN_YOUNG', ...RANK_ICONS,
  'PORTRAIT_PHAM_CU_LUONG', 'PORTRAIT_DUONG_VAN_NGA', 'PORTRAIT_KHUONG_VIET', 'PORTRAIT_PHAP_THUAN',
  'ICON_BUFF_LH_CHI_KHI', 'ICON_BUFF_LH_LUONG_THAO', 'ICON_SK_LH_TAM_LY',
  'PORTRAIT_HAU_NHAN_BAO', 'PORTRAIT_LE_HOAN_KING'
];

// Sprite canvas mỗi màn cần. ITEM_LND_HEAL ở mọi màn: engine drawPickups tra ảnh
// bình máu mỗi frame kể cả khi chưa có bình nào.
export const LEVEL_SPRITES = {
  // Màn 1 + layout thử (lính thủy Chiêm + lao móc thật từ LH-L2).
  1: ['NPC_LE_HOAN_YOUNG', 'EN_LH_WOLF', 'EN_DBL_SQ_SPEARMAN', 'EN_DBL_SQ_ARCHER', 'OB_BOULDER', 'PJ_CROSSBOW_BOLT',
    'FX_NQ_GUST', 'ITEM_LND_HEAL', 'EN_CHAM_MARINE', 'PJ_CHAM_HOOK_SPEAR'],
  2: ['NPC_PHAM_CU_LUONG', 'NPC_DUONG_VAN_NGA', 'NPC_KHUONG_VIET_PHAP_THUAN', 'EN_SONG_SPEARMAN', 'EN_SONG_SCOUT',
    'FX_SONG_PIGEON', 'EN_CHAM_MARINE', 'PJ_CHAM_HOOK_SPEAR', 'TR_LH_ROCKFALL', 'ITEM_LH_RICE_BAG', 'FX_NQ_GUST',
    'ITEM_LND_HEAL'],
  3: ['OB_NQ_STAKE_PILE', 'OB_NQ_STAKE_SPOT', 'OB_NQ_HIDDEN_STAKE', 'OB_NQ_BOAT', 'OB_SONG_WARSHIP', 'PJ_FIRE_ARROW',
    'FX_NQ_WOOD_SPLINTER', 'FX_NQ_SPLASH', 'BOSS_HAU_NHAN_BAO_HORSE', 'BOSS_HAU_NHAN_BAO', 'PJ_LH_BLADE_WAVE',
    'FX_LH_ARROW_RAIN', 'FX_BT_STUN', 'FX_BT_ARMOR_SPARK', 'NPC_LE_HOAN_KING', 'OB_LH_DAI_CO_VIET_FLAG', 'ITEM_LND_HEAL']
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

// ---- Màn 2 "Chiêu mộ hiền tài" (LH-L2, docs/SUTA_LH_TASK_L2_01.md) ----
// 10 chunk ĐẶT CỐ ĐỊNH, 3 vùng: kinh đô Hoa Lư 1–3, cửa biển Thần Phù 4–7, đường lên
// biên ải Lạng Sơn 8–10. Mọi số DESIGN_BASELINE.
export const LEVEL2_CHUNKS = 10;
export const LEVEL2_ZONES = [
  { id: 'LH2A', x0: 0, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_HOA_LU_CAPITAL' },
  { id: 'LH2B', x0: CHUNK_W * 3, x1: CHUNK_W * 7, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_THAN_PHU_ESTUARY' },
  { id: 'LH2C', x0: CHUNK_W * 7, x1: CHUNK_W * LEVEL2_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_LANG_SON_PASS' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 9 + 700;
// Thủy triều (NQ-ENGINE E2) như màn 2 Ngô Quyền: bãi `,` ngập 6 s mỗi 16 s.
export const LEVEL2_TIDE = { low: 8, warn: 2, high: 6, rise: 0 };
// Địa hình (48 cột × 16 px; `~` sông cố định, `,` bãi triều):
//   chunk 4 cột 15–32 (x 240–528, 288 px) — bãi triều, 3 cọc;
//   chunk 5 cột 6–19 (x 96–320, 224 px) — sông, 2 cọc + lính thủy 1 ném thẳng;
//           cột 28–39 (x 448–640, 192 px) — bãi triều, 2 cọc;
//   chunk 6 cột 8–25 (x 128–416, 288 px) — bãi triều, 3 cọc;
//           cột 30–41 (x 480–672, 192 px) — sông, 2 cọc + lính thủy 2 nhắm lên cọc.
export const LEVEL2_TERRAIN = [
  { chunk: 4, rows: ['###############,,,,,,,,,,,,,,,,,,###############'] },
  { chunk: 5, rows: ['######~~~~~~~~~~~~~~########,,,,,,,,,,,,########'] },
  { chunk: 6, rows: ['########,,,,,,,,,,,,,,,,,,####~~~~~~~~~~~~######'] }
];
// Cọc gỗ đứng PROP_LH_TIDE_POST (ảnh 32×64, mặt ván ở hàng 0, ván rộng 29,5): bục rộng
// `w`, mặt bục cao `height` trên mặt đất (thân cọc dài hơn, phần dưới chìm sau nước).
export const TIDE_POST = { sprite: 'PROP_LH_TIDE_POST', w: 28, height: 40 };
// Các điểm cố định màn 2 ([chunk, localX]; sách/gạo [chunk, localX, độ cao trên đất];
// cọc = tâm cọc; lính thủy [chunk, localX, nhắm?]).
export const LEVEL2 = {
  soldiers: [[1, 560]],
  scouts: [[2, 400], [9, 300]],
  patrols: [[9, 560]],
  posts: [[4, 312], [4, 384], [4, 456], [5, 160], [5, 256], [5, 512], [5, 576], [6, 200], [6, 272], [6, 344],
    [6, 528], [6, 624]],
  waterSoldiers: [[5, 208, false], [6, 576, true]],
  rockfalls: [[8, 480], [8, 600], [9, 680]],
  gusts: [[8, 200]],
  books: [[1, 250, 40], [1, 700, 40], [2, 620, 40], [4, 384, 60], [5, 704, 40], [6, 272, 60],
    [8, 140, 40], [8, 700, 40], [9, 150, 40], [9, 450, 40]],
  rice: [[1, 420, 12], [2, 200, 12], [4, 620, 12], [6, 740, 12], [8, 380, 12], [9, 620, 12]],
  rest: [7, 40],
  tips: [
    [1, 60, 'Quân Tống sắp kéo sang. Hãy tìm người tài và gom lương thảo cho đại quân!'],
    [2, 120, 'Thám báo Tống chỉ nhìn phía trước. Lẻn tới sau lưng mà đánh, đừng để nó thấy lâu!'],
    [4, 120, 'Bãi cửa biển hay ngập nước. Khi triều lên, hãy đứng trên cọc gỗ.'],
    [5, 40, 'Lính thủy Chiêm nấp dưới nước! Thấy bọt nổi lên thì tránh lao móc.'],
    [8, 380, 'Đá lở trong hẻm núi! Thấy đá rung thì chạy nhanh qua.']
  ]
};
// Lính thủy nổi trong khe sông (đáy chìm `floatY` dưới mặt đất), nổi khi người chơi cách
// `trigger` px (số layout thử LH-ENGINE).
export const WATER_SOLDIER = { floatY: 18, trigger: 220, hp: 1 };
// Đá lở (snare): treo cao `dropHeight`, công tắc ẩn rộng `triggerWidth`.
export const ROCKFALL = { dropHeight: 90, triggerWidth: 24 };
// Thám báo Tống: lính viện (giáo Tống) hiện sau lưng người chơi cách `behind` px.
export const SCOUT = { w: 20, h: 34, hp: 1, behind: 240 };
// NPC: [chunk, localX, số sách cần]. Khoá trùng khoá pool câu hỏi (LH-00 §3.3).
export const LEVEL2_NPCS = {
  phamCuLuong: [3, 560, 3],
  duongVanNga: [7, 560, 6],
  khuongViet: [10, 560, 10]
};
// 2 lính Tống vây mỗi NPC: tâm lệch `dx`, tuần trong [patrol] so với tâm NPC (như chương 8).
export const CAPTORS = [{ dx: -100, patrol: [-170, -30] }, { dx: 48, patrol: [-60, 80] }];
// Bồ câu thám báo (FX_SONG_PIGEON, ô 16×16): bay chéo lên phải từ lồng (ô 4 `signal`,
// lồng cao ~39 trên chân, lệch +5) trong `time` giây.
export const PIGEON = { id: 'FX_SONG_PIGEON', delay: .375, time: 1.6, startX: 5, startY: 39, vx: 70, vy: -60 };
// Vật phẩm phụ (PH-ENGINE E6): bao lương thảo, số bao ghi vào `stakes` khi qua màn 2.
export const EXTRA_ITEMS = {
  // Bao đầu tiên: câu LH-00 §5.1 thay câu đếm (HUD vẫn hiện x/6).
  rice: {
    sprite: 'ITEM_LH_RICE_BAG', fps: 8,
    picked: (count, total) => (count === 1 ? TEXT.riceFirst : `Đã thu thập bao lương thảo ${count}/${total}`)
  }
};

// ---- Màn 3 "Phá Tống" (LH-L3, docs/SUTA_LH_TASK_L3_01.md) ----
// 2 trận địa nối nhau trong 1 thế giới 3 chunk: cửa sông Bạch Đằng rồi ải Chi Lăng.
// `state.arenaBounds` (engine E1) giữ camera + người chơi trong trận địa đang đánh.
export const LEVEL3_CHUNKS = 3;
export const LEVEL3_START_X = 24;
export const BACH_DANG = { x0: 0, x1: CHUNK_W };
export const CHI_LANG = { x0: CHUNK_W, x1: CHUNK_W * 3 };
// Ranh giới vùng nền 900 (không phải 768): tâm khung ở Bạch Đằng ≤ 528, ở Chi Lăng ≥
// 1008, dải hoà cảnh 192 px trước ranh giới không lọt vào trận địa nào.
export const LEVEL3_ZONES = [
  { id: 'LH3A', x0: 0, x1: 900, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_BACH_DANG_ESTUARY', midAlt: 'BG_LH_MID_BACH_DANG_HIGH_TIDE' },
  { id: 'LH3B', x0: 900, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_LH_MID_CHI_LANG_GORGE' }
];
// Bờ đất x 0–96, bãi triều 96–768; Chi Lăng là đất phẳng.
export const LEVEL3_TERRAIN = [{ chunk: 1, rows: ['######' + ','.repeat(42)] }];
// Nhịp triều GĐ 0; từ GĐ 1 trận ép nước lớn (forceTide).
export const LEVEL3_TIDE = { low: 14, warn: 3, high: 6, rise: 0 };
// Mặt nước dưới GROUND_Y bao nhiêu px (6 hàng trống của ảnh nước − waterLift).
export const WATER_SURFACE = 8;
// GĐ 0: đống cọc trên bờ, 6 mốc trên bãi, cần ít nhất `required`; kiểm ở lần báo triều
// thứ `tides` trở đi.
export const STAKE_FIELD = { pileX: 72, spots: [200, 290, 380, 470, 560, 650], required: 3, tides: 2 };
// Thuyền nhỏ người chơi lái: đáy ảnh chìm `float` dưới mặt đất (số chép chương 7);
// nước ròng thì nhấc `beach` px nằm trên bãi; người chơi cách quá `alone` px
// thì thuyền trôi về `x`.
export const PLAYER_BOAT = { x: 130, float: 14, beach: 12, alone: 70 };
// Mốc cắm cọc OB_NQ_STAKE_SPOT + cọc ngầm vẽ mờ dưới nước (chân cọc dưới GROUND_Y `sink`).
export const STAKES = { sprite: 'OB_NQ_STAKE_SPOT', w: 8, h: 28 };
export const HIDDEN_STAKE = { id: 'OB_NQ_HIDDEN_STAKE', sink: 25, alpha: .6 };
export const BURDEN_ANIMS = { idle: 'stake_idle', run: 'stake_run' };
// GĐ 1: chiến thuyền Tống OB_SONG_WARSHIP (ô 128×64, mũi quay phải -> vẽ lật). Vạch nước
// ở 14 logic trên đáy ô -> đáy ô dưới mặt nước 14. `bow` = mép mũi, `muzzle` = đầu tên ở
// ô hit của `shoot` (đo trên ảnh, từ pivot). Giữ `keep` px với người chơi.
export const WARSHIP = {
  id: 'OB_SONG_WARSHIP', count: 3, spawnX: 840, maxX: 704, speed: 60, keep: 200, sink: 14,
  bow: 56, muzzle: { dx: 55, up: 33.5 }, shootInterval: 2.6, warn: .6, firstShot: 1, shootFrom: 730, next: 2, first: 1
};
// Cảnh chuyển trận địa: giữ `hold` s, câu §5.2-1, tối `fade` s rồi sáng lại.
export const CROSSING = { hold: .6, fade: .6 };

// GĐ 2–3 Chi Lăng: hẻm núi 768–1440, vùng phục kích giữa hẻm, đồng trống bên phải.
export const GORGE = {
  x1: 1440, cliff: 'PROP_LH_GORGE_CLIFF', cliffs: [1000, 1300], ambush: { x0: 1056, x1: 1248 }, playerX: 1500, healX: 1560
};
export const RAIN = { id: 'FX_LH_ARROW_RAIN', anim: 'fall', w: 96, time: 1.2 };
// Bảo cưỡi ngựa BOSS_HAU_NHAN_BAO_HORSE (ô 128×96). `wait`/`engage`: sau khi lên ngựa lại
// thì về đồng trống chờ người chơi tới gần. `fallDx` = chân Bảo ở ô cuối `panic` so với
// pivot ngựa (đo trên ảnh) -> đặt sprite đi bộ đúng chỗ đó.
export const HORSE = {
  id: 'BOSS_HAU_NHAN_BAO_HORSE', w: 72, h: 60, enterX: 2360, edge: 40, speed: 200, overshoot: 140,
  slashRange: 160, slashMin: 30, rest: 2.2, firstRest: 1, waitX: 1760, engage: 420, push: { dist: 80, speed: 400 },
  fallDx: 26.75, fade: .35
};
// Sóng xung kích PJ_LH_BLADE_WAVE: rời lưỡi đao cách pivot `from`, bò sát đất.
export const BLADE_WAVE = { id: 'PJ_LH_BLADE_WAVE', anim: 'loop', w: 40, h: 14, from: 36.5, speed: 260, range: 420 };
// Bảo đánh bộ BOSS_HAU_NHAN_BAO (ô 64×64) lúc ngã ngựa: chỉ trúng đòn khi choáng.
// Liên hoàn đao: nhát thứ k gây min(1 + floor((k − 1) / 2), comboMax).
export const BOSS = { id: 'BOSS_HAU_NHAN_BAO', w: 26, h: 44, hp: 36, stun: 4, comboMax: 3, hintInterval: 3.5, defeatScore: 1500 };
// Cutscene kết chương: Lê Hoàn đi vào đứng cách người chơi `kingDx`, cờ ở giữa.
export const LH_CUTSCENE = { king: 'NPC_LE_HOAN_KING', flag: 'OB_LH_DAI_CO_VIET_FLAG', kingDx: 72, flagDx: 38, walk: 90, hold: 1.2, fallHold: .8 };
// Phần thưởng màn 2 thành kỹ năng (LH-00 §3.4).
export const SKILLS = {
  BUFF_LH_CHI_KHI: { slot: null, damage: 1, icon: 'ICON_BUFF_LH_CHI_KHI' },
  BUFF_LH_LUONG_THAO: { slot: null, interval: 20, icon: 'ICON_BUFF_LH_LUONG_THAO' },
  SK_LH_TAM_LY: { slot: 'skill1', cooldown: 16, freeze: 3, icon: 'ICON_SK_LH_TAM_LY' }
};
// Câu thông báo trong trận: câu cắm cọc là LH-00 §5.1 nguyên văn; còn lại là câu kỹ
// thuật duyệt 10/12/2026 (task card LH-L3 §6, Q5).
export const BOSS_TEXT = {
  stakes: 'Nước đang ròng. Mau cắm cọc chặn cửa sông trước khi thủy triều lên!',
  tideRising: 'Nước triều sắp lên! Lên bờ hoặc xuống thuyền.',
  needStakes: 'Chưa đủ 3 cọc. Nước lại ròng, cắm tiếp!',
  ships: 'Thuyền Tống tới! Lái thuyền lùi về phía bờ, dụ chúng đi qua bãi cọc.',
  impaled: count => `Thuyền Tống mắc cọc! (${count}/3)`,
  lure: 'Hầu Nhân Bảo đuổi tới! Giả thua, chạy vào hẻm núi để dụ hắn.',
  parry: 'Bảo gạt đòn! Đừng đánh thẳng, dụ hắn vào hẻm.',
  ambush: 'Phục binh bắn tên! Hầu Nhân Bảo ngã ngựa — đánh liên tiếp!',
  combo: count => `Liên hoàn đao ×${count}!`,
  remount: 'Bảo lên ngựa lại! Dụ hắn vào hẻm lần nữa.',
  waveHit: 'Bạn trúng sóng đao!',
  horseHit: 'Bạn bị ngựa húc!',
  noEnemy: 'Chưa có quân Tống để dùng mưu.'
};

// Câu hỏi chặn đường (điểm + luật ở engine):
//   level1Count  số câu mỗi lượt màn 1 (rút ngẫu nhiên, không trùng).
//   level1Spots  [chunk, localX] — chạm x này thì hỏi (theo thứ tự).
//   level2Spots  [chunk, localX] theo khoá pool, thứ tự Phạm Cự Lượng -> Dương
//                Vân Nga -> Khuông Việt (LH-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[1, 620], [4, 700], [7, 690], [10, 680]],
  level2Spots: { phamCuLuong: [3, 420], duongVanNga: [7, 420], khuongViet: [10, 400] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [ITEM.sprite, QUIZ_STELE_ID, TILES.water, TILES.flat, TIDE_POST.sprite, GORGE.cliff];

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
// Lính giáo Tống EN_SONG_SPEARMAN (LH_ART_02): nhịp attack_01 trùng lính sứ quân, mũi
// giáo ô 4 +41,25 logic (sứ quân +43,5 -> reach 33) -> reach 31.
const SONG_ART = {
  id: 'EN_SONG_SPEARMAN', behavior: 'guard',
  anims: { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', death: 'death' },
  attackMessage: 'Bạn bị lính Tống đâm trúng!', contactMessage: 'Bạn va phải lính Tống!'
};
const SONG_GUARD = { ...GUARD, attackReach: 31 };
export const ENEMY_SPRITES = {
  normal: { ...SOLDIER_ART, rules: GUARD, defeatMessage: 'Đã đánh bại lính giặc.' },
  // Màn 2: lính giáo Tống (vây NPC, lính lẻ, lính viện).
  song: { ...SONG_ART, rules: SONG_GUARD, defeatMessage: 'Đã hạ lính Tống.' },
  // Lính Tống đi tuần có tầm nhìn một phía (DBL-ENGINE E3/E6), đánh sau lưng ×2.
  songPatrol: {
    ...SONG_ART, rules: { ...SONG_GUARD, vision: { front: 150, back: 24 }, turnDelay: .6 }, backstab: 2,
    defeatMessage: 'Đã hạ lính Tống.'
  },
  // Thám báo Tống EN_SONG_SCOUT: tầm nhìn một phía, dao ngắn (mũi +26 logic ở ô 3,
  // attack_01 6@14) -> reach 18; thấy người chơi liên tục 2,5 s thì thả bồ câu gọi viện
  // (LH-L2 E1 — `signal` 6@8, lính viện do chương sinh ở hooks.onCallHelp).
  scout: {
    id: 'EN_SONG_SCOUT', behavior: 'guard',
    anims: { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', death: 'death', signal: 'signal' },
    rules: { ...GUARD, attackReach: 18, vision: { front: 150, back: 24 }, turnDelay: .6 }, backstab: 2,
    callHelp: { after: 2.5, message: 'Thám báo Tống thả bồ câu gọi quân!' },
    attackMessage: 'Bạn bị thám báo Tống chém trúng!', contactMessage: 'Bạn va phải thám báo Tống!',
    defeatMessage: 'Đã hạ thám báo Tống.'
  },
  // Màn 3: Hầu Nhân Bảo (boss.js — enemy kind `bao`, đổi `art` khi lên/xuống ngựa).
  baoHorse: {
    id: HORSE.id, anims: { idle: 'gallop', gallop: 'gallop', turn: 'turn', slash: 'slash', parry: 'parry', panic: 'panic' }
  },
  bao: {
    id: BOSS.id, anims: { idle: 'stunned', fall: 'fall', stunned: 'stunned', hurt: 'hurt', rise: 'rise', defeat: 'defeat' }
  }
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
  // Lính thủy Chiêm EN_CHAM_MARINE (LH-ENGINE E1, LH_ART_02): lurker `lurkThrow` — bọt
  // (vẽ bằng code) -> nổi tại chỗ ném 1 lao móc ở hit_frame của `throw` (ô 5, tay duỗi
  // +17,75 logic, cao 28,5 trên chân) -> lặn (`dive`).
  waterSoldier: {
    id: 'EN_CHAM_MARINE', w: 20, h: 34, muzzle: 28, muzzleX: 17,
    lurkThrow: true, warnTime: .6, upTime: 1.2, diveTime: .3,
    anims: { attack: 'idle', throw: 'throw', dive: 'dive', hurt: 'hurt', death: 'death' },
    breakMessage: 'Đã hạ lính thủy Chiêm!'
  },
  // Đá lở TR_LH_ROCKFALL (snare — LND-ENGINE E3): khối ~36×18 logic, rung bám đầu người
  // chơi `warnTime` giây rồi rơi; trúng −1 máu + choáng `stun` giây; nằm lại vô hại.
  rockfall: {
    id: 'TR_LH_ROCKFALL', w: 36, h: 18, warnTime: .5, fallSpeed: 300, stun: 1,
    anims: { idle: 'idle', warn: 'warn', fall: 'fall', landed: 'landed' },
    springMessage: 'Đá trên vách đang rung!', hitMessage: 'Bạn bị đá lở rơi trúng!'
  },
  // Màn 3 (LH-L3) — đống cọc, thuyền nhỏ, số chép từ ngo-quyen/config.js.
  stakePile: { id: 'OB_NQ_STAKE_PILE', w: 30, h: 20, burdenSource: {}, anims: { idle: 'idle' } },
  boat: {
    id: 'OB_NQ_BOAT', w: 64, h: 16, ride: { top: 4, inset: 6 }, boat: { speed: 140, drag: 3 },
    anims: { idle: 'idle', move: 'move' }
  },
  // Chiến thuyền Tống: hazard `prop` (không va chạm, không đứng lên được), boss.js lái.
  warship: {
    id: WARSHIP.id, w: 110, h: 28, anims: { idle: 'move', move: 'move', shoot: 'shoot', impale: 'impale', sink: 'sink' }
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
  // Lao móc lính thủy Chiêm PJ_CHAM_HOOK_SPEAR (LH_ART_02 B2-R, ô 32×8, thân + ngạnh
  // ~30×5,5 logic): trúng −1 máu + kéo 64 px trong .25 s về phía người ném (LH-ENGINE Q1).
  hookSpear: {
    id: 'PJ_CHAM_HOOK_SPEAR', anim: 'idle', w: 24, h: 4, speed: 300,
    pull: { dist: 64, time: .25 }, hitMessage: 'Bạn bị lao móc kéo về phía mép nước!'
  },
  crossbowBolt: { id: 'PJ_CROSSBOW_BOLT', anim: 'idle', w: 12, h: 3, hitMessage: 'Bạn trúng tên nỏ!' },
  // Tên lửa chiến thuyền Tống màn 3 (PJ_FIRE_ARROW ô 24×8).
  fireArrow: { id: 'PJ_FIRE_ARROW', anim: 'loop', w: 14, h: 4, speed: 240, hitMessage: 'Bạn trúng tên lửa!' }
};
const NPC_ANIMS = { idle: 'idle', talk: 'talk' };
// NPC màn 2 (LH_ART_02). NPC_KHUONG_VIET_PHAP_THUAN: 2 thiền sư trong ô 96×48 (−12 / +12
// logic so với pivot) -> giữ người chơi xa hơn (`holdGap` như NPC đôi chương 8).
export const NPC_SPRITES = {
  leHoan: { id: 'NPC_LE_HOAN_YOUNG', portrait: 'PORTRAIT_LE_HOAN_YOUNG', anims: NPC_ANIMS },
  phamCuLuong: { id: 'NPC_PHAM_CU_LUONG', portrait: 'PORTRAIT_PHAM_CU_LUONG', anims: NPC_ANIMS },
  duongVanNga: { id: 'NPC_DUONG_VAN_NGA', portrait: 'PORTRAIT_DUONG_VAN_NGA', anims: NPC_ANIMS },
  khuongViet: { id: 'NPC_KHUONG_VIET_PHAP_THUAN', portrait: 'PORTRAIT_KHUONG_VIET', anims: NPC_ANIMS, holdGap: 40 }
};
// Bình hồi máu (chương 3, chép cùng ID) — điểm nghỉ chân màn 1.
export const PICKUPS = { heal: { id: 'ITEM_LND_HEAL', anim: 'idle' } };

// ---- Phần thưởng màn 2 (id khớp seed backend/migrations/015_le_hoan.sql) ----
// Tên theo docs/SUTA_LH_TASK_00.md §3.4 (duyệt 30/11/2026); tác dụng ở SKILLS (màn 3).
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
  gustWarn: 'Gió chướng sắp thổi! Canh lúc gió lặng mà nhảy.',
  // LH-L2: thủy triều cửa biển (Q6), lương thảo (LH-00 §5.1, nhặt bao đầu tiên).
  tideRising: 'Nước triều sắp lên! Mau lên cọc gỗ.',
  tideFalling: 'Nước triều đang rút.',
  riceFirst: 'Lương thảo cho đại quân! Mang càng nhiều, trận đánh càng có sức.',
  // LH-L3: cắm cọc (câu kỹ thuật dùng lại của chương 7; `stakePlanted` ở task card §6).
  stakePicked: 'Đã vác cọc. Ra bãi bùn lúc nước ròng để cắm.',
  stakePlanted: count => `Đã cắm cọc ${count}/6`,
  stakeFlooded: 'Nước đang lớn, chưa cắm cọc được.',
  burdenHint: 'Đang vác cọc: tới mốc trên bãi bùn rồi bấm Đánh để cắm.'
};
