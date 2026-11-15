# SỬ TA — CHƯƠNG 8: ĐINH BỘ LĨNH (DẸP LOẠN 12 SỨ QUÂN, 968)
# TASK CARD TỔNG: KẾ HOẠCH CHƯƠNG + NỘI DUNG ĐÃ DUYỆT

TASK_ID: DBL-00 • Version 1.0 • 14/11/2026
Nguồn: Excel của team `DATA các nhân vật.xlsx`, sheet "8 Đinh Bộ Lĩnh" (ô A1: bối cảnh + thiết kế; 50 câu tham khảo). Tra cứu: [RESEARCH_DBL_QUESTIONS.md](RESEARCH_DBL_QUESTIONS.md).
Mẫu tham chiếu: chương Ngô Quyền ([SUTA_NQ_TASK_00.md](SUTA_NQ_TASK_00.md), `js/levels/ngo-quyen/`).

> Task card này **chỉ là tài liệu**. Mỗi giai đoạn code ở mục 2 có task card riêng, duyệt trước khi làm.
> **ĐÃ DUYỆT toàn bộ 14/11/2026** (người dùng): mục 0, 3.3, 3.4, 4, 5, 8 và đối chiếu 50 câu. Duyệt xong nên mục 4–5 + bộ câu hỏi là Source of Truth, chép nguyên văn vào `dialogue-data.js` / `config.js` (rule `history-content.md`).

---

## 0. QUYẾT ĐỊNH

### Đã chốt (14/11/2026, người dùng)

| # | Quyết định |
|---|---|
| 1 | Người chơi là **nghĩa sĩ nam/nữ** (`PLAYER_MALE`/`PLAYER_FEMALE`), vai bạn cờ lau. Đinh Bộ Lĩnh là NPC dẫn màn 1 (lúc nhỏ) và nhân vật cutscene màn 3 (lúc trưởng thành) |
| 2 | Slug `dinh-bo-linh`, khớp mục thư viện và avatar `dinh_bo_linh.webp` đã có |
| 3 | Trẻ chăn trâu **không chém được**: đỡ bùn bằng khiên lá đủ 3 lần thì trẻ chịu phục, giơ cờ lau đi theo |
| 4 | Cuối màn 1 là **cảnh rượt đuổi**: người chú đem quân đuổi, màn tự cuộn tới cầu Đàm Gia Nương Loan, rồng vàng hiện lên che chở (dòng chú "Tương truyền"). Không đánh người chú |
| 5 | Màn 2 có cơ chế **cắm cờ lau chiếm đồn**, dùng lại cơ chế vác + cắm cọc của chương 7. Số đồn chiếm được giúp ích trong trận boss |

### Mặc định — ĐÃ DUYỆT 14/11/2026 (người dùng)

| # | Nội dung |
|---|---|
| M1 | Đồ hoạ 32-bit hi-bit (Excel ghi "8-bit" là thiết kế cũ). Không import file của chương khác; sprite dùng lại thì chép cùng ID |
| M2 | Câu hỏi theo quy trình chương 7: giữ câu đúng, chỉ sửa/thay câu sai hoặc không có nguồn, đủ 50 câu ([RESEARCH](RESEARCH_DBL_QUESTIONS.md) mục 4–6) |
| M3 | Quân ở màn 1 là **quân sách Bông của người chú** (RESEARCH H4), không phải quân sứ quân; quân sứ quân xuất hiện từ màn 2 |
| M4 | Cảnh mở đầu rượt đuổi theo Toàn thư: người chú đem quân sách Bông đánh, ông thua chạy qua cầu, cầu gãy, rồng vàng hiện lên. Không dùng chuyện mổ lợn của chú (RESEARCH H5) |
| M5 | Boss dùng **"nỏ bắn loạt"**, không gọi "nỏ liên châu" (RESEARCH H2) |

### Đã chốt 14/11/2026 (phát hiện khi tra cứu, RESEARCH mục 2)

