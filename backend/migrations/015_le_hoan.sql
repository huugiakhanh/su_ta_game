-- LH-SKELETON (30/11/2026): chương 9 Lê Hoàn — danh mục chương, 3 màn + thưởng
-- qua màn lần đầu, 3 phần thưởng màn 2, 4 thành tựu. Số theo docs/SUTA_LH_TASK_00.md
-- §3.4 + mục 8 (người dùng duyệt 30/11/2026), DESIGN_BASELINE (chương sau thưởng
-- cao hơn chương trước ~20%). Tên LH_CLEAR_2 "Hiền tài quy tụ" theo LH-SKELETON Q1
-- (tránh trùng tên DBL_CLEAR_2).
-- Khớp: VALID_LEVEL_IDS / VALID_CHAPTER_IDS (backend/routes/api.py),
-- ACHIEVEMENT_RULES + CHAPTER_LH_LEVELS (backend/services/game_service.py),
-- LE_HOAN.id = 9 + REWARD_NAMES (frontend/static/js/levels/le-hoan/).

INSERT INTO chapters (id, slug, title, sort_order) VALUES
    (9, 'le-hoan', 'Lê Hoàn', 9);

-- Thưởng qua màn lần đầu: 432 / 646 / 862 vàng + 28 KC (chương 8: 360 / 538 / 718 + 23).
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (901, 9, 1, 'Thập đạo tướng quân', 432, 0),
    (902, 9, 2, 'Chiêu mộ hiền tài', 646, 0),
    (903, 9, 3, 'Phá Tống', 862, 28);

INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_LH_CHI_KHI', 9, 'Gia Tăng Chí Khí'),
    ('BUFF_LH_LUONG_THAO', 9, 'Lương Thảo Dồi Dào'),
    ('SK_LH_TAM_LY', 9, 'Đánh Đòn Tâm Lý');

-- TT_FLAWLESS / TT_SCHOLAR giữ chung mọi chương — không tạo bản LH_ trùng nghĩa.
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('LH_CLEAR_1', 'Thập đạo tướng quân', 'Hoàn thành màn 1 chương Lê Hoàn.',                    '🏅', 215, 0, 35),
    ('LH_CLEAR_2', 'Hiền tài quy tụ',     'Hoàn thành màn 2 chương Lê Hoàn.',                    '🌾', 215, 0, 36),
    ('LH_CHAPTER', 'Phá Tống',            'Hoàn thành chương Lê Hoàn.',                          '⚔️', 0, 35, 37),
    ('LH_SPEED',   'Thần tốc phá Tống',   'Tổng thời gian tốt nhất 3 màn Lê Hoàn dưới 15 phút.', '⚡', 0, 17, 38);
