# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN
# TASK CARD: LCU-L3 — MÀN 3 "RỒNG BAY LÊN" (HỘ TỐNG THUYỀN RỒNG)

TASK_ID: LCU-L3 • Version 1.0 • 30/12/2026 • **ĐÃ DUYỆT 30/12/2026** (Q1–Q6 theo đề xuất, mục 8) • Xong code 30/12/2026 ([report](REPORT_LCU-L3.md)), chờ N16
Task card tổng: [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) (§3.4, §5.1–5.3) • Asset: `LCU_ART_03` • Cơ chế: LCU-ENGINE ([report](REPORT_LCU-ENGINE.md))
Mẫu cách làm: màn 3 Lê Hoàn (`js/levels/le-hoan/{level3,boss,skills,render-extras}.js`). Chỉ đọc, không import.
Rule: `ly-cong-uan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`

Mọi số là `DESIGN_BASELINE`.

---

## 0. MỤC TIÊU

Thay khung 3 đợt lính bằng trận thật trên boong thuyền rồng: cướp sông → thủy quái → cảnh rồng bay lên → panel kết chương. Mục tiêu thời lượng 2,5–4 phút.

Hai phần từ màn trước có tác dụng: **trung thần** (màn 1, `rescued` 0–3) và **trang kinh** (màn 2, `stakes` 0–6). Ba phần thưởng màn 2 có tác dụng.

**Không làm:** nhạc riêng, thay đổi số thưởng, mưa.

## 1. SÀN ĐẤU

- Đấu trường 768 px (1 chunk), đất phẳng cho vật lý. `PROP_LCU_DRAGON_BOAT` vẽ đè lên đất, x 32–736, mặt boong đúng `GROUND_Y`; nước `PROP_LND_RIVER_WATER` vẽ ở đáy khung phía trước.
- Code chương kẹp người chơi và cướp trong x 40–728: **không ai rơi xuống sông**.
- Nền tự trôi (E6): 40 px/s ở GĐ 1–2, giảm về 0 khi cập bến.
- Vua Lý Thái Tổ đứng ở x 200, chỉ để nhìn, không bị nhắm. 3 quan văn ở x 304, 384, 464.
- Bình máu của engine vẽ trước lớp thuyền nên sẽ bị lan can che: code chương vẽ lại bình máu sau lớp thuyền.

### Bổ sung engine duy nhất: đổi trời giữa trận (Q1)
Engine đã đổi được lớp giữa bằng `zones[i].midAlt` + `state.midAlt`, chưa đổi được trời. Thêm `zones[i].skyAlt?`, hoà theo cùng `state.midAlt`; nạp ảnh ở `assets.js`. Không khai báo thì chạy như cũ. File: `render/backdrop.js`, `assets.js`, `chapter.js` (chú thích). Phát sinh sửa engine khác thì **dừng và báo**.

## 2. BÌNH AN VÀ ĐIỀU KIỆN THUA

- Bình an bắt đầu 100, cộng 10 mỗi trung thần cứu được: tối đa 130. Thanh dài theo giá trị bắt đầu.
- Lao trúng quan văn: −12, quan `panic` 1,5 s. Không có hình ảnh bị thương: lao rơi xuống sàn rồi mất. Lao chỉ có ở GĐ 1, nên sang GĐ 2 bình an không tụt nữa.
- Hết máu **hoặc** hết bình an thì thua. Hết bình an thì panel hiện câu §5.1 "Các quan văn hoảng sợ quá, thuyền phải quay về. Hãy thử lại!" (chương đặt `ui.endText` sau `endGame(false)`).
- "Đánh lại" chơi lại cả trận với máu và bình an đầy.

## 3. GĐ 1 — CƯỚP SÔNG

Thuyền cướp tấp vào **phía sau** thuyền rồng tại x 140 hoặc 630, một tên đứng trên phóng lao. Người chơi không với tới được, phải chém lao.

