# CODEX PROMPT — TERRAIN_ART_01: HỐ, SÔNG, BÃI TRIỀU, HÀO CHÔNG, ĐẦM LẦY (32-bit)

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Skill: agent-sprite-forge / `$generate2dmap` (tile, prop, nền), `$generate2dsprite` (cọc, FX nước)

> Đọc **[SUTA_TT_ART_BRIEF_32.md](../../SUTA_TT_ART_BRIEF_32.md)** trước. Luật kỹ thuật chung (mật độ ×4, alpha 0/255, lặp ngang, bảng màu, QA mục 5, mẫu report mục 6) áp dụng nguyên vẹn. Mâu thuẫn thì theo prompt này và ghi vào report.
> Task card: [SUTA_TERRAIN_TASK_01.md](SUTA_TERRAIN_TASK_01.md).

---

## 0. MỤC TIÊU

Hố và sông trong game trông thô: hố chỉ là khoảng trống nhìn xuyên ra nền, sông là một dải nâu phẳng. Vẽ lại để nhìn ra ngay là **hố sâu** và **dòng sông**.

**Ảnh tham khảo** (ChatGPT thiết kế, người dùng đưa):

| Ảnh | Lấy gì |
|---|---|
| [terrain_ref_pit.png](../references/terrain_ref_pit.png) | thành hố đất đá có rễ cây, lòng tối dần, đá rơi ở đáy |
| [terrain_ref_river.png](../references/terrain_ref_river.png) | màu nước, mặt sông lùi về xa, bờ đá, lau, sen |
| [terrain_ref_tide_stakes.png](../references/terrain_ref_tide_stakes.png) | bãi bùn có vũng nước lúc triều rút, cọc nghiêng có đá ở chân |

Đây là ảnh **ý tưởng**, không phải asset: không cắt, không dán, không phóng to từ ảnh. **Không lấy**: tàu chiến hiện đại trong ảnh cọc (sai thời kỳ), chữ, khung bảng, giao diện.

### 0.1 Khung hình mới (quan trọng)

Engine sẽ dời cảnh lên 30 px logic. Mặt đất vẫn ở `GROUND_Y = 248`, nhưng đáy khung nhìn xuống tới **y = 300**: phần thấy được dưới mặt đất tăng từ 22 lên **52 px logic**. Prop dưới đất cao 56 (thừa 4 px bị cắt), riêng nước cao 64. Nội dung quan trọng phải nằm trong 52 px đầu.

### 0.2 Gate

- **Gate A (đợt mẫu)**: hố + sông, đủ để dựng Lý Công Uẩn màn 1. **Dừng chờ duyệt.**
- **Gate B**: bãi triều, cọc, hào chông, đầm lầy, FX nước. **Dừng chờ duyệt.**
- **Gate C**: đổi phần nước nâu trong 7 ảnh nền sang xanh; hạ mặt trăng trong 1 ảnh trời đêm.

### 0.3 Thay đổi sau khi chơi thử Gate A (31/12/2026)

