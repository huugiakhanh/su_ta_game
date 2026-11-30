# SỬ TA — CHƯƠNG 9: LÊ HOÀN
# TASK CARD: LH-SKELETON — KHUNG CHƯƠNG `le-hoan` CHẠY BẰNG ASSET CHƯƠNG 8

TASK_ID: LH-SKELETON • Version 1.0 • 30/11/2026 • **ĐÃ DUYỆT 30/11/2026** (người dùng, kèm Q1–Q2 theo đề xuất), **ĐÃ LÀM** — report [REPORT_LH-SKELETON.md](REPORT_LH-SKELETON.md)
Task card tổng: [SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md) (§1 thông số, §3.3 pool, §3.4 phần thưởng, §5.1 tên màn, §5.3 panel, §8 thưởng). Câu hỏi: [RESEARCH_LH_QUESTIONS.md](RESEARCH_LH_QUESTIONS.md) §5.
Mẫu: [SUTA_DBL_TASK_SKELETON_01.md](SUTA_DBL_TASK_SKELETON_01.md) + [REPORT_DBL-SKELETON.md](REPORT_DBL-SKELETON.md)
Rule áp dụng: `engine.md`, `dinh-bo-linh-gameplay.md` (mẫu), `backend.md`, `web-pages.md`, `history-content.md`, `assets-32bit.md`; skill `/add-migration`

---

## 0. MỤC TIÊU

Dựng đủ đường đi của chương 9 từ trình duyệt tới DB:
- 3 URL màn chơi chạy được; tiến trình màn 1 → 2 → 3 → panel hết chương;
- kỷ lục + tiến trình lưu server; BXH có tab chương; `/quiz` có bộ câu Lê Hoàn;
- thưởng + thành tựu chương 9 trong DB.

Nội dung màn **tối giản**, dùng asset + hành vi có sẵn của chương 8, để LH-ENGINE và LH-L1/L2/L3 chỉ việc thay nội dung.

**Không làm:** NPC dẫn màn, thoại NPC màn 2, khoá NPC, thăng chức, lương thảo, thủy triều, cắm cọc, cutscene, kỹ năng, boss (thuộc LH-ENGINE và LH-L1/L2/L3); asset mới; cơ chế engine mới; mở thẻ trang chủ.

## 1. QUY TẮC

1. **Không import file nào của chương khác.** Bảng ánh xạ sprite cần dùng thì khai báo lại trong `le-hoan/config.js`, ghi `PLACEHOLDER — asset chương 8, thay ở LH-L<n>`.
2. Asset tạm: `SPRITE_ROOT`/`MAP_ROOT` trỏ thẳng `images/dinh-bo-linh/` (`manifest_dbl.json`, `maps_dbl.json`); dùng lính giáo + cung thủ sứ quân `EN_DBL_SQ_SPEARMAN`/`EN_DBL_SQ_ARCHER`, `OB_BOULDER`, `ITEM_LND_HEAL` đã có ở đó. Map mượn qua `BORROWED_MAPS` như chương 8. **Không chép ảnh**, chưa tạo `images/le-hoan/` (Codex tạo ở `LH_ART_01`).
3. Câu chữ hiển thị chỉ dùng: tên màn (LH-00 §5.1), câu hỏi từ JSON, panel kết chương (LH-00 §5.3), câu thông báo kỹ thuật (`TEXT`). Thoại NPC, thoại dẫn, thăng chức, cutscene đã duyệt nhưng chưa có màn để dùng → đưa vào ở LH-L1/L2/L3.
4. Số mới (độ dài màn, vị trí, số đợt lính) là `DESIGN_BASELINE`.
5. **Không sửa engine.** Số bao lương thảo dùng lại cột `stakes` có sẵn (0–6, đủ cho 6 bao) ở LH-L2, không đụng lúc này. Thiếu gì ở engine → dừng và báo.

---

## 2. TRIỂN KHAI

### 2.1 Ngân hàng câu hỏi — `frontend/static/assets/question/le-hoan-question.json` (mới)

- **Nguồn:** bảng RESEARCH_LH §5 (đã duyệt 30/11/2026), **không phải** Excel — cả 50 câu đều đã viết lại cho trẻ 4–12 tuổi (LH-00 quyết định 4).
- **Cách sinh:** script tạm ở scratchpad đọc bảng markdown §5 (không gõ lại tay, không đưa script vào repo).
- **Định dạng:** như `dinh-bo-linh-question.json`: `{ id, question, options[4], correct (0–3), explanation }`; `id` = STT; thứ tự đáp án giữ đúng A–D của bảng, `correct` = vị trí chữ ở cột "Đúng". Bỏ dấu ✱ ở cột STT.

