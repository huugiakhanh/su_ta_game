---
paths:
  - "frontend/static/js/levels/ly-cong-uan/**"
  - "frontend/templates/gameplay/levels/ly-cong-uan.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Lý Công Uẩn (chương 10)

Kế hoạch + quyết định đã chốt: [docs/SUTA_LCU_TASK_00.md](../../docs/SUTA_LCU_TASK_00.md) (duyệt hết 29/12/2026). Lộ trình: LCU-SKELETON ([task card](../../docs/SUTA_LCU_TASK_SKELETON_01.md), [report](../../docs/REPORT_LCU-SKELETON.md)) → LCU-ENGINE ([task card](../../docs/SUTA_LCU_TASK_ENGINE_01.md), [report](../../docs/REPORT_LCU-ENGINE.md)) → `LCU_ART_01` + LCU-L1 ([report](../../docs/REPORT_LCU-L1.md)) → `LCU_ART_02` + LCU-L2 ([report](../../docs/REPORT_LCU-L2.md)) → `LCU_ART_03` + LCU-L3 ([report](../../docs/REPORT_LCU-L3.md)) → Nhạc. Cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: đủ 3 màn (LCU-L1, LCU-L2, LCU-L3) + nhạc riêng `audio/ly-cong-uan/`

- Chương `id: 10`, `key: 'lcu'` (sessionStorage `suta.lcu.progress`), level 1001–1003 (migration `016_ly_cong_uan.sql`), URL `/gameplay/levels/ly-cong-uan[/2|/3]`. Slug khớp mục thư viện `ly-cong-uan`. Thẻ dòng thời gian (Năm 1009) và thẻ chọn tướng mở khi qua chương 9 (`data-unlock-after="9"`).
- **Asset** riêng ở `images/ly-cong-uan/` (`manifest_lcu.json`, `maps_lcu.json`). Mượn map các chương trước qua `BORROWED_MAPS`. Nhạc: [prompt + kết quả kiểm](../../docs/archive/GEMINI_PROMPT_LCU_MUSIC.md).
- **Layout thử** `?layout=engine` (màn 1, dữ liệu `ENGINE_TEST`, dựng ở `level1.js engineTestLayout`); màn thật không dùng.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Màn 1 (LCU-L1)

Task card [SUTA_LCU_TASK_L1_01.md](../../docs/SUTA_LCU_TASK_L1_01.md), report [REPORT_LCU-L1.md](../../docs/REPORT_LCU-L1.md). 12 chunk cố định, toạ độ trong `LEVEL1` (`config.js`), dựng ở `level1.js`. Số là `DESIGN_BASELINE`.

- Chùa 1–3: mộc nhân. Tràng An 4–7: hổ, đá lở, hố chunk 5, sông chunk 6. Hoa Lư đêm 8–12: ngự lâm, 2 thích khách, 3 gác ngục + 3 cửa ngục. **Không đặt hố trong vùng tối**.
- **Đá lở** `dropHeight` 130: thấp hơn thì chạy qua vẫn trúng.
- **Thuyền + sóng**: thuyền có `dockTime`, `carryJump`. `launchWave` chỉ thả sóng khi thuyền vừa rời bờ — để sóng tự chạy theo nhịp thì nổi ngay chỗ lên thuyền.
- **Hổ thua** nằm lại (`corpse`); `settleTigers` hạ nó xuống đất nếu thua giữa cú vồ.
- **Cứu trung thần** (`CHAPTER.rescue`) không bắt buộc, lưu vào `rescued`, màn 3 dùng.
- **Cảnh cuối** `updateFinale` (hook `cutscene`): lại gần Lý Công Uẩn thì mở `STORY_LCU_FINALE`, đóng bảng rồi đi tiếp tới đích.

## Màn 2 (LCU-L2)

Task card [SUTA_LCU_TASK_L2_01.md](../../docs/SUTA_LCU_TASK_L2_01.md). 10 chunk cố định, toạ độ trong `LEVEL2`, `LEVEL2_NPCS`, `QUIZ.level2Spots` (`config.js`), dựng ở `level2.js`. Số là `DESIGN_BASELINE`.