| Đợt | Thuyền | Lao | Cướp nhảy lên | Sét |
|---|---|---|---|---|
| 1 | phải | 3, cách nhau 2,4 s | 1 | không |
| 2 | trái | 4, cách 2,2 s | 1 | 2 lần |
| 3 | phải | 4, cách 2,0 s | 2 | 2 lần |
| 4 | cả hai, phóng luân phiên | 6, cách 1,9 s | 2 | 3 lần |

- **Báo trước 0,8 s**: dấu `!` trên đầu quan bị nhắm và nét đứt từ tay cướp tới quan. Mỗi lần chỉ một lao bay.
- Lao bay thẳng 170 px/s. Chỉ nhắm quan cách thuyền ≤ 250 px (đạn của engine tự mất sau 276 px).
- Chém rơi lao: +30 điểm sẵn có của engine, hiệu ứng `FX_NQ_SPLASH`. Đứng chắn: người chơi −1 máu, quan không sao.
- Phóng hết lao thì cướp nhảy lên boong (vòng cung 0,7 s, vô hại lúc bay), sau đó là lính `guard` 2 máu, chịu phục, mờ dần sau 3 s. Điểm huyệt vẫn dùng được.
- **Sét**: vệt báo trên sàn 0,9 s tại chỗ người chơi đang đứng, rồi đánh rộng 28 px, −1 máu. Không đánh quan, không đánh hai lần liền trong 3 s.
- Hết đợt 4 và không còn cướp → GĐ 2.

## 4. GĐ 2 — THỦY QUÁI

- Thủy quái trồi lên sau lan can. **Thanh giận 12 nấc**, chia 3 hồi × 4 nấc. Mỗi trang kinh trúng đầu −1 nấc, thủy quái `soothed`, nở hoa sen. Đủ 4 nấc thì nó lặn 2 s rồi nổi ở phía kia, nhờ vậy không thể thắng trong một lần bay.
- Nhịp: `idle` 1,2 s → ra đòn → `bow` 2,6 s → lặp lại.

| Hồi | Đòn |
|---|---|
| 1 | **Sóng quẫy**: `roar` báo 0,7 s, 1 sóng lăn suốt boong, nhảy để né |
| 2 | **Xoáy nước**: xoáy hiện ở mũi hoặc đuôi, kéo người chơi 70 px/s về phía đó trong 3 s; chạm 24 px sát mép thì −1 máu và bị hất vào trong |
| 3 | luân phiên hai đòn, sóng có 2 con cách nhau 1,1 s |

- **Ném kinh**: ở GĐ 2, bấm Đánh khi còn lượt thì ném một trang bay thẳng vào đầu, cách nhau tối thiểu 0,5 s. Cú vung thường vẫn diễn ra.
  - Đang cưỡi rồng: trúng ở mọi lúc, trừ khi thủy quái đang lặn.
  - Đứng trên boong: chỉ trúng khi thủy quái `bow` và cách đầu ≤ 110 px. Ngoài lúc đó thì **không tốn lượt**, chỉ nhắc.
- **Số lượt**: 3 + số trang kinh (tối đa 9). Khi còn dưới 3 thì cứ 3 s hồi 1, nên không bao giờ kẹt.
- Thủy quái không có máu, chém không trúng, chạm không đau.

## 5. BA PHẦN THƯỞNG (`skills.js`, khe kỹ năng engine)

| Id | Tác dụng |
|---|---|
| `BUFF_LCU_CHAN_MENH` | Không mất máu vì sét, sóng, xoáy nước. Xoáy vẫn kéo nhẹ bằng một nửa |
| `BUFF_LCU_LONG_DAN` | Cướp chịu phục rơi bình máu 40%; không có thì 15% |
| `SK_LCU_RONG_CUON` (K) | GĐ 1: chạy nhanh gấp đôi 5 s. GĐ 2: cưỡi `FX_LCU_RIDE_DRAGON`, bay cao ngang đầu thủy quái 5 s, ←/→ để di chuyển, hết giờ thì hạ xuống từ từ. Hồi 14 s. Không dùng được khi choáng hoặc trong cảnh chuyện |

Sang GĐ 2 thì hồi chiêu K về 0 để dùng được ngay.
Vào bằng URL mà không có thưởng nào vẫn phải thắng được.

