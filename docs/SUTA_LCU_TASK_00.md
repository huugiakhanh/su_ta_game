# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN (DỜI ĐÔ RA THĂNG LONG, 1010)
# TASK CARD TỔNG: KẾ HOẠCH CHƯƠNG + NỘI DUNG ĐÃ DUYỆT

TASK_ID: LCU-00 • Version 1.0 • 29/12/2026 • **ĐÃ DUYỆT toàn bộ 29/12/2026** (người dùng): Q1–Q5 theo đề xuất, mục 3–5, 8 và 50 câu RESEARCH. Mục 4–5 + bộ câu hỏi là Source of Truth (rule `history-content.md`)
Nguồn: Excel của team `DATA các nhân vật.xlsx`, sheet "10 Lý Công Uẩn" (ô A1: bối cảnh + thiết kế; 50 câu tham khảo). Tra cứu: [RESEARCH_LCU_QUESTIONS.md](RESEARCH_LCU_QUESTIONS.md).
Mẫu tham chiếu: chương Lê Hoàn ([SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md), `js/levels/le-hoan/`).

> Task card này **chỉ là tài liệu**. Mỗi giai đoạn code ở mục 2 có task card riêng, duyệt trước khi làm.

---

## 0. QUYẾT ĐỊNH

### Đã chốt (29/12/2026, người dùng)

| # | Quyết định |
|---|---|
| 1 | Người chơi là **nghĩa sĩ nam/nữ** (`PLAYER_MALE`/`PLAYER_FEMALE`). Lý Công Uẩn là NPC dẫn màn 1 (lúc trẻ) và là vua trên thuyền rồng ở màn 3 |
| 2 | **Không giết**: lính hết máu thì rơi vũ khí, ngồi chịu phục. Đánh từ sau lưng là "Điểm huyệt", khuất phục ngay |
| 3 | Sứ giả Tống: mini-game **ghép tiếng thành từ** |
| 4 | Câu hỏi **viết lại cho trẻ 4–12 tuổi**, thay câu sai hoặc không có nguồn |
| 5 | Thưởng của Đào Cam Mộc (A1: "tăng vàng rớt ra") đổi thành **Lòng Dân**: ở màn 3, cướp sông bị khuất phục dễ rơi bình máu hơn |
| 6 | Màn 3 đủ 3 giai đoạn của A1, có **thanh bình an** của quan văn; tụt hết thì thua |
| 7 | Thêm ngoài A1: **cứu trung thần**, **đêm tối và đèn lồng**, **gom trang kinh** |
| 8 | Giữ tình huống Lý Khánh Văn hỏi chuyện dời đô như A1. Đây là **hư cấu của game**, không có ghi chép (RESEARCH H5) |

### Mặc định (trong kế hoạch đã duyệt)

| # | Nội dung |
|---|---|
| M1 | Đồ hoạ 32-bit hi-bit (Excel ghi "8-bit" là thiết kế cũ). Không import file của chương khác; sprite dùng lại thì chép cùng ID |
| M2 | Slug `ly-cong-uan`, khớp mục thư viện và avatar `ly_cong_uan.webp` đã có |
| M3 | Không thêm cột DB: số trung thần ghi vào `rescued` (0–5), số trang kinh ghi vào `stakes` (0–6) qua `LEVEL.saveStakes` |
| M4 | "Quân khởi nghĩa cũ" trong A1 chỉ gọi là **cướp sông** (chưa thấy nguồn) |

### Phát hiện khi tra cứu — ĐÃ CHỐT 29/12/2026 theo đề xuất (RESEARCH mục 2)

| # | Vấn đề | Đề xuất của Claude |
|---|---|---|
| Q1 | Không thấy nguồn cho "đốt bỏ các hình cụ tra tấn" trong đáp án của Đào Cam Mộc (H1) | Đổi thành "tha tội cho dân, bãi bỏ ngục tù, tha thuế" |
| Q2 | "Không mất một giọt máu": chính sử không chép giao tranh, nhưng An Nam chí lược chép khác (H4) | Viết "trong hòa bình", bỏ chữ tuyệt đối |
| Q3 | A1 gọi Đào Cam Mộc là "Đại thần"; nguồn ghi ông giữ chức Chi hậu, là chức quan nhỏ (H6) | Danh xưng "Quan Chi hậu triều Tiền Lê" |
| Q4 | A1 gọi "chùa Lục Tổ (Cổ Pháp)" như một; nguồn tách chùa Cổ Pháp (nơi được nuôi) và chùa Lục Tổ (nơi học Vạn Hạnh) (H9) | Vùng 1 màn 1 là "chùa Cổ Pháp"; câu hỏi nhắc chùa Lục Tổ gắn với sư Vạn Hạnh |
| Q5 | "Vị vua tàn bạo Lê Long Đĩnh": nay có ý kiến đánh giá lại (H11) | Thoại chỉ nói "vua Lê phạt người rất nặng", không thêm chi tiết |

