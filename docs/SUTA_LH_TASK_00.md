# SỬ TA — CHƯƠNG 9: LÊ HOÀN (KHÁNG CHIẾN CHỐNG TỐNG, 981)
# TASK CARD TỔNG: KẾ HOẠCH CHƯƠNG + NỘI DUNG ĐÃ DUYỆT

TASK_ID: LH-00 • Version 1.0 • 30/11/2026 • **ĐÃ DUYỆT toàn bộ 30/11/2026** (người dùng)
Nguồn: Excel của team `DATA các nhân vật.xlsx`, sheet "9 Lê Hoàn" (ô A1: bối cảnh + thiết kế; 50 câu tham khảo). Tra cứu: [RESEARCH_LH_QUESTIONS.md](RESEARCH_LH_QUESTIONS.md).
Mẫu tham chiếu: chương Đinh Bộ Lĩnh ([SUTA_DBL_TASK_00.md](SUTA_DBL_TASK_00.md), `js/levels/dinh-bo-linh/`).

> Task card này **chỉ là tài liệu**. Mỗi giai đoạn code ở mục 2 có task card riêng, duyệt trước khi làm.
> **ĐÃ DUYỆT toàn bộ 30/11/2026** (người dùng): mục 0 (Q1–Q6, M1–M5 theo đề xuất), 3, 4, 5, 8 và 50 câu RESEARCH. Mục 4–5 + bộ câu hỏi là Source of Truth (rule `history-content.md`). 4 điểm ở RESEARCH mục 6 vẫn nhờ team kiểm, không chặn SKELETON.

---

## 0. QUYẾT ĐỊNH

### Đã chốt (30/11/2026, người dùng)

| # | Quyết định |
|---|---|
| 1 | Người chơi là **nghĩa sĩ nam/nữ** (`PLAYER_MALE`/`PLAYER_FEMALE`). Lê Hoàn là NPC dẫn màn 1 (lúc trẻ) và nhân vật cutscene màn 3 (lúc làm vua) |
| 2 | Màn 2: **tình huống 3 NPC đặt trước năm 981**. Lễ Tịch điền (987) và sư Pháp Thuận lái đò đón sứ Tống (987) chuyển vào câu hỏi và panel kết chương |
| 3 | Boss: **GĐ 1 đánh đoàn chiến thuyền Tống** (không gắn tên tướng — thủy quân là của Lưu Trừng, RESEARCH H3); Hầu Nhân Bảo chỉ xuất hiện ở Chi Lăng. Hết máu thì Bảo ngã ngựa; cutscene ghi "Hầu Nhân Bảo tử trận, quân Tống tan vỡ", **không có cảnh chém** |
| 4 | Câu hỏi **viết lại cho trẻ 4–12 tuổi**: câu ngắn, từ dễ, bỏ chi tiết máu me; thay câu sai / không nguồn / quá khó; đủ 50 câu có nguồn ([RESEARCH](RESEARCH_LH_QUESTIONS.md)) |
| 5 | Thêm ngoài A1: **thăng chức ở màn 1**, **gom lương thảo ở màn 2** (mang sang boss), **cắm cọc chặn cửa sông đầu màn 3** |

### Mặc định — ĐÃ DUYỆT 30/11/2026 (người dùng)

| # | Nội dung |
|---|---|
| M1 | Đồ hoạ 32-bit hi-bit (Excel ghi "8-bit" là thiết kế cũ). Không import file của chương khác; sprite dùng lại thì chép cùng ID |
| M2 | Slug `le-hoan` (khớp mục thư viện `le-hoan` + avatar `le_hoan.webp` đã có) |
| M3 | Số bao lương thảo màn 2 ghi vào **cột `stakes` có sẵn** (migration 013; chương 8 dùng cột này cho cờ) — không thêm cột. Cọc màn 3 cắm ngay trong màn nên không cần lưu |
| M4 | "Thợ săn bắn tỉa" trong A1 đổi thành **cung thủ nỏ của sứ quân** (thợ săn làm kẻ địch không hợp với trẻ); "Sói rừng Thanh Hóa" giữ |
| M5 | Quân màn 1 là **quân sứ quân** (đúng giai đoạn 965–968). Thám báo Tống và lính thủy Chiêm chỉ có ở màn 2 (979–980) cho khớp thời gian |