| # | Vấn đề | Đề xuất của Claude |
|---|---|---|
| Q1 | **Đỗ Cảnh Thạc không xin hàng** trong nguồn nào đã tra. Thần phả chép thành mất sau hơn một năm vây, ông bỏ chạy, trúng tên chết (967) | **ĐÃ CHỐT 14/11/2026 (người dùng): phương án (a)** — hết máu thì Thạc khuỵu xuống rồi rút chạy; cutscene viết trung tính "Thành Đỗ Động thất thủ, sứ quân Đỗ Cảnh Thạc bị dẹp yên". (b) Theo thần phả: thêm câu "Tương truyền, Đỗ Cảnh Thạc bỏ thành chạy, trúng tên mà mất". (c) Giữ "xin hàng" như A1 (không có nguồn) |
| Q2 | **Vạn Thắng Vương có hai mốc**: Toàn thư đặt từ thuở trẻ (sau khi thắng người chú), Cương mục ghi năm 967 sau khi dẹp xong sứ quân | **ĐÃ CHỐT 14/11/2026 (người dùng):** theo Cương mục, cutscene 5.2 dòng 3. Cuối màn 1 không nhắc danh hiệu |
| Q3 | Đáp án NPC Phạm Bạch Hổ (A1) có vế "giữ nguyên quyền cai quản Đằng Châu cho ngài", không có nguồn; nguồn ghi ông được phong **Thân vệ Đại tướng quân** | **ĐÃ CHỐT 14/11/2026 (người dùng):** sửa vế đó thành "trọng dụng ngài làm đại tướng", phần còn lại giữ nguyên A1 (đã ghi sẵn ở 4.2) |

## 1. THÔNG SỐ CHƯƠNG

| Mục | Giá trị |
|---|---|
| Thư mục code | `frontend/static/js/levels/dinh-bo-linh/` |
| Id chương / key tiến trình | `8` / `dbl` (khoá `suta.dbl.progress`) |
| Level id | `801`, `802`, `803` (migration `014_dinh_bo_linh.sql`) |
| URL | `/gameplay/levels/dinh-bo-linh`, `…/2`, `…/3` |
| Template | `templates/gameplay/levels/dinh-bo-linh.html` kế thừa `gameplay/base.html` |
| Asset | `assets/images/dinh-bo-linh/sprites-32bit/manifest_dbl.json`, `maps-32bit/maps_dbl.json` |
| Câu hỏi | `assets/question/dinh-bo-linh-question.json` → `python tools/make_question_data.py dinh-bo-linh`; thêm vào `QUIZ_BANKS` trong `quiz.js` |
| Thư viện | `library_heroes.json` đã có mục `dinh-bo-linh`; không đụng |
| Trang chủ | thẻ "Năm 968" trong `timeline.html` (+ thẻ chọn tướng) đang khoá → `data-unlock-after="7"`, `data-hero="Đinh Bộ Lĩnh"`, `data-route`, câu khoá "Qua chương Ngô Quyền". Mốc năm giữ **968** |
| Tiến trình | Số đồn chiếm ở màn 2 ghi vào cột `stakes` có sẵn (migration 013), không thêm cột |

## 2. LỘ TRÌNH