## 1. THÔNG SỐ CHƯƠNG

| Mục | Giá trị |
|---|---|
| Thư mục code | `frontend/static/js/levels/ly-cong-uan/` |
| Id chương / key tiến trình | `10` / `lcu` (khoá `suta.lcu.progress`) |
| Level id | `1001`, `1002`, `1003` (migration `016_ly_cong_uan.sql`) |
| URL | `/gameplay/levels/ly-cong-uan`, `…/2`, `…/3` |
| Template | `templates/gameplay/levels/ly-cong-uan.html` kế thừa `gameplay/base.html` |
| Asset | `assets/images/ly-cong-uan/sprites-32bit/manifest_lcu.json`, `maps-32bit/maps_lcu.json` |
| Câu hỏi | `assets/question/ly-cong-uan-question.json` → `python tools/make_question_data.py ly-cong-uan`; thêm vào `QUIZ_BANKS` trong `quiz.js` |
| Thư viện | `library_heroes.json` đã có mục `ly-cong-uan`; không đụng |
| Trang chủ | Thẻ "Năm 1009" trong `timeline.html` đang khoá → `data-unlock-after="9"`, `data-hero="Lý Công Uẩn"`, `data-route`, câu khoá "Qua chương Lê Hoàn"; thêm thẻ chọn tướng trong `chapter.html`. Mốc năm giữ **1009** |

## 2. LỘ TRÌNH

| Mã | Nội dung | Phụ thuộc |
|---|---|---|
| **LCU-00** | **Xong 29/12/2026**: task card này + RESEARCH, đã duyệt hết | — |
| LCU-SKELETON ([task card](SUTA_LCU_TASK_SKELETON_01.md)) | **Xong 29/12/2026** ([report](REPORT_LCU-SKELETON.md)): thư mục chương, template, route, migration `016` (skill `/add-migration`), `VALID_*` trong `api.py`, `game_service.py`, thẻ chọn tướng, BXH, JSON câu hỏi + script, `QUIZ_BANKS`, rule `.claude/rules/ly-cong-uan-gameplay.md`, test | LCU-00 duyệt |
| LCU-ENGINE ([task card](SUTA_LCU_TASK_ENGINE_01.md)) | **Xong 29/12** ([report](REPORT_LCU-ENGINE.md)): E1–E7 (mục 3.5) + `?layout=engine` màn 1 | SKELETON |
| LCU-L1 ([task card](SUTA_LCU_TASK_L1_01.md), [report](REPORT_LCU-L1.md), xong 30/12/2026, đã chơi tay 31/12/2026) + `LCU_ART_01` | Màn 1; mở thẻ trang chủ | ENGINE |
| LCU-L2 ([task card](SUTA_LCU_TASK_L2_01.md), [report](REPORT_LCU-L2.md), xong 30/12/2026, đã chơi tay 31/12/2026) + `LCU_ART_02` | Màn 2 | L1, mục 4 đã duyệt |
| LCU-L3 ([task card](SUTA_LCU_TASK_L3_01.md), [report](REPORT_LCU-L3.md)) + `LCU_ART_03` — xong 30/12/2026, đã chơi tay 31/12/2026 | Màn 3 | L2 |
| Nhạc ([prompt + kết quả kiểm](archive/GEMINI_PROMPT_LCU_MUSIC.md)) — xong 30/12/2026 | Prompt Gemini cho `audio/ly-cong-uan/level1–3.mp3` | — |

Mỗi giai đoạn: kế hoạch → duyệt → code → `pytest tests` + `/verify-ui` → `/task-report`. Đổi engine thì chơi lại các màn chương trước và các layout thử (rule `engine.md`).