### Phát hiện khi tra cứu — ĐÃ CHỐT 30/11/2026 theo đề xuất (RESEARCH mục 2)

| # | Vấn đề | Đề xuất của Claude |
|---|---|---|
| Q1 | **Cọc năm 981 không chắc ở Bạch Đằng**: bản trích Toàn thư ghi "đóng cọc ngăn sông" ở Chi Lăng; tài liệu khác ghi Bạch Đằng (H1) | GĐ 0 màn 3 vẫn cắm cọc ở cửa sông Bạch Đằng (cảnh game), nhưng chữ hiện trong game chỉ viết **"cắm cọc chặn cửa sông"**, không viết "như Ngô Quyền năm 938" |
| Q2 | **Trận đầu ở Bạch Đằng quân ta thua** (Tống lấy khoảng 200 thuyền); thắng lợi quyết định ở Chi Lăng và Tây Kết (H2) | GĐ 1 vẫn thắng (cảnh game), cutscene viết trung tính: "Thủy quân Tống bị chặn ở cửa sông, không tiến sâu được" |
| Q3 | Excel A1 nói Lê Hoàn "từng bước thăng tiến"; nguồn ghi **1.000 quân** (không phải 2.000) và Thập đạo tướng quân năm **971** (H4) | 3 bậc thăng chức ở mục 5.1 |
| Q4 | Năm 979 quân Chiêm theo Ngô Nhật Khánh đánh theo đường biển, gặp bão ở **cửa Thần Phù** (H5) | Vùng 2 màn 2 là cửa biển Thần Phù; lính thủy Chiêm là quân còn sót lại sau bão |
| Q5 | Năm 980 Lê Hoàn gửi thư **giả làm thư Đinh Toàn** để hoãn binh; không có nguồn nói Khuông Việt viết thư này (H6) | NPC 3 là Khuông Việt và Pháp Thuận **bàn mưu** (Thiền uyển tập anh), không nói họ soạn thư (mục 4.3) |
| Q6 | Phần thưởng A1 "tăng sát thương **toàn đội**" — người chơi không có đội | Thành +1 sát thương đòn chém của người chơi |

## 1. THÔNG SỐ CHƯƠNG

| Mục | Giá trị |
|---|---|
| Thư mục code | `frontend/static/js/levels/le-hoan/` |
| Id chương / key tiến trình | `9` / `lh` (khoá `suta.lh.progress`) |
| Level id | `901`, `902`, `903` (migration `015_le_hoan.sql`) |
| URL | `/gameplay/levels/le-hoan`, `…/2`, `…/3` |
| Template | `templates/gameplay/levels/le-hoan.html` kế thừa `gameplay/base.html` |
| Asset | `assets/images/le-hoan/sprites-32bit/manifest_lh.json`, `maps-32bit/maps_lh.json` |
| Câu hỏi | `assets/question/le-hoan-question.json` → `python tools/make_question_data.py le-hoan`; thêm vào `QUIZ_BANKS` trong `quiz.js` |
| Thư viện | `library_heroes.json` đã có mục `le-hoan`; không đụng |
| Trang chủ | thẻ "Năm 980" trong `timeline.html` (+ thẻ chọn tướng) đang khoá → `data-unlock-after="8"`, `data-hero="Lê Hoàn"`, `data-route`, câu khoá "Qua chương Đinh Bộ Lĩnh". Mốc năm giữ **980** |
| Tiến trình | Số bao lương thảo màn 2 ghi vào cột `stakes` (M3) |

## 2. LỘ TRÌNH

