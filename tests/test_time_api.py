"""TT-TIME-01: session đăng nhập + save-time. Không cần PostgreSQL — hàm
repository được thay bằng bản giả (monkeypatch) nên không ghi vào DB thật."""

import pytest

from backend import create_app
from backend.routes import api


USER = {"id": 7, "name": "Người Thử", "gold": 0, "gems": 0, "levels_cleared": 0, "avatar": "male",
        "gender": "female"}


@pytest.fixture()
def client(monkeypatch):
    saved = []
    monkeypatch.setattr(api, "find_by_credentials",
                        lambda username, password: USER if (username, password) == ("thu", "matkhau") else None)
    monkeypatch.setattr(api, "find_by_id", lambda user_id: USER if user_id == USER["id"] else None)

    def fake_complete_level(user_id, level_id, clear_time, score, stats):
        saved.append((user_id, level_id, clear_time, score, stats))
        return {"first_clear": True, "gold_gained": 100, "gems_gained": 0, "new_achievements": []}

    monkeypatch.setattr(api, "complete_level", fake_complete_level)
    progress_saved = []
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_LE_CHAN_ARROW_RAIN"})
    monkeypatch.setattr(api, "save_progress",
                        lambda user_id, chapter_id, data: progress_saved.append((user_id, chapter_id, data)))
    app = create_app()
    app.config.update(TESTING=True, SECRET_KEY="test-secret")
    test_client = app.test_client()
    test_client.saved = saved
    test_client.progress_saved = progress_saved
    return test_client


def login(client):
    response = client.post("/api/auth/login", json={"username": "thu", "password": "matkhau"})
    assert response.json["status"] == "success"


def test_me_follows_login_and_logout(client):
    assert client.get("/api/auth/me").json["status"] == "guest"
    login(client)
    me = client.get("/api/auth/me").json
    assert me["status"] == "success" and me["name"] == USER["name"]
    assert "id" not in me
    assert client.post("/api/auth/logout").json["status"] == "success"
    assert client.get("/api/auth/me").json["status"] == "guest"


def test_wrong_password_does_not_log_in(client):
    response = client.post("/api/auth/login", json={"username": "thu", "password": "sai"})
    assert response.json["status"] == "error"
    assert client.get("/api/auth/me").json["status"] == "guest"


def test_save_time_requires_session(client):
    response = client.post("/api/game/save-time", json={"username": "thu", "level_id": 101, "clear_time": 60})
    assert response.status_code == 401
    assert client.saved == []


def test_save_time_uses_session_user_not_payload(client):
    login(client)
    response = client.post("/api/game/save-time",
                           json={"username": "nguoi-khac", "level_id": 102, "clear_time": 83.25, "score": 1500})
    assert response.status_code == 200
    assert response.json["gold_gained"] == 100
    assert client.saved == [(USER["id"], 102, 83.25, 1500, {})]


def test_save_time_passes_stats(client):
    login(client)
    stats = {"hits_taken": 0, "quiz_correct": 4, "quiz_total": 4}
    response = client.post("/api/game/save-time", json={"level_id": 101, "clear_time": 60, "stats": stats})
    assert response.status_code == 200
    assert client.saved == [(USER["id"], 101, 60.0, 0, stats)]