---

## 3. THIẾT KẾ MÀN (DESIGN_BASELINE, số cụ thể chốt ở task card từng màn)

### 3.1 Màn 1 "Từ mái chùa đến kinh đô", 12 chunk
5 Quyển Sách Tinh Hoa, 4 bia câu hỏi, nghỉ chân chunk 7. Lý Công Uẩn trẻ dẫn màn.

| Vùng | Chướng ngại | Cơ chế | Mới/có |
|---|---|---|---|
| 1–3 Sân chùa Cổ Pháp | Mộc nhân tập võ | Đang xoay: gạt đòn, chạm vào mất máu. Khựng lại: đánh vỡ được. Đây là chỗ dạy trẻ căn nhịp | **E4** |
| 4–7 Rừng, núi Tràng An, sông Hoàng Long | Hổ báo | Vồ; lướt để né | `pounce` có (chép `EN_TIGER`) |
| | Đá lở | Tự rơi khi đi qua | `snare` có (chép `TR_LH_ROCKFALL`) |
| | Sóng to | Đứng trên thuyền tự trôi, sóng lăn tới thì nhảy | `log` + `ride`, `drift` làn thấp có; kiểm chạm khi đứng trên bục |
| 8–12 Kinh thành Hoa Lư ban đêm | Lính ngự lâm | Đi tuần, chỉ thấy phía trước. Vòng ra sau lưng thì Điểm huyệt | `vision` + `backstab` có, **E1** |
| | Thích khách | Ẩn trong tối, hiện sau lưng (có báo trước), đánh rồi lại ẩn. Trong vùng đèn thì luôn lộ | **E3** + **E2** |
| | Lính gác ngục | Cầm đuốc và giáo dài; đi tới đâu sáng tới đó | `guard` có, **E1**, **E2** |
| | Cứu trung thần | 3 cửa ngục phá được, mỗi cửa có lính gác | `frees` + `CHAPTER.rescue` có |

Vùng tối **không được che kín**: luôn thấy rõ mặt đất và hố quanh người chơi. Về đích: Lý Công Uẩn nhận chức chỉ huy quân bảo vệ cung vua.

### 3.2 Màn 2 "Thuận lòng người", 10 chunk (1009–1010)
Rải 10 sách. 3 NPC khoá 3 / 6 / 10 sách; mỗi NPC 2 lính vây + 1 bia.

| Vùng | NPC | Chướng ngại |
|---|---|---|
| 1–3 Làng Diên Uẩn, cây gạo sét đánh | Vạn Hạnh | Lính ngự lâm lùng bắt người họ Lý |
| 4–7 Cung điện Hoa Lư | Đào Cam Mộc | Thích khách, **sứ giả Tống** (chunk 5) |
| 8–10 Bến thuyền sông Hoàng Long | Lý Khánh Văn | Đá lở, ngự lâm, **sứ giả Tống** (chunk 9) |

- **Sứ giả Tống** (**E5**): chặn đường, không đánh được. Bấm các ô tiếng đúng thứ tự để ghép thành từ; có 1–2 ô thừa. Ghép đúng thì sứ giả cúi chào, nhường đường. Sai thì −1 máu, hiện gợi ý, làm lại. Câu chữ ở mục 5.1.
- **Trang kinh** (quyết định 7): 6 trang rải đường, vật phẩm phụ, không bắt buộc (`CHAPTER.extraItems` có).

### 3.3 Câu hỏi: chia pool (số theo STT trong RESEARCH mục 5) — ĐÃ DUYỆT 29/12/2026

| Pool | Câu |
|---|---|
| `NPC_QUESTION_POOLS.vanHanh` (thầy học, thời vua Lê) | 5, 7, 8, 9, 42 |
| `NPC_QUESTION_POOLS.daoCamMoc` (lên ngôi) | 6, 10, 11, 12, 21 |
| `NPC_QUESTION_POOLS.lyKhanhVan` (cha nuôi, dời đô) | 13, 15, 16, 27, 47 |
| `LEVEL1_QUESTION_POOL` (rút 4 câu/lượt) | 35 câu còn lại |

