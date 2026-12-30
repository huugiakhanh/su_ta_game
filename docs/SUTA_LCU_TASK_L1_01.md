# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN
# TASK CARD: LCU-L1 — MÀN 1 "TỪ MÁI CHÙA ĐẾN KINH ĐÔ" (BỐ CỤC THẬT)

TASK_ID: LCU-L1 • Version 1.0 • 30/12/2026 • **ĐÃ DUYỆT 30/12/2026** (người dùng: Q1–Q6 theo đề xuất)
Task card tổng: [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) (§3.1, §5.1) • Asset: `LCU_ART_01` (mọi asset đã PASS 30/12/2026, prompt đã xoá) • Cơ chế: LCU-ENGINE ([report](REPORT_LCU-ENGINE.md))
Mẫu: màn 1 Lê Hoàn (`js/levels/le-hoan/level1.js`), hổ và giải cứu chương 5 (`mai-hac-de/config.js`). Chỉ đọc, không import.
Rule: `ly-cong-uan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`

Mọi số dưới đây là `DESIGN_BASELINE`.

---

## 0. MỤC TIÊU

Thay khung 6 chunk bằng màn 1 thật, 12 chunk, bố cục cố định:
- sân chùa Cổ Pháp (1–3): mộc nhân, dạy căn nhịp;
- rừng núi Tràng An, sông Hoàng Long (4–7): hổ, đá lở, thuyền và sóng;
- kinh thành Hoa Lư ban đêm (8–12): ngự lâm, thích khách, gác ngục, cứu 3 trung thần.

Kèm theo: 5 Quyển Sách Tinh Hoa, 4 bia câu hỏi, nghỉ chân chunk 7, cảnh cuối với Lý Công Uẩn. Chuyển chương sang asset riêng `images/ly-cong-uan/`, mở thẻ trang chủ.

**Không làm:** nội dung màn 2–3 (chỉ đổi asset tạm để vẫn chạy), nhạc riêng, thanh bình an, cổng cuối màn.

## 1. ASSET

### 1.1 Chép sang bản chạy
- Chép `sprites-32bit/` + `manifest_lcu.json` và `maps-32bit/` + `maps_lcu.json` từ vùng Codex sang `frontend/static/assets/images/ly-cong-uan/`. Chỉ chép ảnh có trong manifest và bảng màu, **không** chép `raw/`, `preview/`, `meta/`, `concept/`. Status → `IN_GAME` ở bản nguồn rồi chép.
- Mọi asset đã soát đạt (prompt mục 16), không còn chờ Codex.

### 1.2 Khai báo
- `config.js`: `SPRITE_ROOT`/`MAP_ROOT` trỏ `images/ly-cong-uan/`.
- `BORROWED_MAPS` thêm: chương 4 `BG_TQP_SKY_NIGHT` (trời đêm); chương 9 `BG_LH_MID_HOA_LU_CAPITAL`, `BG_LH_MID_THAN_PHU_ESTUARY` (nền tạm màn 2–3).
- `PORTRAITS`: `PORTRAIT_LY_CONG_UAN_YOUNG`.
- `LEVEL_SPRITES[1]`: 10 sprite mới, trừ chân dung, cùng `EN_TIGER`, `TR_LH_ROCKFALL`, `OB_NQ_BOAT`, `FX_BT_STUN`, `ITEM_LND_HEAL`; thêm `EN_DBL_SQ_ARCHER`, `PJ_CROSSBOW_BOLT` cho layout thử.
- **Màn 2–3 khung**: lính tạm đổi sang `EN_LCU_ROYAL_GUARD` (chịu phục). Màn 3 khung vẫn thắng được vì spawner chỉ đếm quân `alive`.
- **Layout thử**: thay ảnh tạm bằng ảnh thật (mộc nhân, sóng, ngự lâm, gác ngục, thích khách). Bỏ `OB_BOULDER`, `EN_SONG_SCOUT`, `EN_DBL_SQ_SPEARMAN` khỏi chương.

### 1.3 Hitbox và số đo

