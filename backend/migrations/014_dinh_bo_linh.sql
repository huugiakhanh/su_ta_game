-- DBL-SKELETON (14/11/2026): chương 8 Đinh Bộ Lĩnh — danh mục chương, 3 màn + thưởng
-- qua màn lần đầu, 3 phần thưởng màn 2, 4 thành tựu. Số theo docs/SUTA_DBL_TASK_00.md
-- §3.4 + mục 8 (người dùng duyệt 14/11/2026), DESIGN_BASELINE (chương sau thưởng
-- cao hơn chương trước ~20%).
-- Khớp: VALID_LEVEL_IDS / VALID_CHAPTER_IDS (backend/routes/api.py),
-- ACHIEVEMENT_RULES + CHAPTER_DBL_LEVELS (backend/services/game_service.py),
-- DINH_BO_LINH.id = 8 + REWARD_NAMES (frontend/static/js/levels/dinh-bo-linh/).

INSERT INTO chapters (id, slug, title, sort_order) VALUES
    (8, 'dinh-bo-linh', 'Đinh Bộ Lĩnh', 8);

-- Thưởng qua màn lần đầu: 360 / 538 / 718 vàng + 23 KC (chương 7: 300 / 448 / 598 + 19).
INSERT INTO levels (id, chapter_id, level_no, title, first_clear_gold, first_clear_gems) VALUES
    (801, 8, 1, 'Cờ lau Hoa Lư', 360, 0),
    (802, 8, 2, 'Chiêu mộ hiền tài', 538, 0),
    (803, 8, 3, 'Phá thành Đỗ Động', 718, 23);

INSERT INTO rewards (id, chapter_id, name) VALUES
    ('BUFF_DBL_BO_HAI', 8, 'Binh Lực Bố Hải'),
    ('SK_DBL_DANG_CHAU', 8, 'Thần Tướng Đằng Châu'),
    ('SK_DBL_CO_LAU', 8, 'Kỵ Binh Cờ Lau');

-- TT_FLAWLESS / TT_SCHOLAR giữ chung mọi chương — không tạo bản DBL_ trùng nghĩa.
INSERT INTO achievements (code, name, description, icon, reward_gold, reward_gems, sort_order) VALUES
    ('DBL_CLEAR_1', 'Cờ lau Hoa Lư',     'Hoàn thành màn 1 chương Đinh Bộ Lĩnh.',                      '🚩', 179, 0, 31),
    ('DBL_CLEAR_2', 'Chiêu mộ hiền tài', 'Hoàn thành màn 2 chương Đinh Bộ Lĩnh.',                      '🤝', 179, 0, 32),
    ('DBL_CHAPTER', 'Vạn Thắng Vương',   'Hoàn thành chương Đinh Bộ Lĩnh.',                            '🐉', 0, 29, 33),
    ('DBL_SPEED',   'Thần tốc dẹp loạn', 'Tổng thời gian tốt nhất 3 màn Đinh Bộ Lĩnh dưới 15 phút.',   '⚡', 0, 14, 34);
