# CODEX PROMPT — LCU_ART_02: ASSET MÀN 2 CHƯƠNG LÝ CÔNG UẨN "THUẬN LÒNG NGƯỜI" (32-bit)

Ngày soạn: 30/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 30/12/2026**, giao Gate B1 trước (quyết định: mục 11) • Skill: agent-sprite-forge / `$generate2dsprite` (sprite, chân dung, icon, vật phẩm), `$generate2dmap` (nền, cây gạo)

> Đọc **[SUTA_TT_ART_BRIEF_32.md](../SUTA_TT_ART_BRIEF_32.md)** trước. Luật kỹ thuật chung (mật độ ×4, strip, pivot bottom-center, quay phải, baseline, người cao 34 ± 1 px logic, alpha 0/255, QA mục 5, mẫu report mục 6) áp dụng nguyên vẹn.
> Prompt này **thay bối cảnh** của brief (năm 40) bằng Đại Cồ Việt năm 1009–1010: mục 3.2–3.4 của brief không áp dụng. Mục 3.5 (cấm) vẫn áp dụng, trừ lệnh cấm chùa và nhà mái ngói. Mâu thuẫn brief thì theo prompt và ghi vào report.

---

## 0. MỤC TIÊU

Màn 2 dài 10 chunk, 3 vùng cảnh: **làng Diên Uẩn, có cây gạo bị sét đánh** (1–3, ngày) → **cung điện Hoa Lư** (4–7, đêm) → **bến thuyền sông Hoàng Long** (8–10, ngày). Người chơi gặp 3 người khuyên Lý Công Uẩn, và giải đố chữ với sứ giả nhà Tống.

Người chơi là trẻ 4–12 tuổi: gương mặt hiền, không máu, không vết thương, không cảnh tang tóc.

**Chia 2 Gate:**
- **Gate B1**: concept, 2 nhân vật có đạo cụ khó, sứ giả, nền cung điện đêm. **Dừng chờ duyệt.**
- **Gate B2**: phần còn lại, chỉ làm sau khi team duyệt B1.

### 0.1 Bài học đợt LCU_ART_01 (bắt buộc)

1. Cỡ đầu ở mọi animation bằng `idle` **±1 px ảnh**. Mỗi animation được có hệ số thu nhỏ riêng, miễn cỡ đầu khớp; trong một animation chỉ dùng một hệ số. Ghi bảng cỡ đầu từng ô.
2. **Màu áo từng vùng giống nhau ở mọi animation** và giống chân dung. Đợt trước giáp ngả rêu ở một strip, chân dung mặc áo đỏ trong khi nhân vật mặc nâu.
3. Đạo cụ (gậy, khay áo, cuộn giấy) giữ nguyên kích thước ở mọi ô, lệch ≤ 4 px ảnh.
4. Thân không giật ngang giữa các ô: bàn chân đứng yên lệch ≤ 1 px logic.
5. Không có mảng bị cắt hình chữ nhật, sọc nhoè, pixel rời, viền đỏ/hồng còn sót của màu key. Đếm và ghi số pixel.
6. Nền: **không dán lại dải chân nhà của nền khác**. Nóc nhà không có hai thanh gỗ bắt chéo (giống đền Nhật). Không đèn đá. Kiểm cả vết nối trên dải cỏ.
7. Nền: các cụm nhà, cây trong 768 px phải khác nhau.
8. Lỗi nào tự thấy mà chưa sửa được thì **ghi vào report**. Hai đợt trước Claude phải tự tìm ra lỗi mà report không nêu.

## 1. DANH SÁCH ASSET

Ô logic → ảnh ×4. Số frame/fps theo asset tương đương đang chạy. "Giữ" = không lặp, dừng ở ô cuối.

### 1a. Sprite — `assets/sprites-32bit/ly-cong-uan/` (`manifest_lcu.json`)