| Thực thể | Khai báo |
|---|---|
| Mộc nhân `OB_LCU_WOOD_DUMMY` | `spinner` 30×38, hp 2, nhịp xoay 1,8 / khựng 1,5 / báo .4 s |
| Hổ `EN_TIGER` | `pounce` 48×24 (số chương 5), hp 2, `span` kẹp trong đoạn đất phẳng, `corpse: true` (Q3) |
| Đá lở `TR_LH_ROCKFALL` | `snare` 36×18, số chép chương 9; choáng 1 s |
| Thuyền `OB_NQ_BOAT` | `log` 64×16 + `ride`, 60 px/s, xuôi về phải; thêm 2 trường ở mục 1.4 |
| Sóng `FX_LCU_RIVER_WAVE` | `drift` 32×20 (ảnh rộng 39, cao 22,5), ngược chiều thuyền |
| Ngự lâm `EN_LCU_ROYAL_GUARD` | `guard` 22×34, hp 2, `attackReach` 31 (mũi giáo 42), nhìn trước 150 / sau 24, `yields`, `backstab` 99 |
| Thích khách `EN_LCU_ASSASSIN` | `blink` 20×34, hp 2, `attackReach` 19 (mũi đao 29), nhịp như layout thử |
| Gác ngục `EN_LCU_JAILER` | `guard` 24×34, hp 3, `attackReach` 35 (mũi giáo 46,75), `light: { r: 90, dy: 40 }`, `yields`, `backstab` 99 |
| Cửa ngục `OB_LCU_PRISON_GATE` | `prop` 40×54, hp 2, `frees: 1`, `corpse: true`, **không** `blocking` (Q2) |
| Trung thần | `CHAPTER.rescue`: tối đa 3, 150 điểm/người, `run` 150 px/s trong 2,5 s |
| Đèn lồng `OB_LCU_LANTERN` | `prop` vô hại, hp 0, `light: { r: 100, dy: 50 }`; cả cột và quầng sáng đi cùng một khai báo, không cần `lights` |

Chiều cao hộp đâm (`attackBoxY`) tính từ mũi vũ khí thật, đo lại bằng F2. Tâm đèn lồng lệch 8 px so với cột: chấp nhận, vì quầng sáng rộng 100.

### 1.4 Engine: 2 trường mới, chỉ bật khi khai báo

LCU-ENGINE G9 đo được: nhảy tại chỗ trên thuyền khi sóng tới thì mất 2 máu. Đọc code thấy thêm: thuyền **chạm bờ là chìm ngay**, trẻ còn đứng giữa thuyền sẽ rơi xuống nước.

| Trường | Việc | File |
|---|---|---|
| `ride.carryJump: true` | Nhảy lên từ bục thì mang theo vận tốc của bục cho tới khi tiếp đất, lướt hoặc hồi sinh | `player.js` |
| `log.dockTime` (giây) | Chạm bờ thì đậu lại đủ giờ rồi mới chìm; đề xuất 1,5 s | `hazards.js` |

Không khai báo thì chạy đúng như cũ: thuyền, thân cây trôi, voi, trâu của các chương trước không đổi. Ghi 2 trường vào hợp đồng ở `chapter.js` và rule `engine.md`. Cần sửa engine nhiều hơn thì **dừng và báo**.

## 2. BỐ CỤC

| Chunk | Vùng | Nội dung | Sách / bia |
|---|---|---|---|
| 1 | Chùa Cổ Pháp | Lý Công Uẩn dẫn màn (2 câu §5.1); **mộc nhân 1** đứng lẻ | |
| 2 | Chùa | mộc nhân 2 | sách 1; bia 1 |
| 3 | Chùa | **2 mộc nhân lệch nhịp** | |
| 4 | Tràng An | **hổ 1**, đất phẳng | sách 2 |
| 5 | Tràng An | **2 đá lở**, sau đó hố 96 px | bia 2 (đầu chunk) |
| 6 | Sông Hoàng Long | sông 384 px, **thuyền tự trôi + 1 làn sóng** | sách 3 (bờ bên kia) |
| 7 | Tràng An | nghỉ chân đầu chunk; hổ 2; 1 đá lở | bia 3 |
| 8 | Hoa Lư, trời tối dần | đèn lồng; **ngự lâm 1 quay lưng lại**, dạy Điểm huyệt | |
| 9 | Hoa Lư đêm | **thích khách 1**, sau đó tới đèn lồng | sách 4 |
| 10 | Hoa Lư đêm | **gác ngục 1 + cửa ngục 1** | bia 4 |
| 11 | Hoa Lư đêm | ngự lâm 2, thích khách 2, gác ngục 2 + cửa ngục 2 | sách 5 |
| 12 | Hoa Lư đêm | gác ngục 3 + cửa ngục 3; đèn lồng; Lý Công Uẩn chờ trước đích | |