### 2.2 Frontend chương — `frontend/static/js/levels/le-hoan/`

| File | Nội dung |
|---|---|
| `main.js` | `boot(LE_HOAN)` |
| `chapter.js` | `LE_HOAN = { id: 9, key: 'lh', … }` theo hợp đồng `engine/chapter.js`; không `skills`, `enemyKinds`, `hooks`, `charge`, `plunge`, `stealth`, `stakes` |
| `config.js` | asset path tạm trỏ chương 8, `BORROWED_MAPS`, `TILES`, `LEVEL_SPRITES`, `LEVEL_URLS`; vùng/đích từng màn, bảng ánh xạ tối thiểu; `ITEM` (sách mượn như chương 8), `PICKUPS.heal` = `ITEM_LND_HEAL`, `QUIZ`; `REWARD_NAMES` (3 tên LH-00 §3.4); `TEXT` (như chương 8, chữ chung "quân giặc") |
| `questions-data.js` | **sinh bằng script** (2.5): 50 câu, `LEVEL1_QUESTION_POOL` 35 câu, `NPC_QUESTION_POOLS` `phamCuLuong`/`duongVanNga`/`khuongViet` theo LH-00 §3.3 |
| `dialogue-data.js` | `CHAPTER_END` nguyên văn LH-00 §5.3; `NPC_DIALOGUES = {}` |
| `audio-data.js` | `MUSIC_FILES` tạm trỏ `audio/dinh-bo-linh/level{1,2,3}.mp3` (`TODO_MISSING` nhạc riêng), `SFX = {}` |
| `level1.js`, `level2.js`, `level3.js` | màn tối giản (2.3); `level3.js` có `update` kết thúc trận |

### 2.3 Nội dung màn tối giản (DESIGN_BASELINE, toàn bộ PLACEHOLDER)

| Màn | URL | Bố cục |
|---|---|---|
| 1 "Thập đạo tướng quân" | `/gameplay/levels/le-hoan` | 6 chunk nền phẳng; 3 lính giáo, 1 đá lăn; **5 Quyển Sách** cố định; 4 câu hỏi chặn đường từ `LEVEL1_QUESTION_POOL`; đích cuối màn, cần đủ 5 sách |
| 2 "Chiêu mộ hiền tài" | `…/le-hoan/2` | 4 chunk, 2 lính; **3 câu hỏi chặn đường** lần lượt từ pool `phamCuLuong` → `duongVanNga` → `khuongViet`; đích cuối màn |
| 3 "Phá Tống" | `…/le-hoan/3` | đấu trường 1 chunk (`arena: true`), 3 đợt lính qua `makeSpawner`; hết đợt 3 + hết quân → `endGame(true)` → panel hết chương. Không boss, không cutscene, `skills: false` |

`introMessage` = tên màn (LH-00 §5.1; màn 1 dùng câu thông báo đầy đủ).

### 2.4 Template + route

- `frontend/templates/gameplay/levels/le-hoan.html` kế thừa `gameplay/base.html` (theo mẫu `dinh-bo-linh.html` trước DBL-L3): `chapter_name` "Lê Hoàn", `brand` "SUTA · LÊ HOÀN", `item_label` "Quyển Sách Tinh Hoa đã thu thập", `item_glyph` 📖; khối kỹ năng để trống; `chapter_script` → `js/levels/le-hoan/main.js`; không CSS riêng.
- `backend/routes/pages.py`: 3 route `render_chapter_level("le-hoan", n, "Màn n: …")` với tên màn "Thập đạo tướng quân", "Chiêu mộ hiền tài", "Phá Tống".

### 2.5 Script câu hỏi — `tools/make_question_data.py`

Thêm mục `"le-hoan"` vào `CHAPTERS`: `task` = `docs/SUTA_LH_TASK_00.md §3.3`, `excluded: []`; `npc` = `phamCuLuong: [3, 4, 5, 6, 38]`, `duongVanNga: [16, 17, 18, 23, 26]`, `khuongViet: [19, 20, 21, 22, 43]`; `level1` = 35 câu còn lại. Sửa dòng "Chạy:" trong docstring. **Không** sinh lại file chương 2–8.

### 2.6 Backend — migration `backend/migrations/015_le_hoan.sql` (skill `/add-migration`)

