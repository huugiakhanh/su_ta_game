# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN
# TASK CARD: LCU-SKELETON — KHUNG CHƯƠNG `ly-cong-uan` CHẠY BẰNG ASSET CHƯƠNG 9

TASK_ID: LCU-SKELETON • Version 1.0 • 29/12/2026 • **ĐÃ DUYỆT 29/12/2026** (người dùng), **ĐÃ LÀM** — report [REPORT_LCU-SKELETON.md](REPORT_LCU-SKELETON.md)
Task card tổng: [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) (§1 thông số, §3.3 pool, §3.4 phần thưởng, §5.1 tên màn, §5.3 panel, §8 thưởng). Câu hỏi: [RESEARCH_LCU_QUESTIONS.md](RESEARCH_LCU_QUESTIONS.md) §5.
Mẫu: [SUTA_LH_TASK_SKELETON_01.md](SUTA_LH_TASK_SKELETON_01.md) + [REPORT_LH-SKELETON.md](REPORT_LH-SKELETON.md); code khung lúc đó: commit `62cf1d7`.
Rule áp dụng: `engine.md`, `le-hoan-gameplay.md` (mẫu), `backend.md`, `web-pages.md`, `history-content.md`, `assets-32bit.md`; skill `/add-migration`

---

## 0. MỤC TIÊU

Dựng đủ đường đi của chương 10 từ trình duyệt tới DB:
- 3 URL màn chơi chạy được; tiến trình màn 1 → 2 → 3 → panel hết chương;
- kỷ lục + tiến trình lưu server; BXH có tab chương; `/quiz` có bộ câu Lý Công Uẩn;
- thưởng + thành tựu chương 10 trong DB.

Nội dung màn **tối giản**, dùng asset và hành vi có sẵn, để LCU-ENGINE và LCU-L1/L2/L3 chỉ việc thay nội dung.

**Không làm:** NPC, thoại, chịu phục, đêm tối, thích khách, mộc nhân, đố chữ, trang kinh, trung thần, thuyền rồng, thủy quái, kỹ năng, cutscene (thuộc các bước sau); asset mới; đổi engine; mở thẻ trang chủ.

## 1. QUY TẮC

1. **Không import file nào của chương khác.** Bảng sprite cần dùng thì khai báo lại trong `ly-cong-uan/config.js`, ghi `PLACEHOLDER — asset chương 9, thay ở LCU-L<n>`.
2. Asset tạm: `SPRITE_ROOT`/`MAP_ROOT` trỏ thẳng `images/le-hoan/` (`manifest_lh.json`, `maps_lh.json`): `EN_DBL_SQ_SPEARMAN`, `OB_BOULDER`, `ITEM_LND_HEAL`. Map mượn chương 1–2 (trời, tile, bia, sách) và đồi xa chương 8 qua `BORROWED_MAPS`. **Không chép ảnh**, chưa tạo `images/ly-cong-uan/` (Codex tạo ở `LCU_ART_01`).
3. Câu chữ hiển thị chỉ dùng: tên màn (LCU-00 §5.1), câu hỏi từ JSON, panel kết chương (§5.3), câu thông báo kỹ thuật (`TEXT`).
4. Quyết định "không giết" (LCU-00 số 2) chưa có hiệu lực ở khung này: lính tạm vẫn ngã như chương 9 cho tới LCU-ENGINE E1. Câu thông báo viết trung tính "Đã đánh bại lính giặc."
5. Số mới là `DESIGN_BASELINE`. **Không sửa engine**; thiếu gì thì dừng và báo.

---

## 2. TRIỂN KHAI

### 2.1 Ngân hàng câu hỏi — `frontend/static/assets/question/ly-cong-uan-question.json` (mới)

- **Nguồn:** bảng RESEARCH_LCU §5, **không phải** Excel.
- **Cách sinh:** script tạm ở scratchpad đọc bảng markdown (không gõ tay, không đưa vào repo).
- **Định dạng:** `{ id, question, options[4], correct (0–3), explanation }`, giữ thứ tự A–D, bỏ dấu ✱.

### 2.2 Frontend chương — `frontend/static/js/levels/ly-cong-uan/` (9 file)

| File | Nội dung |
|---|---|
| `main.js` | `boot(LY_CONG_UAN)` |
| `chapter.js` | `LY_CONG_UAN = { id: 10, key: 'lcu', … }` theo hợp đồng `engine/chapter.js`; chưa có `skills`, `enemyKinds`, `hooks` |
| `config.js` | Đường dẫn asset tạm, `BORROWED_MAPS`, `TILES`, `LEVEL_SPRITES`, `LEVEL_URLS`, vùng/đích, bảng sprite tối thiểu, `ITEM`, `PICKUPS`, `QUIZ`, `REWARD_NAMES` (3 tên LCU-00 §3.4), `TEXT` |
| `questions-data.js` | **Sinh bằng script** (2.5): 50 câu, `LEVEL1_QUESTION_POOL` 35 câu, `NPC_QUESTION_POOLS` `vanHanh`/`daoCamMoc`/`lyKhanhVan` |
| `dialogue-data.js` | `CHAPTER_END` nguyên văn LCU-00 §5.3; `NPC_DIALOGUES = {}` |
| `audio-data.js` | `MUSIC_FILES` tạm trỏ `audio/le-hoan/level{1,2,3}.mp3` (`TODO_MISSING` nhạc riêng), `SFX = {}` |
| `level1.js`, `level2.js`, `level3.js` | Màn tối giản (2.3) |