| Mã | Nội dung | Phụ thuộc |
|---|---|---|
| **LH-00** | **Xong 30/11**: task card này + RESEARCH, đã duyệt hết | — |
| LH-SKELETON | **Xong 30/11** ([task card](SUTA_LH_TASK_SKELETON_01.md), [report](REPORT_LH-SKELETON.md)). Thư mục chương, template, route `pages.py`, migration `015` (skill `/add-migration`), `VALID_*` trong `api.py`, `game_service.py` (`CHAPTER_LH_LEVELS`), thẻ trang chủ, JSON câu hỏi + script, `QUIZ_BANKS`, rule `.claude/rules/le-hoan-gameplay.md` (+ bảng rule `CLAUDE.md`, `history-content.md`, `paths` các rule liên quan), test | LH-00 |
| LH-ENGINE ([task card](SUTA_LH_TASK_ENGINE_01.md), [report](REPORT_LH-ENGINE.md) — xong 30/11/2026) | E1–E2 (mục 3.5) + `?layout=engine` màn 1 | SKELETON |
| LH-L1 + `LH_ART_01` ([task card](SUTA_LH_TASK_L1_01.md), [report](REPORT_LH-L1.md) — xong 30/11/2026, người dùng chơi thử ổn 09/12) | Màn 1 | SKELETON, ENGINE |
| LH-L2 + `LH_ART_02` ([task card](SUTA_LH_TASK_L2_01.md), [report](REPORT_LH-L2.md) — code xong 09/12/2026, chờ người dùng chơi thử) | Màn 2 | L1, mục 4 đã duyệt |
| LH-L3 + `LH_ART_03` ([task card](SUTA_LH_TASK_L3_01.md) — duyệt 10/12/2026; [report](REPORT_LH-L3.md) — xong) | Màn 3 (cắm cọc, đoàn thuyền, Hầu Nhân Bảo) | L2 |
| Nhạc | [Prompt Gemini](archive/GEMINI_PROMPT_LH_MUSIC.md) `audio/le-hoan/level1–3.mp3` — **xong** 16/12/2026 | — |

Mỗi giai đoạn: kế hoạch → duyệt → code → `pytest tests` + `/verify-ui` → `/task-report`. Đổi engine thì chơi lại các màn 8 chương trước và các layout thử.

---

## 3. THIẾT KẾ MÀN (DESIGN_BASELINE, số cụ thể chốt ở task card từng màn)

### 3.1 Màn 1 "Thập đạo tướng quân", 12 chunk (965–971)
Vùng cảnh: rừng Thanh Hóa (1–4) → núi đá vôi Hoa Lư (5–8) → châu thổ có tàn quân sứ quân (9–12). Lê Hoàn trẻ dẫn màn. 5 Quyển Sách Tinh Hoa, 4 bia câu hỏi.

| Chướng ngại | Cơ chế | Mới/có |
|---|---|---|
| Sói rừng Thanh Hóa | Lao tới nhanh, vồ; lướt để né | `pounce`/`rusher` có |
| Gió chướng | Đẩy chậm và đẩy lệch cú nhảy | `gust` có (kiểm E2) |
| Cung thủ nỏ sứ quân (M4) | Bắn chéo từ vách đá vôi | `thrower aim` có |
| Đá lăn sườn núi | Lăn từ dốc xuống | `roller` có |
| Tàn quân sứ quân (giáo ngắn) | Rình ở châu thổ, đuổi khi thấy | `guard` có (chép `EN_DBL_SQ_SPEARMAN` cùng ID nếu hợp) |
| **Thăng chức** (mới, quyết định 5) | Qua hết mỗi vùng: bảng "Thăng chức" + huy hiệu nhỏ trên HUD (3 bậc, mục 5.1). Chỉ là thoại + icon, không đổi sức mạnh | code chương |

Có nghỉ chân chunk 7. Về đích: Lê Hoàn nhận chức Thập đạo tướng quân.

### 3.2 Màn 2 "Chiêu mộ hiền tài", 10 chunk (979–980)
Vùng cảnh: kinh đô Hoa Lư (1–3) → cửa biển Thần Phù (4–7) → đường lên biên ải Lạng Sơn (8–10). Rải 10 sách. 3 NPC khoá 3 / 6 / 10 sách; mỗi NPC 2 lính vây + 1 bia.

| Chướng ngại | Cơ chế | Mới/có |
|---|---|---|
| Thủy triều cửa sông | Bãi ngập theo nhịp; đứng trên đầu các cọc gỗ (bục) để khỏi bị cuốn | `tide` + bục có |
| Lính thủy Chiêm (quân sót lại sau bão 979) | Lặn dưới nước, nổi lên phóng lao móc kéo người chơi về phía mình | `lurker` có + **E1 đạn kéo** |
| Thám báo nhà Tống | Chỉ thấy phía trước; thấy người chơi đủ lâu thì thả bồ câu gọi 1 lính | `vision` + `callHelp` có (vẽ tín hiệu thành bồ câu) |
| Đá lở ải Chi Lăng | Tự rơi khi đi qua hẻm hẹp | `snare` có |
| Gió chướng | Như màn 1 | có |
| **Lương thảo** (mới, quyết định 5) | 6 bao gạo rải đường (vật phẩm phụ, không bắt buộc). Số bao nhặt được mang sang màn 3 | `CHAPTER.extraItems` có |