| Mã | Nội dung | Phụ thuộc |
|---|---|---|
| **DBL-00** | **Xong 14/11**: task card này + RESEARCH, đã duyệt hết | — |
| DBL-SKELETON | **Xong 14/11** ([task card](SUTA_DBL_TASK_SKELETON_01.md), [report](REPORT_DBL-SKELETON.md)) Thư mục chương, template, route `pages.py`, migration `014`, `VALID_*` trong `api.py`, `game_service.py` (`CHAPTER_DBL_LEVELS`), thẻ trang chủ, JSON câu hỏi + script, `QUIZ_BANKS`, rule `.claude/rules/dinh-bo-linh-gameplay.md` (+ bảng rule `CLAUDE.md`), test | DBL-00 |
| DBL-ENGINE | **Xong 14/11** ([task card](SUTA_DBL_TASK_ENGINE_01.md), [report](REPORT_DBL-ENGINE.md)) E1–E7 + `?layout=engine` màn 1 | SKELETON |
| DBL-L1 + `DBL_ART_01` | **Xong 14/11** ([task card](SUTA_DBL_TASK_L1_01.md), [report](REPORT_DBL-L1.md)), người dùng chơi thử ổn. Màn 1 | SKELETON, ENGINE |
| DBL-L2 + `DBL_ART_02` | **Xong 15/11** ([task card](SUTA_DBL_TASK_L2_01.md), [report](REPORT_DBL-L2.md)), người dùng chơi thử ổn. Màn 2 | L1, mục 4 đã duyệt |
| DBL-L3 + `DBL_ART_03` | `DBL_ART_03` xong + đã chép 15/11; **xong 15/11**, người dùng chơi thử ổn ([task card](archive/SUTA_DBL_TASK_L3_01.md), [report](archive/REPORT_DBL-L3.md)) | L2 |
| Nhạc | Prompt Gemini `audio/dinh-bo-linh/level1–3.mp3` — **xong 15/11**, đã tích hợp ([GEMINI_PROMPT_DBL_MUSIC.md](archive/GEMINI_PROMPT_DBL_MUSIC.md)) | — |

Mỗi giai đoạn: kế hoạch → duyệt → code → `pytest tests` + `/verify-ui` → `/task-report`. Đổi engine thì chơi lại các màn 7 chương trước và các layout thử (`?layout=p2`, `?layout=skills`, `?layout=engine`, `?viewer=1`).

---

## 3. THIẾT KẾ MÀN (DESIGN_BASELINE, số cụ thể chốt ở task card từng màn)

### 3.1 Màn 1 "Cờ lau Hoa Lư", 12 chunk
Vùng cảnh: bãi chăn trâu ven làng (1–3) → núi đá vôi và hang Hoa Lư (4–8) → đồi có trạm canh sách Bông (9–11) → rượt đuổi tới cầu (12). Đinh Bộ Lĩnh lúc nhỏ dẫn màn. 5 Quyển Sách Tinh Hoa, 4 bia câu hỏi.

| Chướng ngại | Cơ chế | Mới/có |
|---|---|---|
| Trâu mộng nổi điên | Nhảy lên lưng, trụ đủ N giây trong lúc trâu hất thì thuần phục, cưỡi một đoạn | E2 + mount có (chương 6) |
| Trẻ chăn trâu làng bên | Ném bùn vòng cung; đỡ bằng khiên lá đủ 3 lần thì trẻ chịu phục, giơ cờ lau đi theo. Không chém được | E1 |
| Rắn độc hang đá | Ẩn trong hang, lao ra bất ngờ | `lurker` có (kiểm đặt được trên đất) |
| Dòng nước xiết | Nhảy qua các thân cây trôi trên khe sông | E4 |
| Đá lăn sườn núi | Lăn từ trên dốc xuống | `roller` có |
| Heo rừng Hoa Lư | Húc thẳng, lướt để né | `rusher`/`pounce` có |
| Lính tuần sách Bông | Chỉ thấy phía trước mặt; núp bụi lau để lẻn qua, đánh úp từ sau lưng | E3 + `covers`, `ambush` có |
| Cung thủ trên đài canh | Bắn chéo | `thrower aim` có |
| **Rượt đuổi** (chunk 12) | Người chú dẫn quân đuổi; màn tự cuộn; bị bắt −1 máu và bị đẩy lên trước; tới cầu thì cầu gãy, rồng vàng hiện → về đích | E5 |

### 3.2 Màn 2 "Chiêu mộ hiền tài", 10 chunk cố định
Vùng cảnh: Bố Hải Khẩu (1–3) → châu thổ Đằng Châu (4–7) → doanh trại Hoa Lư (8–10). Rải 10 sách. 3 NPC khoá 3 / 6 / 10 sách; mỗi NPC 2 lính vây + 1 bia.

