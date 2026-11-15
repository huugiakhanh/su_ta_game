// Hằng số RIÊNG chương Đinh Bộ Lĩnh (chương 8) — không chứa logic. Hằng số chung
// mọi chương ở engine/config.js. Mọi toạ độ/kích thước/tốc độ là pixel logic.
//
// DBL-L1 (docs/SUTA_DBL_TASK_L1_01.md): asset riêng `images/dinh-bo-linh/` (đợt
// DBL_ART_01, IN_GAME 14/11/2026); trời, tile, bia câu hỏi của chương 1, sách của
// chương 2, nước của chương 3, bụi lau chương 4, miệng hang chương 5 qua
// BORROWED_MAPS. Sprite chép cùng ID: EN_PH_BUFFALO (+ strip buck), OB_BOULDER,
// ITEM_LND_HEAL, PJ_CROSSBOW_BOLT.
// DBL-L2 (docs/SUTA_DBL_TASK_L2_01.md): asset màn 2 đợt DBL_ART_02 (IN_GAME 14/11/2026);
// đồi xa đồng trũng chương 2 BG_BT_FAR_PLAIN cho màn 2 (Q3).
// DBL-L3 (docs/archive/SUTA_DBL_TASK_L3_01.md): asset màn 3 đợt DBL_ART_03 (IN_GAME 15/11/2026,
// số đo ở docs/archive/REPORT_DBL-L3.md mục "Số đo asset"); hào chông PROP_PH_SPIKE_TRENCH
// của chương 6 qua BORROWED_MAPS; sprite chép cùng ID FX_BT_STUN, FX_BT_ARMOR_SPARK.
// Không import file nào của chương 1–7. Mọi số DESIGN_BASELINE.

import { CHUNK_W } from '../../engine/config.js';

// ---- Asset ----
export const SPRITE_ROOT = '/static/assets/images/dinh-bo-linh/sprites-32bit/';
export const SPRITE_MANIFEST_FILE = 'manifest_dbl.json';
export const MAP_ROOT = '/static/assets/images/dinh-bo-linh/maps-32bit/';
export const MAP_MANIFEST_FILE = 'maps_dbl.json';
// Asset map chương 1–5 (engine assets.js addBorrowedMaps).
export const BORROWED_MAPS = [{
  root: '/static/assets/images/trung-trac/maps-32bit/',
  manifest: 'maps_tt.json',
  ids: ['BG_TT_SKY_DAY', 'TILESET_TT_GROUND', 'TILESET_TT_TERRAIN', 'PROP_TT_QUIZ_STELE']
}, {
  root: '/static/assets/images/ba-trieu/maps-32bit/',
  manifest: 'maps_bt.json',
  ids: ['ITEM_BT_TINH_HOA', 'BG_BT_FAR_PLAIN']
}, {
  root: '/static/assets/images/ly-nam-de/maps-32bit/',
  manifest: 'maps_lnd.json',
  ids: ['PROP_LND_RIVER_WATER']
}, {
  root: '/static/assets/images/trieu-quang-phuc/maps-32bit/',
  manifest: 'maps_tqp.json',
  ids: ['PROP_TQP_REED_COVER']
}, {
  root: '/static/assets/images/mai-hac-de/maps-32bit/',
  manifest: 'maps_mhd.json',
  ids: ['PROP_MHD_CAVE_MOUTH']
}, {
  root: '/static/assets/images/phung-hung/maps-32bit/',
  manifest: 'maps_ph.json',
  ids: ['PROP_PH_SPIKE_TRENCH']
}];
// Mặt nước khe sông `'~'` như chương 7 (ảnh nước PROP_LND_RIVER_WATER, `waterLift`
// −2 -> mặt nước thấp hơn mép bờ 8 px; thân cây trôi nổi với mặt gỗ ở GROUND_Y + 2).
export const TILES = {
  ground: 'TILESET_TT_GROUND', groundRegion: 'Z1', terrain: 'TILESET_TT_TERRAIN',
  water: 'PROP_LND_RIVER_WATER', waterLift: -2, waterDeep: '#56341f'
};
// Đồi xa đá vôi Hoa Lư (ảnh 960×120, đáy y 230).
export const FAR_HILLS = { id: 'BG_DBL_FAR_HOA_LU', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };
// Màn 2 (Q3): 7/10 chunk đồng bằng ven biển + châu thổ -> đồi xa đồng trũng chương 2.
export const LEVEL2_FAR_HILLS = { id: 'BG_BT_FAR_PLAIN', parallax: 0.2, bottomY: 230, hiddenUnderSky: [] };

// Ảnh DOM riêng chương (chân dung).
// Icon 3 phần thưởng (DBL_ART_02) cũng là ảnh DOM (ô kỹ năng HUD).
export const PORTRAITS = [
  'PORTRAIT_DINH_BO_LINH_YOUNG', 'PORTRAIT_DBL_UNCLE', 'PORTRAIT_TRAN_LAM', 'PORTRAIT_PHAM_BACH_HO', 'PORTRAIT_DINH_DIEN_NGUYEN_BAC',
  'PORTRAIT_DO_CANH_THAC', 'PORTRAIT_DINH_BO_LINH', 'ICON_BUFF_DBL_BO_HAI', 'ICON_SK_DBL_DANG_CHAU', 'ICON_SK_DBL_CO_LAU'
];