@pytest.mark.parametrize("payload", [
    {"level_id": 1, "clear_time": 60},            # id cũ, không thuộc 101–103
    {"level_id": 204, "clear_time": 60},          # chương 2 chỉ có 201–203
    {"level_id": 304, "clear_time": 60},          # chương 3 chỉ có 301–303
    {"level_id": 404, "clear_time": 60},          # chương 4 chỉ có 401–403
    {"level_id": 504, "clear_time": 60},          # chương 5 chỉ có 501–503
    {"level_id": 604, "clear_time": 60},          # chương 6 chỉ có 601–603
    {"level_id": 704, "clear_time": 60},          # chương 7 chỉ có 701–703
    {"level_id": 804, "clear_time": 60},          # chương 8 chỉ có 801–803
    {"level_id": 904, "clear_time": 60},          # chương 9 chỉ có 901–903
    {"level_id": 1004, "clear_time": 60},         # chương 10 chỉ có 1001–1003
    {"level_id": "101", "clear_time": 60},        # sai kiểu
    {"level_id": 101, "clear_time": 0},
    {"level_id": 101, "clear_time": -5},
    {"level_id": 101, "clear_time": 24 * 3600 + 1},
    {"level_id": 101, "clear_time": True},
    {"level_id": 101, "clear_time": 60, "score": -1},
    {"level_id": 101, "clear_time": 60, "score": 1.5},
    {"level_id": 101},
    {"level_id": 101, "clear_time": 60, "stats": []},
    {"level_id": 101, "clear_time": 60, "stats": {"hits_taken": -1}},
    {"level_id": 101, "clear_time": 60, "stats": {"hits_taken": 1.5}},
    {"level_id": 101, "clear_time": 60, "stats": {"unknown": 1}},
])
def test_save_time_rejects_bad_payload(client, payload):
    login(client)
    response = client.post("/api/game/save-time", json=payload)
    assert response.status_code == 400
    assert client.saved == []


# MHD-SKELETON: 3 màn Mai Hắc Đế đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/mai-hac-de", 1),
    ("/gameplay/levels/mai-hac-de/2", 2),
    ("/gameplay/levels/mai-hac-de/3", 3),
])
def test_mai_hac_de_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/mai-hac-de/main.js" in page
    assert "trieu-quang-phuc/main.js" not in page and "ly-nam-de/main.js" not in page
    assert "Gánh vải" not in page


@pytest.mark.parametrize("level_id", [501, 502, 503])
def test_save_time_accepts_mai_hac_de_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_5_keeps_rescued(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_MHD_REINFORCE"} if chapter_id == 5 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rescued": 5, "rewards": ["SK_MHD_REINFORCE"]}
    assert client.put("/api/game/progress/5", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 5, data)]


# NQ-ENGINE E5: số cọc đã cắm ở màn 2 chương 7 (cột stakes, migration 013), 0–6.
@pytest.mark.parametrize("stakes, status", [(0, 200), (3, 200), (6, 200), (7, 400), (-1, 400), ("3", 400), (2.5, 400)])
def test_progress_put_stakes_range(client, monkeypatch, stakes, status):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: set())
    login(client)
    data = {**GOOD_PROGRESS, "stakes": stakes, "rewards": []}
    assert client.put("/api/game/progress/7", json=data).status_code == status
    if status == 200:
        assert client.progress_saved == [(USER["id"], 7, data)]


def test_progress_put_without_stakes_defaults_to_zero(client):
    # Tiến trình chương khác / tab mở trước migration 013 không có trường này.
    login(client)
    data = {key: value for key, value in GOOD_PROGRESS.items() if key != "stakes"}
    assert client.put("/api/game/progress/1", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 1, GOOD_PROGRESS)]


def test_progress_put_without_rescued_defaults_to_zero(client):
    # Tiến trình chương cũ (tab mở từ trước migration 009) không có trường này.
    login(client)
    data = {key: value for key, value in GOOD_PROGRESS.items() if key != "rescued"}
    assert client.put("/api/game/progress/1", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 1, GOOD_PROGRESS)]


# MHD-SKELETON: luật thành tựu chương 5 (migration 009, MHD-00 mục 9).
def test_mai_hac_de_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {501: 200.0, 502: 300.0, 503: 399.0}
    assert rules["MHD_CLEAR_1"](ctx({501: 90.0})) and not rules["MHD_CLEAR_2"](ctx({501: 90.0}))
    assert rules["MHD_CHAPTER"](ctx({503: 300.0}))
    assert rules["MHD_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["MHD_SPEED"](ctx({**fast, 503: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["MHD_SPEED"](ctx({401: 100.0, 402: 100.0, 403: 100.0}))
    assert not rules["TQP_SPEED"](ctx(fast))


# PH-SKELETON: 3 màn Phùng Hưng đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/phung-hung", 1),
    ("/gameplay/levels/phung-hung/2", 2),
    ("/gameplay/levels/phung-hung/3", 3),
])
def test_phung_hung_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/phung-hung/main.js" in page
    assert "mai-hac-de/main.js" not in page