| # | Gate | Asset ID | Loại | Ô logic → ảnh | Animation (frames @fps) | Ghi chú |
|---|---|---|---|---|---|---|
| 1 | B1 | `CONCEPT_LCU_L2` | concept | tự do | — | bảng nhận diện, không vào game (mục 7) |
| 2 | B1 | `NPC_VAN_HANH` | npc | 48×48 → 192×192 | `idle` 6@9 lặp • `talk` 4@8 lặp | mục 3.1 |
| 3 | B1 | `NPC_DAO_CAM_MOC` | npc | 48×48 → 192×192 | `idle` 6@9 lặp • `talk` 4@8 lặp | mục 3.2 |
| 4 | B1 | `NPC_LCU_SONG_ENVOY` | npc | 48×48 → 192×192 | `idle` 6@9 lặp • `talk` 4@8 lặp • `bow` 6@9 giữ | sứ giả nhà Tống (mục 3.4) |
| 5 | B2 | `NPC_LY_KHANH_VAN` | npc | 48×48 → 192×192 | `idle` 6@9 lặp • `talk` 4@8 lặp | mục 3.3 |
| 6 | B2 | `PORTRAIT_VAN_HANH` | portrait | 64×64 → 256×256 | `idle` 1 | mục 3.5 |
| 7 | B2 | `PORTRAIT_DAO_CAM_MOC` | portrait | 64×64 → 256×256 | `idle` 1 | mục 3.5 |
| 8 | B2 | `PORTRAIT_LY_KHANH_VAN` | portrait | 64×64 → 256×256 | `idle` 1 | mục 3.5 |
| 9 | B2 | `PORTRAIT_LCU_SONG_ENVOY` | portrait | 64×64 → 256×256 | `idle` 1 | mục 3.5 |
| 10 | B2 | `ITEM_LCU_SUTRA_PAGE` | item | 16×16 → 64×64 | `idle` 4@8 lặp | trang kinh (mục 4.1) |
| 11 | B2 | `ICON_BUFF_LCU_CHAN_MENH` | icon | 32×32 → 128×128 | `idle` 1 | mục 4.2 |
| 12 | B2 | `ICON_BUFF_LCU_LONG_DAN` | icon | 32×32 → 128×128 | `idle` 1 | mục 4.2 |
| 13 | B2 | `ICON_SK_LCU_RONG_CUON` | icon | 32×32 → 128×128 | `idle` 1 | mục 4.2 |

### 1b. Môi trường — `assets/maps-32bit/ly-cong-uan/` (`maps_lcu.json`)

| # | Gate | Asset ID | Loại | Cỡ logic → ảnh | Ghi chú |
|---|---|---|---|---|---|
| 14 | B1 | `BG_LCU_MID_HOA_LU_PALACE_NIGHT` | lớp giữa | 768×160 → 3072×640 | cung điện Hoa Lư ban đêm (mục 5.2) |
| 15 | B2 | `BG_LCU_MID_DIEN_UAN_VILLAGE` | lớp giữa | 768×160 → 3072×640 | làng Diên Uẩn (mục 5.1) |
| 16 | B2 | `BG_LCU_MID_HOANG_LONG_WHARF` | lớp giữa | 768×160 → 3072×640 | bến thuyền sông Hoàng Long (mục 5.3) |
| 17 | B2 | `PROP_LCU_KAPOK_TREE` | prop | 96×144 → 384×576 | cây gạo bị sét đánh (mục 5.4) |

**Dùng lại, không chép, không vẽ:** ngự lâm, thích khách, đèn lồng, đá lở, vòng choáng, bình máu (đã có trong manifest chương); trời ngày, trời đêm, đồi xa, tileset, bia, sách; người chơi. **Do code vẽ:** quầng sáng, lớp tối, độ mờ khi NPC chưa gặp được, chữ trên ô đố.

## 2. THƯ MỤC, MANIFEST, BẢNG MÀU

