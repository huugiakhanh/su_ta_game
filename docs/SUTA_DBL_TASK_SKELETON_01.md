# SỬ TA — CHƯƠNG 8: ĐINH BỘ LĨNH
# TASK CARD: DBL-SKELETON — KHUNG CHƯƠNG `dinh-bo-linh` CHẠY BẰNG ASSET CHƯƠNG 7

TASK_ID: DBL-SKELETON • Version 1.0 • 14/11/2026 • **ĐÃ DUYỆT 14/11/2026** (người dùng, kèm Q1–Q2 theo đề xuất), **ĐÃ LÀM** — report [REPORT_DBL-SKELETON.md](REPORT_DBL-SKELETON.md)
Task card tổng: [SUTA_DBL_TASK_00.md](SUTA_DBL_TASK_00.md) (§1 thông số, §3.3 pool, §3.4 phần thưởng, §5.1 tên màn, §5.3 panel, §8 thưởng). Câu hỏi: [RESEARCH_DBL_QUESTIONS.md](RESEARCH_DBL_QUESTIONS.md) §4–6.
Mẫu: [SUTA_NQ_TASK_SKELETON_01.md](SUTA_NQ_TASK_SKELETON_01.md) + [REPORT_NQ-SKELETON.md](REPORT_NQ-SKELETON.md)
Rule áp dụng: `engine.md`, `ngo-quyen-gameplay.md` (mẫu), `backend.md`, `web-pages.md`, `history-content.md`, `assets-32bit.md`; skill `/add-migration`

---

## 0. MỤC TIÊU

Dựng đủ đường đi của chương 8 từ trình duyệt tới DB:
- 3 URL màn chơi chạy được; tiến trình màn 1 → 2 → 3 → panel hết chương;
- kỷ lục + tiến trình lưu server; BXH có tab chương; `/quiz` có bộ câu Đinh Bộ Lĩnh;
- thưởng + thành tựu chương 8 trong DB.

Nội dung màn **tối giản**, dùng asset + hành vi có sẵn của chương 7, để DBL-ENGINE và DBL-L1/L2/L3 chỉ việc thay nội dung.

**Không làm:** NPC dẫn màn, thoại NPC màn 2, khoá NPC, cutscene, kỹ năng, rượt đuổi, khiên lá, thuần trâu, thân cây trôi, cắm cờ, boss Đỗ Cảnh Thạc (thuộc DBL-ENGINE và DBL-L1/L2/L3); asset mới; cơ chế engine mới; mở thẻ trang chủ.

## 1. QUY TẮC

1. **Không import file nào của chương khác.** Bảng ánh xạ sprite cần dùng thì khai báo lại trong `dinh-bo-linh/config.js`, ghi `PLACEHOLDER — asset chương 7, thay ở DBL-L<n>`.
2. Asset tạm: `SPRITE_ROOT`/`MAP_ROOT` trỏ thẳng `images/ngo-quyen/` (`manifest_nq.json`, `maps_nq.json`). Đã có sẵn `EN_NQ_KCT_SPEARMAN` (lính giáo), `EN_NQ_KCT_ARCHER`, `OB_BOULDER` (đá lăn), `ITEM_LND_HEAL`. Map mượn qua `BORROWED_MAPS` như chương 7. **Không chép ảnh**, chưa tạo `images/dinh-bo-linh/` (Codex tạo ở `DBL_ART_01`).
3. Câu chữ hiển thị chỉ dùng: tên màn (DBL-00 §5.1), câu hỏi từ JSON, panel kết chương (DBL-00 §5.3), câu thông báo kỹ thuật (`TEXT`). Thoại NPC, thoại dẫn, cutscene đã duyệt nhưng chưa có màn để dùng → đưa vào ở DBL-L1/L2/L3.
4. Số mới (độ dài màn, vị trí, số đợt lính) là `DESIGN_BASELINE`.
5. **Không sửa engine.** Số đồn chiếm dùng lại cột `stakes` có sẵn (0–6, đủ cho 5 đồn) ở DBL-L2, không đụng lúc này. Thiếu gì ở engine → dừng và báo.