@pytest.mark.parametrize("level_id", [601, 602, 603])
def test_save_time_accepts_phung_hung_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_6(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_PH_FIRE_DRUM"} if chapter_id == 6 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_PH_FIRE_DRUM"]}
    assert client.put("/api/game/progress/6", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 6, data)]


# PH-SKELETON: luật thành tựu chương 6 (migration 011, PH-00 mục 8).
def test_phung_hung_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {601: 200.0, 602: 300.0, 603: 399.0}
    assert rules["PH_CLEAR_1"](ctx({601: 90.0})) and not rules["PH_CLEAR_2"](ctx({601: 90.0}))
    assert rules["PH_CHAPTER"](ctx({603: 300.0}))
    assert rules["PH_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["PH_SPEED"](ctx({**fast, 603: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["MHD_SPEED"](ctx(fast))


# NQ-SKELETON: 3 màn Ngô Quyền đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/ngo-quyen", 1),
    ("/gameplay/levels/ngo-quyen/2", 2),
    ("/gameplay/levels/ngo-quyen/3", 3),
])
def test_ngo_quyen_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/ngo-quyen/main.js" in page
    assert "phung-hung/main.js" not in page


@pytest.mark.parametrize("level_id", [701, 702, 703])
def test_save_time_accepts_ngo_quyen_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_7(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_NQ_IRON_STAKE"} if chapter_id == 7 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_NQ_IRON_STAKE"]}
    assert client.put("/api/game/progress/7", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 7, data)]


# NQ-SKELETON: luật thành tựu chương 7 (migration 012, NQ-00 mục 8).
def test_ngo_quyen_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {701: 200.0, 702: 300.0, 703: 399.0}
    assert rules["NQ_CLEAR_1"](ctx({701: 90.0})) and not rules["NQ_CLEAR_2"](ctx({701: 90.0}))
    assert rules["NQ_CHAPTER"](ctx({703: 300.0}))
    assert rules["NQ_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["NQ_SPEED"](ctx({**fast, 703: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["PH_SPEED"](ctx(fast))


# DBL-SKELETON: 3 màn Đinh Bộ Lĩnh đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/dinh-bo-linh", 1),
    ("/gameplay/levels/dinh-bo-linh/2", 2),
    ("/gameplay/levels/dinh-bo-linh/3", 3),
])
def test_dinh_bo_linh_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/dinh-bo-linh/main.js" in page
    assert "ngo-quyen/main.js" not in page


@pytest.mark.parametrize("level_id", [801, 802, 803])
def test_save_time_accepts_dinh_bo_linh_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_8(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_DBL_DANG_CHAU"} if chapter_id == 8 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_DBL_DANG_CHAU"]}
    assert client.put("/api/game/progress/8", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 8, data)]


# DBL-SKELETON: luật thành tựu chương 8 (migration 014, DBL-00 mục 8).
def test_dinh_bo_linh_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {801: 200.0, 802: 300.0, 803: 399.0}
    assert rules["DBL_CLEAR_1"](ctx({801: 90.0})) and not rules["DBL_CLEAR_2"](ctx({801: 90.0}))
    assert rules["DBL_CHAPTER"](ctx({803: 300.0}))
    assert rules["DBL_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["DBL_SPEED"](ctx({**fast, 803: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["NQ_SPEED"](ctx(fast))


# LH-SKELETON: 3 màn Lê Hoàn đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/le-hoan", 1),
    ("/gameplay/levels/le-hoan/2", 2),
    ("/gameplay/levels/le-hoan/3", 3),
])
def test_le_hoan_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/le-hoan/main.js" in page
    assert "dinh-bo-linh/main.js" not in page


@pytest.mark.parametrize("level_id", [901, 902, 903])
def test_save_time_accepts_le_hoan_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_9(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_LH_TAM_LY"} if chapter_id == 9 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_LH_TAM_LY"]}
    assert client.put("/api/game/progress/9", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 9, data)]