- Làm tiếp trong 2 thư mục `assets/{sprites,maps}-32bit/ly-cong-uan/` của đợt 1. Thêm nhóm `icon/`, `prop/` nếu chưa có. Script để trong `meta/`. **Không** đụng `frontend/`, thư mục chương khác, `tools/`.
- **Mọi file và mục manifest của LCU_ART_01 khoá byte**, kể cả `status: IN_GAME`. Chỉ thêm mục mới vào cuối. Khối `stage` giữ nguyên, `stage_length` vẫn **9216** (là số của màn 1).
- `version` → `"32.LCU_ART_02.B1"` rồi `.B2` ở cả hai manifest. Status asset mới tối đa `NORMALIZED`. Không đưa concept vào manifest.
- Nền: `anchor: "bottom-at-GROUND_Y"`, `tileable_x: true`. Cây gạo: theo định dạng mục `PROP_LH_GORGE_CLIFF` trong `maps_lh.json`, `tileable_x: false`.
- Bảng màu: dùng `palette_32_lcu.png` (96 màu) và `palette_map_32_lcu.png` (192 màu) như đợt 1, đã đầy. Thiếu màu thì **đề xuất** kèm slot có thể thay, chờ duyệt, không tự đổi. Sprite ≤ 32 màu, lớp giữa ≤ 64 màu.

## 3. NHÂN VẬT

Trang phục người Việt quanh năm 1009: **độ chắc chắn thấp, team chưa có nguồn**. Mô tả dưới đây là **thiết kế game** (`DESIGN_BASELINE`), không ghi trong report như dữ kiện lịch sử.

Người chơi đứng bên trái NPC, code tự lật ảnh. Bốn người phải phân biệt được **chỉ bằng silhouette**: gậy dài / khay áo / chuỗi hạt, dáng khom / mũ có hai cánh ngang.

### 3.1 `NPC_VAN_HANH` — thiền sư Vạn Hạnh, người thầy
- Sư già khoảng 70 tuổi, đầu cạo, **râu trắng dài tới ngực**, lông mày trắng, mắt sáng và hiền. Áo dài nâu sồng, khoác **cà sa vàng đất** một bên vai. Tay cầm **gậy gỗ trơn** cao hơn đầu một chút.
- Gậy là gậy gỗ mộc: không vòng khoen kim loại, không đầu rồng.
- `idle`: chống gậy, râu lay nhẹ. `talk`: tay không cầm gậy giơ lên giảng giải. Gậy đứng yên ở cả hai animation.

### 3.2 `NPC_DAO_CAM_MOC` — quan Chi hậu
- Quan trung niên khoảng 45 tuổi, râu đen ngắn, nét mặt nghiêm và chân thành. Áo dài vạt chéo **xanh lam sẫm**, đai vải, mũ vải đen đơn giản ôm đầu. Không mũ cánh chuồn, không giáp, không gươm.
- **Hai tay nâng khay gỗ có chiếc áo long bào gấp gọn**: vải vàng, thấy một mảng hoa văn rồng cách điệu nhỏ. Đây là đạo cụ chính, phải đọc được ở ×1 là "tấm áo vàng".
- `idle`: nâng khay ngang ngực. `talk`: cúi người nhẹ, đưa khay về phía trước ≤ 4 px logic rồi về.
- Khác rõ `NPC_LCU_LOYAL_OFFICIAL` (quan già râu bạc, áo xanh xám).

### 3.3 `NPC_LY_KHANH_VAN` — nhà sư, cha nuôi
- Sư khoảng 60 tuổi, đầu cạo, **không râu**, mặt tròn phúc hậu, hay cười. Áo dài **xám tro**, không khoác cà sa, tay lần **chuỗi hạt gỗ** dài. Dáng hơi khom, đậm người (cao vẫn 34 ± 1 khi đứng thẳng, cho phép thấp hơn tối đa 2 px vì khom).
- `idle`: ngón tay lần hạt. `talk`: một tay chỉ về phía xa, như chỉ núi non.
- Khác rõ Vạn Hạnh (râu dài, cà sa vàng, gậy) và hai sư `NPC_KHUONG_VIET_PHAP_THUAN` của chương 9.

### 3.4 `NPC_LCU_SONG_ENVOY` — sứ giả nhà Tống
- Quan văn khoảng 40 tuổi, dáng cao gầy, râu ba chòm mảnh. Áo bào cổ tròn **màu đỏ tía**, đai da, **mũ đen có hai cánh ngang** (kiểu mũ quan văn đời Tống, độ chắc chắn trung bình). Mỗi cánh ngắn lại cho vừa ô: tổng bề ngang mũ ≤ 34 px logic.
- Một tay cầm **cuộn giấy đang mở**, trên giấy chỉ có vài nét gạch ngang, **không chữ đọc được**.
- Lịch sự, tự tin, hơi thách đố. **Không** vẽ gian ác, không vẽ chế giễu, không vũ khí.
- `talk`: giơ cuộn giấy ra đố. `bow`: ô 1–2 ngạc nhiên thán phục; ô 3–4 chắp tay cúi chào; ô 5–6 cúi và giữ. Sau đó code cho mờ dần.