### 3.3 Câu hỏi: chia pool (số theo STT trong RESEARCH mục 5)

| Pool | Câu |
|---|---|
| `NPC_QUESTION_POOLS.phamCuLuong` (lên ngôi, chống Tống) | 3, 4, 5, 6, 38 |
| `NPC_QUESTION_POOLS.duongVanNga` (hậu phương, nghề nông) | 16, 17, 18, 23, 26 |
| `NPC_QUESTION_POOLS.khuongViet` (ngoại giao, đạo Phật) | 19, 20, 21, 22, 43 |
| `LEVEL1_QUESTION_POOL` (rút 4 câu/lượt) | 35 câu còn lại |

### 3.4 Màn 3 "Phá Tống" — Bạch Đằng rồi Chi Lăng
Ô boss HUD qua `hooks.updateHud`. Chưa có kỹ năng (vào bằng URL) vẫn qua được.
- **GĐ 0 — Cắm cọc** (quyết định 5, Q1): bãi cửa sông lúc nước ròng. Vác cọc từ đống, cắm vào 6 mốc trước khi triều lên (đồng hồ triều chương 7). Tối thiểu 3 cọc mới sang GĐ 1; chưa đủ mà triều lên thì triều rút lại cho cắm tiếp.
- **GĐ 1 — Bạch Đằng**: triều lên, người chơi lái thuyền nhỏ (`boat`) né tên lửa từ đoàn chiến thuyền Tống. Thuyền Tống đuổi theo người chơi; dụ thuyền đi qua mốc đã cắm cọc thì thuyền mắc cọc, hư. Hư đủ 3 thuyền → chuyển cảnh (Q2). Càng nhiều cọc càng dễ dụ.
- **GĐ 2 — Chi Lăng, trá hàng**: Hầu Nhân Bảo cưỡi ngựa, vung đại đao chém ra sóng xung kích. Đánh trực diện bị gạt đòn. Người chơi phải lùi về phía hẻm núi để nhử Bảo đuổi theo vào giữa hẻm.
- **GĐ 3 — Phục kích**: Bảo vào giữa hẻm thì mưa tên từ hai vách (tự kích; số chốt ở LH-L3) → ngựa hoảng, Bảo ngã xuống đất, rơi đao, choáng → **Liên hoàn đao**: chém liên tiếp trong lúc Bảo choáng thì mỗi nhát sau mạnh hơn. Bảo đứng dậy thì lặp nhử → mưa tên. Hết máu → Bảo ngã hẳn → cutscene (5.2) → cờ Đại Cồ Việt → panel kết chương (5.3).
- **Lương thảo**: mỗi bao mang từ màn 2 = 1 bình máu rơi thêm trong trận (vào bằng URL tính 0).

Phần thưởng màn 2 (chỉ tác dụng màn 3; tên theo A1; số là DESIGN_BASELINE):

| Id đề xuất | Tên | Loại | Từ NPC |
|---|---|---|---|
| `BUFF_LH_CHI_KHI` | Gia Tăng Chí Khí (A1: "tăng sát thương toàn đội" — Q6) | bị động: đòn chém +1 sát thương | Phạm Cự Lượng |
| `BUFF_LH_LUONG_THAO` | Lương Thảo Dồi Dào (A1: "tự động hồi máu liên tục") | bị động: hồi 1 máu mỗi 20 s khi thiếu máu | Dương Vân Nga |
| `SK_LH_TAM_LY` | Đánh Đòn Tâm Lý (A1: "làm kẻ địch đứng im trong 3 giây") | K: mọi địch trên màn đứng im 3 s (thuyền Tống dừng, ngựa Bảo khựng); hồi 16 s | Khuông Việt & Pháp Thuận |

### 3.5 LH-ENGINE: cơ chế mới (dùng chung)

| Mã | Nội dung | Dựa trên |
|---|---|---|
| E1 | **Đạn kéo**: đạn có `pull { dist, time }` trúng người chơi thì −máu và kéo người chơi về phía người ném `dist` px (không qua hố); `lurker` có tuỳ chọn ném đạn khi `exposed` thay vì chồm | `hitPlayer`, `lurker`, thrower |
| E2 | **Gió đẩy lúc nhảy**: kiểm `gust` có cộng `windVx` khi người chơi trên không; thiếu thì thêm cờ `air` | `gust` |