| Chướng ngại | Cơ chế | Mới/có |
|---|---|---|
| Đồn của sứ quân đối địch (5 đồn) | Hạ quân giữ đồn, nhặt cờ lau, vác tới mốc rồi bấm Đánh để cắm; cần tối thiểu 3/5 mới về đích | E5 cắm cọc NQ-ENGINE (đổi chữ + sprite) |
| Sông châu thổ | Thân cây trôi, thuyền | E4, `boat` có |
| Lính tuần, cung thủ đài, heo rừng | Như màn 1 | có |

### 3.3 Câu hỏi: chia pool (ĐÃ DUYỆT 14/11/2026; số theo STT, sau khi sửa/thay theo RESEARCH mục 5–6)

| Pool | Câu |
|---|---|
| `NPC_QUESTION_POOLS.tranLam` (loạn sứ quân, Bố Hải Khẩu) | 8, 9, 10, 15, 44 |
| `NPC_QUESTION_POOLS.phamBachHo` (chiêu hàng, dẹp sứ quân) | 11, 12, 13, 14, 39 |
| `NPC_QUESTION_POOLS.dinhDienNguyenBac` (bạn cờ lau, triều Đinh) | 5, 24, 25, 26, 46 |
| `LEVEL1_QUESTION_POOL` (rút 4 câu/lượt) | 35 câu còn lại |

### 3.4 Màn 3 "Phá thành Đỗ Động", đấu trường lúc chạng vạng
Tường thành Đỗ Động, hào nước, hố chông. Ô boss HUD qua `hooks.updateHud`.
- **GĐ 1:** Đỗ Cảnh Thạc trên đài cao bắn **nỏ bắn loạt** (quạt tên); lính khiên giáo canh giữ (gạt đòn trực diện); hố chông `'^'` + hào nước. Nhặt thùng đuốc (`carry`), ném vào 2–3 kho lương. Mỗi đồn chiếm ở màn 2 trên mức tối thiểu bớt 1 lính khiên giáo (vào màn bằng URL thì tính mức tối thiểu).
- **GĐ 2:** kho lương cháy, lính tản đi chữa cháy; boss cưỡi ngựa xông ngang màn, quay đầu ở mép. K "Thần Tướng Đằng Châu": viện binh dựng khiên hai bên, ngựa vấp. **Không có kỹ năng:** dụ ngựa lao qua hố chông cũng vấp.
- **GĐ 3:** Thạc xuống ngựa, chém đại đao diện rộng phía trước, gạt mọi đòn trực diện. Lướt xuyên qua để ra sau lưng, đánh úp ×2. Hết máu → khuỵu xuống, rút chạy (Q1) → cutscene (5.2) → panel kết chương (5.3).
- Chưa có kỹ năng (vào bằng `?layout`) vẫn qua được.

Phần thưởng màn 2 (chỉ tác dụng màn 3; tên theo A1; ĐÃ DUYỆT 14/11/2026, số là DESIGN_BASELINE):

| Id đề xuất | Tên | Loại | Từ NPC |
|---|---|---|---|
| `BUFF_DBL_BO_HAI` | Binh Lực Bố Hải (A1: "tăng tối đa lượng máu và sát thương đòn đánh") | bị động: +1 máu tối đa (`state.maxHealth`), đòn chém +1 sát thương | Trần Lãm |
| `SK_DBL_DANG_CHAU` | Thần Tướng Đằng Châu (A1: "gọi viện binh đánh chặn từ hai bên sườn") | K: 2 viện binh dựng khiên hai bên người chơi 5 s; lính chạm khiên bị khựng; GĐ 2 làm ngựa vấp; hồi 16 s | Phạm Bạch Hổ |
| `SK_DBL_CO_LAU` | Kỵ Binh Cờ Lau (A1: "tăng tốc độ di chuyển và tỷ lệ né tránh") | L: trong 4 s chạy ×1,4 và né 50% đòn; hồi 15 s | Đinh Điền & Nguyễn Bặc |