// Sprite canvas mỗi màn cần (chỉ nạp ảnh màn đang chơi dùng). ITEM_LND_HEAL ở mọi
// màn: engine drawPickups tra ảnh bình máu mỗi frame kể cả khi chưa có bình nào.
// Màn 1 nạp thêm đống/mốc cờ cho layout thử `?layout=engine`.
const FLAG_SPRITES = ['OB_DBL_FLAG_PILE', 'OB_DBL_FLAG_SPOT'];
export const LEVEL_SPRITES = {
  1: ['NPC_DINH_BO_LINH_YOUNG', 'NPC_DBL_UNCLE', 'EN_DBL_HERD_KID', 'PJ_DBL_MUD', 'FX_DBL_MUD_SPLAT', 'ITEM_DBL_LEAF_SHIELD',
    'FX_DBL_LEAF_SHIELD', 'EN_PH_BUFFALO', 'EN_DBL_CAVE_SNAKE', 'OB_BOULDER', 'OB_DBL_FLOAT_LOG', 'EN_DBL_BOAR',
    'EN_DBL_SB_SPEARMAN', 'EN_DBL_SB_ARCHER', 'PJ_CROSSBOW_BOLT', 'FX_DBL_GOLDEN_DRAGON', 'ITEM_LND_HEAL', ...FLAG_SPRITES],
  2: ['NPC_TRAN_LAM', 'NPC_PHAM_BACH_HO', 'NPC_DINH_DIEN_NGUYEN_BAC', 'EN_DBL_SQ_SPEARMAN', 'EN_DBL_SQ_ARCHER', 'PJ_CROSSBOW_BOLT',
    'OB_DBL_FLOAT_LOG', 'EN_DBL_BOAR', 'ITEM_LND_HEAL', ...FLAG_SPRITES],
  3: ['BOSS_DO_CANH_THAC', 'BOSS_DO_CANH_THAC_HORSE', 'EN_DBL_DD_SHIELD_GUARD', 'OB_DBL_GRANARY', 'ITEM_DBL_TORCH_BARREL',
    'FX_DBL_DANG_CHAU_GUARD', 'FX_DBL_CO_LAU', 'NPC_DINH_BO_LINH', 'PJ_CROSSBOW_BOLT', 'FX_BT_STUN', 'FX_BT_ARMOR_SPARK', 'ITEM_LND_HEAL']
};

// URL trang từng màn (route ở backend/routes/pages.py).
export const LEVEL_URLS = {
  1: '/gameplay/levels/dinh-bo-linh',
  2: '/gameplay/levels/dinh-bo-linh/2',
  3: '/gameplay/levels/dinh-bo-linh/3'
};