- Trời: ngày (1–7), `BG_TQP_SKY_NIGHT` (8–12). Vùng tối bắt đầu từ giữa chunk 8 tới hết màn; đoạn trước đích sáng nhờ đèn lồng.
- Không đặt hố trong vùng tối. Thích khách không ở cùng chỗ với gác ngục.
- 3 vùng cùng độ cao dải đất, engine tự hoà chéo.

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Cứu trung thần
- Đánh 2 nhát thì cửa ngục vỡ, trung thần chạy ra, hiện "Đã cứu một vị trung thần!" (§5.1), +150 điểm.
- Đánh hoặc né gác ngục đều được; cửa không khoá theo lính.
- Số người cứu được lưu vào `rescued` khi qua màn (engine có sẵn), màn 3 dùng. Panel qua màn ghi thêm "cứu được x/3 trung thần".

### 3.2 Cảnh cuối
Lý Công Uẩn đứng cách đích ~96 px. Người chơi tới gần ≤ 40 px thì dừng điều khiển, Lý Công Uẩn phát `victory`, mở bảng thoại (câu ở Q1), đóng bảng thì đi tiếp qua đích. Thiếu sách thì engine giữ lại trước đích như các chương khác.

### 3.3 Câu hướng dẫn (mỗi câu 1 lần)

| Khi | Câu | Nguồn |
|---|---|---|
| Chém mộc nhân đang xoay | "Chờ mộc nhân dừng lại rồi hãy đánh!" | §5.1 |
| Tới hổ 1 | "Hổ rình trong rừng! Thấy hổ gầm gừ thì lướt né cú vồ." | kỹ thuật |
| Tới đá lở 1 | "Đá trên vách đang rung! Chạy nhanh qua nhé." | kỹ thuật |
| Tới bờ sông | "Nhảy lên thuyền. Thấy sóng tới thì nhảy!" | kỹ thuật |
| Vào vùng tối | "Trời tối rồi. Đi gần đèn lồng, thích khách sẽ lộ mặt!" | §5.1 |
| Tới ngự lâm 1 | "Lính chỉ nhìn phía trước. Lẻn ra sau lưng để điểm huyệt!" | kỹ thuật |
| Tới cửa ngục 1 | "Có người tốt bị nhốt! Hãy phá cửa ngục." | kỹ thuật |

## 4. NỘI DUNG CHỮ
- Thoại dẫn màn, câu cứu trung thần: nguyên văn §5.1 đã duyệt, đưa vào `dialogue-data.js` / `TEXT`.
- Câu cảnh cuối **chưa có** trong LCU-00, cần duyệt ở Q1.
- Lời báo hết máu: "Lính đã chịu phục.", "Thích khách đã chịu phục.", "Hổ đã chịu nằm yên." Không dùng chữ "giết", "tiêu diệt", "giặc".

## 5. TRANG CHỦ
Thẻ dòng thời gian "Năm 1009" và thẻ chọn tướng: `data-unlock-after="9"`, `data-hero="Lý Công Uẩn"`, `data-route="/gameplay/levels/ly-cong-uan"`, chữ khoá "🔒 Qua chương Lê Hoàn".

## 6. FILE

| Loại | File |
|---|---|
| Tạo | `static/assets/images/ly-cong-uan/**` (chép), `docs/REPORT_LCU-L1.md` |
| Sửa code | `js/levels/ly-cong-uan/{config,level1,chapter,dialogue-data}.js`, `level2.js`/`level3.js` nếu đổi tên lính tạm |
| Sửa engine | `js/engine/{player,hazards,chapter}.js` (chỉ mục 1.4) |
| Sửa trang chủ | `templates/components/home/{timeline,chapter}.html` |
| Tài liệu | `.claude/rules/{ly-cong-uan-gameplay,engine,assets-32bit}.md`, LCU-00 §2; xoá prompt `LCU_ART_01` khi mọi asset đạt (kết quả soát chuyển vào report) |

Không đụng backend, migration, file chương 1–9.

## 7. TEST