### 3.5 DBL-ENGINE: cơ chế mới (dùng chung)

| Mã | Nội dung | Dựa trên |
|---|---|---|
| E1 | **Khiên lá**: vật phẩm `shield` → `p.shield`; đứng đất, không đánh/lướt, quay mặt về phía đạn thì tự đỡ (hiệu ứng + tiếng). Thrower có `convert: { blocks }`: đỡ đủ thì `hooks.onConvert` (trẻ chịu phục, hết ném, không chặn đường) | `blockHurt`, thrower |
| E2 | **Thuần phục bằng cưỡi**: `tameable.by = 'mount'`; đứng trên bục `ride` của con vật đủ `time` giây trong lúc nó hất (rung bục) thì thu phục và cưỡi như chương 6 | PH-ENGINE mount, bục `ride` |
| E3 | **Tầm nhìn một phía**: `rules.vision = { front, back }` cho `guard`; chỉ `alerted` khi người chơi ở phía trước mặt trong tầm | `aggroRange`, `playerHidden` |
| E4 | **Thân cây trôi**: hazard kind `log` nổi trong khe sông (`floatY`), trôi theo dòng `speed`, hết khúc nước thì quay về đầu; có bục `ride` | `boat`, `drift` |
| E5 | **Rượt đuổi**: `LEVEL.chase = { from, to, speed, catchGap }`: kẻ đuổi chạy sau người chơi, camera không lùi và tự cuộn tối thiểu `speed`; bị bắt −1 máu + đẩy lên trước; qua `to` thì `hooks.onChaseEnd` | camera, `level-flow` |
| E6 | **Lướt xuyên địch**: enemy cờ `dashThrough` cho người chơi lướt xuyên thân (miễn chạm thân lúc lướt) | `ambush`, lướt |

Cắm cờ dùng thẳng cơ chế cắm cọc (NQ-ENGINE E5): chữ lấy từ `CHAPTER.text`, sprite đống cờ + mốc cắm do chương khai báo; DBL-ENGINE kiểm engine không ghi cứng chữ "cọc". Ngựa boss là code chương (`boss.js`). Layout thử `?layout=engine` màn 1 chương 8 chạy đủ E1–E6.

---

## 4. NỘI DUNG MÀN 2 — ĐÃ DUYỆT 14/11/2026 (người dùng duyệt nguyên văn)

Quy ước: ✅ đáp án đúng. Câu **in nghiêng** lấy nguyên văn Excel ô A1; còn lại Claude soạn nháp. Thoại nói với Đinh Bộ Lĩnh.

### 4.1 Trần Lãm (sứ quân Bố Hải Khẩu)

**Thoại**
1. Trần Lãm: "Bộ Lĩnh, ngươi cùng con trai từ Hoa Lư đến nương nhờ ta. Ta có điều muốn hỏi."
2. Trần Lãm: *"Vùng Bố Hải Khẩu (Thái Bình) ta binh hùng tướng mạnh, lương thảo dồi dào nhưng thiếu người thống lĩnh tài ba. Nếu ta trao binh quyền cho ngươi, ngươi sẽ dùng nó để làm gì?"*

**Câu hỏi:** Đinh Bộ Lĩnh trả lời thế nào?
- ✅ *Lấy Bố Hải Khẩu làm căn cứ vững chắc, dùng đức thu phục lòng người, dùng kỷ luật nghiêm minh để rèn quân, từ đó làm bàn đạp vươn ra dẹp loạn các sứ quân khác, thu non sông về một mối.*
- ❌ "Đem quân về Hoa Lư giữ lấy quê nhà, mặc các sứ quân tranh nhau."
- ❌ "Chia binh lực cho các tướng, mỗi người tự giữ một vùng."

