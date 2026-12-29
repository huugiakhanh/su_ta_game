---
paths:
  - "frontend/static/js/levels/ly-cong-uan/**"
  - "frontend/templates/gameplay/levels/ly-cong-uan.html"
  - "tools/make_question_data.py"
---

# Màn chơi chương Lý Công Uẩn (chương 10)

Kế hoạch + quyết định đã chốt: [docs/SUTA_LCU_TASK_00.md](../../docs/SUTA_LCU_TASK_00.md) (duyệt hết 29/12/2026). Lộ trình: LCU-SKELETON ([task card](../../docs/SUTA_LCU_TASK_SKELETON_01.md), [report](../../docs/REPORT_LCU-SKELETON.md)) → LCU-ENGINE (E1–E7) → `LCU_ART_01` + LCU-L1 → `LCU_ART_02` + LCU-L2 → `LCU_ART_03` + LCU-L3 → Nhạc. Cơ chế chung ở engine (rule `engine.md`).

## Trạng thái: khung PLACEHOLDER (LCU-SKELETON)

- Chương `id: 10`, `key: 'lcu'` (sessionStorage `suta.lcu.progress`), level 1001–1003 (migration `016_ly_cong_uan.sql`), URL `/gameplay/levels/ly-cong-uan[/2|/3]`. Slug khớp mục thư viện `ly-cong-uan`. Thẻ dòng thời gian (Năm 1009) và thẻ chọn tướng **đang khoá, chưa có `data-unlock-after`** — LCU-L1 gắn `data-unlock-after="9"` + `data-route`. URL thì luôn vào được.
- **Asset**: tạm trỏ thẳng `images/le-hoan/` (`manifest_lh.json`, `maps_lh.json`), chưa có `images/ly-cong-uan/`. Mượn map chương 1, 2, 8 qua `BORROWED_MAPS`. Nhạc tạm của chương 9 (`TODO_MISSING` nhạc riêng). Console báo lệch `stage_length` của `maps_lh.json` cho tới khi có `maps_lcu.json`.
- **Màn 1** (6 chunk): 3 lính, 1 đá lăn, 5 sách, 4 câu từ `LEVEL1_QUESTION_POOL`. **Màn 2** (4 chunk): 2 lính, 3 câu lần lượt pool `vanHanh` → `daoCamMoc` → `lyKhanhVan`. **Màn 3**: đấu trường 1 chunk, 3 đợt lính, hết quân thì `endGame(true)`.
- Lính tạm vẫn ngã khi hết máu; "chịu phục" làm ở LCU-ENGINE E1.
- **Không import file nào của chương khác** — bảng nào cần thì khai báo lại trong `config.js` chương này.

## Thiết kế đã chốt (chi tiết ở LCU-00)

- Người chơi là nghĩa sĩ nam/nữ. Lý Công Uẩn là NPC dẫn màn 1 (lúc trẻ), là vua ở màn 3.
- **Không giết**: lính hết máu thì rơi vũ khí, ngồi chịu phục; đánh sau lưng là "Điểm huyệt". Thủy quái có "thanh giận", không phải thanh máu.
- Màn 1: mộc nhân, hổ, đá lở, sóng, đêm tối + đèn lồng, thích khách, cứu 3 trung thần (cột `rescued`). Màn 2: 3 NPC khoá 3/6/10 sách, sứ Tống đố ghép tiếng, 6 trang kinh (cột `stakes` qua `LEVEL.saveStakes`). Màn 3: hộ tống thuyền rồng 3 giai đoạn, thanh bình an của quan văn, hết thì thua.
- Tình huống Lý Khánh Văn năm 1010 là hư cấu của game. "Quân khởi nghĩa cũ" trong Excel chỉ gọi là "cướp sông" (không có nguồn).

## Nội dung lịch sử

- `assets/question/ly-cong-uan-question.json`: 50 câu viết cho trẻ 4–12 tuổi, sinh từ bảng [docs/RESEARCH_LCU_QUESTIONS.md](../../docs/RESEARCH_LCU_QUESTIONS.md) §5, **không phải** từ Excel. `questions-data.js` sinh bằng `python tools/make_question_data.py ly-cong-uan`; không sửa tay. `/quiz` dùng cùng JSON.
- `dialogue-data.js`: hiện chỉ có `CHAPTER_END` (LCU-00 §5.3). Thoại LCU-00 §4–5 đã duyệt nguyên văn, đưa vào ở LCU-L1/L2/L3.
- Phần thưởng màn 2 (id khớp seed `016`): `BUFF_LCU_CHAN_MENH` Chân Mệnh Thiên Tử, `BUFF_LCU_LONG_DAN` Lòng Dân, `SK_LCU_RONG_CUON` Rồng Cuộn (K) — cơ chế làm ở LCU-L3.
- Thưởng: 518/775/1034 vàng + 34 KC; thành tựu `LCU_CLEAR_1`, `LCU_CLEAR_2`, `LCU_CHAPTER`, `LCU_SPEED` — luật trong `game_service.py` (`CHAPTER_LCU_LEVELS`).