| # | Test |
|---|---|
| L1 | 12 chunk = 9216 px, 3 vùng đúng chỗ. Console sạch (trừ 401 của khách), hết cảnh báo `stage_length`. Không còn request tới `images/le-hoan/sprites-32bit/`. Không hộp tạm nào ở màn thật |
| L2 | Lý Công Uẩn nói đúng nguyên văn 2 câu (so bằng script), chân dung hiện |
| L3 | Mộc nhân: đang xoay chạm −1 máu, chém không tác dụng; khựng thì 2 nhát vỡ. Đi qua được chunk 3 mà không mất máu |
| L4 | Hổ: báo rồi vồ −1 máu, lướt né được, 2 nhát thì nằm yên tại chỗ, không vồ ra ngoài `span` |
| L5 | Đá lở: trúng −1 máu + choáng 1 s; chạy qua thì không trúng |
| L6 | **Thuyền**: đứng yên trúng sóng −1 máu; **chỉ bấm nhảy** thì qua sóng, đáp lại thuyền, 0 máu; chạm bờ còn 1,5 s để bước lên. Rơi xuống nước thì hồi sinh ở bờ và đi lại được |
| L7 | Ngự lâm: sau lưng 1 nhát chịu phục + "Điểm huyệt!"; trước mặt 2 nhát. Lính quỳ không gây hại |
| L8 | Thích khách: báo ≥ 0,7 s trước khi đánh; đứng dưới đèn thì luôn lộ. Gác ngục mang quầng sáng đi theo |
| L9 | Cứu 0, 1, 3 trung thần: `rescued` lưu đúng 0, 1, 3; bỏ qua cả 3 vẫn qua được màn |
| L10 | 5 sách lấy được hết; 4 câu không trùng, đúng pool; thiếu sách bị giữ trước đích; nghỉ chân +1 máu |
| L11 | Cảnh cuối: `victory`, đúng câu đã duyệt, đóng bảng thì đi tiếp, sang Màn 2 được |
| L12 | Thẻ trang chủ khoá khi chưa qua chương 9, mở thì vào đúng màn |
| L13 | Chạy hết màn cả nam và nữ bằng phím giả lập. `?layout=engine`, `?viewer=1`, màn 2–3 khung vẫn chạy |
| L14 | **Hồi quy engine**: cùng chuỗi phím trên bản cũ và mới, chương 1–9 trùng vị trí, máu, điểm; bắt buộc có màn dùng `log` (chương 8), `boat` (chương 7, 9) và mọi chương khai báo `ride` (2, 4, 6–9) |
| L15 | `pytest tests` PASS; `/verify-ui` ở 5 cỡ màn hình; thời gian mỗi khung ở đoạn đêm |
| L16 | Người dùng chơi tay ít nhất 1 lần, ghi thời gian và chỗ khó |

## 8. CÂU HỎI CẦN CHỐT

| # | Câu hỏi | Đề xuất |
|---|---|---|
| Q1 | Câu của Lý Công Uẩn ở cảnh cuối (nội dung lịch sử, cần duyệt nguyên văn) | "Cảm ơn bạn đã đi cùng ta. Từ nay, ta được giao chỉ huy đội quân canh giữ cung vua." Dựa trên câu hỏi 6 đã duyệt (chức Điện tiền chỉ huy sứ) |
| Q2 | Cứu trung thần có bắt buộc không? | **Không bắt buộc.** Cửa ngục không chặn đường; cứu càng nhiều, màn 3 càng dễ. Nếu chặn đường thì ai cũng cứu đủ 3, phần thưởng mất ý nghĩa |
| Q3 | Hổ hết máu thì sao? | **Nằm yên tại chỗ**, mắt vẫn mở, không biến mất. Ảnh có sẵn đã vẽ như vậy, hợp tinh thần "không giết" |
| Q4 | Sửa lỗi nhảy trên thuyền bằng cách nào? | **Thêm 2 trường engine** ở mục 1.4. Phương án khác: bỏ sóng ở màn 1, không phải sửa engine nhưng mất phần "sóng to" của ô A1 |
| Q5 | Bố cục cố định hay xáo trộn mỗi lượt? | **Cố định**, vì các cơ chế cần dạy theo thứ tự |
| Q6 | Đường qua đoạn đêm có khó quá không? | Thích khách chỉ có 2, không hố trong vùng tối, mỗi chunk có ít nhất một nguồn sáng. Chơi thử xong mới tăng |

## 9. GATE
1. Sửa engine ngoài mục 1.4 hoặc sửa file chương 1–9 → dừng, báo.
2. Test L1–L15 có số đo; FAIL → `BLOCKED`. L16 chờ người dùng.
3. Report `/task-report`. Chỉ commit khi người dùng yêu cầu. Sau đó: `LCU_ART_02` + LCU-L2.