# LH-SKELETON: luật thành tựu chương 9 (migration 015, LH-00 mục 8).
def test_le_hoan_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {901: 200.0, 902: 300.0, 903: 399.0}
    assert rules["LH_CLEAR_1"](ctx({901: 90.0})) and not rules["LH_CLEAR_2"](ctx({901: 90.0}))
    assert rules["LH_CHAPTER"](ctx({903: 300.0}))
    assert rules["LH_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["LH_SPEED"](ctx({**fast, 903: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["DBL_SPEED"](ctx(fast))


# LCU-SKELETON: 3 màn Lý Công Uẩn đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/ly-cong-uan", 1),
    ("/gameplay/levels/ly-cong-uan/2", 2),
    ("/gameplay/levels/ly-cong-uan/3", 3),
])
def test_ly_cong_uan_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/ly-cong-uan/main.js" in page
    assert "le-hoan/main.js" not in page


@pytest.mark.parametrize("level_id", [1001, 1002, 1003])
def test_save_time_accepts_ly_cong_uan_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_10(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_LCU_RONG_CUON"} if chapter_id == 10 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_LCU_RONG_CUON"]}
    assert client.put("/api/game/progress/10", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 10, data)]


# LCU-SKELETON: luật thành tựu chương 10 (migration 016, LCU-00 mục 8).
def test_ly_cong_uan_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {1001: 200.0, 1002: 300.0, 1003: 399.0}
    assert rules["LCU_CLEAR_1"](ctx({1001: 90.0})) and not rules["LCU_CLEAR_2"](ctx({1001: 90.0}))
    assert rules["LCU_CHAPTER"](ctx({1003: 300.0}))
    assert rules["LCU_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["LCU_SPEED"](ctx({**fast, 1003: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["LH_SPEED"](ctx(fast))


# ---- Tiến trình chương (SUTA-DB-01) ----

GOOD_PROGRESS = {"score": 2500, "books": 5, "rescued": 0, "stakes": 0, "level1Complete": True, "level2Complete": False,
                 "level3Complete": False, "rewards": ["SK_LE_CHAN_ARROW_RAIN"], "times": {"1": 83.2}}


# ---- Mở khoá chương trên trang chủ (HOME-UNLOCK) ----

def test_cleared_chapters_guest(client):
    assert client.get("/api/game/cleared-chapters").status_code == 401


def test_cleared_chapters_logged_in(client, monkeypatch):
    monkeypatch.setattr(api, "cleared_chapters", lambda user_id: [1] if user_id == USER["id"] else [])
    login(client)
    assert client.get("/api/game/cleared-chapters").json == {"status": "success", "chapters": [1]}


@pytest.mark.parametrize("method", ["get", "put", "delete"])
def test_progress_requires_session(client, method):
    response = getattr(client, method)("/api/game/progress/1", json=GOOD_PROGRESS)
    assert response.status_code == 401


def test_progress_unknown_chapter(client):
    login(client)
    assert client.get("/api/game/progress/11").status_code == 404


# BT-SKELETON: chương 2 (Bà Triệu) nhận tiến trình với phần thưởng của chương 2.
def test_progress_put_chapter_2(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"BUFF_BT_CRIT"} if chapter_id == 2 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["BUFF_BT_CRIT"]}
    assert client.put("/api/game/progress/2", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 2, data)]
    assert client.get("/api/game/progress/11").status_code == 404


def test_progress_put_normalizes(client):
    login(client)
    response = client.put("/api/game/progress/1", json={**GOOD_PROGRESS, "extra": 1})
    assert response.status_code == 200
    assert client.progress_saved == [(USER["id"], 1, GOOD_PROGRESS)]


@pytest.mark.parametrize("patch", [
    {"score": -1},
    {"score": 1.5},
    {"books": 100},
    {"rescued": 6},
    {"rescued": -1},
    {"rescued": "3"},
    {"rescued": True},
    {"level2Complete": 1},
    {"rewards": ["KHONG_CO"]},
    {"rewards": ["SK_LE_CHAN_ARROW_RAIN", "SK_LE_CHAN_ARROW_RAIN"]},
    {"rewards": "SK_LE_CHAN_ARROW_RAIN"},
    {"times": {"4": 10}},
    {"times": {"1": 0}},
    {"times": []},
])
def test_progress_put_rejects_bad_payload(client, patch):
    login(client)
    response = client.put("/api/game/progress/1", json={**GOOD_PROGRESS, **patch})
    assert response.status_code == 400
    assert client.progress_saved == []