---

## 2. TRIỂN KHAI

### 2.1 Ngân hàng câu hỏi — `frontend/static/assets/question/dinh-bo-linh-question.json` (mới)

- **Cách sinh:** dùng script tạm ở scratchpad (đọc xlsx bằng thư viện chuẩn, không cài gói, không đưa vào repo). Lấy Excel sheet "8 Đinh Bộ Lĩnh" A3:H52, áp RESEARCH §5 (11 câu sửa: 4, 6, 10, 11, 18, 24, 26, 27, 29, 47, 48) và §6 (2 câu thay: 46, 49 — câu 49 theo Q1 mục 5).
- **Định dạng:** như `ngo-quyen-question.json`: `{ id, question, options[4], correct (0–3), explanation }`; `id` = STT Excel.
- **Câu giữ:** 37 câu chép **nguyên văn**.
- **Câu sửa:** chỉ đổi đúng các trường RESEARCH §5 nêu, vị trí đáp án đúng giữ như Excel.
- **Câu thay:** đáp án đúng ở `options[0]`, `correct: 0` (`quiz.js` và `engine/dialogue.js` đều xáo phương án).
- **Ô số:** phải ra chuỗi trong `options` (câu 17: 938/968/981/1010, câu 32: 979/968/981/1009).

### 2.2 Frontend chương — `frontend/static/js/levels/dinh-bo-linh/`

| File | Nội dung |
|---|---|
| `main.js` | `boot(DINH_BO_LINH)` |
| `chapter.js` | `DINH_BO_LINH = { id: 8, key: 'dbl', … }` theo hợp đồng `engine/chapter.js`; không `skills`, `enemyKinds`, `hooks`, `charge`, `plunge`, `stealth` |
| `config.js` | Gồm:<br>• asset path tạm trỏ chương 7, `BORROWED_MAPS`, `TILES`, `LEVEL_SPRITES`, `LEVEL_URLS`;<br>• vùng/đích từng màn, bảng ánh xạ tối thiểu;<br>• `ITEM` (sách mượn như chương 7), `PICKUPS.heal` = `ITEM_LND_HEAL`, `QUIZ`;<br>• `REWARD_NAMES` (3 tên DBL-00 §3.4);<br>• `TEXT` (như chương 7, chữ chung "quân giặc") |
| `questions-data.js` | **sinh bằng script** (2.5): 50 câu, `LEVEL1_QUESTION_POOL` 35 câu, `NPC_QUESTION_POOLS` `tranLam`/`phamBachHo`/`dinhDienNguyenBac` theo DBL-00 §3.3 |
| `dialogue-data.js` | `CHAPTER_END` nguyên văn DBL-00 §5.3; `NPC_DIALOGUES = {}` |
| `audio-data.js` | `MUSIC_FILES` tạm trỏ `audio/ngo-quyen/level{1,2,3}.mp3` (`TODO_MISSING` nhạc riêng), `SFX = {}` |
| `level1.js`, `level2.js`, `level3.js` | màn tối giản (2.3); `level3.js` có `update` kết thúc trận |

### 2.3 Nội dung màn tối giản (DESIGN_BASELINE, toàn bộ PLACEHOLDER)

| Màn | URL | Bố cục |
|---|---|---|
| 1 "Cờ lau Hoa Lư" | `/gameplay/levels/dinh-bo-linh` | 6 chunk nền phẳng; 3 lính giáo (`EN_NQ_KCT_SPEARMAN`), 1 đá lăn (`OB_BOULDER`); **5 Quyển Sách** cố định; 4 câu hỏi chặn đường từ `LEVEL1_QUESTION_POOL`; đích cuối màn, cần đủ 5 sách |
| 2 "Chiêu mộ hiền tài" | `…/dinh-bo-linh/2` | 4 chunk, 2 lính; **3 câu hỏi chặn đường** lần lượt từ pool `tranLam` → `phamBachHo` → `dinhDienNguyenBac`; đích cuối màn |
| 3 "Phá thành Đỗ Động" | `…/dinh-bo-linh/3` | đấu trường 1 chunk (`arena: true`), 3 đợt lính qua `makeSpawner`; hết đợt 3 + hết quân → `endGame(true)` → panel hết chương. Không boss, không cutscene, `skills: false` |