### 2.3 Nội dung màn tối giản (toàn bộ PLACEHOLDER)

| Màn | URL | Bố cục |
|---|---|---|
| 1 "Từ mái chùa đến kinh đô" | `/gameplay/levels/ly-cong-uan` | 6 chunk phẳng, nền `BG_LH_MID_THANH_HOA_FOREST`; 3 lính giáo, 1 đá lăn; 5 sách; 4 câu hỏi từ pool màn 1; đích cần đủ 5 sách |
| 2 "Thuận lòng người" | `…/2` | 4 chunk, nền `BG_LH_MID_HOA_LU_CAPITAL`; 2 lính; 3 câu hỏi lần lượt từ pool `vanHanh` → `daoCamMoc` → `lyKhanhVan` |
| 3 "Rồng bay lên" | `…/3` | Đấu trường 1 chunk, nền `BG_LH_MID_THAN_PHU_ESTUARY`; 3 đợt lính; hết quân → `endGame(true)` → panel hết chương |

`introMessage` = tên màn (màn 1 dùng câu thông báo đầy đủ).

### 2.4 Template + route

- `frontend/templates/gameplay/levels/ly-cong-uan.html` kế thừa `gameplay/base.html`: `chapter_name` "Lý Công Uẩn", `brand` "SUTA · LÝ CÔNG UẨN", nhãn vật phẩm "Quyển Sách Tinh Hoa đã thu thập", khối kỹ năng để trống, không CSS riêng.
- `backend/routes/pages.py`: 3 route `render_chapter_level("ly-cong-uan", n, "Màn n: …")`.

### 2.5 Script câu hỏi — `tools/make_question_data.py`

Thêm mục `"ly-cong-uan"`: `excluded: []`; `npc` = `vanHanh: [5, 7, 8, 9, 42]`, `daoCamMoc: [6, 10, 11, 12, 21]`, `lyKhanhVan: [13, 15, 16, 27, 47]`; `level1` = 35 câu còn lại. Sửa dòng "Chạy:". **Không** sinh lại file chương 2–9.

### 2.6 Backend — `backend/migrations/016_ly_cong_uan.sql` (skill `/add-migration`)

```sql
INSERT INTO chapters (id, slug, title, sort_order) VALUES (10, 'ly-cong-uan', 'Lý Công Uẩn', 10);
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (1001, 10, 1, 'Từ mái chùa đến kinh đô', 518, 0),
    (1002, 10, 2, 'Thuận lòng người',        775, 0),
    (1003, 10, 3, 'Rồng bay lên',           1034, 34);
INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_LCU_CHAN_MENH', 10, 'Chân Mệnh Thiên Tử'),
    ('BUFF_LCU_LONG_DAN',  10, 'Lòng Dân'),
    ('SK_LCU_RONG_CUON',   10, 'Rồng Cuộn');
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('LCU_CLEAR_1', 'Chú tiểu chùa Cổ Pháp', 'Hoàn thành màn 1 chương Lý Công Uẩn.', '🙏', 258, 0, 39),
    ('LCU_CLEAR_2', 'Thuận lòng dân',        'Hoàn thành màn 2 chương Lý Công Uẩn.', '🤝', 258, 0, 40),
    ('LCU_CHAPTER', 'Thăng Long',            'Hoàn thành chương Lý Công Uẩn.',       '🐉', 0, 42, 41),
    ('LCU_SPEED',   'Thuyền rồng lướt sóng', 'Tổng thời gian tốt nhất 3 màn Lý Công Uẩn dưới 15 phút.', '⛵', 0, 20, 42);
```

- Icon là đề xuất: đo trên trình duyệt Windows 10 trước khi chạy migration, ô trống thì đổi và ghi trong report.
- `backend/routes/api.py`: `VALID_LEVEL_IDS` + 1001–1003, `VALID_CHAPTER_IDS` + 10.
- `backend/services/game_service.py`: `CHAPTER_LCU_LEVELS` + 4 luật `LCU_*` (`_cleared`, `_speed_for` có sẵn).

### 2.7 Trang chủ + `/quiz`