### 3.4 Màn 3 "Rồng bay lên": hộ tống thuyền rồng
Đấu trường là boong thuyền rồng; nền sông Hồng tự trôi (**E6**), trời giông. HUD (`hooks.updateHud`): thanh **bình an** của quan văn + thanh giai đoạn. Bình an gốc 100%, mỗi trung thần cứu ở màn 1 cộng thêm 10%. Hết máu **hoặc** hết bình an thì thua.

- **GĐ 1 — Cướp sông**: lao từ thuyền cướp bay vào 3 quan văn ôm sổ sách. Người chơi **chém rơi lao** (**E7**) hoặc đứng chắn; lọt thì bình an tụt. Cướp nhảy lên boong thì đánh cho chịu phục. Sét đánh xuống có vệt sáng báo trước. Hết các đợt → GĐ 2.
- **GĐ 2 — Thủy quái**: xoáy nước làm thuyền nghiêng, kéo người chơi về một phía; sóng quẫy tràn boong. Bấm K bay lên rồng, bấm Đánh để **ném trang kinh** vào đầu thủy quái. "Thanh giận" tụt dần tới 0 (**không phải thanh máu**, không có hình ảnh bị thương).
  - Có sẵn 3 lượt ném, mỗi trang kinh từ màn 2 thêm 1. Hết lượt thì hồi 1 lượt mỗi vài giây, nên không bao giờ kẹt.
  - Chưa có Rồng Cuộn (vào bằng URL): thủy quái cúi đầu xuống gần boong theo nhịp, đứng dưới ném vẫn trúng.
- **GĐ 3 — Thăng Long**: mây tan, thủy quái dịu lại, đẩy thuyền cập bến; rồng vàng bay lên từ mặt nước; vua dang tay (cutscene 5.2) → panel kết chương (5.3). Không có thao tác chiến đấu.

Phần thưởng màn 2 (chỉ tác dụng màn 3; số là DESIGN_BASELINE):

| Id | Tên | Loại | Từ NPC |
|---|---|---|---|
| `BUFF_LCU_CHAN_MENH` | Chân Mệnh Thiên Tử (A1: "miễn nhiễm sát thương độc/bẫy") | bị động: không mất máu vì sét, sóng và xoáy nước | Vạn Hạnh |
| `BUFF_LCU_LONG_DAN` | Lòng Dân (quyết định 5) | bị động: cướp sông chịu phục rơi bình máu 40% (không có thưởng: 15%) | Đào Cam Mộc |
| `SK_LCU_RONG_CUON` | Rồng Cuộn (A1: "tốc độ tăng gấp đôi trên nước", "bay lên không trung") | K: đi nhanh gấp đôi 5 s; ở GĐ 2 thì cưỡi rồng bay 5 s; hồi 14 s | Lý Khánh Văn |

### 3.5 LCU-ENGINE: cơ chế mới (dùng chung, chỉ bật khi chương khai báo)

| Mã | Nội dung | Dựa trên |
|---|---|---|
| E1 | **Chịu phục**: enemy hết máu → anim quỳ, vô hại, nằm lại màn thay vì chết rồi biến mất. Đánh sau lưng dùng `backstab`, gọi `hooks.onAmbush` để hiện chữ "Điểm huyệt" | `strikeEnemy`, `updateEnemies` |
| E2 | **Đêm tối**: vùng `dark` có lớp phủ tối, khoét sáng quanh người chơi và nguồn sáng (đèn lồng, lính cầm đuốc); hàm kiểm một điểm có sáng không | canvas phụ như `backdrop.js` |
| E3 | **Ẩn/hiện** `behavior: 'blink'`: ẩn → báo trước → hiện sau lưng → đánh → ẩn; ở vùng sáng thì không ẩn được | `enemies.js`, E2 |
| E4 | **Vật xoay theo nhịp** `spinner`: xoay (gạt đòn, gây hại) ↔ khựng (chém được) | nhịp `vent` |
| E5 | **Ghép tiếng**: panel `openWordPuzzle` chơi được bằng chuột, phím số, cảm ứng | `dialogue.js` |
| E6 | **Nền tự trôi**: cộng thêm độ lệch cuộn cho các lớp nền, độc lập với camera | `drawTiledLayer` |
| E7 | **Chém rơi đạn**: engine đã có sẵn cho mọi loại đạn; chỉ thêm `hooks.onProjectileCut` | `player.js` |

Thanh bình an, đợt cướp, thủy quái, bay, ném kinh, cảnh rồng là **code chương**. Layout thử `?layout=engine` màn 1 chạy đủ E1–E7.