Không dùng `guide`, `npcs`, `events` cốt truyện. `introMessage` = tên màn (DBL-00 §5.1; màn 1 dùng câu thông báo đầy đủ).

### 2.4 Template + route

- `frontend/templates/gameplay/levels/dinh-bo-linh.html` kế thừa `gameplay/base.html` (theo mẫu `ngo-quyen.html`):
  - `chapter_name` "Đinh Bộ Lĩnh", `brand` "SUTA · ĐINH BỘ LĨNH";
  - `item_label` "Quyển Sách Tinh Hoa đã thu thập", `item_glyph` 📖;
  - khối kỹ năng để trống; `chapter_script` → `js/levels/dinh-bo-linh/main.js`;
  - không CSS riêng.
- `backend/routes/pages.py`: 3 route `render_chapter_level("dinh-bo-linh", n, "Màn n: …")` với tên màn "Cờ lau Hoa Lư", "Chiêu mộ hiền tài", "Phá thành Đỗ Động".

### 2.5 Script câu hỏi — `tools/make_question_data.py`

Thêm mục `"dinh-bo-linh"` vào `CHAPTERS`:
- `task` = `docs/SUTA_DBL_TASK_00.md §3.3`, `excluded: []`;
- `npc` = `tranLam: [8, 9, 10, 15, 44]`, `phamBachHo: [11, 12, 13, 14, 39]`, `dinhDienNguyenBac: [5, 24, 25, 26, 46]`;
- `level1` = 35 câu còn lại.

Sửa dòng "Chạy:" trong docstring. **Không** sinh lại file chương 2–7.

### 2.6 Backend — migration `backend/migrations/014_dinh_bo_linh.sql` (skill `/add-migration`)

```sql
INSERT INTO chapters (id, slug, title, sort_order) VALUES (8, 'dinh-bo-linh', 'Đinh Bộ Lĩnh', 8);
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (801, 8, 1, 'Cờ lau Hoa Lư',      360, 0),
    (802, 8, 2, 'Chiêu mộ hiền tài',  538, 0),
    (803, 8, 3, 'Phá thành Đỗ Động',  718, 23);
INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_DBL_BO_HAI',  8, 'Binh Lực Bố Hải'),
    ('SK_DBL_DANG_CHAU', 8, 'Thần Tướng Đằng Châu'),
    ('SK_DBL_CO_LAU',    8, 'Kỵ Binh Cờ Lau');
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('DBL_CLEAR_1', 'Cờ lau Hoa Lư',     'Hoàn thành màn 1 chương Đinh Bộ Lĩnh.', '🚩', 179, 0, 31),
    ('DBL_CLEAR_2', 'Chiêu mộ hiền tài', 'Hoàn thành màn 2 chương Đinh Bộ Lĩnh.', '🤝', 179, 0, 32),
    ('DBL_CHAPTER', 'Vạn Thắng Vương',   'Hoàn thành chương Đinh Bộ Lĩnh.',       '🐉', 0, 29, 33),
    ('DBL_SPEED',   'Thần tốc dẹp loạn', 'Tổng thời gian tốt nhất 3 màn Đinh Bộ Lĩnh dưới 15 phút.', '⚡', 0, 14, 34);
```

Viết theo cùng khuôn `012_ngo_quyen.sql` (idempotent như các migration trước). Trước khi chạy migration, đo icon trên trình duyệt Windows 10: icon nào vẽ ra ô trống thì đổi (bài học 🪵 ở NQ-SKELETON).

- `backend/routes/api.py`: `VALID_LEVEL_IDS` + 801–803, `VALID_CHAPTER_IDS` + 8.
- `backend/services/game_service.py`: `CHAPTER_DBL_LEVELS = (801, 802, 803)` + 4 luật `DBL_*` trong `ACHIEVEMENT_RULES` (`_cleared`, `_speed_for` có sẵn).