Người dùng **bỏ mặt sông lùi về xa**: sông chỉ còn phần nước dưới mặt đất (#7), hai bờ trước (#11, #12) và vách đất bờ xa cao 8 px (y 248–256, lấy từ #3). Asset #8, #9, #10, #13, #14 **không dùng nữa**: không vẽ lại, không đưa vào mockup Gate B, C.

## 1. DANH SÁCH ASSET

Cỡ là pixel logic → ảnh ×4. "Mới" = ID mới; "Vẽ lại" = **giữ nguyên ID**.

### 1a. Gate A — hố và sông

| # | Asset ID | Mới/Vẽ lại | Cỡ → ảnh | Neo, lặp | Mục |
|---|---|---|---|---|---|
| 1 | `PROP_PIT_EDGE_LEFT` | mới | 32×56 → 128×224 | đỉnh ở GROUND_Y, **mép hố ở cột x = 16** | 3.1 |
| 2 | `PROP_PIT_EDGE_RIGHT` | mới | 32×56 → 128×224 | như trên, mép hố ở x = 16 | 3.1 |
| 3 | `PROP_PIT_BACK` | mới | 64×56 → 256×224 | đỉnh ở GROUND_Y, lặp ngang, **đục hoàn toàn** | 3.2 |
| 4 | `PROP_PIT_FLOOR` | mới | 64×16 → 256×64 | đáy ở y 300, lặp ngang | 3.2 |
| 5 | `PROP_PIT_ROCKS` | mới | 48×12 → 192×48 | đáy ở GROUND_Y, đứng riêng | 3.3 |
| 6 | `TILESET_GROUND_DEEP` | mới | 64×32 → 256×128 | 8 tile 16×16 (4 cột × 2 hàng) | 3.4 |
| 7 | `PROP_LND_RIVER_WATER` | vẽ lại, **24 → 64** cao | 64×64 → 256×256 mỗi ô | 4 ô @6 lặp; 6 hàng đầu trong suốt; lặp ngang | 4.1 |
| 8 | `PROP_RIVER_BACK_MID` | mới | 128×64 → 512×256 | đáy ở GROUND_Y + 8 (y 192–256), lặp ngang | 4.2 |
| 9 | `PROP_RIVER_BACK_LEFT` | mới | 64×64 → 256×256 | như #8, **mép sông ở x = 32** | 4.2 |
| 10 | `PROP_RIVER_BACK_RIGHT` | mới | 64×64 → 256×256 | như #9 | 4.2 |
| 11 | `PROP_RIVER_BANK_LEFT` | mới | 48×56 → 192×224 | đỉnh ở GROUND_Y, **mép bờ ở x = 32** | 4.3 |
| 12 | `PROP_RIVER_BANK_RIGHT` | mới | 48×56 → 192×224 | đỉnh ở GROUND_Y, **mép bờ ở x = 16** | 4.3 |
| 13 | `PROP_RIVER_REEDS` | mới | 48×40 → 192×160 | đáy ở GROUND_Y, đứng riêng | 4.4 |
| 14 | `PROP_RIVER_LOTUS` | mới | 48×12 → 192×48 | nổi trên mặt sông phía sau | 4.4 |

### 1b. Gate B — triều, cọc, hào, đầm, FX

| # | Asset ID | Mới/Vẽ lại | Cỡ → ảnh | Animation, neo | Mục |
|---|---|---|---|---|---|
| 15 | `PROP_NQ_TIDAL_FLAT` | vẽ lại, **16 → 56** cao | 64×56 → 256×224 | đỉnh ở GROUND_Y, đục hoàn toàn, lặp ngang | 5.1 |
| 16 | `PROP_NQ_STAKE_FIELD` | vẽ lại | 64×32 → 256×128 | giữ neo, lặp ngang | 5.2 |
| 17 | `OB_NQ_STAKE_SPOT` | vẽ lại | 16×32 → 64×128 | `spot` 1 • `planted` 1 | 5.2 |
| 18 | `OB_NQ_HIDDEN_STAKE` | vẽ lại | 16×24 → 64×96 | `idle` 1 | 5.2 |
| 19 | `PROP_PH_SPIKE_TRENCH` | vẽ lại, **32×22 → 64×56** | 64×56 → 256×224 | đỉnh ở GROUND_Y, đục hoàn toàn, lặp ngang | 5.3 |
| 20 | `PROP_TQP_SWAMP_WATER` | vẽ lại, **24 → 64** cao | 64×64 → 256×256 mỗi ô | 4 ô @6 lặp; 6 hàng đầu trong suốt; lặp ngang | 5.4 |
| 21 | `PROP_TQP_MUD` | vẽ lại | 64×16 → 256×64 | giữ mặt bùn ở hàng ảnh 12–15, lặp ngang | 5.4 |
| 22 | `FX_NQ_SPLASH` | đổi màu nước | 32×24 | `burst` 6@14 không lặp | 5.5 |
| 23 | `FX_LCU_RIVER_WAVE` | đổi màu nước | 48×32 | `move` 6@10 lặp | 5.5 |
| 24 | `FX_NQ_WHIRLPOOL` | đổi màu nước | 64×16 | `idle` 8@10 lặp | 5.5 |

### 1c. Gate C — nền có nước nâu (768×160 → 3072×640, giữ ID, cỡ, neo)

`BG_NQ_MID_BACH_DANG_ESTUARY` • `BG_NQ_MID_BACH_DANG_BATTLE` • `BG_NQ_MID_BACH_DANG_LOW_TIDE` • `BG_NQ_MID_OUR_DOCK` • `BG_NQ_MID_RIVERSIDE_FOREST` • `BG_LCU_MID_DAI_LA_WHARF` • `BG_LCU_MID_RED_RIVER_STORM`

Thêm 1 ảnh trời: `BG_TQP_SKY_NIGHT` (480×270 → 1920×1080, giữ ID, cỡ, neo) — chỉ hạ mặt trăng, mục 6.1.

**Không vẽ lại:** đống cọc `OB_NQ_STAKE_PILE`, mọi thuyền, bụi lau ẩn nấp `PROP_TQP_REED_COVER`, bẫy `TR_SPIKE_PIT` và `TR_BAMBOO_SPIKE_PIT`, `TILESET_TT_TERRAIN`, `BG_MHD_MID_LAM_RIVER`.

## 2. THƯ MỤC, MANIFEST, BẢNG MÀU

- Vùng làm việc mới: `assets/maps-32bit/shared/` (`tiles/`, `props/`, `raw/`, `preview/`, `meta/`, `MAP_REPORT_SHARED_32.md`). Prop **mới** (#1–6, #8–14) nằm ở đây, manifest `maps_shared.json` cùng định dạng `maps_lcu.json`; khối `stage`: `ground_y` 248, `tile_size` 16.
- Asset **vẽ lại**: làm ở thư mục chương đang giữ ID đó. #7 `ly-nam-de`; #15, 16 `ngo-quyen`; #19 `phung-hung`; #20, 21 `trieu-quang-phuc`. #17, 18, 22, 24 ở `assets/sprites-32bit/ngo-quyen/`; #23 ở `assets/sprites-32bit/ly-cong-uan/`. Không nhân bản sang chương khác, Claude chép.
- Trước khi vẽ đè, chép bản cũ vào `raw/before_terrain_01/`. Mục manifest: chỉ đổi `w`/`h`/`frames`/`fps` đúng như bảng, `status` → `NORMALIZED`, `qa_notes`. Mọi mục khác khoá byte.
- Prop có nhiều ô là **strip ngang**, `w` là bề rộng **một ô**, thêm `frames`, `fps`, `loop: true`.
- Prop có mép ghi thêm `edge_x` (cột mép tính theo logic). `TILESET_GROUND_DEEP` có file JSON rect như `tileset_tt_terrain.json`, vai trò `deep-1` (hàng 0, 4 tile) và `deep-2` (hàng 1, 4 tile).
- **Bảng màu mới** `assets/maps-32bit/shared/palette_terrain_32.png`, tối đa **64 màu**, dùng cho mọi asset đợt này (người dùng đã chọn nước xanh ngọc nên được thêm màu nước):
  - Đất: lấy đúng màu từ `TILESET_TT_TERRAIN` (`#A3753E` `#926626` `#855525` `#725636` `#5F4225`, cỏ `#909738` `#636E30` `#3E6F18` `#324B1A`…), thêm 3–4 tông tối hơn cho lòng hố.
  - Nước, tối → sáng: `#0B3A4A` `#0F4F63` `#17667C` `#237F94` `#3A9BAB` `#6FC0C8` `#B5E3E3`, bọt `#F0FAF6`. Được chỉnh nhẹ, chốt ở Gate A rồi dùng nguyên cho B và C.
  - Đá xám ấm 5 tông, rễ cây 3 tông, bùn ướt 4 tông, hồng sen 2 tông.
- Ảnh nền Gate C: bảng màu chương đã đủ 192 màu. Phần **nước** được dùng 8 màu nước ở trên, phần còn lại giữ nguyên màu cũ.
- **Không** đụng `frontend/`, `tools/`, thư mục khác.

## 3. HỐ ĐẤT

Hố trong game rộng **64–96 px**, rơi xuống là mất máu. Người chơi 4–12 tuổi phải thấy ngay chỗ nào đứng được, chỗ nào rơi.

### 3.1 Hai mép hố
- Nửa ảnh phía **đất** (16 px): đè lên tile đất đang có. Cỏ trên cùng, bên dưới là đất lẫn đá, phía ngoài hoà vào tile đất: viền ngoài lởm chởm, không thành đường dọc thẳng.
- Nửa ảnh phía **hố** (16 px): thành hố bằng đá và đất nứt, vài rễ cây rủ xuống; xuống sâu thì thành lấn vào lòng hố tới tối đa 14 px và tối dần. Phần còn lại trong suốt.
- **Hàng 0–6 trong lòng hố: đất và đá không được lấn quá mép 2 px**, ngọn cỏ rủ không quá 4 px. Lấn nhiều hơn thì trẻ tưởng đứng được.
- Mép phải **vẽ riêng, không lật gương** (sáng từ trên-trái: thành bên phải hố sáng hơn thành bên trái).

### 3.2 Lòng hố và đáy
- `PROP_PIT_BACK`: vách đất phía sau, tối hẳn so với mặt đất ngay từ hàng 0, tối dần theo **bậc màu** xuống gần đen. Vài viên đá, rễ mờ. Không gradient mịn.
- `PROP_PIT_FLOOR`: đá rơi lởm chởm, chỉ sáng hơn lòng hố một chút; phía trên trong suốt. Không nhọn như chông.

### 3.3 `PROP_PIT_ROCKS`
Cụm đá nhỏ nằm trên cỏ gần miệng hố, đứng sau nhân vật. Cao tối đa 10 px, bẹt và lẫn cỏ, để không bị nhầm với vật cản phải nhảy qua hay đá lăn `OB_BOULDER`.

### 3.4 `TILESET_GROUND_DEEP`
Phần đất giờ dày 52 px, lặp một tile `fill` sẽ lộ ô vuông. Vẽ 8 tile đất ghép khít nhau theo **mọi** thứ tự ngang: hàng `deep-1` nối dưới tile `fill` hiện có, hàng `deep-2` nối dưới `deep-1`, tối hơn một bậc. Đất, sỏi, vài viên đá lớn; không hoa văn đều như gạch.

## 4. SÔNG

Khe sông rộng **112–576 px**, qua sông bằng thuyền hoặc thân cây. Mọi asset phải ghép đúng ở cả hai cỡ này.

### 4.1 `PROP_LND_RIVER_WATER` — nước phía trước
- Hàng 0–5 trong suốt; **mặt nước ở hàng 6**, từ đó xuống **đục hoàn toàn** (che phần chìm của thuyền).
- Hàng 6–8 là gợn sóng sáng và bọt; dưới đó xanh đậm dần theo bậc, vài vệt sáng ngang, bóng đá mờ ở sâu.
- 4 ô: gợn sóng nhấp nhô ≤ 1 px, vệt sáng trôi nhẹ, nối vòng liền mạch. Đường mặt nước không được trồi lên quá hàng 6.

### 4.2 Mặt sông phía sau (3 mảnh)
- Nhìn chếch xuống mặt sông **lùi về xa**: phía dưới sóng to, tương phản rõ; càng lên cao sóng càng mảnh, dày, nhạt màu.
- 8–16 px trên cùng là **bờ bên kia** xa mờ: dải cỏ, đá, bụi cây thấp; viền trên tự nhiên, không thẳng. Dưới bờ bên kia ảnh đục hoàn toàn.
- Mảnh trái/phải: bờ sông uốn chéo từ gần ra xa, có đá, cỏ, vài khóm lau; phía ngoài hoà vào đồng cỏ của nền bằng viền cỏ lởm chởm, không cắt thẳng. Vẽ riêng hai mảnh, không lật gương.
- Mặt nước phía sau phải nối liền mắt với nước phía trước (#7), nhạt hơn 1 bậc để thuyền và nhân vật nổi rõ.

### 4.3 Hai bờ phía trước
- Phía đất 32 px: cỏ, đất, đá, hoà vào tile đất như mục 3.1. Phía nước 16 px: bờ dốc xuống dưới nước, đá ven bờ, chân đá có viền bọt.
- **Trên mặt nước (hàng 0–8), bờ không lấn quá mép 3 px.** Dưới nước được lấn hết 16 px, ngả xanh dần theo độ sâu.

### 4.4 Trang trí
- `PROP_RIVER_REEDS`: khóm lau bông trắng, thưa, nhìn xuyên được. Phải **khác hẳn** `PROP_TQP_REED_COVER` (bụi lau dày, người chơi trốn được vào trong).
- `PROP_RIVER_LOTUS`: lá sen dẹt và 1–2 hoa hồng nhạt, nhỏ, nằm ở mặt sông phía sau. Không to, không dày như tấm ván, kẻo trẻ tưởng nhảy lên được.

## 5. GATE B

### 5.1 `PROP_NQ_TIDAL_FLAT` — bãi bùn lúc nước rút
Bùn nâu ướt, vệt nước và vũng nhỏ phản chiếu xanh, đá cuội. Hàng 0 là **mặt đi được**, phẳng trên cả chiều ngang. Từ hàng 16 trở xuống là bùn đặc tối dần. Không có cọc trong ảnh này.

### 5.2 Cọc Bạch Đằng
- Cọc gỗ to, **đầu vót nhọn bọc sắt**, thân sẫm vì ngâm nước, nghiêng cùng một hướng, có đá và bùn chèn ở chân.
- `PROP_NQ_STAKE_FIELD`: dãy cọc so le hai hàng, cao thấp khác nhau, lặp ngang không lộ nhịp.
- `OB_NQ_STAKE_SPOT`: `spot` là chỗ cắm, **giữ dải buộc đỏ** vì người chơi tìm theo nó; `planted` là cọc đã cắm, có đá ở chân.
- `OB_NQ_HIDDEN_STAKE`: cọc ngầm, chỉ đầu cọc nhô lên, có gợn nước ở **đúng hàng ảnh mặt nước cắt qua cọc hiện tại**. Vẫn phải nhận ra là vật nguy hiểm.
- Giữ silhouette và vị trí chân, mũi cọc lệch ≤ 1 px logic so với bản cũ (hitbox tính theo đó).

### 5.3 `PROP_PH_SPIKE_TRENCH`
Hào đất cùng phong cách mục 3: vách sau tối, hàng chông tre vót nhọn hai lớp ở đáy. Mũi chông cao nhất ở hàng 6–10 để thấy rõ, chân chông chìm trong tối. Không máu, không xương. Hai đầu hào dùng lại mép hố #1, #2.

### 5.4 Đầm lầy
- `PROP_TQP_SWAMP_WATER`: cấu trúc giống mục 4.1 nhưng nước **xanh rêu**, lặng, có bèo và lá súng nhỏ. Được dùng riêng dải màu rêu của bản cũ.
- `PROP_TQP_MUD`: bùn sẫm bóng ướt, vài bọt khí; khác hẳn đất thường để trẻ biết sẽ bị lún.

### 5.5 FX nước
Chỉ đổi dải nâu sang dải nước xanh, bọt trắng. **Giữ từng pixel hình dáng, số ô, fps**: mặt nạ alpha trùng bản cũ 100%.

## 6. GATE C — ẢNH NỀN

- Chỉ đổi **phần nước**: dải nâu thành nước xanh cùng tông #7, có sóng nhỏ và ánh phản chiếu của núi, cây. Bờ, cây, nhà, thuyền, núi, viền trên giữ nguyên từng pixel. Nộp ảnh khác biệt và bbox.
- `BG_NQ_MID_BACH_DANG_LOW_TIDE`: bãi bùn nâu xen lạch nước xanh (không phủ xanh hết); giữ cọc và thuyền.
- `BG_NQ_MID_BACH_DANG_BATTLE` và `…_LOW_TIDE` hoà chéo vào nhau trong game: núi, thuyền trùng vị trí từng pixel như bản cũ.
- `BG_NQ_MID_RIVERSIDE_FOREST`, `BG_NQ_MID_OUR_DOCK`: dải đất ngay dưới rừng và bến giữ là đất, chỉ phần phía trước là nước. Không chắc ranh giới thì hỏi.
- `BG_LCU_MID_RED_RIVER_STORM`: xanh xám đậm của ngày giông, không xanh tươi. `BG_LCU_MID_DAI_LA_WHARF`: bản cũ có vết ghép dọc ở dải nước quanh cột logic ~512 và mảng lệch màu ở đáy bên trái, sửa luôn.

### 6.1 `BG_TQP_SKY_NIGHT` — hạ mặt trăng
- Khung nhìn mới bắt đầu ở y = 30 nên trăng khuyết hiện nay (khoảng x 433–441, y 5–15 logic) nằm ngoài khung. Chuyển trăng xuống, **đỉnh trăng ở y 68–80**, để không bị hàng chữ góc trên che.
- Giữ nguyên hình, cỡ, màu và quầng sáng (nếu có) của trăng. Được dịch ngang tối đa 40 px để không đè lên mây và không sát mép lặp trái/phải (cách ≥ 24 px).
- Chỗ trăng cũ lấp bằng trời đêm cùng tông, không để lại vết. Sao nằm dưới vị trí mới thì bỏ. Mọi pixel khác giữ nguyên; nộp ảnh khác biệt và bbox hai vùng đã sửa.
- Chỉ dùng màu đã có trong ảnh. Vùng làm việc: `assets/maps-32bit/trieu-quang-phuc/`. Ảnh này dùng ở 3 chương (Triệu Việt Vương, Phùng Hưng, Lý Công Uẩn), chỉ sửa một bản, Claude chép.

## 7. ACCEPTANCE

Mọi Gate:
1. Đúng cỡ ×4, đúng số ô, alpha 0/255, màu thuộc bảng, prop ≤ 32 màu.
2. Lặp ngang: ghép 3 bản ở ×1 và ×2 không thấy vệt; độ chênh qua chỗ nối ≤ p95 của ảnh. Đo **cả từng ô** của strip nước.
3. Đo và ghi số: mép đúng cột `edge_x`; độ lấn vào lòng hố/mặt nước theo mục 3.1, 4.3; đường mặt nước đúng hàng 6 ở mọi ô.
4. Không vết ghép dọc, bậc đất, viền hồng/đỏ của màu key, pixel rời.

Mockup **cỡ chơi thật** (480×270 logic, xuất ×2 và ×4; đỉnh khung ở y 30, đáy ở y 300), dùng asset đang chạy của Lý Công Uẩn màn 1 (trời ngày, `BG_DBL_FAR_HOA_LU`, `BG_LCU_MID_TRANG_AN`, tileset, `PLAYER_MALE`, `OB_NQ_BOAT`):

| Gate | Mockup phải nộp |
|---|---|
| A | hố rộng 64 và 96; sông rộng 112, 384 (có thuyền), 576; hai sông cách nhau 64 px đất; GIF nước 4 ô |
| B | bãi triều lúc rút và lúc ngập có cọc; hào chông rộng 64 và 160; đầm rộng 112; FX trên nước mới |
| C | mỗi nền ghép 2 bản cạnh nhau, có nước #7 phía trước; trời đêm cắt đúng khung y 30–300, thấy trọn mặt trăng |

Tự hỏi trước khi nộp: che nhân vật đi, người lạ có nhận ra ngay "cái hố" và "con sông" không? Chỗ đứng được và chỗ rơi có rõ không? Nhân vật có còn nổi hơn nền không?

## 8. BÁO CÁO VÀ DỪNG

- Ghi vào `assets/maps-32bit/shared/MAP_REPORT_SHARED_32.md` theo mẫu brief mục 6, gồm cả asset vẽ lại ở thư mục chương. Lỗi tự thấy mà chưa sửa được thì **phải ghi**.
- Không ghi "người dùng đã duyệt". Status tối đa `NORMALIZED`.
- **Dừng ở cuối mỗi Gate**, chờ duyệt mới làm Gate sau.