Thăng chức, lương thảo → bình máu, thuyền Tống mắc cọc, nhử Bảo, mưa tên, liên hoàn đao là **code chương** (`js/levels/le-hoan/`). Ngựa của Bảo là code chương như chương 8 (chép cách làm, không import). Layout thử `?layout=engine` màn 1 chạy đủ E1–E2.

---

## 4. NỘI DUNG MÀN 2 — ĐÃ DUYỆT 30/11/2026

Quy ước: ✅ đáp án đúng. Câu **in nghiêng** lấy nguyên văn Excel ô A1; còn lại Claude soạn nháp. Lời nói với Lê Hoàn. Câu chữ đã cố viết dễ hiểu cho trẻ nhưng vẫn giữ giọng thời xưa.

### 4.1 Phạm Cự Lượng (Đại tướng quân)

**Thoại**
1. Phạm Cự Lượng: "Thập đạo tướng quân, quân Tống sắp tràn sang rồi!"
2. Phạm Cự Lượng: *"Nhà Đinh rối ren, vua còn quá nhỏ. Thập vạn đại quân Tống đang áp sát biên giới. Ta phận làm tôi, nay binh sĩ cất tiếng oán thán muốn suy tôn ngài làm chủ, ngài chọn trung với họ Đinh hay cứu muôn dân?"*

**Câu hỏi:** Lê Hoàn nên làm gì?
- ✅ *Đặt vận nước lên trên rào cản quân thần. Khoác áo long bào, chính danh lên ngôi Hoàng đế để quy tụ nhân tâm, thống nhất chỉ huy chống giặc.*
- ❌ "Lui về quê, mặc triều đình tự lo."
- ❌ "Chờ vua Đinh Toàn lớn lên rồi mới đánh giặc."

**Gợi ý khi sai:** Giặc sắp đến, quân cần một người chỉ huy.

**Vì sao đúng:** *Sự dứt khoát lên ngôi của Lê Hoàn là bước ngoặt cứu vãn Đại Cồ Việt khỏi họa mất nước.* Năm 980, Thái hậu Dương Vân Nga khoác áo long bào cho ông trước ba quân.

**Phần thưởng:** Gia Tăng Chí Khí. Trong trận đánh, mỗi nhát chém mạnh hơn.

### 4.2 Thái hậu Dương Vân Nga (viết lại cho trước 981 — quyết định 2)

**Thoại**
1. Dương Vân Nga: "Đánh giặc phải có đủ người, đủ lương."
2. Dương Vân Nga: "Ngài cần huy động lượng lớn đinh tráng và lương thảo từ các vùng châu thổ trù phú. Làm sao để dân chúng *tại Đằng Châu, Khoái Châu (Hưng Yên) hay Bố Hải Khẩu (Thái Bình)* tự nguyện đóng góp sức người sức của?" (bỏ chữ "Khi cất quân ra Bắc đánh Tống" ở đầu; giữ phần còn lại của A1. Địa danh trong ngoặc theo A1 — Thái Bình nay thuộc Hưng Yên, team chọn giữ hay đổi)

**Câu hỏi:** Lê Hoàn đáp thế nào?
- ✅ Thương dân, không bắt dân đóng góp quá sức. Vua lo cho dân no ấm thì dân ắt dốc lòng dốc sức vì nước. (A1 gốc có vế "đích thân xuống ruộng cày (Tịch điền)" — bỏ vì Tịch điền là năm 987)
- ❌ "Sai lính đến từng nhà lấy hết thóc gạo."
- ❌ "Không cần lương thảo, đánh nhanh là thắng."

**Gợi ý khi sai:** Dân có thương vua thì mới góp sức.

**Vì sao đúng:** *Sự đồng lòng của hậu phương vững chắc ở vùng đồng bằng châu thổ sông Hồng đã nuôi sống đại quân.*

**Phần thưởng:** Lương Thảo Dồi Dào. Trong trận đánh, máu tự hồi dần.

### 4.3 Thiền sư Khuông Việt & Pháp Thuận (viết lại cho năm 980 — quyết định 2, Q5)

**Thoại**
1. Khuông Việt: "Vua Tống vừa gửi thư sang, lời lẽ rất ngạo mạn."
2. Pháp Thuận: "Chúng đòi ta khuất phục. Ta nên quỳ lạy, hay đánh ngay khi quân chưa sẵn sàng?"