### 2.7 Trang chủ + /quiz

- **Dòng thời gian** (`timeline.html`, thẻ "Năm 968"): **giữ khoá**, chưa gắn `data-unlock-after="7"`; mở ở DBL-L1 (như chương 4–7).
- **Chọn tướng** (`chapter.html`): thêm thẻ Đinh Bộ Lĩnh **khoá** sau thẻ Ngô Quyền.
  - class `locked`, `onclick` alert "Hoàn thành chương Ngô Quyền để mở khóa Đinh Bộ Lĩnh!";
  - hiện "Năm 968", "(Đinh Tiên Hoàng)", "🔒 Qua chương Ngô Quyền";
  - chưa gắn `data-unlock-after`/`data-route` (DBL-L1 gắn).
- **BXH:** thêm tab `data-scope="chapter-8"` trong `components/home/leaderboard.html`, trước tab QUIZ; nhãn "🚩 ĐINH BỘ LĨNH" (10 tab).
- **`/quiz`:** nút "Đinh Bộ Lĩnh" (`data-chapter="dinh-bo-linh"`) trong `quiz.html` + `QUIZ_BANKS['dinh-bo-linh']` (`excluded: []`) trong `js/quiz.js`.

### 2.8 Tài liệu

- Rule mới `.claude/rules/dinh-bo-linh-gameplay.md` (`paths`: `js/levels/dinh-bo-linh/**`, template chương, `tools/make_question_data.py`), ghi trạng thái PLACEHOLDER.
- `CLAUDE.md`: thêm dòng vào bảng rule.
- `.claude/rules/backend.md`: chương 8, migration 014.
- `.claude/rules/assets-32bit.md`: chương 8 mượn asset chương 7.
- `.claude/rules/history-content.md`: ngoại lệ bộ câu chương 8 (giữ 37, sửa 11, thay 2 theo RESEARCH_DBL).

---

## 3. TEST

| # | Test |
|---|---|
| S1 | `pytest tests` PASS. Trong `test_time_api.py`:<br>• 3 URL Đinh Bộ Lĩnh → 200, đúng `data-level`, đúng `dinh-bo-linh/main.js`;<br>• save-time nhận 801–803, từ chối 804;<br>• tiến trình chương 8 OK, **chương 9 → 404** (đổi `progress/8` → `progress/9`);<br>• scope BXH: đổi `chapter-8` → `chapter-9` trong danh sách sai, thêm `level-804`, thêm `level-803` vào danh sách đúng;<br>• luật `DBL_*` trao đúng điều kiện (899 s đạt, đúng 900 s chưa đạt) |
| S2 | Migration chạy 2 lần không lỗi: `test_app.py` khi có `SUTA_TEST_DATABASE_URL`; không có thì ghi "chưa kiểm" và kiểm trên DB dev khi khởi động lại server. `test_app.py`: danh sách migration thêm `014_dinh_bo_linh`; `levels_total` 21 → 24; thưởng 360/538/718 + 23 KC, 4 thành tựu, 3 phần thưởng |
| S3 | JSON đủ 50 câu. Script đối chiếu: 37 câu giữ khớp Excel từng chữ; 11 câu sửa chỉ khác đúng trường đã duyệt; 2 câu thay khớp RESEARCH §6 (câu 49 theo Q1); `correct` trong 0–3, 4 phương án không trùng. `questions-data.js`: pool đúng DBL-00 §3.3, script tự kiểm id tồn tại + không trùng |
| S4 | Màn 1: nhặt đủ 5 sách, 4 câu không trùng, qua đích → "Sang Màn 2"; thiếu sách bị giữ lại |
| S5 | Màn 2: 3 câu đúng thứ tự pool; qua đích → "Sang Màn 3" |
| S6 | Màn 3: 3 đợt lính, hết → panel "Hoàn thành chương Đinh Bộ Lĩnh" (2 dòng §5.3); "Chơi lại chương" về màn 1 |
| S7 | Vào thẳng màn 2/3 khi chưa qua màn trước → về màn 1; `?debug=1` vào được; tiến trình ghi `suta.dbl.progress`, **không đụng** khoá của 7 chương trước |
| S8 | API: kỷ lục `level_id` 801–803, `PUT /api/game/progress/8`; tab BXH gọi `scope=chapter-8` |
| S9 | Hồi quy: màn 1 của 7 chương trước nạp đúng; `PUT progress/7` vẫn lưu cả `stakes`; `/quiz` 8 chương chạy; console sạch (trừ 401 khách) |
| S10 | `/verify-ui`: màn 1 chương 8, cửa sổ BXH 10 tab, cửa sổ chọn tướng 8 thẻ và `/quiz` ở desktop, 1024 px, điện thoại ngang + dọc; báo số đo (tab BXH không tràn ngang, lưới chọn tướng không vỡ). Đo icon 4 thành tựu mới có màu |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | • `frontend/static/assets/question/dinh-bo-linh-question.json`<br>• `frontend/static/js/levels/dinh-bo-linh/{main,chapter,config,questions-data,dialogue-data,audio-data,level1,level2,level3}.js`<br>• `frontend/templates/gameplay/levels/dinh-bo-linh.html`<br>• `backend/migrations/014_dinh_bo_linh.sql`<br>• `.claude/rules/dinh-bo-linh-gameplay.md`<br>• `docs/REPORT_DBL-SKELETON.md` |
| Sửa | • `backend/routes/{pages,api}.py`, `backend/services/game_service.py`<br>• `tools/make_question_data.py`<br>• `frontend/templates/components/home/{leaderboard,chapter}.html`, `frontend/templates/quiz.html`, `frontend/static/js/quiz.js`<br>• `tests/test_time_api.py`, `tests/test_app.py`<br>• `CLAUDE.md`, `.claude/rules/{backend,assets-32bit,history-content}.md`<br>• `docs/RESEARCH_DBL_QUESTIONS.md` (câu 49 theo Q1) |
| Chỉ đọc | `js/levels/ngo-quyen/*` (mẫu), `js/engine/*`, `assets/images/ngo-quyen/**`, `backend/migrations/012_ngo_quyen.sql`, Excel `DATA các nhân vật.xlsx` |