**Gợi ý khi sai:** Binh lực là để dẹp loạn, không phải để giữ riêng một góc.

**Vì sao đúng:** *Đinh Bộ Lĩnh đã nhận Trần Lãm làm cha nuôi, kế thừa binh lực Thái Bình để tạo bước ngoặt lớn trong sự nghiệp.*

**Phần thưởng:** Binh Lực Bố Hải. Trong trận đánh, thêm máu và đánh mạnh hơn.

### 4.2 Phạm Bạch Hổ (sứ quân Đằng Châu)

**Thoại**
1. Phạm Bạch Hổ: "Ta là Phạm Phòng Át, giữ đất Đằng Châu."
2. Phạm Bạch Hổ: *"Thành Đằng Châu (Hưng Yên) ta phòng thủ kiên cố, quân ta tinh nhuệ đã quen vùng châu thổ. Cớ sao ta phải quy thuận một kẻ xuất thân cờ lau như ngươi thay vì quyết chiến?"*

**Câu hỏi:** Đinh Bộ Lĩnh đáp ra sao?
- ✅ *Thiên hạ lầm than vì nạn cát cứ. Nếu quy thuận,* ta sẽ trọng dụng ngài làm đại tướng, *cùng nhau kết minh bảo vệ dân lành và dựng nghiệp lớn thống nhất đất nước, lưu danh muôn đời.* (Q3: thay vế A1 "ta cam kết giữ nguyên quyền cai quản Đằng Châu cho ngài")
- ❌ "Ngài không hàng thì ta san phẳng Đằng Châu."
- ❌ "Ngài cứ giữ thành, ta không cần đến ngài."

**Gợi ý khi sai:** Thu phục được người tài thì hơn một trận thắng.

**Vì sao đúng:** *Chính sách chiêu hàng linh hoạt, bảo toàn lực lượng và kết đồng minh với các sứ quân mạnh* đã giúp Đinh Bộ Lĩnh tránh đổ máu không cần thiết. Phạm Bạch Hổ quy thuận, được phong Thân vệ Đại tướng quân. (Bỏ cụm A1 "(như ở Hưng Yên, Nam Định)": không tìm được nguồn về sứ quân Nam Định quy thuận)

**Phần thưởng:** Thần Tướng Đằng Châu. Trong trận đánh, bấm K để gọi viện binh chặn hai bên.

### 4.3 Đinh Điền & Nguyễn Bặc (bạn từ thuở cờ lau)

**Thoại**
1. Nguyễn Bặc: "Anh em ta theo anh từ thuở cầm bông lau làm cờ."
2. Đinh Điền: *"Các sứ quân khác có thành cao hào sâu, gia thế nhiều đời. Anh em ta từ thuở hàn vi, binh khí thô sơ, lấy gì để địch lại thiên hạ?"*

**Câu hỏi:** Đinh Bộ Lĩnh dặn hai người thế nào?
- ✅ *Lấy sức mạnh từ sự đoàn kết đồng cam cộng khổ. Dùng mưu trí đánh lẻ tẻ, bẻ đũa từng chiếc. Chỗ nào giặc mạnh thì tránh, giặc yếu thì đánh úp.*
- ❌ "Dồn hết quân đánh thẳng vào sứ quân mạnh nhất trước."
- ❌ "Chờ các sứ quân tự đánh nhau đến kiệt sức."

**Gợi ý khi sai:** Một bó đũa khó bẻ, từng chiếc thì dễ.

**Vì sao đúng:** *Đinh Bộ Lĩnh không dùng sức bạo phu mà dùng chiến thuật bẻ gãy từng sứ quân một, linh hoạt tùy địa hình.*

**Phần thưởng:** Kỵ Binh Cờ Lau. Trong trận đánh, bấm L để chạy nhanh và dễ né đòn trong 4 giây.

---

## 5. CÂU CHỮ KHÁC — ĐÃ DUYỆT 14/11/2026 (người dùng duyệt nguyên văn)

