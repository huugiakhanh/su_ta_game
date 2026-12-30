// Hằng số RIÊNG chương Lý Công Uẩn (chương 10) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// Cả 3 màn dùng asset riêng LCU_ART_01/02/03. Trời, tile, bia chương 1; sách chương 2;
// nước chương 3; trời đêm chương 4; đồi xa chương 8 qua BORROWED_MAPS. Không import
// file nào của chương 1–9.
// Mọi số DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
export const SPRITE_ROOT = '/static/assets/images/ly-cong-uan/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_lcu.json';
export const MAP_ROOT = '/static/assets/images/ly-cong-uan/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_lcu.json';
// Asset map chương 1–4, 8 (engine assets.js addBorrowedMaps).
export const BORROWED_MAPS = [{
  root: '/static/assets/images/trung-trac/maps-32bit/',
  manifest: 'maps_tt.json',
  ids: ['BG_TT_SKY_DAY', 'BG_TT_SKY_STORM', 'TILESET_TT_GROUND', 'TILESET_TT_TERRAIN', 'PROP_TT_QUIZ_STELE']
}, {
  root: '/static/assets/images/ba-trieu/maps-32bit/',
  manifest: 'maps_bt.json',
  ids: ['ITEM_BT_TINH_HOA']
}, {
  root: '/static/assets/images/dinh-bo-linh/maps-32bit/',
  manifest: 'maps_dbl.json',
  ids: ['BG_DBL_FAR_HOA_LU']
}, {
  root: '/static/assets/images/ly-nam-de/maps-32bit/',
  manifest: 'maps_lnd.json',
  ids: ['PROP_LND_RIVER_WATER']
}, {
  root: '/static/assets/images/trieu-quang-phuc/maps-32bit/',
  manifest: 'maps_tqp.json',
  ids: ['BG_TQP_SKY_NIGHT']
}];
// Mặt nước khe sông `'~'` (số chép chương 9).
export const TILES = {
  ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN',
  water: 'PROP_LND_RIVER_WATER', waterLift: -2, waterDeep: '#56341f'
};
// Đồi xa đá vôi Hoa Lư của chương 8 (ảnh 960×120, đáy y 230), tắt dưới trời đêm.
export const FAR_HILLS = { id: 'BG_DBL_FAR_HOA_LU', parallax: 0.2, bottomY: 230, hiddenUnderSky: ['BG_TQP_SKY_NIGHT'] };

// Ảnh DOM riêng chương (chân dung, icon phần thưởng).
export const PORTRAITS = [
  'PORTRAIT_LY_CONG_UAN_YOUNG', 'PORTRAIT_VAN_HANH', 'PORTRAIT_DAO_CAM_MOC', 'PORTRAIT_LY_KHANH_VAN', 'PORTRAIT_LCU_SONG_ENVOY',
  'PORTRAIT_LY_THAI_TO', 'PORTRAIT_LCU_RIVER_MONSTER', 'ICON_BUFF_LCU_CHAN_MENH', 'ICON_BUFF_LCU_LONG_DAN', 'ICON_SK_LCU_RONG_CUON'
];

// Sprite canvas mỗi màn cần. ITEM_LND_HEAL ở mọi màn: engine drawPickups tra ảnh
// bình máu mỗi frame kể cả khi chưa có bình nào.
export const LEVEL_SPRITES = {
  // EN_DBL_SQ_ARCHER, PJ_CROSSBOW_BOLT, NPC_LCU_SONG_ENVOY: chỉ cho ENGINE_TEST.
  1: ['NPC_LY_CONG_UAN_YOUNG', 'EN_LCU_ROYAL_GUARD', 'EN_LCU_ASSASSIN', 'EN_LCU_JAILER', 'NPC_LCU_LOYAL_OFFICIAL',
    'OB_LCU_WOOD_DUMMY', 'OB_LCU_PRISON_GATE', 'OB_LCU_LANTERN', 'FX_LCU_RIVER_WAVE', 'EN_TIGER', 'TR_LH_ROCKFALL',
    'OB_NQ_BOAT', 'FX_BT_STUN', 'ITEM_LND_HEAL', 'EN_DBL_SQ_ARCHER', 'PJ_CROSSBOW_BOLT',
    'NPC_LCU_SONG_ENVOY'],
  2: ['NPC_VAN_HANH', 'NPC_DAO_CAM_MOC', 'NPC_LY_KHANH_VAN', 'NPC_LCU_SONG_ENVOY', 'ITEM_LCU_SUTRA_PAGE',
    'EN_LCU_ROYAL_GUARD', 'EN_LCU_ASSASSIN', 'OB_LCU_LANTERN', 'TR_LH_ROCKFALL', 'FX_BT_STUN', 'ITEM_LND_HEAL'],
  3: ['BOSS_LCU_RIVER_MONSTER', 'EN_LCU_RIVER_PIRATE', 'NPC_LCU_SCROLL_OFFICIAL', 'NPC_LY_THAI_TO', 'OB_LCU_PIRATE_BOAT',
    'FX_LCU_RIDE_DRAGON', 'FX_LCU_THANG_LONG_DRAGON', 'FX_LCU_LIGHTNING', 'FX_LCU_LOTUS', 'FX_LCU_RIVER_WAVE',
    'FX_NQ_WHIRLPOOL', 'FX_NQ_SPLASH', 'PJ_SPEAR', 'ITEM_LCU_SUTRA_PAGE', 'ITEM_LND_HEAL']
};