- Làng Diên Uẩn 1–3 (Vạn Hạnh, 3 sách) → cung điện đêm 4–7 (Đào Cam Mộc, 6) → bến Hoàng Long 8–10 (Lý Khánh Văn, 10). Mỗi NPC 2 ngự lâm vây (`captorOf`) + 1 bia theo pool của NPC.
- **NPC đặt cách ranh giới vùng kế tiếp ≥ 192 px** (`ZONE_BLEND_WIDTH`), không thì nền vùng sau hiện mờ sau lưng.
- **Sứ giả Tống** (`envoys`, `WORD_PUZZLES`): gợi ý ghép sẵn vào lời thách đố ở `makeEnvoy`. Vùng tối 0,55, **không đặt hố trong đó**.
- **Trang kinh** `EXTRA_ITEMS.sutra`: không bắt buộc, `saveStakes` ghi số trang vào `stakes`.
- `LEVEL2.away`: lính về đầu đoạn tuần, quay lưng đi khi người chơi tới gần (`turnGuardAway`, dùng chung màn 1).
- Cây gạo chỉ để ngắm, vẽ ở lớp `beforeNpcs`.

## Màn 3 (LCU-L3)

Task card [SUTA_LCU_TASK_L3_01.md](../../docs/SUTA_LCU_TASK_L3_01.md). Trận ở `boss.js` (`state.battle`), kỹ năng `skills.js`, vẽ `render-extras.js`, số ở `config.js`. Số là `DESIGN_BASELINE`. Thử nhanh: `?debug=1&layout=monster` / `&layout=finale`.

- **Sàn**: boong thuyền x 40–728, `boss.js` kẹp người chơi và cướp, không ai rơi sông. Nước sau thuyền bắt đầu ở `backWaterY` để che cỏ mặt đất của engine; bình máu vẽ lại sau lớp thuyền.
- **GĐ 1**: `PIRATE_WAVES`. Lao chỉ trúng quan bị nhắm, tầm ≤ 250 px (đạn engine tự mất sau 276). Bình an = 100 + 10 × `rescued`, hết thì thua; chỉ tụt ở GĐ 1.
- **GĐ 2**: thanh giận 12 nấc, 3 hồi. Đứng trên boong chỉ ném trúng khi thủy quái `bow`; cưỡi rồng thì trúng mọi lúc. Lượt ném 3 + `stakes`, tự hồi về 3 nên không kẹt. Không có thưởng vẫn phải thắng được.
- **GĐ 3**: `state.midAlt` 0 → 1 đổi trời (`skyAlt`) và nền bến; nền dừng theo `FINALE3.gateX/gateDx` để rồng không che cổng thành.

## Thiết kế đã chốt (chi tiết ở LCU-00)

- Người chơi là nghĩa sĩ nam/nữ. Lý Công Uẩn là NPC dẫn màn 1 (lúc trẻ), là vua ở màn 3.
- **Không giết**: lính hết máu thì rơi vũ khí, ngồi chịu phục; đánh sau lưng là "Điểm huyệt". Thủy quái có "thanh giận", không phải thanh máu.
- Màn 1: mộc nhân, hổ, đá lở, sóng, đêm tối + đèn lồng, thích khách, cứu 3 trung thần (cột `rescued`). Màn 2: 3 NPC khoá 3/6/10 sách, sứ Tống đố ghép tiếng, 6 trang kinh (cột `stakes` qua `LEVEL.saveStakes`). Màn 3: hộ tống thuyền rồng 3 giai đoạn, thanh bình an của quan văn, hết thì thua.
- Tình huống Lý Khánh Văn năm 1010 là hư cấu của game. "Quân khởi nghĩa cũ" trong Excel chỉ gọi là "cướp sông" (không có nguồn).

## Nội dung lịch sử

- `assets/question/ly-cong-uan-question.json`: 50 câu viết cho trẻ 4–12 tuổi, sinh từ bảng [docs/RESEARCH_LCU_QUESTIONS.md](../../docs/RESEARCH_LCU_QUESTIONS.md) §5, **không phải** từ Excel. `questions-data.js` sinh bằng `python tools/make_question_data.py ly-cong-uan`; không sửa tay. `/quiz` dùng cùng JSON.
- `dialogue-data.js`: thoại màn 1, 3 NPC màn 2 và `CHAPTER_END`, chép nguyên văn phần đã duyệt; đố chữ ở `config.js`. Thoại cảnh cuối màn 3 (`STORY_LCU_CALM/DRAGON/KING`) theo LCU-00 §5.2; thông báo trong trận ở `BATTLE_TEXT` (`config.js`).
- Phần thưởng màn 2 (id khớp seed `016`): `BUFF_LCU_CHAN_MENH` Chân Mệnh Thiên Tử, `BUFF_LCU_LONG_DAN` Lòng Dân, `SK_LCU_RONG_CUON` Rồng Cuộn (K) — tác dụng ở `skills.js`.
- Thưởng: 518/775/1034 vàng + 34 KC; thành tựu `LCU_CLEAR_1`, `LCU_CLEAR_2`, `LCU_CHAPTER`, `LCU_SPEED` — luật trong `game_service.py` (`CHAPTER_LCU_LEVELS`).