# ---- BXH + thành tựu (SUTA-DB-01) ----

@pytest.mark.parametrize("scope, expected", [
    ("all", (None, None)),
    ("chapter-1", (1, None)),
    ("level-103", (None, 103)),
    ("chapter-2", (2, None)),
    ("level-201", (None, 201)),
    ("chapter-3", (3, None)),
    ("level-303", (None, 303)),
    ("chapter-4", (4, None)),
    ("level-403", (None, 403)),
    ("chapter-5", (5, None)),
    ("level-503", (None, 503)),
    ("chapter-6", (6, None)),
    ("level-603", (None, 603)),
    ("chapter-7", (7, None)),
    ("level-703", (None, 703)),
    ("chapter-8", (8, None)),
    ("level-803", (None, 803)),
    ("chapter-9", (9, None)),
    ("level-903", (None, 903)),
    ("chapter-10", (10, None)),
    ("level-1003", (None, 1003)),
])
def test_leaderboard_scope(client, monkeypatch, scope, expected):
    calls = []
    monkeypatch.setattr(api, "get_leaderboard", lambda chapter_id, level_id, limit, user_id: calls.append(
        (chapter_id, level_id, user_id)) or {"data": [], "me": None, "levels_total": 3})
    login(client)
    response = client.get(f"/api/game/leaderboard?scope={scope}")
    assert response.status_code == 200
    assert calls == [(*expected, USER["id"])]


@pytest.mark.parametrize("scope", ["chapter-11", "level-104", "level-204", "level-304", "level-404", "level-504", "level-604", "level-704", "level-804", "level-904", "level-1004", "level-", "level-abc", "foo", "chapter-1x"])
def test_leaderboard_bad_scope(client, scope):
    assert client.get(f"/api/game/leaderboard?scope={scope}").status_code == 400


# ---- Trắc nghiệm /quiz (SUTA-QUIZ-LB) ----

def test_quiz_leaderboard_scope(client, monkeypatch):
    calls = []
    monkeypatch.setattr(api, "get_quiz_leaderboard", lambda limit, user_id: calls.append(
        (limit, user_id)) or {"data": [], "me": None})
    login(client)
    response = client.get("/api/game/leaderboard?scope=quiz")
    assert response.status_code == 200 and response.json["kind"] == "quiz"
    assert calls == [(api.LEADERBOARD_LIMIT, USER["id"])]


def test_quiz_result_requires_session(client, monkeypatch):
    saved = []
    monkeypatch.setattr(api, "save_quiz_result", lambda *args: saved.append(args))
    response = client.post("/api/quiz/result", json={"question_count": 10, "correct_count": 7, "time_seconds": 42})
    assert response.status_code == 401 and saved == []


def test_quiz_result_saved_for_session_user(client, monkeypatch):
    saved = []
    monkeypatch.setattr(api, "save_quiz_result", lambda *args: saved.append(args))
    login(client)
    response = client.post("/api/quiz/result",
                           json={"question_count": 10, "correct_count": 7, "time_seconds": 42.256})
    assert response.status_code == 200
    assert saved == [(USER["id"], 10, 7, 42.26)]


@pytest.mark.parametrize("patch", [
    {"question_count": 0},
    {"question_count": 201},
    {"question_count": "10"},
    {"correct_count": 11},
    {"correct_count": -1},
    {"correct_count": True},
    {"time_seconds": 0},
    {"time_seconds": -5},
    {"time_seconds": 24 * 3600 + 1},
    {"time_seconds": "42"},
])
def test_quiz_result_rejects_bad_payload(client, monkeypatch, patch):
    saved = []
    monkeypatch.setattr(api, "save_quiz_result", lambda *args: saved.append(args))
    login(client)
    payload = {"question_count": 10, "correct_count": 7, "time_seconds": 42, **patch}
    assert client.post("/api/quiz/result", json=payload).status_code == 400
    assert saved == []