```sql
INSERT INTO chapters (id, slug, title, sort_order) VALUES (9, 'le-hoan', 'Lê Hoàn', 9);
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (901, 9, 1, 'Thập đạo tướng quân', 432, 0),
    (902, 9, 2, 'Chiêu mộ hiền tài',   646, 0),
    (903, 9, 3, 'Phá Tống',            862, 28);
INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_LH_CHI_KHI',    9, 'Gia Tăng Chí Khí'),
    ('BUFF_LH_LUONG_THAO', 9, 'Lương Thảo Dồi Dào'),
    ('SK_LH_TAM_LY',       9, 'Đánh Đòn Tâm Lý');
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('LH_CLEAR_1', 'Thập đạo tướng quân', 'Hoàn thành màn 1 chương Lê Hoàn.', '🏅', 215, 0, 35),
    ('LH_CLEAR_2', 'Hiền tài quy tụ',     'Hoàn thành màn 2 chương Lê Hoàn.', '🌾', 215, 0, 36),  -- Q1
    ('LH_CHAPTER', 'Phá Tống',            'Hoàn thành chương Lê Hoàn.',       '⚔️', 0, 35, 37),
    ('LH_SPEED',   'Thần tốc phá Tống',   'Tổng thời gian tốt nhất 3 màn Lê Hoàn dưới 15 phút.', '⚡', 0, 17, 38);
```

Viết theo cùng khuôn `014_dinh_bo_linh.sql`. Trước khi chạy migration, đo icon trên trình duyệt Windows 10 như DBL-SKELETON (Q2).

- `backend/routes/api.py`: `VALID_LEVEL_IDS` + 901–903, `VALID_CHAPTER_IDS` + 9.
- `backend/services/game_service.py`: `CHAPTER_LH_LEVELS = (901, 902, 903)` + 4 luật `LH_*` trong `ACHIEVEMENT_RULES` (`_cleared`, `_speed_for` có sẵn).

### 2.7 Trang chủ + /quiz

- **Dòng thời gian** (`timeline.html`, thẻ "Năm 980"): **giữ khoá**; mở ở LH-L1 (như chương 4–8).
- **Chọn tướng** (`chapter.html`): thêm thẻ Lê Hoàn **khoá** sau thẻ Đinh Bộ Lĩnh: class `locked`, alert "Hoàn thành chương Đinh Bộ Lĩnh để mở khóa Lê Hoàn!", hiện "Năm 980", "(Lê Đại Hành)", "🔒 Qua chương Đinh Bộ Lĩnh"; chưa gắn `data-unlock-after`/`data-route`.
- **BXH:** tab `data-scope="chapter-9"` "🏅 LÊ HOÀN" trong `components/home/leaderboard.html`, trước tab QUIZ (11 tab).
- **`/quiz`:** nút "Lê Hoàn" (`data-chapter="le-hoan"`) trong `quiz.html` + `QUIZ_BANKS['le-hoan']` (`excluded: []`) trong `js/quiz.js`.

### 2.8 Tài liệu

- Rule mới `.claude/rules/le-hoan-gameplay.md` (`paths`: `js/levels/le-hoan/**`, template chương, `tools/make_question_data.py`), ghi trạng thái PLACEHOLDER.
- `CLAUDE.md`: thêm dòng vào bảng rule.
- `.claude/rules/backend.md`: chương 9, migration 015.
- `.claude/rules/assets-32bit.md`: chương 9 mượn asset chương 8.
- `.claude/rules/history-content.md`: ngoại lệ bộ câu chương 9 (viết lại 40, thay 10 theo RESEARCH_LH, nguồn là bảng RESEARCH §5 chứ không phải Excel).

---

## 3. TEST