**Câu hỏi:** Lê Hoàn nên làm gì?
- ✅ Không quỳ lạy, cũng chưa vội đánh. Gửi thư lời lẽ mềm mỏng để kéo dài thời gian, trong lúc gấp rút luyện quân, bày binh bố trận. (theo ý A1 "*mềm nắn rắn buông*")
- ❌ "Quỳ lạy xin hàng cho yên chuyện."
- ❌ "Đem hết quân đánh sang đất Tống ngay."

**Gợi ý khi sai:** Có lúc phải mềm mỏng để có thời gian chuẩn bị.

**Vì sao đúng:** Năm 980, Lê Hoàn gửi thư sang Tống để hoãn binh, có thêm thời gian chuẩn bị. Nhà Tống không nghe, nhưng quân ta đã sẵn sàng đón đánh.

**Phần thưởng:** Đánh Đòn Tâm Lý. Trong trận đánh, bấm K để giặc đứng im 3 giây.

---

## 5. CÂU CHỮ KHÁC — ĐÃ DUYỆT 30/11/2026

### 5.1 Tên màn + thông báo + thoại dẫn
- Màn 1: "Màn 1: Thập đạo tướng quân — Cậu bé Lê Hoàn mồ côi cha mẹ, được một vị quan họ Lê nhận nuôi. Lớn lên, chàng theo Đinh Liễn đi dẹp loạn. Hãy cùng chàng thu đủ 5 Quyển Sách Tinh Hoa."
- Màn 2: "Màn 2: Chiêu mộ hiền tài"
- Màn 3: "Màn 3: Phá Tống"
- Lê Hoàn dẫn màn 1: "Ta là Lê Hoàn, theo Nam Việt Vương Đinh Liễn đi dẹp loạn sứ quân." / "Rừng nhiều sói dữ, gió lại thổi ngược. Theo sát ta!"
- Thăng chức (3 bảng, Q3):
  1. "Thăng chức: Thuộc tướng của Đinh Liễn — Lê Hoàn theo Đinh Liễn lập được nhiều công."
  2. "Thăng chức: Chỉ huy 1.000 quân — Lê Hoàn tài giỏi, được giao cai quản một nghìn quân."
  3. "Thăng chức: Thập đạo tướng quân — Năm 971, Lê Hoàn được giao chỉ huy cả mười đạo quân."
- Bồ câu thám báo (màn 2): "Thám báo Tống thả bồ câu gọi quân!"
- Lương thảo (màn 2, nhặt bao đầu tiên): "Lương thảo cho đại quân! Mang càng nhiều, trận đánh càng có sức."
- Cắm cọc (màn 3, đầu GĐ 0): "Nước đang ròng. Mau cắm cọc chặn cửa sông trước khi thủy triều lên!"

### 5.2 Cutscene màn 3 (Q1, Q2, quyết định 3)
1. Sau GĐ 1: "Thủy quân Tống bị chặn ở cửa sông, không tiến sâu được."
2. Kết trận: "Ở Chi Lăng, quân ta giả thua, dụ Hầu Nhân Bảo vào trận mai phục. Hầu Nhân Bảo tử trận, quân Tống tan vỡ."
3. "Năm 981, Lê Hoàn đánh tan quân Tống, giữ vững nền độc lập của Đại Cồ Việt."

### 5.3 Panel kết chương
- Tiêu đề: "Hoàn thành chương Lê Hoàn"
- Dòng 1: `Bạn đã cùng Lê Hoàn đánh tan quân Tống và đạt ${score} điểm.`
- Dòng 2: "Năm 982, vua Lê Hoàn đánh Chiêm Thành. Năm 987, vua xuống ruộng cày trong lễ Tịch điền, còn sư Pháp Thuận làm thơ đón sứ Tống."

## 6. ASSET (chốt ID bằng `/codex-prompt` từng đợt, không tạo ID gần giống ID đã có)