// URL trang từng màn (route ở backend/routes/pages.py).
export const LEVEL_URLS = {
  1: '/gameplay/levels/ly-cong-uan',
  2: '/gameplay/levels/ly-cong-uan/2',
  3: '/gameplay/levels/ly-cong-uan/3'
};

// ---- Màn 1 "Từ mái chùa đến kinh đô" (LCU-L1) ----
// 12 chunk ĐẶT CỐ ĐỊNH (Q5), 3 vùng: chùa Cổ Pháp 1–3, Tràng An + sông Hoàng Long 4–7,
// kinh thành Hoa Lư ban đêm 8–12. Điểm [chunk, localX]; sách [chunk, localX, độ cao].
export const LEVEL1_CHUNKS = 12;
export const LEVEL1_ZONES = [
  { id: 'LCU1A', x0: 0, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_LCU_MID_CO_PHAP_TEMPLE' },
  { id: 'LCU1B', x0: CHUNK_W * 3, x1: CHUNK_W * 7, sky: 'BG_TT_SKY_DAY', mid: 'BG_LCU_MID_TRANG_AN' },
  { id: 'LCU1C', x0: CHUNK_W * 7, x1: CHUNK_W * 12, sky: 'BG_TQP_SKY_NIGHT', mid: 'BG_LCU_MID_HOA_LU_NIGHT' }
];
export const LEVEL1_FINISH_X = CHUNK_W * 11 + 672;
export const LEVEL1_TERRAIN = [
  // chunk 5: hố 96 px (local 560–656) sau 2 chỗ đá lở.
  { chunk: 5, rows: ['###################################......#######'] },
  // chunk 6: sông Hoàng Long 384 px (local 192–576).
  { chunk: 6, rows: ['############~~~~~~~~~~~~~~~~~~~~~~~~############'] }
];
export const GUIDE_LOCAL_X = 190;
export const LEVEL1 = {
  // [chunk, localX, lệch nhịp giây] — chunk 3 hai con lệch nhịp nhau.
  dummies: [[1, 520, 0], [2, 420, .6], [3, 260, 0], [3, 480, 1.4]],
  tigers: [[4, 480], [7, 470]],
  rockfalls: [[5, 300], [5, 440], [7, 690]],
  boat: [6, 230],
  // Sóng dựng ở cuối khúc sông, trôi ngược chiều thuyền hết `travel` px (tan trước chỗ
  // lên thuyền). Mỗi chuyến 1 đợt: chỉ nổi khi thuyền vừa rời bờ ≤ `launch` px — không
  // dựng ngay dưới thuyền đang đậu (level1.js launchWave).
  wave: { at: [6, 550], speed: -110, travel: 290, triggerRange: 420, gap: .5 },
  launch: 40,
  // floatY: mặt thuyền ngang mặt đất.
  floatY: 12,
  // Ngự lâm: [chunk, localX, tuần tra từ, tới] (local). Con đầu dạy Điểm huyệt: lúc
  // người chơi tới `ambushTip` thì đặt lại ở đầu đoạn tuần, quay lưng đi (level1.js).
  guards: [[8, 520, 520, 730], [11, 150, 90, 230]],
  assassins: [[9, 300], [11, 370]],
  // Gác ngục đứng trước cửa ngục cùng thứ tự.
  jailers: [[10, 440], [11, 560], [12, 180]],
  gates: [[10, 610], [11, 700], [12, 340]],
  lanterns: [[8, 430], [9, 540], [10, 200], [11, 270], [12, 470]],
  // Vùng tối: từ giữa chunk 8 tới hết màn.
  darkFrom: [8, 384],
  books: [[2, 600, 40], [4, 700, 40], [6, 680, 40], [9, 660, 40], [11, 440, 40]],
  rest: [7, 80],
  // Câu hướng dẫn theo x tăng dần (mục 3.3).
  tips: [
    [4, 200, 'Hổ rình trong rừng! Thấy hổ gầm gừ thì lướt né cú vồ.'],
    [5, 190, 'Đá trên vách đang rung! Chạy nhanh qua nhé.'],
    [6, 40, 'Nhảy lên thuyền. Thấy sóng tới thì nhảy!'],
    [8, 90, 'Lính chỉ nhìn phía trước. Lẻn ra sau lưng để điểm huyệt!'],
    [8, 760, 'Trời tối rồi. Đi gần đèn lồng, thích khách sẽ lộ mặt!'],
    [10, 300, 'Có người tốt bị nhốt! Hãy phá cửa ngục.']
  ],
  ambushTip: 3
};
export const DUMMY = { hp: 2 };
// Hổ vồ (số chép chương 5, hp giảm còn 2): `span` = đoạn đất phẳng, kẹp thêm ±spanMax.
// Thua giữa cú vồ thì rơi xuống đất `dropSpeed` px/s rồi mới nằm yên.
export const TIGER = { hp: 2, triggerRange: 220, spanMax: 200, dropSpeed: 260 };
// Đá bám trên đầu người chơi lúc rung rồi rơi thẳng: treo cao 130 để chạy đều qua là thoát.
export const ROCKFALL = { dropHeight: 130, triggerWidth: 24 };
// Thích khách chỉ hiện trong ±span px quanh chỗ đặt (không lấn sang chỗ gác ngục).
export const ASSASSIN = { w: 20, h: 34, hp: 2, span: 170 };
export const JAILER = { w: 24, h: 34, hp: 3, patrol: 60 };
export const PRISON_GATE_HP = 2;
// Cứu trung thần (MHD-ENGINE E5): ghi `rescued` khi qua màn, dùng ở màn 3 (LCU-L3).
export const RESCUE = {
  max: 3, score: 150, runner: { id: 'NPC_LCU_LOYAL_OFFICIAL', anim: 'run', speed: 150, life: 2.5, w: 16, h: 34 }
};
// Cảnh cuối (mục 3.2): Lý Công Uẩn đứng `before` px trước đích; người chơi tới cách
// ≤ `reach` px thì dừng điều khiển, phát `victory`, giữ `hold` s rồi mở bảng thoại.
export const FINALE = { id: 'NPC_LY_CONG_UAN_YOUNG', before: 96, reach: 40, hold: .5 };
// Vòng choáng trên đầu người chơi khi trúng đá lở.
export const STUN_FX = { id: 'FX_BT_STUN', anim: 'loop' };

// ---- Màn 2 "Thuận lòng người" (LCU-L2, docs/SUTA_LCU_TASK_L2_01.md) ----
// 10 chunk ĐẶT CỐ ĐỊNH (Q4), 3 vùng: làng Diên Uẩn 1–3, cung điện Hoa Lư ban đêm 4–7,
// bến thuyền Hoàng Long 8–10. Điểm [chunk, localX]; sách/kinh [chunk, localX, độ cao].
export const LEVEL2_CHUNKS = 10;
export const LEVEL2_ZONES = [
  { id: 'LCU2A', x0: 0, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_LCU_MID_DIEN_UAN_VILLAGE' },
  { id: 'LCU2B', x0: CHUNK_W * 3, x1: CHUNK_W * 7, sky: 'BG_TQP_SKY_NIGHT', mid: 'BG_LCU_MID_HOA_LU_PALACE_NIGHT' },
  { id: 'LCU2C', x0: CHUNK_W * 7, x1: CHUNK_W * 10, sky: 'BG_TT_SKY_DAY', mid: 'BG_LCU_MID_HOANG_LONG_WHARF' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 9 + 672;
export const LEVEL2_TERRAIN = [
  // chunk 2 và 9: hố 96 px (local 336–432), đều ngoài vùng tối.
  { chunk: 2, rows: ['#####################......#####################'] },
  { chunk: 9, rows: ['#####################......#####################'] }
];
// NPC: [chunk, localX, số sách cần]; thứ tự theo x (engine giữ người chơi lần lượt).
export const LEVEL2_NPCS = {
  vanHanh: [3, 440, 3],
  daoCamMoc: [7, 560, 6],
  lyKhanhVan: [10, 480, 10]
};
// 2 lính vây mỗi NPC: tâm lệch `dx`, tuần trong [patrol] so với tâm NPC (như chương 9).
export const CAPTORS = [{ dx: -100, patrol: [-170, -30] }, { dx: 48, patrol: [-60, 80] }];
export const LEVEL2 = {
  // Ngự lâm: [chunk, localX, tuần tra từ, tới] (local).
  guards: [[1, 540, 540, 730], [2, 560, 500, 720], [5, 560, 500, 720], [8, 580, 560, 740]],
  // Người chơi tới [chunk, localX] thì lính số `guard` về đầu đoạn tuần, quay lưng đi.
  away: [{ at: [1, 110], guard: 0 }, { at: [8, 150], guard: 3 }],
  assassins: [[4, 460], [6, 320]],
  lanterns: [[4, 180], [5, 330], [6, 640], [7, 340], [7, 720]],
  rockfalls: [[8, 260], [8, 420], [9, 600]],
  // Sứ giả nhà Tống chặn đường (khoá WORD_PUZZLES).
  envoys: [[5, 250, 'daiCoViet'], [9, 180, 'chieuDoiDo']],
  kapok: [3, 235],
  // Vùng tối: đúng vùng cung điện, nhạt hơn màn 1.
  dark: { chunk: 4, w: CHUNK_W * 4, alpha: .55 },
  books: [[1, 400, 40], [2, 200, 40], [2, 640, 40], [4, 680, 40], [5, 450, 40], [6, 700, 40],
    [8, 340, 40], [8, 700, 40], [9, 270, 40], [9, 700, 40]],
  // Trang kinh cao hơn sách: phải nhảy mới lấy được.
  sutras: [[1, 250, 64], [2, 480, 64], [4, 380, 64], [6, 240, 64], [8, 500, 64], [9, 500, 64]],
  rest: [7, 80],
  // Câu hướng dẫn theo x tăng dần (mục 3.4, duyệt 30/12/2026).
  tips: [
    [1, 60, 'Hãy gom Quyển Sách Tinh Hoa và tìm những người khuyên Lý Công Uẩn.'],
    [3, 130, 'Cây gạo này bị sét đánh nứt thân. Trên thân có một bài thơ lạ!'],
    [4, 30, 'Trời tối rồi. Đi gần đèn lồng, thích khách sẽ lộ mặt!'],
    [8, 60, 'Lính canh bến chưa biết tin có vua mới. Hãy lẻn ra sau lưng điểm huyệt nhé!']
  ]
};
export const KAPOK_TREE_ID = 'PROP_LCU_KAPOK_TREE';
// Vật phẩm phụ (PH-ENGINE E6): trang kinh, số trang ghi vào `stakes` khi qua màn 2.
export const EXTRA_ITEMS = {
  sutra: {
    sprite: 'ITEM_LCU_SUTRA_PAGE', fps: 8,
    picked: (count, total) => (count === 1 ? TEXT.sutraFirst : `Đã thu thập trang kinh ${count}/${total}`)
  }
};

// ---- Màn 3 "Rồng bay lên" (LCU-L3, docs/SUTA_LCU_TASK_L3_01.md) ----
// Đấu trường 1 chunk là boong thuyền rồng; số đo ảnh LCU_ART_03 tính từ pivot.
export const ARENA = { width: CHUNK_W, playerStartX: 230 };
export const LEVEL3_ZONES = [{
  id: 'LCU3', x0: 0, x1: ARENA.width, sky: 'BG_TT_SKY_STORM', skyAlt: 'BG_TT_SKY_DAY',
  mid: 'BG_LCU_MID_RED_RIVER_STORM', midAlt: 'BG_LCU_MID_DAI_LA_WHARF'
}];
// Sông Hồng, Đại La không có núi đá vôi Hoa Lư.
export const LEVEL3_FAR_HILLS = { ...FAR_HILLS, hiddenUnderSky: ['BG_TT_SKY_STORM', 'BG_TT_SKY_DAY'] };
export const DRIFT_SPEED = 40;
// Chỗ người chơi + cướp đi được trên boong.
export const DECK = { x0: 40, x1: 728, center: 384 };
// waterRow: số hàng trong suốt đầu ảnh nước; backWaterY: mép nước sau thuyền, che cả cỏ trên
// mặt đất của engine; frontWaterY: mép nước che đáy mạn thuyền.
export const DRAGON_BOAT = { id: 'PROP_LCU_DRAGON_BOAT', deckY: 112, waterRow: 6, backWaterY: 238, frontWaterY: 262 };
export const KING = { id: 'NPC_LY_THAI_TO', x: 200, officialId: 'NPC_LCU_SCROLL_OFFICIAL' };
export const OFFICIALS = [304, 384, 464];
// Bình an: lao trúng quan văn −hit, quan hoảng sợ `panic` s; hết thì thua.
export const PEACE = { base: 100, perRescue: 10, hit: 12, panic: 1.5 };

// GĐ 1. Thuyền cướp tấp sau lan can; `deck` = sàn thuyền, `hand` = tay lúc lao rời (từ chân cướp).
export const PIRATE = { id: 'EN_LCU_RIVER_PIRATE', w: 18, h: 34, hp: 2, leapTime: .7, leapHeight: 44, gap: 1.2 };
export const PIRATE_BOAT = {
  id: 'OB_LCU_PIRATE_BOAT', left: 140, right: 630, footY: 246, deck: 9.5, hand: { x: 19, y: 31.75 },
  speed: 150, offscreen: 60, landing: 64
};
// Lao: báo `warn` s, chỉ nhắm quan cách thuyền ≤ reach (đạn engine tự mất sau 276 px).
export const SPEAR = { id: 'PJ_SPEAR', warn: .8, reach: 250, aimY: 25, fallenLife: .8 };
export const LIGHTNING = { id: 'FX_LCU_LIGHTNING', warn: .9, w: 28 };
// boats: -1 trái, 1 phải. every: giây giữa 2 lao. bolts: giây đánh sét tính từ lao đầu.
export const PIRATE_WAVES = [
  { boats: [1], throws: 3, every: 2.4, boarders: 1, bolts: [] },
  { boats: [-1], throws: 4, every: 2.2, boarders: 1, bolts: [2.5, 6.5] },
  { boats: [1], throws: 4, every: 2, boarders: 2, bolts: [2, 6] },
  { boats: [1, -1], throws: 6, every: 1.9, boarders: 2, bolts: [2, 5.5, 9] }
];

// GĐ 2. head: tâm đầu lúc ngẩng / lúc cúi hẳn (sau bowTime s).
export const MONSTER = {
  id: 'BOSS_LCU_RIVER_MONSTER', portrait: 'PORTRAIT_LCU_RIVER_MONSTER', left: 232, right: 570, footY: 252,
  anger: 12, perRound: 4, idle: 1.2, warn: .7, bow: 2.6, dive: 2,
  head: { up: { x: 7, y: 98 }, bow: { x: 31, y: 51 }, bowTime: .5 }
};
export const SUTRA = { id: 'ITEM_LCU_SUTRA_PAGE', base: 3, regen: 3, gap: .5, reach: 110, speed: 320, score: 100 };
export const RIVER_WAVE = { id: 'FX_LCU_RIVER_WAVE', w: 32, h: 20, speed: 190, gap: 1.1 };
export const WHIRL = {
  id: 'FX_NQ_WHIRLPOOL', left: 16, right: 752, footY: 268, time: 3, pull: 70, edge: 24, toss: 260, tossTime: .35
};

// GĐ 3. gateX: cổng thành trong ảnh nền bến (logic); nền trôi thêm ít nhất minDrift rồi dừng khi
// cổng cách giữa khung gateDx; rồng vàng bay cách giữa thuyền dragonDx nên không che cổng.
export const FINALE3 = {
  sail: 4, clear: 2.5, dragon: 2.2, king: 1.6, gateX: 285, gateDx: 45, midWidth: 768, minDrift: 300,
  dragonId: 'FX_LCU_THANG_LONG_DRAGON', dragonY: 212, dragonDx: -70
};

// Ba phần thưởng màn 2 (skills.js). flyY: chân người chơi lúc bay; back: lưng rồng cao hơn pivot.
export const SKILLS = {
  SK_LCU_RONG_CUON: {
    time: 5, cooldown: 14, speed: 2, flyY: 175, riseSpeed: 180, landSpeed: 90, fx: 'FX_LCU_RIDE_DRAGON', back: 15
  },
  BUFF_LCU_LONG_DAN: { chance: .4, base: .15 }
};

// Câu trong trận: LCU-00 §5.1 (duyệt 29/12/2026), task card L3 §6.4 (duyệt 30/12/2026).
export const BATTLE_TEXT = {
  pirates: 'Cướp sông! Chém rơi lao, bảo vệ các quan văn!',
  monster: 'Thủy quái nổi giận! Hãy ném trang kinh để xoa dịu nó.',
  peaceLost: 'Các quan văn hoảng sợ quá, thuyền phải quay về. Hãy thử lại!',
  officialHit: 'Quan văn hoảng sợ! Hãy chém rơi lao!',
  tooHighRide: 'Thủy quái ngẩng cao quá. Bấm K để bay lên cùng rồng!',
  tooHighWait: 'Thủy quái ngẩng cao quá. Chờ nó cúi đầu rồi ném nhé!',
  noPages: 'Chờ một chút, trang kinh sẽ có thêm.',
  boltHit: 'Bạn bị sét đánh trúng!',
  waveHit: 'Bạn bị sóng đánh trúng!',
  whirlHit: 'Bạn bị cuốn vào xoáy nước!',
  peaceLabel: 'Bình an',
  pirateLabel: 'Cướp sông',
  angerLabel: 'Giận'
};

// Câu hỏi chặn đường (điểm + luật ở engine):
//   level1Count  số câu mỗi lượt màn 1 (rút ngẫu nhiên, không trùng).
//   level1Spots  [chunk, localX] — chạm x này thì hỏi (theo thứ tự).
//   level2Spots  [chunk, localX] bia trước mỗi NPC, khoá = id NPC = khoá pool (LCU-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[2, 160], [5, 90], [7, 220], [10, 90]],
  level2Spots: { vanHanh: [3, 80], daoCamMoc: [7, 200], lyKhanhVan: [10, 150] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [ITEM.sprite, QUIZ_STELE_ID, TILES.water, KAPOK_TREE_ID, DRAGON_BOAT.id];

// ---- Quân địch, hazard, đạn ----
// Số đo trên ảnh LCU_ART_01 (từ pivot): mũi giáo ngự lâm ô hit 42; 21 — mũi đao thích
// khách 29; 23,5 — mũi giáo gác ngục 46,75; 22,5. attackReach = mũi − nửa hitbox,
// attackBoxY tính từ đỉnh hitbox cao 34.
export const SOLDIER = { w: 22, h: 34, hp: 2 };
export const GUARD = {
  patrolRange: 96, speed: 34, aggroRange: 150,
  attackReach: 31, attackBoxY: 9, attackBoxH: 9, attackCooldown: 1.4, damage: 1
};
// Lính chỉ thấy phía trước, quay chậm (DBL-ENGINE E3/E6).
const WATCH = { ...GUARD, vision: { front: 150, back: 24 }, turnDelay: .6 };
const YIELD_ANIMS = { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', yield: 'yield' };
// Chịu phục (LCU-ENGINE E1) + Điểm huyệt: `backstab` đủ lớn để khuất phục ngay.
const ROYAL_GUARD = {
  id: 'EN_LCU_ROYAL_GUARD', behavior: 'guard', anims: YIELD_ANIMS, yields: true, backstab: 99,
  attackMessage: 'Bạn bị lính ngự lâm đâm trúng!', contactMessage: 'Bạn va phải lính ngự lâm!', defeatMessage: 'Lính đã chịu phục.'
};
export const ENEMY_SPRITES = {
  normal: { ...ROYAL_GUARD, rules: WATCH },
  // Cướp sông (màn 3): đuổi khắp boong, quay chậm nên điểm huyệt được, chịu phục 3 s rồi mất.
  // Mũi dao ô hit chỉ tới 13 px từ pivot (LCU_ART_03) nên đứng sát mới đánh.
  pirate: {
    id: 'EN_LCU_RIVER_PIRATE', behavior: 'guard', anims: YIELD_ANIMS, yields: true, backstab: 99, yieldTime: 3,
    rules: { ...GUARD, speed: 70, aggroRange: CHUNK_W, turnDelay: .6, attackReach: 10, attackBoxY: 6, attackBoxH: 12 },
    attackMessage: 'Bạn bị cướp sông đánh trúng!', contactMessage: 'Bạn va phải cướp sông!', defeatMessage: 'Cướp sông đã chịu phục.'
  },
  brief: { ...ROYAL_GUARD, rules: WATCH, yieldTime: 3 },
  jailer: {
    id: 'EN_LCU_JAILER', behavior: 'guard', anims: YIELD_ANIMS, yields: true, backstab: 99,
    rules: { ...WATCH, attackReach: 35, attackBoxY: 7 }, light: { r: 90, dy: 40 },
    attackMessage: 'Bạn bị lính gác ngục đâm trúng!', contactMessage: 'Bạn va phải lính gác ngục!', defeatMessage: 'Lính đã chịu phục.'
  },
  assassin: {
    id: 'EN_LCU_ASSASSIN', behavior: 'blink', yields: true, backstab: 99,
    anims: { ...YIELD_ANIMS, appear: 'appear', vanish: 'vanish' },
    rules: {
      ...GUARD, attackReach: 19, attackBoxY: 6, triggerRange: 200, warnTime: .7, lockTime: .2, appearGap: 30,
      exposeTime: 1.1, vanishTime: .3, rest: 1.6
    },
    attackMessage: 'Bạn bị thích khách đánh lén!', contactMessage: 'Bạn va phải thích khách!', defeatMessage: 'Thích khách đã chịu phục.'
  }
};
export const HAZARD_SPRITES = {
  // Mộc nhân (LCU-ENGINE E4): xoay thì gạt đòn + gây hại, khựng thì đánh vỡ được.
  dummy: {
    id: 'OB_LCU_WOOD_DUMMY', w: 30, h: 38, cycle: { spin: 1.8, stop: 1.5, warn: .4 },
    anims: { spin: 'spin', idle: 'idle', warn: 'warn', blocked: 'blocked', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn bị mộc nhân đánh trúng!', breakMessage: 'Đã vượt qua mộc nhân!'
  },
  // Hổ (chương 5): thua thì nằm yên tại chỗ, mắt mở (Q3).
  tiger: {
    id: 'EN_TIGER', w: 48, h: 24, warnTime: .6, leapTime: .7, leapHeight: 70, leapRange: 200, recoverTime: 1, corpse: true,
    anims: { warn: 'warn', leap: 'pounce', recover: 'idle', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn bị hổ vồ trúng!', breakMessage: 'Hổ đã chịu nằm yên.'
  },
  // Đá lở (số chép chương 9).
  rockfall: {
    id: 'TR_LH_ROCKFALL', w: 36, h: 18, warnTime: .5, fallSpeed: 300, stun: 1,
    anims: { idle: 'idle', warn: 'warn', fall: 'fall', landed: 'landed' },
    hitMessage: 'Bạn bị đá lở rơi trúng!'
  },
  // Thuyền tự trôi: `carryJump` + `dockTime` (LCU-L1) — nhảy tại chỗ vẫn đáp lại
  // thuyền, chạm bờ thì đậu lại cho kịp bước lên.
  driftBoat: {
    id: 'OB_NQ_BOAT', w: 64, h: 16, ride: { top: 4, inset: 6, carryJump: true },
    log: { speed: 60, dir: 1, sinkTime: .75, dockTime: 1.5 }, anims: { idle: 'idle' }
  },
  wave: { id: 'FX_LCU_RIVER_WAVE', w: 32, h: 20, lanes: { low: 0 }, anims: { move: 'move' }, hitMessage: 'Bạn bị sóng đánh trúng!' },
  lantern: { id: 'OB_LCU_LANTERN', w: 16, h: 60, anims: { idle: 'idle' }, light: { r: 100, dy: 50 } },
  // Cửa ngục: không chặn đường (Q2), phá thì thả 1 trung thần, xác cửa nằm lại.
  prisonGate: {
    id: 'OB_LCU_PRISON_GATE', w: 40, h: 54, corpse: true, anims: { idle: 'idle', hurt: 'hurt', death: 'break' },
    breakMessage: 'Đã cứu một vị trung thần!'
  },
  // Cung thủ thử chém đạn (LCU-ENGINE E7) — chỉ ở ENGINE_TEST.
  archer: {
    id: 'EN_DBL_SQ_ARCHER', w: 20, h: 34, muzzle: 20, muzzleX: 13,
    anims: { idle: 'idle', throw: 'throw', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn va phải cung thủ!', breakMessage: 'Đã hạ cung thủ!'
  }
};
export const PROJECTILE_SPRITES = {
  crossbowBolt: { id: 'PJ_CROSSBOW_BOLT', anim: 'idle', w: 12, h: 3, hitMessage: 'Bạn trúng tên nỏ!' },
  spear: { id: 'PJ_SPEAR', anim: 'idle', w: 20, h: 4, speed: 170, hitMessage: 'Bạn trúng lao!' }
};
// holdGap: mép đạo cụ vươn trước tâm (LCU_ART_02: khay áo 16, chỉ tay 14, thư 13) + vài px.
const NPC_ANIMS = { idle: 'idle', talk: 'talk' };
export const NPC_SPRITES = {
  lyCongUan: { id: 'NPC_LY_CONG_UAN_YOUNG', portrait: 'PORTRAIT_LY_CONG_UAN_YOUNG', anims: NPC_ANIMS },
  vanHanh: { id: 'NPC_VAN_HANH', portrait: 'PORTRAIT_VAN_HANH', anims: NPC_ANIMS, holdGap: 16 },
  daoCamMoc: { id: 'NPC_DAO_CAM_MOC', portrait: 'PORTRAIT_DAO_CAM_MOC', anims: NPC_ANIMS, holdGap: 22 },
  lyKhanhVan: { id: 'NPC_LY_KHANH_VAN', portrait: 'PORTRAIT_LY_KHANH_VAN', anims: NPC_ANIMS, holdGap: 20 },
  suTong: { id: 'NPC_LCU_SONG_ENVOY', portrait: 'PORTRAIT_LCU_SONG_ENVOY', anims: { ...NPC_ANIMS, bow: 'bow' }, holdGap: 22 }
};
// Bình hồi máu (chương 3, chép cùng ID) — màn 1–2: bình nghỉ chân.
export const PICKUPS = { heal: { id: 'ITEM_LND_HEAL', anim: 'idle' } };

// ---- Phần thưởng màn 2 (id khớp seed backend/migrations/016_ly_cong_uan.sql) ----
// Tên theo docs/SUTA_LCU_TASK_00.md §3.4 (duyệt 29/12/2026); cơ chế ở skills.js (SKILLS).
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
  hazardHit: 'Bạn va phải chướng ngại vật!',
  hazardDefeated: 'Đã hạ chướng ngại vật!',
  projectileHit: 'Bạn trúng đòn!',
  bossContact: 'Đối thủ phản công!',
  bossDefeated: 'Đối thủ đã chịu phục!',
  bossBlocksFinish: 'Hãy khuất phục hết lính trước.',
  rest: 'Nghỉ chân: hồi 1 máu.',
  itemPicked: (count, total) => `Đã thu thập Quyển Sách Tinh Hoa ${count}/${total}`,
  itemsMissing: count => `Bạn còn thiếu ${count} Quyển Sách Tinh Hoa.`,
  rescueHint: name => `Hãy khuất phục lính đang vây ${name}!`,
  npcLocked: (requires, have) => `Cần ${requires} Quyển Sách Tinh Hoa (đã có ${have}).`,
  // Câu cơ chế LCU-ENGINE: LCU-00 §5.1 (duyệt 29/12/2026).
  spinnerHint: 'Chờ mộc nhân dừng lại rồi hãy đánh!',
  ambush: 'Điểm huyệt!',
  sutraFirst: 'Trang kinh Phật! Mang theo, sẽ có lúc cần đến.'
};

// Đố ghép tiếng của sứ giả Tống (LCU-00 §5.1, duyệt 29/12/2026) — màn 2.
export const WORD_PUZZLES = {
  daiCoViet: {
    name: 'Sứ giả nhà Tống', intro: 'Ta là sứ nhà Tống. Ghép đúng chữ này, ta sẽ nhường đường!',
    hint: 'Tên nước ta thời vua Lý Công Uẩn', answer: ['ĐẠI', 'CỒ', 'VIỆT'], extra: ['NAM', 'XUÂN'],
    done: 'ĐẠI CỒ VIỆT'
  },
  chieuDoiDo: {
    name: 'Sứ giả nhà Tống', intro: 'Ta là sứ nhà Tống. Ghép đúng chữ này, ta sẽ nhường đường!',
    hint: 'Bài viết của vua nói về việc chuyển kinh đô', answer: ['CHIẾU', 'DỜI', 'ĐÔ'], extra: ['NÚI', 'SÔNG'],
    done: 'CHIẾU DỜI ĐÔ'
  }
};

// ---- Layout thử `?layout=engine` màn 1 (LCU-ENGINE) — DESIGN_BASELINE ----
export const ENGINE_TEST = {
  terrain: [
    // chunk 2: khe sông local 192–576.
    { chunk: 2, rows: ['############~~~~~~~~~~~~~~~~~~~~~~~~############'] },
    // chunk 4: hố 96 px (local 336–432) trong vùng tối.
    { chunk: 4, rows: ['#####################......#####################'] }
  ],
  dummies: [[1, 400, 0], [1, 580, 1.2]],
  boat: [2, 230],
  // floatY 12: mặt thuyền (đỉnh + 4) ngang mặt đất.
  floatY: 12,
  wave: { at: [2, 550], speed: -110, travel: 340, triggerRange: 420, gap: 1.2 },
  // [chunk, localX, art, hướng nhìn]
  soldiers: [[3, 250, 'normal', 1], [3, 440, 'normal', -1], [3, 620, 'brief', -1], [5, 560, 'jailer', -1]],
  dark: { chunk: 4, w: CHUNK_W * 2 },
  // [chunk, localX, cao so với mặt đất, bán kính]
  lights: [[4, 620, 50, 100], [5, 300, 50, 100]],
  assassins: [[4, 240], [5, 120]],
  book: [4, 480, 40],
  archer: [6, 420],
  gate: [6, 600],
  // Chunk 6: nền tự trôi (E6).
  driftFrom: CHUNK_W * 5, driftSpeed: 60
};