---

## 4. NỘI DUNG MÀN 2 — ĐÃ DUYỆT 29/12/2026

Quy ước: ✅ đáp án đúng. Câu **in nghiêng** lấy từ Excel ô A1; còn lại Claude soạn nháp. Lời nói với Lý Công Uẩn.

### 4.1 Thiền sư Vạn Hạnh (Người thầy vĩ đại)

**Thoại**
1. Vạn Hạnh: *"Cây gạo làng Diên Uẩn bị sét đánh nứt ra bài thơ sấm truyền chữ Lý sẽ lên thay chữ Lê."*
2. Vạn Hạnh: "Vua Lê đang cho người tìm bắt những người mang họ Lý. *Con nên làm gì?*" (A1: "truy sát những kẻ mang họ Lý"; viết nhẹ cho trẻ)

**Câu hỏi:** Lý Công Uẩn nên làm gì?
- ✅ *Ẩn nhẫn chờ thời, không khởi binh tạo phản gây đổ máu. Dùng đức độ và sự tận tụy* để mọi người tin yêu. (rút gọn vế cuối của A1)
- ❌ "Đem quân đánh vào cung vua ngay."
- ❌ "Bỏ trốn thật xa, mặc kệ mọi người."

**Gợi ý khi sai:** Nóng vội sẽ làm nhiều người bị thương.

**Vì sao đúng:** *Vạn Hạnh dạy Lý Công Uẩn đạo trị quốc bằng "Từ bi hỷ xả".* Nhờ kiên nhẫn và sống tốt, ông được mọi người tin yêu, ngôi vua đổi chủ trong hòa bình. (Q2)

**Phần thưởng:** Chân Mệnh Thiên Tử. Trong chuyến đi, sét, sóng và xoáy nước không làm bạn mất máu.

### 4.2 Đào Cam Mộc (Quan Chi hậu triều Tiền Lê — Q3)

**Thoại**
1. Đào Cam Mộc: *"Vua Lê đã băng hà, ấu chúa còn nhỏ, giặc dã tứ bề."*
2. Đào Cam Mộc: *"Trăm quan đều hướng về ngài, ngài có nhận chiếc áo long bào này không?"*

**Câu hỏi:** Lý Công Uẩn nên làm gì?
- ✅ *Thuận theo ý trời, hợp với lòng người. Cởi áo giáp, khoác long bào,* tha tội cho dân, bãi bỏ ngục tù, tha thuế để dân yên vui. (Q1: thay vế "đốt bỏ các hình cụ tra tấn")
- ❌ "Từ chối, để đất nước không có ai lo."
- ❌ "Nhận ngôi rồi thu thật nhiều thuế."

**Gợi ý khi sai:** Dân đang khổ, cần một vị vua biết thương dân.

**Vì sao đúng:** *Sự ủng hộ của Đào Cam Mộc và bá quan là chìa khóa để Lý Công Uẩn đường hoàng lên ngôi Hoàng đế.* Đó là cuối năm 1009.

**Phần thưởng:** Lòng Dân. Trong chuyến đi, cướp sông chịu thua hay để lại bình máu cho bạn.

### 4.3 Nhà sư Lý Khánh Văn (Người cha nuôi) — tình huống hư cấu (quyết định 8)

**Thoại**
1. Lý Khánh Văn: *"Hoa Lư là nơi hiểm yếu, núi non bao bọc, dễ thủ khó đánh."*
2. Lý Khánh Văn: *"Nay con lên làm vua, vì sao lại muốn rời bỏ nơi an toàn này để ra chốn đồng bằng trống trải?"*

**Câu hỏi:** Lý Công Uẩn đáp thế nào?
- ✅ *Hoa Lư đất hẹp, chỉ hợp để phòng thủ lúc loạn lạc. Muốn mưu nghiệp lớn muôn đời, con cháu phồn vinh, phải đóng đô ở nơi trung tâm trời đất, rồng cuộn hổ ngồi, giao thông thuận tiện.*
- ❌ "Vì con thích đi chơi xa."
- ❌ "Vì ở Hoa Lư có quá nhiều chùa."

**Gợi ý khi sai:** Kinh đô cần rộng rãi để con cháu đời sau làm ăn, đi lại.