# ---- Avatar (SUTA-DB-01, migration 002) ----

def test_change_avatar(client, monkeypatch):
    changed = []
    monkeypatch.setattr(api, "set_avatar", lambda user_id, avatar: changed.append((user_id, avatar)))
    assert client.post("/api/auth/avatar", json={"avatar": "female"}).status_code == 401
    login(client)
    for bad in ["robot", "", None, ["female"], {"a": 1}]:
        assert client.post("/api/auth/avatar", json={"avatar": bad}).status_code == 400
    response = client.post("/api/auth/avatar", json={"avatar": "female"})
    assert response.json == {"status": "success", "avatar": "female"}
    assert changed == [(USER["id"], "female")]


@pytest.mark.parametrize("avatar, ok", [(None, True), ("female", True), ("robot", False), (["male"], False)])
def test_register_avatar(client, monkeypatch, avatar, ok):
    created = []
    monkeypatch.setattr(api, "exists", lambda username: False)
    monkeypatch.setattr(api, "create", lambda *args: created.append(args))
    payload = {"username": "moi", "password": "x", "name": "Mới", "gender": "male"}
    if avatar is not None:
        payload["avatar"] = avatar
    result = client.post("/api/auth/register", json=payload).json
    assert (result["status"] == "success") is ok
    assert created == ([("moi", "x", "Mới", avatar or "male", "male")] if ok else [])


# ---- Giới tính -> nhân vật nam/nữ trong màn chơi (TT-HERO-01, migration 004) ----

@pytest.mark.parametrize("gender, ok", [("female", True), ("male", True), (None, False),
                                        ("robot", False), ("", False), (["male"], False)])
def test_register_requires_gender(client, monkeypatch, gender, ok):
    created = []
    monkeypatch.setattr(api, "exists", lambda username: False)
    monkeypatch.setattr(api, "create", lambda *args: created.append(args))
    payload = {"username": "moi", "password": "x", "name": "Mới"}
    if gender is not None:
        payload["gender"] = gender
    result = client.post("/api/auth/register", json=payload).json
    assert (result["status"] == "success") is ok
    assert created == ([("moi", "x", "Mới", "male", gender)] if ok else [])


def test_change_gender(client, monkeypatch):
    changed = []
    monkeypatch.setattr(api, "set_gender", lambda user_id, gender: changed.append((user_id, gender)))
    assert client.post("/api/auth/gender", json={"gender": "male"}).status_code == 401
    login(client)
    for bad in ["robot", "", None, ["male"], {"a": 1}]:
        assert client.post("/api/auth/gender", json={"gender": bad}).status_code == 400
    response = client.post("/api/auth/gender", json={"gender": "male"})
    assert response.json == {"status": "success", "gender": "male"}
    assert changed == [(USER["id"], "male")]
    assert client.get("/api/auth/me").json["gender"] == "female"


# ---- Thư viện lịch sử: 1 template + backend/data/library_heroes.json ----

def test_library_hero_pages_render(client):
    from pathlib import Path
    from backend.routes.pages import load_library_heroes

    static = Path(__file__).resolve().parent.parent / "frontend" / "static"
    heroes = load_library_heroes()
    assert len(heroes) == 16
    for slug, hero in heroes.items():
        response = client.get(f"/history_library/{slug}")
        assert response.status_code == 200, slug
        page = response.get_data(as_text=True)
        assert page.count("<article class=\"epic-card") == len(hero["cards"])
        assert "/static/css/library.css" in page and "/static/js/library.js" in page
        characters = static / "assets" / "images" / "characters"
        webp = hero["image"].replace(".png", ".webp")
        for path in (characters / "avatar" / hero["image"], characters / "library" / hero["image"],
                     characters / "avatar" / "thumb" / webp, characters / "library" / "web" / webp):
            assert path.is_file(), (slug, path)
            assert path.name.split(".")[0] in page or path.suffix == ".png", (slug, path)


def test_library_unknown_hero_404(client):
    assert client.get("/history_library/khong-co").status_code == 404


# ---- Trang chủ nạp cửa sổ khi cần (HOME-LAZY-01) ----