## 6. HUD, CẢNH CUỐI, CHỮ

### 6.1 HUD (ô boss góc trên phải, `hooks.updateHud`)
- GĐ 1: thanh **Bình an** + "Cướp sông 1/4".
- GĐ 2: chân dung thủy quái + thanh **Giận** 12 nấc + số trang kinh còn lại (icon trang kinh).
- CSS riêng `css/levels/ly-cong-uan.css`, nạp qua `chapter_css` của template.

### 6.2 GĐ 3 (`state.cutscene`, không điều khiển, bấm để qua câu)
1. Thủy quái `calm`; `midAlt` 0 → 1 trong 2,5 s: trời giông thành trời ngày, sông thành bến Đại La; nền trôi chậm dần. Câu §5.2-1.
2. `FX_LCU_THANG_LONG_DRAGON` `rise` rồi `loop`. Câu §5.2-2.
3. Vua `raise`, quan văn `cheer`. Câu §5.2-3 với chân dung và tên vua.
4. `endGame(true)` → panel §5.3.

Câu 1 và 2 là lời kể: khung tên "Truyện kể", không chân dung (Q2). Không ghi "Sử chép" như chương 9 vì thủy quái là tưởng tượng.

### 6.3 Chữ đã duyệt, chép nguyên văn
LCU-00 §5.1 (2 câu GĐ 1, GĐ 2 và câu thua), §5.2, §5.3.

### 6.4 Chữ mới, duyệt nguyên văn 30/12/2026 (Q3)

| Khi | Câu |
|---|---|
| Lao trúng quan văn | "Quan văn hoảng sợ! Hãy chém rơi lao!" |
| Ném khi thủy quái ngẩng cao, có Rồng Cuộn | "Thủy quái ngẩng cao quá. Bấm K để bay lên cùng rồng!" |
| Như trên, không có Rồng Cuộn hoặc đang hồi | "Thủy quái ngẩng cao quá. Chờ nó cúi đầu rồi ném nhé!" |
| Hết lượt ném | "Chờ một chút, trang kinh sẽ có thêm." |
| Trúng đòn | "Bạn bị cướp sông đánh trúng!" • "Bạn va phải cướp sông!" • "Bạn trúng lao!" • "Bạn bị sét đánh trúng!" • "Bạn bị cuốn vào xoáy nước!" |
| Cướp thua | "Cướp sông đã chịu phục." |
| Nhãn HUD | "Bình an" • "Cướp sông 1/4" • "Giận" |

Sóng dùng câu có sẵn "Bạn bị sóng đánh trúng!".

## 7. FILE

| Loại | File |
|---|---|
| Tạo | `js/levels/ly-cong-uan/{boss,skills,render-extras}.js`, `css/levels/ly-cong-uan.css`, `docs/REPORT_LCU-L3.md`, ảnh trong `static/assets/images/ly-cong-uan/**` |
| Sửa code chương | `js/levels/ly-cong-uan/{config,level3,chapter,dialogue-data}.js`, `templates/gameplay/levels/ly-cong-uan.html` |
| Sửa engine | `js/engine/{assets,chapter}.js`, `js/engine/render/backdrop.js` (chỉ `skyAlt`, mục 1) |
| Tài liệu | `.claude/rules/{ly-cong-uan-gameplay,engine,assets-32bit}.md`, `CLAUDE.md` nếu cần, LCU-00 §2 và §6; xoá prompt `LCU_ART_03` khi xong |

Bỏ khung cũ: `WAVES`, art `arena`, nền mượn `BG_LH_MID_THAN_PHU_ESTUARY`. Không đụng backend, migration, file chương 1–9.

Layout thử, đọc trong code chương: `?layout=monster` vào thẳng GĐ 2, `?layout=finale` vào thẳng GĐ 3 (kèm `?debug=1`).

## 8. QUYẾT ĐỊNH ĐÃ CHỐT (người dùng, 30/12/2026 — theo đề xuất)