**Vì sao đúng:** *Tầm nhìn chiến lược vĩ đại trong "Chiếu dời đô".* Năm 1010, vua dời đô ra Đại La.

**Phần thưởng:** Rồng Cuộn. Trong chuyến đi, bấm K để chạy nhanh gấp đôi; gặp thủy quái thì bay lên cùng rồng.

---

## 5. CÂU CHỮ KHÁC — ĐÃ DUYỆT 29/12/2026

### 5.1 Tên màn + thông báo + thoại dẫn + đố chữ
- Màn 1: "Màn 1: Từ mái chùa đến kinh đô — Cậu bé Lý Công Uẩn được nhà sư Lý Khánh Văn nuôi dạy trong chùa. Lớn lên, chàng vào kinh đô Hoa Lư giúp nước. Hãy cùng chàng thu đủ 5 Quyển Sách Tinh Hoa."
- Màn 2: "Màn 2: Thuận lòng người"
- Màn 3: "Màn 3: Rồng bay lên"
- Lý Công Uẩn dẫn màn 1: "Ta là Lý Công Uẩn, học trò của thiền sư Vạn Hạnh." / "Thầy dạy: giỏi võ là để bảo vệ người yếu, không phải để hại người. Đi cùng ta nhé!"
- Mộc nhân: "Chờ mộc nhân dừng lại rồi hãy đánh!"
- Đánh sau lưng: "Điểm huyệt!"
- Vào vùng đêm: "Trời tối rồi. Đi gần đèn lồng, thích khách sẽ lộ mặt!"
- Cứu trung thần: "Đã cứu một vị trung thần!"
- Nhặt trang kinh đầu tiên: "Trang kinh Phật! Mang theo, sẽ có lúc cần đến."
- Sứ giả Tống: "Ta là sứ nhà Tống. Ghép đúng chữ này, ta sẽ nhường đường!"
  1. Gợi ý "Tên nước ta thời vua Lý Công Uẩn" → **ĐẠI – CỒ – VIỆT** (ô thừa: NAM, XUÂN)
  2. Gợi ý "Bài viết của vua nói về việc chuyển kinh đô" → **CHIẾU – DỜI – ĐÔ** (ô thừa: NÚI, SÔNG)
- Màn 3, GĐ 1: "Cướp sông! Chém rơi lao, bảo vệ các quan văn!"
- Màn 3, GĐ 2: "Thủy quái nổi giận! Hãy ném trang kinh để xoa dịu nó."
- Thua vì hết bình an: "Các quan văn hoảng sợ quá, thuyền phải quay về. Hãy thử lại!"

### 5.2 Cutscene màn 3
1. Sau GĐ 2: "Thủy quái dịu lại, nhẹ nhàng đẩy thuyền rồng đi tiếp. Mây đen tan hết."
2. Rồng bay lên: "Truyền thuyết kể rằng khi thuyền vua đến thành Đại La, một con rồng vàng hiện ra."
3. Vua: "Từ nay, thành Đại La có tên là Thăng Long!"

### 5.3 Panel kết chương
- Tiêu đề: "Hoàn thành chương Lý Công Uẩn"
- Dòng 1: `Bạn đã cùng Lý Công Uẩn dời đô ra Thăng Long và đạt ${score} điểm.`
- Dòng 2: "Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư ra Thăng Long. Đó chính là thủ đô Hà Nội ngày nay. Bão tố và thủy quái chỉ là chuyện tưởng tượng trong game."

## 6. ASSET (chốt ID bằng `/codex-prompt` từng đợt, không tạo ID gần giống ID đã có)

**Chép cùng ID, không vẽ mới (kiểm hợp bối cảnh ở `/codex-prompt`):** `EN_TIGER`, `TR_LH_ROCKFALL`, `ITEM_LND_HEAL`, `FX_BT_STUN`, `FX_NQ_SPLASH`, `FX_NQ_WHIRLPOOL`, `FX_DBL_GOLDEN_DRAGON` (rồng dài 192×96; xem có đủ lớn cho cảnh cuối không), `NPC_KHUONG_VIET_PHAP_THUAN` chỉ để tham khảo áo nhà sư. Map mượn: trời ngày / giông, tile, sách, bia, nước `PROP_LND_RIVER_WATER`, nền núi đá vôi và kinh đô Hoa Lư chương 8–9.