## 5. QUYẾT ĐỊNH ĐÃ CHỐT (14/11/2026, người dùng: theo đề xuất)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | **Câu 49 mới (đã duyệt ở DBL-00) có lỗi**. Lần kiểm thêm khi soạn task card này cho thấy:<br>• nhiều nguồn ghi nhà Tống phong Đinh Tiên Hoàng làm Giao Chỉ quận vương trong đợt sứ năm 972–973, không phải năm 975 (năm 975 là đợt gia phong cho Đinh Liễn);<br>• 2 đáp án nhiễu tôi đặt ("An Nam đô hộ", "Tiết độ sứ Tĩnh Hải quân") lại chính là chức nhà Tống phong cho Đinh Liễn, dễ gây cãi | Sửa câu 49:<br>• câu hỏi bỏ năm: "Nhà Tống sai sứ sang phong cho Đinh Tiên Hoàng tước gì?";<br>• ✅ Giao Chỉ quận vương / Nam Hải vương / Lĩnh Nam vương / Đông Hải quận vương;<br>• giải thích: "Nhà Tống phong vua Đinh làm Giao Chỉ quận vương, phải chấp nhận vị thế của Đại Cồ Việt";<br>• nguồn: SGGP, znews (báo), độ chắc trung bình |
| Q2 | Icon thành tựu: 🚩 / 🤝 / 🐉 / ⚡ | Giữ; đo trên Windows 10 trước khi chạy migration, ô trống thì đổi và báo trong report |

## 6. GATE

1. Không sửa engine, không sửa file chương 1–7 (trừ các file dùng chung ở mục 4); mọi chỗ tạm ghi `PLACEHOLDER`/`TODO_MISSING`.
2. Test S1–S10 ghi PASS/FAIL có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
3. Report `/task-report`; chỉ commit khi người dùng yêu cầu. Sau đó: DBL-ENGINE + prompt Codex `DBL_ART_01`.