**Chép cùng ID, không vẽ mới (kiểm hợp bối cảnh ở `/codex-prompt`):** `EN_DBL_SQ_SPEARMAN`, `EN_DBL_SQ_ARCHER` (quân sứ quân), `OB_BOULDER`, `PJ_CROSSBOW_BOLT`, `PJ_FIRE_ARROW`, `ITEM_LND_HEAL`, `FX_BT_STUN`, đống/mốc cọc và thuyền chương 7, `NPC_DINH_BO_LINH` nếu cần cảnh Đinh Liễn theo cha. Map mượn: trời, tile, sách, bia, nước `PROP_LND_RIVER_WATER`, nền núi đá vôi Hoa Lư chương 8.

| Đợt | Nội dung |
|---|---|
| `LH_ART_01` | Lê Hoàn trẻ (NPC) + chân dung; sói rừng; 3 huy hiệu thăng chức (icon HUD); FX gió chướng (nếu vệt gió code chưa đẹp); nền rừng Thanh Hóa, châu thổ có trại sứ quân |
| `LH_ART_02` | Phạm Cự Lượng, Dương Vân Nga, Khuông Việt, Pháp Thuận + 4 chân dung; thám báo Tống + bồ câu; lính thủy Chiêm (lặn / nổi / phóng) + lao móc; cọc gỗ đứng; bao gạo; đá lở; nền cung điện Hoa Lư, cửa biển Thần Phù, núi biên ải Lạng Sơn; icon 3 phần thưởng |
| `LH_ART_03` | Chiến thuyền Tống (chạy / bắn / mắc cọc / chìm); `BOSS_HAU_NHAN_BAO` cưỡi ngựa (phi / chém sóng / gạt đòn / ngã) + đánh bộ khi ngã (choáng / đứng dậy / ngã hẳn) + chân dung; sóng xung kích; mưa tên; cờ Đại Cồ Việt; Lê Hoàn làm vua (cutscene) + chân dung; nền cửa sông Bạch Đằng, hẻm núi Chi Lăng |

## 7. VIỆC CHỜ DUYỆT (xong hết 30/11/2026)

- [x] Chốt Q1–Q6 (mục 0).
- [x] Duyệt mặc định M1–M5.
- [x] Duyệt 50 câu mới ([RESEARCH](RESEARCH_LH_QUESTIONS.md) mục 4–6: giữ ý 40 câu viết lại, thay 10); team xác nhận mục 6 của RESEARCH.
- [x] Duyệt chia pool 3.3.
- [x] Duyệt mục 4 (thoại NPC), mục 5 (tên màn, thoại dẫn, thăng chức, cutscene, panel).
- [x] Duyệt tên + số 3 phần thưởng (3.4).
- [x] Duyệt thưởng/thành tựu mục 8.

## 8. THƯỞNG VÀNG / THÀNH TỰU CHƯƠNG 9 — ĐÃ DUYỆT 30/11/2026 (`DESIGN_BASELINE`)

Chương sau thưởng cao hơn chương trước ~20%; cùng khuôn thành tựu; chỉ dùng dữ liệu server đã có.

| Màn | Chương 8 (đối chiếu) | Chương 9 đề xuất |
|---|---|---|
| 1 | 360 vàng | **432 vàng** |
| 2 | 538 vàng | **646 vàng** |
| 3 | 718 vàng + 23 KC | **862 vàng + 28 KC** |
| Tổng | 1616 vàng + 23 KC | **1940 vàng + 28 KC** |

| Code | Tên | Điều kiện | Thưởng |
|---|---|---|---|
| `LH_CLEAR_1` | Thập đạo tướng quân | Hoàn thành màn 1 chương Lê Hoàn | 215 vàng |
| `LH_CLEAR_2` | Hiền tài quy tụ (LH-SKELETON Q1, tránh trùng `DBL_CLEAR_2`) | Hoàn thành màn 2 chương Lê Hoàn | 215 vàng |
| `LH_CHAPTER` | Phá Tống | Hoàn thành chương Lê Hoàn | 35 KC |
| `LH_SPEED` | Thần tốc phá Tống | Tổng thời gian tốt nhất 3 màn dưới 15 phút | 17 KC |

`TT_FLAWLESS` và `TT_SCHOLAR` giữ chung mọi chương. Số bao lương thảo chỉ là lợi thế trong trận, không có thành tựu.

## 9. GATE LH-00
1. Các mục ở mục 7 đã duyệt hết (30/11/2026): **gate đạt**.
2. Nội dung mục 4–5 + bộ câu hỏi là **Source of Truth**, chép nguyên văn vào dữ liệu chương ở LH-SKELETON / LH-L2 / LH-L3.