def test_home_page_has_no_modals(client):
    page = client.get("/").get_data(as_text=True)
    assert "js/home/main.js" in page
    for marker in ("timeline-modal", "leaderboard-modal", "achievement-modal", "loginModal",
                   "chapterModalOverlay", "characters/avatar/"):
        assert marker not in page, marker


@pytest.mark.parametrize("name, marker", [
    ("timeline", 'id="timeline-modal"'),
    ("leaderboard", 'id="leaderboard-modal"'),
    ("achievements", 'id="achievement-modal"'),
    ("login", 'id="profileModal"'),
    ("chapter", 'id="heroSelectModal"'),
])
def test_home_component(client, name, marker):
    from pathlib import Path

    response = client.get(f"/components/home/{name}")
    assert response.status_code == 200 and marker in response.get_data(as_text=True)
    static = Path(__file__).resolve().parent.parent / "frontend" / "static"
    assert (static / "js" / "home" / f"{name}.js").is_file()


@pytest.mark.parametrize("name", ["khong-co", "..%2Fhome", "home"])
def test_home_component_unknown(client, name):
    assert client.get(f"/components/home/{name}").status_code == 404


# BT-ENGINE E1: route gameplay đi qua render_chapter_level() — mọi URL cũ/mới của
# Trưng Trắc vẫn trả đúng template chương + đúng màn.
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/trung-trac", 1),
    ("/gameplay/level/Trung_Trac/trung-trac.html", 1),
    ("/gameplay/levels/trung-trac/2", 2),
    ("/gameplay/levels/trung-trac/3", 3),
])
def test_chapter_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/trung-trac/main.js" in page


# BT-SKELETON: 3 màn Bà Triệu đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/ba-trieu", 1),
    ("/gameplay/levels/ba-trieu/2", 2),
    ("/gameplay/levels/ba-trieu/3", 3),
])
def test_ba_trieu_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/ba-trieu/main.js" in page
    assert "trung-trac/main.js" not in page


@pytest.mark.parametrize("level_id", [201, 202, 203])
def test_save_time_accepts_ba_trieu_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


# BT-REWARD: luật thành tựu chương 2 (hàm thuần, không cần DB).
def test_ba_trieu_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times, stats=None):
        return {"best_times": best_times, "stats": stats or {}}

    fast_bt = {201: 200.0, 202: 300.0, 203: 399.0}
    assert rules["BT_CLEAR_1"](ctx({201: 90.0})) and not rules["BT_CLEAR_2"](ctx({201: 90.0}))
    assert rules["BT_CHAPTER"](ctx({203: 300.0}))
    assert rules["BT_SPEED"](ctx(fast_bt))                       # 899 s < 15 phút
    assert not rules["BT_SPEED"](ctx({**fast_bt, 203: 400.0}))   # đúng 900 s -> chưa đạt
    assert not rules["BT_SPEED"](ctx({201: 100.0, 202: 100.0}))  # thiếu màn 3
    # Hai chương tính riêng: thời gian chương 2 không mở "thần tốc" chương 1 và ngược lại.
    assert not rules["TT_SPEED"](ctx(fast_bt))
    assert not rules["BT_SPEED"](ctx({101: 100.0, 102: 100.0, 103: 100.0}))


# LND-SKELETON: 3 màn Lý Nam Đế đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/ly-nam-de", 1),
    ("/gameplay/levels/ly-nam-de/2", 2),
    ("/gameplay/levels/ly-nam-de/3", 3),
])
def test_ly_nam_de_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/ly-nam-de/main.js" in page
    assert "ba-trieu/main.js" not in page and "trung-trac/main.js" not in page


@pytest.mark.parametrize("level_id", [301, 302, 303])
def test_save_time_accepts_ly_nam_de_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_3(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_LND_TIDE"} if chapter_id == 3 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_LND_TIDE"]}
    assert client.put("/api/game/progress/3", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 3, data)]