### 5.1 Tên màn + thông báo + thoại dẫn
- Màn 1: "Màn 1: Cờ lau Hoa Lư — Cha mất sớm, cậu bé Đinh Bộ Lĩnh theo mẹ về Hoa Lư, chăn trâu cùng lũ trẻ trong vùng. Hãy cùng cậu thu đủ 5 Quyển Sách Tinh Hoa."
- Màn 2: "Màn 2: Chiêu mộ hiền tài"
- Màn 3: "Màn 3: Phá thành Đỗ Động"
- Đinh Bộ Lĩnh dẫn màn 1: "Ta là Bộ Lĩnh, con quan Thứ sử Hoan Châu. Lũ trẻ chăn trâu đã tôn ta làm trưởng." / "Bẻ bông lau làm cờ, theo ta! Trâu dữ thì nhảy lên lưng mà thuần, đừng đánh."
- Trẻ chăn trâu chịu phục: "Phục rồi! Cho bọn ta theo cờ lau với!"
- Người chú (mở đầu rượt đuổi, dòng chú "Tương truyền"): "Thằng nhãi dám tụ quân ngang với ta! Quân sách Bông, đuổi theo!"
- Rồng vàng (kết màn 1): "Cầu Đàm Gia gãy, Bộ Lĩnh rơi xuống bùn. Tương truyền có hai con rồng vàng hiện lên che chở, người chú sợ hãi lạy rồi lui quân."

### 5.2 Cutscene màn 3 (theo Q1 phương án a, Q2)
1. "Kho lương bốc cháy, quân Đỗ Động rối loạn. Sau hơn một năm vây đánh, thành Đỗ Động thất thủ."
2. "Sứ quân Đỗ Cảnh Thạc bị dẹp yên."
3. "Năm 967, các sứ quân đều bị dẹp yên. Đinh Bộ Lĩnh được tôn là Vạn Thắng Vương."

### 5.3 Panel kết chương
- Tiêu đề: "Hoàn thành chương Đinh Bộ Lĩnh"
- Dòng 1: `Bạn đã cùng Đinh Bộ Lĩnh dẹp loạn 12 sứ quân và đạt ${score} điểm.`
- Dòng 2: "Năm 968, Đinh Bộ Lĩnh lên ngôi Hoàng đế, đặt quốc hiệu Đại Cồ Việt, đóng đô ở Hoa Lư."

## 6. ASSET (chốt ID bằng `/codex-prompt` từng đợt, không tạo ID gần giống ID đã có)

**Chép cùng ID, không vẽ mới (kiểm hợp bối cảnh ở `/codex-prompt`):** trâu chương 6 (kiểm animation hất lưng — thiếu thì Codex vẽ thêm strip), `OB_BOULDER`, `PJ_FIRE_ARROW`, `PJ_CROSSBOW_BOLT`, `ITEM_LND_HEAL`, `FX_BT_STUN`, tile hào chông chương 6. Map mượn: trời, tile, sách, bia câu hỏi, nước `PROP_LND_RIVER_WATER`.

| Đợt | Nội dung |
|---|---|
| `DBL_ART_01` | Đinh Bộ Lĩnh lúc nhỏ (NPC) + chân dung; trẻ chăn trâu (ném bùn, chịu phục, cầm cờ lau) + bùn; khiên lá (vật phẩm + FX đỡ); rắn hang; heo rừng; thân cây trôi; lính tuần + cung thủ sách Bông (bảng màu riêng) + đài canh; bụi lau; người chú + chân dung; rồng vàng (FX lớn); cầu gãy; nền bãi chăn trâu, núi đá vôi Hoa Lư, đồi sách Bông |
| `DBL_ART_02` | Trần Lãm, Phạm Bạch Hổ, Đinh Điền, Nguyễn Bặc + 4 chân dung; quân sứ quân (bảng màu khác); đồn + đống cờ lau + mốc cắm + cờ đã cắm; strip vác cờ cho `PLAYER_MALE`/`PLAYER_FEMALE` (`manifest_shared.json`); nền Bố Hải Khẩu, châu thổ, doanh trại Hoa Lư; FX + icon 3 phần thưởng |
| `DBL_ART_03` | `BOSS_DO_CANH_THAC` (đứng đài bắn nỏ / cưỡi ngựa / vấp ngã / đánh bộ đại đao / khuỵu) + chân dung; ngựa chiến; giàn nỏ bắn loạt; lính khiên giáo; kho lương (nguyên / cháy / tàn); thùng đuốc; viện binh dựng khiên; Đinh Bộ Lĩnh trưởng thành + chân dung (cutscene); nền thành Đỗ Động lúc chạng vạng; FX lửa |