| Đợt | Nội dung |
|---|---|
| `LCU_ART_01` (đã PASS và vào game 30/12/2026, kết quả soát ở [report LCU-L1](REPORT_LCU-L1.md)) | Lý Công Uẩn trẻ + chân dung; mộc nhân (xoay / khựng / vỡ); ngự lâm, thích khách, lính gác ngục (đều có anim chịu phục); cửa ngục; trung thần chạy thoát; đèn lồng; thuyền nhỏ, sóng; nền sân chùa, rừng núi Tràng An, Hoa Lư ban đêm |
| `LCU_ART_02` (đã PASS và vào game 30/12/2026, kết quả soát ở [report LCU-L2](REPORT_LCU-L2.md)) | Vạn Hạnh, Đào Cam Mộc, Lý Khánh Văn + 3 chân dung; sứ giả Tống + chân dung; trang kinh; icon 3 phần thưởng; cây gạo bị sét đánh; nền làng Diên Uẩn, cung điện, bến thuyền |
| `LCU_ART_03` | Boong thuyền rồng; quan văn (đứng / hoảng); cướp sông (ném / nhảy lên / chịu phục), lao; thủy quái (nổi / quẫy / cúi / dịu lại); sét; trang kinh bay; vua Lý Thái Tổ (đứng / dang tay) + chân dung; nền sông Hồng lúc bão và lúc tạnh, bến Đại La |

Không vẽ máu, xác chết, cảnh tra tấn; thủy quái không quá đáng sợ với trẻ nhỏ.

## 7. VIỆC CHỜ DUYỆT (xong hết 29/12/2026)

- [x] Chốt Q1–Q5 (mục 0).
- [x] Duyệt 50 câu mới ([RESEARCH](RESEARCH_LCU_QUESTIONS.md) mục 4–5: giữ ý 41 câu, thay 9). Các điểm ở RESEARCH mục 6 nhờ team kiểm, không chặn SKELETON (trừ câu bạn muốn đổi).
- [x] Duyệt chia pool 3.3.
- [x] Duyệt mục 4 (thoại NPC) và mục 5 (tên màn, thoại dẫn, đố chữ, cutscene, panel).
- [x] Duyệt số của 3 phần thưởng (3.4).
- [x] Duyệt thưởng/thành tựu mục 8.

## 8. THƯỞNG VÀNG / THÀNH TỰU CHƯƠNG 10 — ĐÃ DUYỆT 29/12/2026 (`DESIGN_BASELINE`)

Chương sau thưởng cao hơn chương trước ~20%; cùng khuôn thành tựu; chỉ dùng dữ liệu server đã có.

| Màn | Chương 9 (đối chiếu) | Chương 10 đề xuất |
|---|---|---|
| 1 | 432 vàng | **518 vàng** |
| 2 | 646 vàng | **775 vàng** |
| 3 | 862 vàng + 28 KC | **1034 vàng + 34 KC** |
| Tổng | 1940 vàng + 28 KC | **2327 vàng + 34 KC** |

| Code | Tên | Điều kiện | Thưởng |
|---|---|---|---|
| `LCU_CLEAR_1` | Chú tiểu chùa Cổ Pháp | Hoàn thành màn 1 chương Lý Công Uẩn | 258 vàng |
| `LCU_CLEAR_2` | Thuận lòng dân | Hoàn thành màn 2 chương Lý Công Uẩn | 258 vàng |
| `LCU_CHAPTER` | Thăng Long | Hoàn thành chương Lý Công Uẩn | 42 KC |
| `LCU_SPEED` | Thuyền rồng lướt sóng | Tổng thời gian tốt nhất 3 màn dưới 15 phút | 20 KC |

Bốn tên trên không trùng thành tựu nào đã có (đã kiểm trong migrations 001–015). `TT_FLAWLESS` và `TT_SCHOLAR` giữ chung mọi chương. Số trung thần và trang kinh chỉ là lợi thế ở màn 3, không có thành tựu.

## 9. GATE LCU-00
1. Các mục ở mục 7 đã duyệt hết (29/12/2026): **gate đạt**.
2. Nội dung mục 4–5 + bộ câu hỏi là **Source of Truth**, chép nguyên văn vào dữ liệu chương ở LCU-SKELETON / LCU-L2 / LCU-L3.