| # | Câu hỏi | Đã chốt |
|---|---|---|
| Q1 | Thêm `skyAlt` vào engine để trời giông chuyển thành trời quang? | **Thêm.** Rất nhỏ, chương cũ không khai báo nên không đổi. Không có thì trời vẫn giông trong cảnh cuối, trái câu "Mây đen tan hết" |
| Q2 | Hai câu kể ở cảnh cuối đứng tên ai? | **"Truyện kể"**, không chân dung. Câu 3 đứng tên "Vua Lý Thái Tổ" |
| Q3 | Các câu mới ở mục 6.4 | Duyệt như nháp |
| Q4 | Bình an có tụt ở GĐ 2 không? | **Không.** Trẻ chỉ phải lo thủy quái. LCU-00 không ghi rõ. Phương án khác: sóng cũng làm quan văn sợ, khó hơn |
| Q5 | Người chơi có thể rơi khỏi thuyền không? | **Không.** Xoáy nước kéo tới mép thì −1 máu và bị hất vào. Tránh mất mạng oan |
| Q6 | Thua ở GĐ 2 thì chơi lại từ đâu? | **Từ đầu trận**, như mọi chương. Trận dài khoảng 3 phút. Phương án khác: chơi lại từ GĐ 2, dễ hơn cho trẻ nhỏ nhưng thêm code và khác các chương trước |

## 9. TEST

| # | Test |
|---|---|
| N1 | Màn 3 nạp đủ ảnh, không hộp tạm, console sạch (trừ 401 của khách); không gọi ảnh chương 9 |
| N2 | Không ai ra ngoài boong ở mọi trạng thái: đi, lướt, bị kéo, bị hất, đang bay |
| N3 | Lao: báo ≥ 0,8 s, chém rơi được ở cả hai phía, đứng chắn −1 máu, lọt −12 bình an; cả 3 quan đều nằm trong tầm |
| N4 | Cướp: 4 đợt đúng số, chịu phục rồi mờ, không kẹt đợt; Điểm huyệt chạy |
| N5 | Sét báo 0,9 s, bước đi là né được |
| N6 | Bình an bắt đầu 100/110/120/130 theo 0–3 trung thần; hết bình an thì thua với đúng câu; hết máu thì câu thua thường |
| N7 | Thủy quái: 12 nấc, 3 hồi, lặn đổi bên; đầu ở `bow` khớp vùng trúng |
| N8 | Ném: lượt 3–9 theo trang kinh, hồi về 3; ném sai lúc không tốn lượt; hết lượt không kẹt |
| N9 | Sóng nhảy qua được; xoáy chạy ngược thoát được |
| N10 | Ba phần thưởng đúng số; tỉ lệ rơi bình máu đo trên ≥ 400 lần giả lập |
| N11 | Bot thắng khi **đủ thưởng** và khi **không có thưởng nào** (vào bằng URL), cả nam và nữ; ghi thời gian, máu còn lại |
| N12 | Cảnh cuối: 3 câu khớp nguyên văn, trời và nền đổi mượt, panel §5.3, `level3Complete` ghi, chương được đánh dấu đã qua |
| N13 | "Đánh lại", "Chơi lại chương", "Về trang chủ" chạy; đánh lại không sót trạng thái cũ (trời, bình an, thủy quái) |
| N14 | Hồi quy `skyAlt`: cùng chuỗi phím trên bản cũ và mới cho 3 màn Trưng Trắc, màn 3 chương 2–9, màn 1–2 chương 10: trùng khớp |
| N15 | `pytest tests`; `/verify-ui` 5 cỡ màn hình; ô HUD không đè hàng máu ở điện thoại ngang; thời gian vẽ khung |
| N16 | Người dùng chơi tay ít nhất 1 lần |

## 10. GATE
1. Người dùng duyệt card (Q1–Q6) và prompt `LCU_ART_03`.
2. Codex vẽ C1 → soát → C2 → soát → người dùng duyệt asset.
3. Code, chạy N1–N15 có số đo; FAIL → `BLOCKED`. N16 chờ người dùng.
4. Report `/task-report`. Chỉ commit khi người dùng yêu cầu. Sau đó: nhạc chương 10.