## 7. VIỆC CHỜ DUYỆT (xong hết 14/11/2026)

- [x] Chốt Q1 = (a) Thạc khuỵu rồi rút chạy, cutscene "thành Đỗ Động thất thủ"; Q2 = Vạn Thắng Vương theo Cương mục (967); Q3 = "trọng dụng ngài làm đại tướng" — 14/11/2026 (người dùng).
- [x] Duyệt mặc định M1–M5 — 14/11/2026 (người dùng).
- [x] Duyệt đối chiếu 50 câu ([RESEARCH](RESEARCH_DBL_QUESTIONS.md) mục 4–6: giữ 37, sửa 11, thay 2) — 14/11/2026 (người dùng). Tên tước câu 49 mới vẫn cần team kiểm trước DBL-SKELETON.
- [x] Duyệt chia pool 3.3 — 14/11/2026 (người dùng).
- [x] Duyệt mục 4 (thoại NPC), mục 5 (tên màn, thoại dẫn, cutscene, panel) — 14/11/2026 (người dùng).
- [x] Duyệt tên + số của 3 phần thưởng (3.4) — 14/11/2026 (người dùng).
- [x] Duyệt thưởng/thành tựu mục 8 — 14/11/2026 (người dùng).

## 8. THƯỞNG VÀNG / THÀNH TỰU CHƯƠNG 8 — ĐÃ DUYỆT 14/11/2026 (`DESIGN_BASELINE`)

Chương sau thưởng cao hơn chương trước ~20%; cùng khuôn thành tựu; chỉ dùng dữ liệu server đã có.

| Màn | Chương 7 (đối chiếu) | Chương 8 đề xuất |
|---|---|---|
| 1 | 300 vàng | **360 vàng** |
| 2 | 448 vàng | **538 vàng** |
| 3 | 598 vàng + 19 KC | **718 vàng + 23 KC** |
| Tổng | 1346 vàng + 19 KC | **1616 vàng + 23 KC** |

| Code | Tên | Điều kiện | Thưởng |
|---|---|---|---|
| `DBL_CLEAR_1` | Cờ lau Hoa Lư | Hoàn thành màn 1 chương Đinh Bộ Lĩnh | 179 vàng |
| `DBL_CLEAR_2` | Chiêu mộ hiền tài | Hoàn thành màn 2 chương Đinh Bộ Lĩnh | 179 vàng |
| `DBL_CHAPTER` | Vạn Thắng Vương | Hoàn thành chương Đinh Bộ Lĩnh | 29 KC |
| `DBL_SPEED` | Thần tốc dẹp loạn | Tổng thời gian tốt nhất 3 màn dưới 15 phút | 14 KC |

`TT_FLAWLESS` và `TT_SCHOLAR` giữ chung mọi chương; không tạo bản `DBL_` trùng nghĩa. Số đồn chiếm chỉ là lợi thế trong trận, không có thành tựu.

## 9. GATE DBL-00
1. Các mục ở mục 7 đã duyệt hết (14/11/2026): **gate đạt**.
2. Nội dung mục 4–5 + bộ câu hỏi là **Source of Truth**, chép nguyên văn vào dữ liệu chương.