# LND-SKELETON: luật thành tựu chương 3 (migration 007, LND-00 mục 9).
def test_ly_nam_de_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {301: 200.0, 302: 300.0, 303: 399.0}
    assert rules["LND_CLEAR_1"](ctx({301: 90.0})) and not rules["LND_CLEAR_2"](ctx({301: 90.0}))
    assert rules["LND_CHAPTER"](ctx({303: 300.0}))
    assert rules["LND_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["LND_SPEED"](ctx({**fast, 303: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["LND_SPEED"](ctx({201: 100.0, 202: 100.0, 203: 100.0}))
    assert not rules["BT_SPEED"](ctx(fast))


# TQP-SKELETON: 3 màn Triệu Việt Vương đi qua render_chapter_level().
@pytest.mark.parametrize("url, level", [
    ("/gameplay/levels/trieu-quang-phuc", 1),
    ("/gameplay/levels/trieu-quang-phuc/2", 2),
    ("/gameplay/levels/trieu-quang-phuc/3", 3),
])
def test_trieu_quang_phuc_level_routes(client, url, level):
    response = client.get(url)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    assert f'data-level="{level}"' in page
    assert "js/levels/trieu-quang-phuc/main.js" in page
    assert "ly-nam-de/main.js" not in page and "ba-trieu/main.js" not in page


@pytest.mark.parametrize("level_id", [401, 402, 403])
def test_save_time_accepts_trieu_quang_phuc_levels(client, level_id):
    login(client)
    response = client.post("/api/game/save-time", json={"level_id": level_id, "clear_time": 60})
    assert response.status_code == 200
    assert client.saved[-1][1] == level_id


def test_progress_put_chapter_4(client, monkeypatch):
    monkeypatch.setattr(api, "known_reward_ids", lambda chapter_id: {"SK_TQP_DRAGON_CLAW"} if chapter_id == 4 else set())
    login(client)
    data = {**GOOD_PROGRESS, "rewards": ["SK_TQP_DRAGON_CLAW"]}
    assert client.put("/api/game/progress/4", json=data).status_code == 200
    assert client.progress_saved == [(USER["id"], 4, data)]


# TQP-SKELETON: luật thành tựu chương 4 (migration 008, TQP-00 mục 9).
def test_trieu_quang_phuc_achievement_rules():
    from backend.services.game_service import ACHIEVEMENT_RULES as rules

    def ctx(best_times):
        return {"best_times": best_times, "stats": {}}

    fast = {401: 200.0, 402: 300.0, 403: 399.0}
    assert rules["TQP_CLEAR_1"](ctx({401: 90.0})) and not rules["TQP_CLEAR_2"](ctx({401: 90.0}))
    assert rules["TQP_CHAPTER"](ctx({403: 300.0}))
    assert rules["TQP_SPEED"](ctx(fast))                        # 899 s < 15 phút
    assert not rules["TQP_SPEED"](ctx({**fast, 403: 400.0}))    # đúng 900 s -> chưa đạt
    assert not rules["TQP_SPEED"](ctx({301: 100.0, 302: 100.0, 303: 100.0}))
    assert not rules["LND_SPEED"](ctx(fast))


def test_static_assets_are_cached_but_code_is_not(client):
    image = client.get("/static/assets/images/shared/sprites-32bit/fx/FX_CHARGE_AURA/fx_charge_aura_build_back.png")
    assert image.status_code == 200
    assert image.cache_control.max_age == 24 * 60 * 60
    assert image.cache_control.public
    assert not image.cache_control.no_cache
    # ASSET-CACHE-01: manifest JSON luôn hỏi lại server (304 khi không đổi) để
    # chép asset mới có tác dụng ngay, không đợi hết 24 h.
    manifest_url = "/static/assets/images/shared/sprites-32bit/manifest_shared.json"
    manifest = client.get(manifest_url)
    assert manifest.status_code == 200
    assert manifest.cache_control.no_cache
    assert manifest.cache_control.max_age is None
    assert not manifest.cache_control.public
    again = client.get(manifest_url, headers={"If-None-Match": manifest.headers["ETag"]})
    assert again.status_code == 304
    assert again.cache_control.no_cache
    code = client.get("/static/js/engine/main.js")
    assert code.status_code == 200
    assert code.cache_control.max_age != 24 * 60 * 60