### 3.5 Bốn chân dung
- Cùng khung, góc nhìn và tỉ lệ `PORTRAIT_LY_CONG_UAN_YOUNG`. Cùng mặt, râu, mũ, màu áo với sprite.
- Vạn Hạnh: thấy đầu gậy hoặc vai cà sa. Đào Cam Mộc: thấy một phần áo vàng ở mép dưới. Lý Khánh Văn: mỉm cười, thấy chuỗi hạt. Sứ giả: thấy đủ hai cánh mũ, không bị cắt ở mép khung.

## 4. VẬT PHẨM, ICON

### 4.1 `ITEM_LCU_SUTRA_PAGE` — trang kinh Phật
- Một tờ giấy vàng ngà hơi cong mép, có vài hàng gạch dọc màu nâu và một chấm **hoa sen hồng nhỏ**. Không chữ đọc được.
- Phải khác hẳn Quyển Sách Tinh Hoa (`ITEM_BT_TINH_HOA`, mở ở `frontend/static/assets/images/ba-trieu/maps-32bit/` để so) khi nhìn ở ×1: tờ giấy **đứng, mỏng, sáng**, không phải cuộn.
- 4 ô: tờ giấy lay nhẹ, có một ánh sáng chạy qua. Biên khối lệch ≤ 1 px logic.
- Vật nằm cả trong vùng tối nên giữ sáng: mặt giấy là tông sáng nhất trong bảng màu.

### 4.2 Ba icon phần thưởng
Cùng khung và kiểu viền với `ICON_BUFF_LH_CHI_KHI`, `ICON_SK_LH_TAM_LY` (chương 9). Đọc được ở 32 px màn hình. Không chữ.

| Icon | Ý nghĩa trong game | Hình |
|---|---|---|
| `ICON_BUFF_LCU_CHAN_MENH` | Chân Mệnh Thiên Tử: sét, sóng, xoáy nước không làm mất máu | bông sen vàng có vầng sáng, tia sét bị chặn phía trên |
| `ICON_BUFF_LCU_LONG_DAN` | Lòng Dân: quân cướp chịu thua hay để lại bình máu | hai bàn tay nâng một trái tim đỏ ấm |
| `ICON_SK_LCU_RONG_CUON` | Rồng Cuộn: chạy nhanh trên nước, bay lên cùng rồng | rồng vàng cuộn tròn trên nền sóng nước |

Rồng thân dài uốn khúc mềm, bờm nhỏ, kiểu rồng thời Lý (độ chắc chắn trung bình): **không** sừng to dữ tợn, không cánh, không cầm ngọc.

## 5. NỀN

Luật chung theo brief 2.3: chỉ tiền cảnh, không vẽ trời, mây, núi xa. Đáy ở `GROUND_Y`, 24–40 px logic dưới cùng là đất/cỏ đục, lặp ngang liền mạch. **Độ cao và màu dải đất khớp 3 nền của đợt 1** để hoà chéo. Dải 60–110 px logic ngay trên mặt đất phải yên để nhân vật nổi. Không vẽ người, không chữ.

### 5.1 `BG_LCU_MID_DIEN_UAN_VILLAGE` — ngày
- Làng quê Bắc Bộ: nhà tranh vách đất, luỹ tre, ao nhỏ, cầu ao, đống rơm, vườn cau, ruộng lúa xanh. Tông xanh lá và vàng rơm, ấm áp.
- **Không** vẽ cây gạo trong nền (là prop riêng), không vẽ cây khác có hoa đỏ.
- Khác `BG_LCU_MID_CO_PHAP_TEMPLE`: không chùa, không giếng, không giá tập võ.