// ---- Màn 1 "Cờ lau Hoa Lư" (DBL-L1, docs/SUTA_DBL_TASK_L1_01.md) ----
// 12 chunk, 3 vùng: bãi chăn trâu 1–3, núi đá vôi Hoa Lư 4–8, đồi sách Bông 9–12.
export const LEVEL1_CHUNKS = 12;
export const LEVEL1_ZONES = [
  { id: 'DBL1A', x0: 0, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_HERDING_FIELD' },
  { id: 'DBL1B', x0: CHUNK_W * 3, x1: CHUNK_W * 8, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_HOA_LU_KARST' },
  { id: 'DBL1C', x0: CHUNK_W * 8, x1: CHUNK_W * LEVEL1_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_SACH_BONG' }
];
// Đích ở bờ bên kia cầu: người chơi không tới được — cảnh cầu gãy (level1.js) kết thúc màn (Q1).
export const LEVEL1_FINISH_X = CHUNK_W * 11 + 720;
// Đinh Bộ Lĩnh đứng chờ ở chunk 1 (NPC dẫn màn).
export const GUIDE_LOCAL_X = 190;
// Địa hình (48 cột × 16 px, `~` = nước):
//   chunk 6 cột 8–31 (x 128–512, 384 px) — dòng nước xiết, phải đi thân cây trôi;
//   chunk 12 cột 31–40 (x 496–656, 160 px) — lạch dưới cầu Đàm Gia.
export const LEVEL1_TERRAIN = [
  { chunk: 6, rows: ['########~~~~~~~~~~~~~~~~~~~~~~~~################'] },
  { chunk: 12, rows: ['###############################~~~~~~~~~~#######'] }
];
// Các điểm cố định màn 1 ([chunk, localX]; sách [chunk, localX, độ cao trên mặt đất]).
export const LEVEL1 = {
  shield: [1, 330],
  // Trẻ chăn trâu: 1 ở chunk 1, 2 đứng hai bên ở chunk 3.
  kids: [[1, 640], [3, 230], [3, 600]],
  buffalo: { at: [2, 660], speed: -90, trigger: 440, hp: 3 },
  // Miệng hang + rắn (rắn cuộn trước miệng hang, lệch CAVE.snakeDx).
  caves: [[4, 440], [5, 300]],
  boulders: [[5, 720], [8, 700]],
  logs: [[6, 180], [6, 310], [6, 440]],
  boars: [[7, 620], [8, 380]],
  rest: [7, 40],
  patrols: [[9, 330], [9, 620], [10, 600], [11, 440]],
  covers: [[9, 220], [9, 500], [10, 300]],
  platforms: [[10, 430], [11, 200]],
  // 4 sách cố định + sách cung thủ đài canh 1 giữ.
  books: [[2, 200, 40], [3, 415, 60], [5, 180, 40], [7, 300, 40]],
  bookLift: 40,
  // Người chú lên tiếng (thiếu sách thì bị giữ lại trước mốc này — Q2).
  uncleTalk: [11, 640],
  // Câu hướng dẫn (1 lần mỗi câu, theo thứ tự x).
  tips: [
    [4, 300, 'Rắn độc trong hang! Thấy rắn ngóc đầu thì lùi lại hoặc chém.'],
    [5, 560, 'Đá lăn xuống dốc! Nhảy hoặc lướt qua.'],
    [6, 60, 'Nước xiết! Nhảy lên thân cây trôi để qua.'],
    [7, 420, 'Heo rừng lao tới! Nhảy hoặc lướt để né.'],
    [9, 120, 'Lính tuần chỉ nhìn phía trước. Núp bụi lau, đánh từ sau lưng.'],
    [10, 280, 'Cung thủ trên đài canh! Nhảy lên chém hoặc chạy nhanh qua.']
  ]
};
// Rượt đuổi (DBL-ENGINE E5): người chú hiện sau lưng khi người chơi qua startX,
// đuổi tới đầu cầu (endX = mép bờ trái lạch chunk 12 trừ nửa thân người chơi).
export const CHASE = {
  startX: CHUNK_W * 10 + 660, endX: CHUNK_W * 11 + 482, speed: 105, gap: 200, catchGap: 96, stagger: 1,
  sprite: 'NPC_DBL_UNCLE', w: 22, h: 35, anims: { run: 'run', stagger: 'stagger', idle: 'fear' }
};
// Đinh Bộ Lĩnh chạy trước người chơi `lead` px trong lúc đuổi.
export const RUNNER = { id: 'NPC_DINH_BO_LINH_YOUNG', lead: 80 };
// Cầu Đàm Gia PROP_DBL_DAM_GIA_BRIDGE (160×40, mặt cầu hàng 9 từ đỉnh ảnh) bắc qua
// lạch chunk 12 (tâm x 576). Rồng FX_DBL_GOLDEN_DRAGON (ô 192×96) hiện trên lạch,
// chân ô ở GROUND_Y + dragonFootY.
// Cảnh (Q1): Bộ Lĩnh chạy lên giữa cầu (`toBridge` s) -> cầu gãy, rơi (`fall` s) ->
// rồng appear + loop (`hold` s) -> thoại -> rồng vanish -> qua màn. Cùng lúc người
// chú chạy vào khung (`uncleSpeed`) tới cách người chơi `uncleStop` px rồi `fear`.
export const BRIDGE = {
  prop: 'PROP_DBL_DAM_GIA_BRIDGE', centerX: CHUNK_W * 11 + 576, deck: 9,
  dragon: 'FX_DBL_GOLDEN_DRAGON', dragonFootY: 30,
  toBridge: .5, fall: .7, hold: 1.4, gravity: 700, uncleSpeed: 170, uncleStop: 90
};
// Đá lăn (roller) tới từ phải khi người chơi cách `trigger` px.
export const BOULDER = { speed: -150, trigger: 440, hp: 1 };
// Heo rừng: roller lao từ phải, hp 2 (chém được).
export const BOAR = { speed: -170, trigger: 420, hp: 2 };
// Đài canh PROP_DBL_WATCH_PLATFORM (48×80, sàn cao 56 trên chân). Chỉ vẽ (như ụ
// thành chương 7): cung thủ đứng trên sàn, lệch `archerDx` sang trái mái che.
export const WATCH = { prop: 'PROP_DBL_WATCH_PLATFORM', deck: 56, archerDx: -6, fireInterval: 2.2, fireRange: 240, hp: 1 };
// Miệng hang PROP_MHD_CAVE_MOUTH (map prop, vẽ sau rắn); rắn cuộn ở tâm hang + snakeDx.
export const CAVE = { prop: 'PROP_MHD_CAVE_MOUTH', snakeDx: -4, triggerRange: 90 };
// Bụi lau ẩn nấp PROP_TQP_REED_COVER (64×48): vẽ lặp mỗi 64 px trong vùng nấp.
export const REED_COVER = { prop: 'PROP_TQP_REED_COVER', w: 64, insideAlpha: .55 };
// Thuần trâu xong được cộng điểm (Q3: không bắt buộc).
export const TAME_SCORE = 300;

// ---- Layout thử `?layout=engine` màn 1 (DBL-ENGINE, docs/SUTA_DBL_TASK_ENGINE_01.md) ----
// Mỗi chunk một cơ chế; asset thật DBL_ART_01 + đống/mốc cờ DBL_ART_02.
// [chunk, localX]; mọi số DESIGN_BASELINE.
export const ENGINE_TEST = {
  // chunk 3: khe sông 384 px (local 128–512) cho thân cây trôi.
  terrain: [{ chunk: 3, rows: ['########~~~~~~~~~~~~~~~~~~~~~~~~################'] }],
  shield: [1, 120],
  // Trẻ chăn trâu (thu phục được, không chém được) + 1 thrower thường để đối chiếu.
  kid: [1, 520],
  slinger: [1, 720],
  buffalo: [2, 640],
  buffaloTrigger: 440,
  logs: [[3, 180], [3, 310], [3, 440]],
  patrols: [[4, 320], [4, 600]],
  covers: [[4, 200], [4, 470]],
  pile: [5, 100],
  flagSpots: [[5, 260], [5, 380]],
  fortGuard: [5, 470],
  stakesRequired: 1,
  // Rượt đuổi từ chunk 5 local 560 tới chunk 6 local 600.
  chase: { ...CHASE, startX: CHUNK_W * 4 + 560, endX: CHUNK_W * 5 + 600 }
};
// Thân cây trôi OB_DBL_FLOAT_LOG (ô 64×16, mặt gỗ ở 4 logic từ đỉnh ô): đáy ô chìm
// 14 px dưới mặt đất -> mặt gỗ ở GROUND_Y + 2 (bước thẳng từ bờ lên).
export const LOG_FLOAT = 14;

// ---- Màn 2 "Chiêu mộ hiền tài" (DBL-L2, docs/SUTA_DBL_TASK_L2_01.md) ----
// 10 chunk ĐẶT CỐ ĐỊNH, 3 vùng: Bố Hải Khẩu 1–3, châu thổ Đằng Châu 4–7, doanh trại
// Hoa Lư 8–10. 3 NPC khoá 3/6/10 sách; 5 đồn sứ quân, cắm cờ lau tối thiểu 3.
export const LEVEL2_CHUNKS = 10;
export const LEVEL2_ZONES = [
  { id: 'DBL2A', x0: 0, x1: CHUNK_W * 3, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_BO_HAI_KHAU' },
  { id: 'DBL2B', x0: CHUNK_W * 3, x1: CHUNK_W * 7, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_DANG_CHAU' },
  { id: 'DBL2C', x0: CHUNK_W * 7, x1: CHUNK_W * LEVEL2_CHUNKS, sky: 'BG_TT_SKY_DAY', mid: 'BG_DBL_MID_HOA_LU_CAMP' }
];
export const LEVEL2_FINISH_X = CHUNK_W * 9 + 700;
export const LEVEL2_STAKES_REQUIRED = 3;
// Địa hình (48 cột × 16 px, `~` = nước):
//   chunk 3 cột 22–45 (x 352–736, 384 px) — sông, 3 thân cây trôi (sau đồn 2);
//   chunk 7 cột 8–27 (x 128–448, 320 px) — sông, 2 thân cây.
export const LEVEL2_TERRAIN = [
  { chunk: 3, rows: ['######################~~~~~~~~~~~~~~~~~~~~~~~~##'] },
  { chunk: 7, rows: ['########~~~~~~~~~~~~~~~~~~~~####################'] }
];
// NPC: [chunk, localX, số sách cần]. Khoá trùng khoá pool câu hỏi (DBL-00 §3.3).
export const LEVEL2_NPCS = {
  tranLam: [2, 660, 3],
  phamBachHo: [6, 560, 6],
  dinhDienNguyenBac: [10, 560, 10]
};
// 2 lính sứ quân vây mỗi NPC: tâm lệch `dx`, tuần trong [patrol] so với tâm NPC
// (như màn 2 chương 7).
export const CAPTORS = [{ dx: -100, patrol: [-170, -30] }, { dx: 48, patrol: [-60, 80] }];
// Đồn sứ quân PROP_DBL_WARLORD_POST (112×80, chỉ vẽ — render-extras.js): `held` khi
// mốc chưa cắm, `taken` khi đã cắm. Mốc cắm ở chân cột cờ (+flagX từ tâm đồn). Thân
// đồn kết thúc ở hàng ảnh 315/320 -> vẽ thấp `sink` px cho chạm đất (Gate C1).
// Mỗi đồn 1 đống cờ ngay ngoài mép trái hàng rào (`pileDx` từ tâm đồn; thân đồn rộng
// ±54), chỉ lấy được cờ khi đã hạ hết quân giữ đồn (đang vác thì không đánh được,
// engine không cho bỏ cờ — tránh kẹt).
// Cờ lau cắm lên NGỌN cọc tre của đồn (chơi thử 15/11): cột cờ đồn ở tâm +41, ngọn
// cao 46 trên mặt đất; ngọn cán cờ OB_DBL_FLAG_SPOT `planted` cao 26 trên chân ->
// cắm xong nâng chân cờ `poleLift` 20 để cán cờ chồng lên cột, bó lau ở ngọn cột.
export const FORT = { prop: 'PROP_DBL_WARLORD_POST', flagX: 41, sink: 1, pileDx: -78, poleLift: 20 };
// Điểm đặt [chunk, localX]; sách [chunk, localX, độ cao trên mặt đất].
// Đồn: `at` tâm đồn, `guards` lính giáo giữ đồn, `patrols` lính tuần giữ đồn,
// `archer` đài canh + cung thủ giữ đồn (tất cả phải hạ hết mới cắm được — E7).
export const LEVEL2 = {
  // 2 + 1 trước Trần Lãm, 1 + 1 + 1 trước Phạm Bạch Hổ, 1 + 1 + 2 trước Đinh Điền & Nguyễn Bặc.
  books: [[1, 300, 56], [1, 560, 56], [2, 140, 56], [3, 560, 70], [4, 520, 56], [5, 380, 56],
    [7, 300, 70], [8, 640, 56], [9, 420, 56], [9, 700, 56]],
  // Lính tuần (tầm nhìn một phía) ngoài đồn.
  patrols: [[1, 440], [5, 180], [9, 300], [9, 600]],
  covers: [[5, 100], [5, 300], [9, 200], [9, 480]],
  forts: [
    { at: [2, 260], guards: [[2, 220], [2, 330]] },
    { at: [3, 150], guards: [[3, 110]], archer: [3, 290] },
    { at: [4, 300], guards: [[4, 250], [4, 380]] },
    { at: [5, 520], patrols: [[5, 460]], archer: [5, 660] },
    { at: [8, 320], guards: [[8, 260], [8, 400]], archer: [8, 520] }
  ],
  logs: [[3, 400], [3, 530], [3, 660], [7, 170], [7, 300]],
  // Heo rừng lao từ phải; chunk 7 kích hoạt muộn (sau khe sông) để heo không lao xuống nước.
  boars: [{ at: [4, 700], trigger: 420 }, { at: [7, 740], trigger: 200 }],
  rest: [7, 540],
  tips: [
    [1, 60, 'Các sứ quân đang cát cứ khắp nơi. Cắm cờ lau lên đồn để chiếm đồn!'],
    [2, 120, 'Hạ hết quân giữ đồn, chạm đống cờ lau để vác cờ, rồi bấm Đánh ở mốc trước đồn để cắm.'],
    [5, 60, 'Lính tuần chỉ nhìn phía trước. Núp bụi lau, đánh sau lưng sẽ mạnh hơn.']
  ]
};

// ---- Màn 3 "Phá thành Đỗ Động" (DBL-L3, docs/archive/SUTA_DBL_TASK_L3_01.md) ----
// Đấu trường 1 chunk lúc chạng vạng: giá thùng đuốc → kho 1 → hào chông → kho 2 → đài.
// Độ khó "vừa" sau chơi thử 15/11 (người dùng: quá dễ): Thạc 12 → 20 máu, nghỉ 1,4 → 1 s,
// quay 0,9 → 0,55 s; nỏ 3,4 → 2,6 s, 3 → 4 tên; lính 3 → 4 máu, quay 0,7 → 0,5 s;
// kho 1 → 2 thùng; ngựa 220 → 260 px/s, dụ trong 90 → 70 px.
// 3 GĐ: đốt 2 kho lương (Thạc trên đài bắn nỏ loạt, lính khiên giáo canh) → Thạc cưỡi
// ngựa (làm ngựa vấp) → Thạc đánh bộ đại đao (gạt đòn trực diện, đánh sau lưng ×2).
export const ARENA = { width: CHUNK_W, playerStartX: 40, edge: 24 };
export const LEVEL3_ZONES = [
  { id: 'DBL3', x0: 0, x1: ARENA.width, sky: 'BG_DBL_SKY_DUSK', mid: 'BG_DBL_MID_DO_DONG_DUSK' }
];
// Tường thành che đồi xa; dùng đồi đồng trũng như màn 2 (mockup Gate D1).
export const LEVEL3_FAR_HILLS = LEVEL2_FAR_HILLS;
// Hào chông `'^'` cột 18–21 (x 288–352, 64 px): rơi xuống −1 máu, về chỗ đứng vững.
export const LEVEL3_TERRAIN = [{ chunk: 1, rows: ['##################^^^^##########################'] }];
export const LEVEL3_TILES = { spikes: 'PROP_PH_SPIKE_TRENCH' };
export const TRENCH = { from: 288, to: 352 };
// Giá thùng đuốc: luôn có 1 thùng nằm ở x này; thùng cũ ném đi/mất thì `respawn` s sau có thùng mới.
export const TORCH_RACK = { x: 70, respawn: 2 };
// Thùng đuốc ITEM_DBL_TORCH_BARREL (16×16, visible 12×13): ném vòng cung thấp như hũ dầu
// chương 5 — đường bay ngang tầm thân lính (gravity thấp) để lính khiên giáo đứng chắn
// trước kho thì đỡ mất thùng (chơi thử harness: gravity 600 bay vượt đầu lính).
export const CARRY = {
  torch: {
    sprite: 'ITEM_DBL_TORCH_BARREL', anim: 'idle', w: 12, h: 13, pickup: { w: 16, h: 16, life: Infinity },
    range: 150, flightTime: .6, gravity: 250, damage: 0
  }
};
// Kho lương OB_DBL_GRANARY (64×64, visible 56×49): enemy kind `granary` (chỉ nhận thùng
// đuốc). Cần `hits` thùng: thùng 1 `ignite` rồi giữ ô cuối (bén lửa ở góc), thùng cuối
// `burn` lặp (tính là cháy); sang GĐ 3 thì `ash`. Chơi thử 15/11 "quá dễ" -> 2 thùng.
export const GRANARY = { id: 'OB_DBL_GRANARY', xs: [200, 440], w: 56, h: 49, hits: 2 };
// Đài PROP_DBL_DO_DONG_TOWER (64×112, sàn 83 logic trên chân, chỉ vẽ). Thạc đứng giữa sàn.
export const TOWER = { prop: 'PROP_DBL_DO_DONG_TOWER', x: 640, deck: 83 };
// Nỏ loạt (GĐ 1): mỗi `interval` s, vạch báo `warn` s ở chỗ người chơi rồi phát `volley`;
// ô hit 5 nhả `count` tên từ đầu nỏ (+23,5; 33,75 trên chân — prompt mục 12) tới các
// điểm đất cách đích `spread` px. Tên bay `speed` px/s (code chương — đạn engine chỉ
// bay 276 px, không tới từ đài). Vạch báo rộng `markW`, giữ tới khi tên chạm đất.
export const VOLLEY = {
  interval: 2.6, warn: .6, count: 4, spread: 26, speed: 420, muzzle: { dx: 23.5, up: 33.75 },
  sprite: 'PJ_CROSSBOW_BOLT', w: 12, h: 3, markW: 80
};
// Lính khiên giáo Đỗ Động EN_DBL_DD_SHIELD_GUARD (ô 48×48; attack_01 frame_w 128): sọ→chân
// 34 -> hitbox 20×34. Mũi giáo ô hit 4 +42 logic, cao 21,25 trên chân -> hộp đâm.
// Số lính = clamp(base − (đồn − minForts), min, base); vào màn bằng URL = minForts.
// Gác quanh `posts` (lấy `count` vị trí đầu), tâm đi trong [leash] (không tới giá đuốc,
// không xuống hào). Khiên chặn đòn chém phía
// trước; người chơi sang sau lưng thì đợi `turnDelay` mới quay. Trúng thùng đuốc: choáng.
export const SHIELD_GUARD = {
  id: 'EN_DBL_DD_SHIELD_GUARD', w: 20, h: 34, hp: 4, speed: 30, turnDelay: .5, attackRange: 30, attackCooldown: 1.6,
  spear: { near: 10, reach: 40, low: 16, high: 27 }, stun: 1.5, base: 4, min: 2, minForts: 3,
  posts: [{ x: 250, leash: [160, 276] }, { x: 520, leash: [372, 600] }, { x: 400, leash: [364, 600] }, { x: 190, leash: [160, 276] }]
};
// Đỗ Cảnh Thạc BOSS_DO_CANH_THAC (64×64; attack_01 frame_w 160): sọ→chân 44 -> hitbox
// 26×44. Đại đao chạm ô 5, tầm +57,25 logic -> hộp chém. Đi bộ GĐ 3: gạt đòn trực diện,
// quay chậm `turnDelay`; hết máu `kneel` giữ `kneelHold` s rồi `flee`.
export const BOSS = {
  id: 'BOSS_DO_CANH_THAC', w: 26, h: 44, hp: 20, speed: 34, reach: 50, rest: 1, turnDelay: .55,
  blade: { near: 6, reach: 57, low: 0, high: 40 }, kneelHold: 1.2, fleeSpeed: 200, hintInterval: 3.5, defeatScore: 1500
};
// Thạc cưỡi ngựa BOSS_DO_CANH_THAC_HORSE (128×96): hitbox thân ngựa 72×60. Phi `speed`
// px/s về người chơi, quá `overshoot` px (phi ít nhất `minRun` px) thì `turn`. Ngựa né hào chông, trừ khi người
// chơi đứng bên kia hào trong `lure` px (dụ) -> lao qua hào thì `stumble`. Ô cuối
// `stumble` chân Thạc ở (53; 87,25) logic -> lệch `riderDx` −11 từ pivot (quay phải).
export const HORSE = {
  id: 'BOSS_DO_CANH_THAC_HORSE', w: 72, h: 60, speed: 260, overshoot: 140, minRun: 160, lure: 70,
  enterX: ARENA.width + 60, riderDx: -11
};
// Chuyển cảnh GĐ 1 -> 2 (giây, người chơi miễn sát thương): lính rút đi chữa cháy.
export const PHASE2_INTRO = { time: 2, guardRun: 90 };
// Cutscene (DBL-00 §5.2): Đinh Bộ Lĩnh hiện cạnh người chơi (`dx` sau lưng), mờ dần vào.
export const DBL_CUTSCENE = { dx: -44, fadeIn: .6, hold: 1, npc: 'NPC_DINH_BO_LINH' };
// Kỹ năng (DBL-00 §3.4, DESIGN_BASELINE). Icon là ảnh DOM (PORTRAITS).
export const SKILLS = {
  BUFF_DBL_BO_HAI: { slot: null, icon: 'ICON_BUFF_DBL_BO_HAI', health: 1, damage: 2 },
  SK_DBL_DANG_CHAU: {
    slot: 'skill1', icon: 'ICON_SK_DBL_DANG_CHAU', cooldown: 16, duration: 5, offset: 28, fx: 'FX_DBL_DANG_CHAU_GUARD',
    shield: { w: 14, h: 34, front: 10 }, stun: 1.5
  },
  SK_DBL_CO_LAU: { slot: 'skill2', icon: 'ICON_SK_DBL_CO_LAU', cooldown: 15, duration: 4, factor: 1.4, dodge: .5, fx: 'FX_DBL_CO_LAU' }
};
// Layout thử `?layout=horse`: vào thẳng GĐ 2 (kho đã cháy, không còn lính).
export const LEVEL3_TEST_LAYOUT = 'horse';
// Câu thông báo trong trận (DBL-L3 §5, Claude soạn — không phải nội dung lịch sử;
// người dùng duyệt Q4 15/11/2026).
export const BOSS_TEXT = {
  phase1: 'Đốt kho lương! Lấy thùng đuốc, ném vào hai kho lương của Đỗ Động.',
  torch: 'Đã cầm thùng đuốc. Bấm Đánh để ném.',
  granaryLit: n => `Kho lương bốc cháy! (${n}/2)`,
  guardBlock: 'Khiên chặn đòn! Lướt ra sau lưng mà đánh.',
  phase2: 'Đỗ Cảnh Thạc lên ngựa! Lướt để né, dụ ngựa lao qua hào chông.',
  stumble: 'Ngựa vấp! Đỗ Cảnh Thạc ngã ngựa.',
  bossGuard: 'Thạc gạt đòn! Lướt qua người hắn rồi đánh sau lưng.',
  boltHit: 'Bạn trúng tên nỏ!',
  bladeHit: 'Bạn trúng đại đao!',
  horseHit: 'Bạn bị ngựa húc!',
  guardHit: 'Bạn bị lính khiên giáo đâm trúng!'
};

// Câu hỏi chặn đường (điểm + luật ở engine):
//   level1Count  số câu mỗi lượt màn 1 (rút ngẫu nhiên, không trùng).
//   level1Spots  [chunk, localX] — chạm x này thì hỏi (theo thứ tự).
//   level2Spots  [chunk, localX] theo khoá pool, thứ tự Trần Lãm -> Phạm Bạch Hổ
//                -> Đinh Điền & Nguyễn Bặc (DBL-00 §3.3).
export const QUIZ = {
  level1Count: 4,
  level1Spots: [[2, 90], [4, 140], [7, 720], [10, 120]],
  level2Spots: { tranLam: [2, 440], phamBachHo: [6, 280], dinhDienNguyenBac: [10, 280] }
};

// ---- Môi trường ----
export const OBSTACLE_TYPES = {};
// Quyển Sách Tinh Hoa — sprite chương 2 (strip 4 ô 16×16 logic).
export const ITEM = { sprite: 'ITEM_BT_TINH_HOA', fps: 8 };
export const QUIZ_STELE_ID = 'PROP_TT_QUIZ_STELE';
export const MAP_PROPS_IN_GAME = [
  ITEM.sprite, QUIZ_STELE_ID, TILES.water, REED_COVER.prop, CAVE.prop, WATCH.prop, BRIDGE.prop, FORT.prop,
  TOWER.prop, LEVEL3_TILES.spikes
];

// ---- Quân địch, hazard, đạn ----
// Lính giáo sách Bông EN_DBL_SB_SPEARMAN (ô 48×48, attack_01 frame_w 128): sọ→chân 34;
// mũi giáo ô hit 4 cách pivot +43,5 (32,5 ngoài mép hộp 22), cao 22,75 trên chân
// = 11,25 từ đỉnh hộp 34 -> hộp đâm Y 9, cao 9 (report DBL_ART_01 G5).
export const SOLDIER = { w: 22, h: 34, hp: 2 };
export const GUARD = {
  patrolRange: 96, speed: 34, aggroRange: 150,
  attackReach: 33, attackBoxY: 9, attackBoxH: 9, attackCooldown: 1.4, damage: 1
};
const SOLDIER_ART = {
  id: 'EN_DBL_SB_SPEARMAN', behavior: 'guard',
  anims: { idle: 'idle', walk: 'walk', attack: 'attack_01', hurt: 'hurt', death: 'death' },
  attackMessage: 'Bạn bị lính sách Bông đâm trúng!', contactMessage: 'Bạn va phải lính sách Bông!'
};
const SQ_ART = {
  ...SOLDIER_ART, id: 'EN_DBL_SQ_SPEARMAN',
  attackMessage: 'Bạn bị lính sứ quân đâm trúng!', contactMessage: 'Bạn va phải lính sứ quân!'
};
export const ENEMY_SPRITES = {
  normal: { ...SOLDIER_ART, rules: GUARD, defeatMessage: 'Đã hạ lính sách Bông.' },
  // Lính tuần (DBL-ENGINE E3/E6): chỉ thấy phía trước 150, nghe sát lưng 24 px,
  // quay mặt chậm 0,6 s; đánh sau lưng ×2.
  patrol: {
    ...SOLDIER_ART, rules: { ...GUARD, vision: { front: 150, back: 24 }, turnDelay: .6 }, backstab: 2,
    defeatMessage: 'Đã hạ lính sách Bông.'
  },
  // Màn 2: quân sứ quân đối địch EN_DBL_SQ_SPEARMAN (DBL_ART_02) — cùng hình học,
  // tầm giáo với lính sách Bông (mũi giáo ô 4 trùng x=430) nên dùng chung GUARD.
  sq: { ...SQ_ART, rules: GUARD, defeatMessage: 'Đã hạ lính sứ quân.' },
  sqPatrol: {
    ...SQ_ART, rules: { ...GUARD, vision: { front: 150, back: 24 }, turnDelay: .6 }, backstab: 2,
    defeatMessage: 'Đã hạ lính sứ quân.'
  },
  // Màn 3 (enemy kind riêng — boss.js lo hành vi + animation). `backstab` 2: đánh sau
  // lưng (engine E6) — chính khiên/đao chặn đòn từ phía trước (blockStrike).
  ddGuard: {
    id: 'EN_DBL_DD_SHIELD_GUARD', backstab: 2,
    anims: { idle: 'idle', walk: 'walk', attack_01: 'attack_01', blocked: 'blocked', hurt: 'hurt', death: 'death' }
  },
  thac: {
    id: 'BOSS_DO_CANH_THAC', backstab: 2,
    anims: {
      idle: 'idle', walk: 'walk', attack_01: 'attack_01', volley: 'volley', blocked: 'blocked', hurt: 'hurt',
      kneel: 'kneel', flee: 'flee'
    }
  },
  thacHorse: { id: 'BOSS_DO_CANH_THAC_HORSE', anims: { gallop: 'gallop', turn: 'turn', stumble: 'stumble', hurt: 'hurt' } },
  granary: { id: 'OB_DBL_GRANARY', anims: { idle: 'idle', ignite: 'ignite', burn: 'burn', ash: 'ash' } }
};
// Trẻ chăn trâu EN_DBL_HERD_KID (ô 48×48, sọ→chân 27): tay nhả bùn ô 5 ở (+11; 24,25 trên chân).
const KID = {
  id: 'EN_DBL_HERD_KID', w: 16, h: 27, muzzle: 24, muzzleX: 11, unhittable: true, contact: false, convert: { blocks: 3 },
  convertMessage: 'Trẻ chăn trâu chịu phục!'
};
export const HAZARD_SPRITES = {
  // Trẻ chăn trâu: ném bùn vòng cung; đỡ khiên đủ 3 lần thì chịu phục (E1) —
  // phát `convert` rồi đổi sang `herdKidCheer` (`cheer` lặp, level1.js).
  herdKid: { ...KID, anims: { idle: 'idle', throw: 'throw', convert: 'convert' } },
  herdKidCheer: { ...KID, anims: { idle: 'cheer', convert: 'cheer' } },
  // Layout thử: thrower thường để đối chiếu (chém được, chạm thân mất máu).
  slinger: {
    id: 'EN_DBL_HERD_KID', w: 16, h: 27, muzzle: 24, muzzleX: 11, anims: { idle: 'idle', throw: 'throw' },
    hitMessage: 'Bạn va phải người ném!', breakMessage: 'Đã hạ người ném!'
  },
  // Trâu mộng EN_PH_BUFFALO (ô 96×64, chép chương 6 + strip `buck`): roller có lưng
  // đứng được, thuần phục bằng cưỡi (E2); thuần xong cưỡi `time` giây.
  // rideTop: số chương 6 (lưng ~36 logic, mông người ~8,75 trên chân).
  buffalo: {
    id: 'EN_PH_BUFFALO', w: 64, h: 36, ride: { top: 4, inset: 10 },
    tameable: {
      by: 'mount', time: 3, speed: 260, damage: 3, rideTop: 27, anims: { ride: 'ride' },
      buck: { every: 1.2, warn: .4, stun: .4, toss: 220 }
    },
    anims: { idle: 'charge', move: 'charge', buck: 'buck' }, hitMessage: 'Bạn bị trâu húc trúng!', tameMessage: 'Đã thuần phục trâu mộng!'
  },
  // Rắn hang EN_DBL_CAVE_SNAKE (ô 48×16): `lurker` trên đất — ẩn -> warn -> attack
  // (vươn xa nhất 44 ở ô 3) -> dive. Quay trái (về phía người chơi tới). Hộp đớp
  // 80×14 quanh pivot: phủ tới đầu rắn lúc vươn (−44 → −40, engine không có lệch hộp).
  caveSnake: {
    id: 'EN_DBL_CAVE_SNAKE', w: 80, h: 14, warnTime: .6, upTime: .6, diveTime: .3, leap: 0,
    anims: { warn: 'warn', attack: 'attack', dive: 'dive', death: 'death' },
    hitMessage: 'Rắn độc cắn trúng bạn!', breakMessage: 'Đã hạ rắn độc!'
  },
  boulder: {
    id: 'OB_BOULDER', w: 18, h: 18, anims: { move: 'roll', idle: 'roll', death: 'break' },
    hitMessage: 'Bạn bị đá lăn trúng!', breakMessage: 'Đá tảng vỡ tan!'
  },
  // Thân cây trôi OB_DBL_FLOAT_LOG (E4): mặt gỗ 4 logic dưới đỉnh ô.
  log: {
    id: 'OB_DBL_FLOAT_LOG', w: 64, h: 16, ride: { top: 4, inset: 6 }, log: { speed: 45, dir: 1, sinkTime: .75 },
    anims: { idle: 'idle', sink: 'sink' }
  },
  // Heo rừng EN_DBL_BOAR (ô 64×32): roller lao từ phải, thân ~52×24.
  boar: {
    id: 'EN_DBL_BOAR', w: 52, h: 24, anims: { move: 'run', idle: 'idle', hurt: 'hurt', death: 'death' },
    hitMessage: 'Heo rừng húc trúng bạn!', breakMessage: 'Đã hạ heo rừng!'
  },
  // Cung thủ sách Bông trên đài canh (thrower đứng cao): tay nhả ô 5 ở (+13; 20,25 trên chân).
  archer: {
    id: 'EN_DBL_SB_ARCHER', w: 20, h: 34, muzzle: 20, muzzleX: 13,
    anims: { idle: 'idle', throw: 'throw', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn va phải cung thủ!', breakMessage: 'Đã hạ cung thủ!'
  },
  // Cung thủ sứ quân (màn 2): tay nhả ô 5 trùng EN_DBL_SB_ARCHER -> cùng muzzle.
  sqArcher: {
    id: 'EN_DBL_SQ_ARCHER', w: 20, h: 34, muzzle: 20, muzzleX: 13,
    anims: { idle: 'idle', throw: 'throw', hurt: 'hurt', death: 'death' },
    hitMessage: 'Bạn va phải cung thủ sứ quân!', breakMessage: 'Đã hạ cung thủ sứ quân!'
  },
  // Đống cờ lau OB_DBL_FLAG_PILE (ô 32×24, visible_bbox 30×22): vác vô hạn. Màn 2:
  // `flagPileLocked` (cùng ảnh, chưa vác được) tới khi đồn hết quân giữ (level2.js).
  flagPile: { id: 'OB_DBL_FLAG_PILE', w: 30, h: 20, burdenSource: {}, anims: { idle: 'idle' } },
  flagPileLocked: { id: 'OB_DBL_FLAG_PILE', w: 30, h: 20, anims: { idle: 'idle' } }
};
export const PROJECTILE_SPRITES = {
  // Bùn ném vòng cung PJ_DBL_MUD (ô 16×16).
  mud: { id: 'PJ_DBL_MUD', anim: 'idle', w: 10, h: 8, lob: { flightTime: .9, gravity: 600 }, hitMessage: 'Bạn bị ném bùn trúng!' },
  crossbowBolt: { id: 'PJ_CROSSBOW_BOLT', anim: 'idle', w: 12, h: 3, hitMessage: 'Bạn trúng tên!' }
};
// Mốc cắm cờ (engine CHAPTER.stakes) OB_DBL_FLAG_SPOT (ô 16×32): `spot` mốc đất,
// `planted` cờ lau cao 28 bay theo gió (lặp).
export const STAKES = { sprite: 'OB_DBL_FLAG_SPOT', w: 8, h: 28 };
// Vác cờ phát strip riêng `flag_idle`/`flag_run` của nhân vật nam/nữ (manifest_shared).
export const BURDEN_ANIMS = { idle: 'flag_idle', run: 'flag_run' };
// Khiên lá (engine CHAPTER.gear + CHAPTER.shield): vật phẩm ITEM_DBL_LEAF_SHIELD;
// khiên trên tay FX_DBL_LEAF_SHIELD (ô 16×24, `block` khi vừa đỡ); bùn bắn tung
// FX_DBL_MUD_SPLAT (5 ô @20 = 0,25 s).
export const GEAR = { shield: { sprite: 'ITEM_DBL_LEAF_SHIELD', w: 12, h: 14 } };
export const SHIELD = {
  sprite: 'FX_DBL_LEAF_SHIELD', anim: 'idle', blockAnim: 'block', w: 8, h: 16, offsetX: 9, offsetY: 9,
  fx: { id: 'FX_DBL_MUD_SPLAT', anim: 'idle', w: 24, h: 16, time: .25 }
};
const NPC_ANIMS = { idle: 'idle', talk: 'talk' };
// NPC màn 2 (DBL_ART_02). NPC_DINH_DIEN_NGUYEN_BAC: 2 người trong ô 96×48 (Đinh Điền
// −16,5, Nguyễn Bặc +7 so với pivot) -> giữ người chơi xa hơn (`holdGap` như nhóm
// Triệu Túc chương 3).
export const NPC_SPRITES = {
  dinhBoLinh: { id: 'NPC_DINH_BO_LINH_YOUNG', portrait: 'PORTRAIT_DINH_BO_LINH_YOUNG', anims: NPC_ANIMS },
  tranLam: { id: 'NPC_TRAN_LAM', portrait: 'PORTRAIT_TRAN_LAM', anims: NPC_ANIMS },
  phamBachHo: { id: 'NPC_PHAM_BACH_HO', portrait: 'PORTRAIT_PHAM_BACH_HO', anims: NPC_ANIMS },
  dinhDienNguyenBac: {
    id: 'NPC_DINH_DIEN_NGUYEN_BAC', portrait: 'PORTRAIT_DINH_DIEN_NGUYEN_BAC', anims: NPC_ANIMS, holdGap: 40
  },
  // Màn 3: Đinh Bộ Lĩnh trưởng thành (cutscene, vẽ ở render-extras.js — không phải NPC gặp).
  dinhBoLinhAdult: { id: 'NPC_DINH_BO_LINH', portrait: 'PORTRAIT_DINH_BO_LINH', anims: { ...NPC_ANIMS, victory: 'victory' } }
};
// Bình hồi máu (chương 3).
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
  fell: 'Bạn rơi xuống nước và mất 1 máu.',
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
  // DBL-ENGINE (câu kỹ thuật, chốt nguyên văn ở report DBL-ENGINE).
  shieldPicked: 'Nhặt được khiên lá! Đứng yên, quay mặt về phía bùn để đỡ.',
  unhittableHint: 'Không đánh trẻ con! Hãy đỡ bùn bằng khiên lá.',
  tameHint: 'Trụ trên lưng trâu! Nhảy lên khi trâu chồm để khỏi bị hất.',
  tameTossed: 'Trâu hất bạn xuống!',
  chaseStart: 'Quân đuổi tới! Chạy mau!',
  chaseCaught: 'Bạn bị đuổi kịp!',
  stakePicked: 'Đã vác cờ lau.',
  stakePlanted: (count, total) => `Đã cắm cờ ${count}/${total}`,
  stakeGuarded: 'Đồn còn quân giữ. Hãy hạ hết quân trước.',
  stakesMissing: count => `Còn thiếu ${count} cờ lau phải cắm.`,
  // DBL-L2 (câu kỹ thuật): đống cờ còn khoá; đang vác mà bấm Đánh xa mốc.
  pileGuarded: 'Hạ hết quân giữ đồn rồi mới lấy cờ lau.',
  burdenHint: 'Đang vác cờ lau, chưa đánh được. Tới mốc trước đồn bấm Đánh để cắm.',
  // DBL-L1 (câu kỹ thuật).
  tameBonus: score => `Thuần phục trâu mộng: +${score} điểm!`,
  // DBL-L3 (câu kỹ thuật): rơi xuống hào chông màn 3.
  spikeFell: 'Bạn rơi xuống hào chông và mất 1 máu.'
};
