-- LCU-SKELETON (29/12/2026): chương 10 Lý Công Uẩn — danh mục chương, 3 màn + thưởng
-- qua màn lần đầu, 3 phần thưởng màn 2, 4 thành tựu. Số theo docs/SUTA_LCU_TASK_00.md
-- §3.4 + mục 8 (người dùng duyệt 29/12/2026), DESIGN_BASELINE (chương sau thưởng
-- cao hơn chương trước ~20%).
-- Khớp: VALID_LEVEL_IDS / VALID_CHAPTER_IDS (backend/routes/api.py),
-- ACHIEVEMENT_RULES + CHAPTER_LCU_LEVELS (backend/services/game_service.py),
-- LY_CONG_UAN.id = 10 + REWARD_NAMES (frontend/static/js/levels/ly-cong-uan/).

INSERT INTO chapters (id, slug, title, sort_order) VALUES
    (10, 'ly-cong-uan', 'Lý Công Uẩn', 10);

-- Thưởng qua màn lần đầu: 518 / 775 / 1034 vàng + 34 KC (chương 9: 432 / 646 / 862 + 28).
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (1001, 10, 1, 'Từ mái chùa đến kinh đô', 518, 0),
    (1002, 10, 2, 'Thuận lòng người', 775, 0),
    (1003, 10, 3, 'Rồng bay lên', 1034, 34);

INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_LCU_CHAN_MENH', 10, 'Chân Mệnh Thiên Tử'),
    ('BUFF_LCU_LONG_DAN', 10, 'Lòng Dân'),
    ('SK_LCU_RONG_CUON', 10, 'Rồng Cuộn');

-- TT_FLAWLESS / TT_SCHOLAR giữ chung mọi chương — không tạo bản LCU_ trùng nghĩa.
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('LCU_CLEAR_1', 'Chú tiểu chùa Cổ Pháp', 'Hoàn thành màn 1 chương Lý Công Uẩn.',                    '🙏', 258, 0, 39),
    ('LCU_CLEAR_2', 'Thuận lòng dân',        'Hoàn thành màn 2 chương Lý Công Uẩn.',                    '🤝', 258, 0, 40),
    ('LCU_CHAPTER', 'Thăng Long',            'Hoàn thành chương Lý Công Uẩn.',                          '🐉', 0, 42, 41),
    ('LCU_SPEED',   'Thuyền rồng lướt sóng', 'Tổng thời gian tốt nhất 3 màn Lý Công Uẩn dưới 15 phút.', '⛵', 0, 20, 42);