### 5.2 `BG_LCU_MID_HOA_LU_PALACE_NIGHT` — đêm (mẫu Gate B1)
- Sân cung điện: nền đất kè gỗ/gạch thấp, **toà điện gỗ lớn một tầng** cột to mái ngói nâu, hành lang có lan can gỗ, chum nước, chậu cây, cột cờ trơn. Trang nghiêm hơn hẳn `BG_LCU_MID_HOA_LU_NIGHT` (khu thành, nhà kho) nhưng cùng ngôn ngữ kiến trúc.
- Không sơn son thếp vàng rực, không mái cong vút nhiều tầng kiểu Trung Hoa, không sư tử đá, không rồng đá lớn, không cờ trắng hay đồ tang.
- **Code phủ thêm lớp tối 55% màu `rgb(8, 10, 30)`.** Vẽ như **đêm trăng sáng**: xanh lam xám trung bình, tường và sân còn rõ chi tiết, độ sáng ngang `BG_LCU_MID_HOA_LU_NIGHT`.
- Vài ô cửa ánh vàng nhỏ. **Không** vẽ đèn lồng, đuốc, quầng sáng: trẻ sẽ tưởng là đèn thật giúp lộ thích khách.

### 5.3 `BG_LCU_MID_HOANG_LONG_WHARF` — ngày
- Bến thuyền dưới chân núi đá vôi: cầu gỗ, cọc buộc thuyền, vài chiếc thuyền gỗ neo, kiện hàng, chum, lều canh mái lá. Phía sau là vách đá phủ cây, cùng ngôn ngữ đá với `BG_LCU_MID_TRANG_AN`.
- Mặt nước nếu có thì **nâu phù sa** cùng tông `PROP_LND_RIVER_WATER`, nằm phía sau dải đất liền: mặt đất người chơi chạy vẫn là đất, không phải cầu.
- Không vẽ thuyền rồng (để dành màn 3), không buồm lớn che nửa khung.

### 5.4 `PROP_LCU_KAPOK_TREE` — cây gạo bị sét đánh
- Cây gạo cổ thụ, thân to có bạnh vè, cành ngang, **hoa đỏ cam**, ít lá. Thân **nứt dọc một đường** từ chạc xuống gần gốc, mép nứt cháy sém nâu đen; lớp gỗ sáng bên trong có **vài hàng vạch khắc mờ** gợi ý bài thơ, không chữ đọc được.
- Đứng vững, còn sống, đẹp và lạ, không ma quái. Không lửa, không khói, không tia sét.
- Khối cây khoảng 90×138 px logic, gốc chạm đáy ảnh, căn giữa theo thân. Phần tán không thấp hơn 60 px logic trên mặt đất ở chỗ người chơi đi qua.

## 6. KHÔNG VẼ TRONG ĐỢT NÀY

Thuyền rồng, quan văn, cướp sông, thủy quái, sét, trang kinh bay, vua Lý Thái Tổ (`LCU_ART_03`).

## 7. ACCEPTANCE — GATE B1

1. `CONCEPT_LCU_L2` ở cỡ chơi thật ×1 và ×3: Vạn Hạnh, Đào Cam Mộc, Lý Khánh Văn (phác), sứ giả, cây gạo (phác), trang kinh cạnh Quyển Sách Tinh Hoa; đặt cạnh `PLAYER_MALE`, `PLAYER_FEMALE`, `NPC_LY_CONG_UAN_YOUNG`, `NPC_LCU_LOYAL_OFFICIAL`. Kèm một hàng silhouette đen.
2. Asset #2, #3, #4 đủ animation, đúng cỡ ×4, alpha 0/255, baseline, quay phải; bảng cỡ đầu và bảng cỡ đạo cụ từng ô.
3. Xem ở ×1: đọc được tấm áo vàng của Đào Cam Mộc, hai cánh mũ của sứ giả, râu và gậy của Vạn Hạnh.
4. `BG_LCU_MID_HOA_LU_PALACE_NIGHT`: không vệt nối (số đo brief 5.4). Mockup 480×270 ở ×1 và ×3 với trời `BG_TQP_SKY_NIGHT`, tileset, `PLAYER_MALE`, Đào Cam Mộc, `EN_LCU_ROYAL_GUARD`, `OB_LCU_LANTERN`, **hai bản**: không phủ, và phủ `rgb(8, 10, 30)` alpha 0,55 có khoét sáng bán kính 110 quanh người chơi, 100 quanh tâm đèn.
5. File và mục manifest LCU_ART_01 không đổi byte (so SHA-256).
6. **Dừng, chờ duyệt.**