- **Dòng thời gian** (thẻ "Năm 1009"): **giữ khoá**; mở ở LCU-L1.
- **Chọn tướng** (`chapter.html`): thêm thẻ Lý Công Uẩn **khoá** sau thẻ Lê Hoàn: "Năm 1009", "(Lý Thái Tổ)", "🔒 Qua chương Lê Hoàn", alert "Hoàn thành chương Lê Hoàn để mở khóa Lý Công Uẩn!"; chưa gắn `data-unlock-after`/`data-route`.
- **BXH** (`leaderboard.html`): tab `data-scope="chapter-10"` "🐉 LÝ CÔNG UẨN" trước tab QUIZ (12 tab).
- **`/quiz`**: nút "Lý Công Uẩn" trong `quiz.html` + `QUIZ_BANKS['ly-cong-uan']` trong `quiz.js`.

### 2.8 Tài liệu

- Rule mới `.claude/rules/ly-cong-uan-gameplay.md` (`paths`: thư mục chương, template, `tools/make_question_data.py`), trạng thái PLACEHOLDER.
- Cập nhật `CLAUDE.md` (bảng rule), `backend.md` (chương 10, migration 016), `assets-32bit.md` (mượn asset chương 9), `history-content.md` (bộ câu theo RESEARCH_LCU §5).

---

## 3. TEST

| # | Test |
|---|---|
| S1 | `pytest tests` PASS. `test_time_api.py`: 3 URL → 200, đúng `data-level` và `ly-cong-uan/main.js`; save-time nhận 1001–1003, từ chối 1004; tiến trình chương 10 OK, **chương 11 → 404** (thay `progress/10` ở 2 chỗ); BXH `chapter-10` đúng, `chapter-11` + `level-1004` sai; luật `LCU_*` (899 s đạt, 900 s chưa đạt) |
| S2 | Migration chạy 2 lần không lỗi. `test_app.py`: thêm `016_ly_cong_uan`; `levels_total` 27 → 30; thưởng 518/775/1034 + 34 KC, 4 thành tựu, 3 phần thưởng. Không có `SUTA_TEST_DATABASE_URL` thì ghi "chưa kiểm", kiểm trên DB dev khi khởi động server |
| S3 | JSON đối chiếu với bảng RESEARCH §5 từng trường, 50/50. Pool 35 + 5 + 5 + 5, không trùng |
| S4 | Màn 1: thiếu sách bị giữ lại; đủ 5 sách qua đích → "Sang Màn 2"; 4 câu không trùng |
| S5 | Màn 2: 3 câu đúng thứ tự pool → "Sang Màn 3" |
| S6 | Màn 3: hết 3 đợt → panel đúng nguyên văn §5.3; "Chơi lại chương" về màn 1 |
| S7 | Vào thẳng màn 2/3 khi chưa qua màn trước → về màn 1; `?debug=1` vào được; chỉ ghi `suta.lcu.progress` |
| S8 | API với id **2 chữ số** (chương đầu tiên có id ≥ 10): `level_id` 1001, `PUT progress/10`, `scope=chapter-10`, mở khoá theo chương 10 đều đúng |
| S9 | Hồi quy: màn 1 của 9 chương trước nạp đúng; `/quiz` 10 chương chạy; console không có lỗi mới |
| S10 | `/verify-ui`: màn 1, BXH 12 tab, chọn tướng 10 thẻ, `/quiz` ở 5 cỡ màn hình; đo 4 icon có màu |

## 4. FILE

| Loại | File |
|---|---|
| Tạo | `ly-cong-uan-question.json`; `js/levels/ly-cong-uan/*` (9 file); `templates/gameplay/levels/ly-cong-uan.html`; `016_ly_cong_uan.sql`; `.claude/rules/ly-cong-uan-gameplay.md`; `docs/REPORT_LCU-SKELETON.md` |
| Sửa | `backend/routes/{pages,api}.py`; `backend/services/game_service.py`; `tools/make_question_data.py`; `components/home/{leaderboard,chapter}.html`; `quiz.html`; `js/quiz.js`; `tests/{test_time_api,test_app}.py`; `CLAUDE.md`; `.claude/rules/{backend,assets-32bit,history-content}.md`; `docs/SUTA_LCU_TASK_00.md` (lộ trình) |
| Chỉ đọc | `js/levels/le-hoan/*`, `js/engine/*`, `assets/images/le-hoan/**`, `015_le_hoan.sql`, `docs/RESEARCH_LCU_QUESTIONS.md` |

**Lưu ý:** khởi động server sẽ **chạy migration 016 trên DB dev** của bạn (thêm chương 10, không đụng dữ liệu người chơi).

## 5. GATE

1. Không sửa engine, không sửa file chương 1–9 (trừ file dùng chung ở mục 4); chỗ tạm ghi `PLACEHOLDER`/`TODO_MISSING`.
2. Test S1–S10 ghi PASS/FAIL có số đo; FAIL hoặc sửa ngoài phạm vi → `BLOCKED`.
3. Report `/task-report`; chỉ commit khi người dùng yêu cầu. Sau đó: LCU-ENGINE + prompt Codex `LCU_ART_01`.