| # | Test |
|---|---|
| S1 | `pytest tests` PASS. Trong `test_time_api.py`: 3 URL Lê Hoàn → 200, đúng `data-level`, đúng `le-hoan/main.js`; save-time nhận 901–903, từ chối 904; tiến trình chương 9 OK, **chương 10 → 404**; scope BXH: `chapter-9` đúng, `chapter-10` + `level-904` sai; luật `LH_*` trao đúng điều kiện (899 s đạt, 900 s chưa đạt) |
| S2 | Migration chạy 2 lần không lỗi: `test_app.py` khi có `SUTA_TEST_DATABASE_URL`; không có thì ghi "chưa kiểm" và kiểm trên DB dev khi khởi động lại server. `test_app.py`: danh sách migration thêm `015_le_hoan`; `levels_total` 24 → 27; thưởng 432/646/862 + 28 KC, 4 thành tựu, 3 phần thưởng |
| S3 | JSON đủ 50 câu. Script đối chiếu JSON với bảng RESEARCH §5 từng trường, 50/50; `correct` trong 0–3, 4 phương án không trùng. `questions-data.js`: pool đúng LH-00 §3.3, script tự kiểm id tồn tại + không trùng |
| S4 | Màn 1: nhặt đủ 5 sách, 4 câu không trùng, qua đích → "Sang Màn 2"; thiếu sách bị giữ lại |
| S5 | Màn 2: 3 câu đúng thứ tự pool; qua đích → "Sang Màn 3" |
| S6 | Màn 3: 3 đợt lính, hết → panel "Hoàn thành chương Lê Hoàn" (2 dòng §5.3); "Chơi lại chương" về màn 1 |
| S7 | Vào thẳng màn 2/3 khi chưa qua màn trước → về màn 1; `?debug=1` vào được; tiến trình ghi `suta.lh.progress`, **không đụng** khoá 8 chương trước |
| S8 | API: kỷ lục `level_id` 901–903, `PUT /api/game/progress/9`; tab BXH gọi `scope=chapter-9` |
| S9 | Hồi quy: màn 1 của 8 chương trước nạp đúng; `PUT progress/8` vẫn lưu `stakes`; `/quiz` 9 chương chạy; console sạch (trừ 401 khách) |
| S10 | `/verify-ui`: màn 1 chương 9, BXH 11 tab, chọn tướng 9 thẻ và `/quiz` ở desktop, 1024 px, điện thoại ngang + dọc; báo số đo (tab BXH không tràn ngang, lưới chọn tướng không vỡ). Đo icon 4 thành tựu mới có màu |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | • `frontend/static/assets/question/le-hoan-question.json`<br>• `frontend/static/js/levels/le-hoan/{main,chapter,config,questions-data,dialogue-data,audio-data,level1,level2,level3}.js`<br>• `frontend/templates/gameplay/levels/le-hoan.html`<br>• `backend/migrations/015_le_hoan.sql`<br>• `.claude/rules/le-hoan-gameplay.md`<br>• `docs/REPORT_LH-SKELETON.md` |
| Sửa | • `backend/routes/{pages,api}.py`, `backend/services/game_service.py`<br>• `tools/make_question_data.py`<br>• `frontend/templates/components/home/{leaderboard,chapter}.html`, `frontend/templates/quiz.html`, `frontend/static/js/quiz.js`<br>• `tests/test_time_api.py`, `tests/test_app.py`<br>• `CLAUDE.md`, `.claude/rules/{backend,assets-32bit,history-content}.md`<br>• `docs/SUTA_LH_TASK_00.md` (lộ trình, tên thành tựu nếu Q1 đổi) |
| Chỉ đọc | `js/levels/dinh-bo-linh/*` (mẫu), `js/engine/*`, `assets/images/dinh-bo-linh/**`, `backend/migrations/014_dinh_bo_linh.sql`, `docs/RESEARCH_LH_QUESTIONS.md` |

## 5. QUYẾT ĐỊNH ĐÃ CHỐT (30/11/2026, người dùng: theo đề xuất)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | Tên thành tựu `LH_CLEAR_2` "Chiêu mộ hiền tài" (LH-00 §8) **trùng tên** với `DBL_CLEAR_2` đã có — trong cửa sổ thành tựu sẽ có 2 dòng cùng tên | Đổi tên thành tựu thành **"Hiền tài quy tụ"**; tên màn 2 vẫn giữ "Chiêu mộ hiền tài" như A1. Sửa luôn LH-00 §8 |
| Q2 | Icon thành tựu: 🏅 / 🌾 / ⚔️ / ⚡ (⚡ trùng `DBL_SPEED`, như các chương trước) | Giữ; đo trên Windows 10 trước khi chạy migration, ô trống thì đổi và báo trong report |

## 6. GATE

1. Không sửa engine, không sửa file chương 1–8 (trừ các file dùng chung ở mục 4); mọi chỗ tạm ghi `PLACEHOLDER`/`TODO_MISSING`.
2. Test S1–S10 ghi PASS/FAIL có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
3. Report `/task-report`; chỉ commit khi người dùng yêu cầu. Sau đó: LH-ENGINE + prompt Codex `LH_ART_01`.