## 8. ACCEPTANCE — GATE B2

1. Đủ asset còn lại; QA brief mục 5 và mục 0.1 đạt; asset đợt 1 và B1 đã duyệt không đổi byte.
2. Mockup 480×270 ở ×1 và ×3:
   - (a) làng: cây gạo, Vạn Hạnh, `PLAYER_FEMALE`, `EN_LCU_ROYAL_GUARD`, trang kinh và Quyển Sách Tinh Hoa cạnh nhau;
   - (b) cung điện có lớp phủ như mục 7.4: sứ giả, trang kinh trong vùng tối, `EN_LCU_ASSASSIN`;
   - (c) bến thuyền: Lý Khánh Văn, `TR_LH_ROCKFALL`, sứ giả.
3. Ba nền cùng `BG_LCU_MID_CO_PHAP_TEMPLE` hoà chéo 192 px logic: dải đất liền, không bậc.
4. Ba icon xem ở 32×32 px màn hình cạnh icon chương 9; 4 chân dung đặt cạnh sprite của mình để so màu.
5. **Dừng, chờ duyệt.**

## 9. BÁO CÁO & DỪNG

Thêm mục cho từng Gate vào `SPRITE_REPORT_LCU_32.md` và `MAP_REPORT_LCU_32.md`, theo mẫu brief mục 6. Kèm bảng **"Số đo cho code"** (px logic từ pivot): bbox thân và đạo cụ của 4 NPC ở `idle`, `talk`; mép xa nhất về phía người chơi của khay áo, cuộn giấy, gậy; bbox `bow` ô cuối; bbox và tâm thân cây gạo, mép dưới của tán.

**Câu hỏi cho team** (bắt buộc ghi): trang phục Vạn Hạnh, Lý Khánh Văn, Đào Cam Mộc; áo long bào đầu thời Lý; mũ và áo sứ nhà Tống; dáng cung điện Hoa Lư; mọi chi tiết khác Codex không chắc.

Dừng sau **từng** Gate. Không tự làm tiếp, không ghi "người dùng đã duyệt".

## 10. DÀNH CHO CLAUDE KHI NHẬP GAME (Codex bỏ qua)

- `holdGap` của từng NPC lấy từ mép đạo cụ ở mục 9. `bow` nối vào `NPC_SPRITES.suTong.anims.bow`.
- Trang kinh là sprite, khai báo `extraItems.sutra`. Cây gạo vẽ qua `hooks.draw`, phải có trong `MAP_PROPS_IN_GAME`.
- Icon khai báo ở `PORTRAITS`; hiện trên màn chơi từ LCU-L3.

## 11. QUYẾT ĐỊNH ĐÃ CHỐT (người dùng, 30/12/2026)

| # | Câu hỏi | Quyết định |
|---|---|---|
| B1 | Cung điện (chunk 4–7) là ban ngày hay ban đêm? | **Ban đêm.** Thích khách ẩn trong bóng tối và lộ dưới đèn, ban ngày thì mất cơ chế này. Tối nhẹ hơn màn 1 (55% thay vì 70%) để đọc rõ người và sách |
| B2 | Đào Cam Mộc có bưng áo long bào không? | **Có**, khớp câu thoại đã duyệt "ngài có nhận chiếc áo long bào này không?" |
| B3 | Sứ giả Tống trông thế nào? | **Quan văn lịch sự, mũ hai cánh, cầm cuộn giấy**, thua thì thán phục cúi chào. Không vẽ thành kẻ ác, vì đây là màn đố chữ |
| B4 | Phân biệt hai nhà sư ra sao? | **Vạn Hạnh**: râu trắng dài, cà sa vàng, gậy. **Lý Khánh Văn**: không râu, áo xám, chuỗi hạt |
