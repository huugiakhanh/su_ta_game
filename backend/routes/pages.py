import json
from pathlib import Path

from flask import Blueprint, render_template, session

from backend.repositories.user_repository import find_by_id


# Nội dung trang nhân vật Thư viện lịch sử (slug trong URL -> dữ liệu), dùng chung
# template library/hero.html. Đọc lại mỗi request để sửa JSON là thấy ngay.
LIBRARY_HEROES_FILE = Path(__file__).resolve().parent.parent / "data" / "library_heroes.json"


def load_library_heroes():
    with LIBRARY_HEROES_FILE.open(encoding="utf-8") as file:
        return json.load(file)


pages_bp = Blueprint("pages", __name__)

@pages_bp.get("/")
def home():
    return render_template("home.html")


# Cửa sổ của trang chủ, tải khi người chơi bấm lần đầu (HOME-LAZY-01) — khớp
# COMPONENTS ở frontend/static/js/home/loader.js.
HOME_COMPONENTS = {"timeline", "leaderboard", "achievements", "login", "chapter"}


@pages_bp.get("/components/home/<name>")
def home_component(name):
    if name not in HOME_COMPONENTS:
        return "Không có thành phần này.", 404
    return render_template(f"components/home/{name}.html")



# LIBRARY
@pages_bp.get("/history")
def history_library_timeline():
    return render_template("history.html")

@pages_bp.get("/history_library/<hero_name>")
def history_hero_detail(hero_name):
    hero = load_library_heroes().get(hero_name)
    if hero is None:
        return "Trang nhân vật này chưa được tạo hoặc đang cập nhật!", 404
    return render_template("library/hero.html", hero=hero)


# QUIZ
@pages_bp.get("/quiz")
def quiz_view():
    return render_template("/quiz.html")


# GAME PLAY
def render_chapter_level(slug, level_id, title):
    """Màn chơi của một chương: template `gameplay/levels/<slug>.html` dùng chung
    3 màn của chương (BT-ENGINE). Đã đăng nhập thì truyền giới tính tài khoản
    (None nếu tài khoản cũ chưa chọn) để màn chơi biết nhân vật ngay — TT-HERO-01."""
    user_id = session.get("user_id")
    user = find_by_id(user_id) if user_id else None
    return render_template(
        f"gameplay/levels/{slug}.html",
        level_id=level_id,
        title=title,
        logged_in=user is not None,
        player_gender=user["gender"] if user else None,
    )


@pages_bp.get("/gameplay/level/Trung_Trac/trung-trac.html")
@pages_bp.get("/gameplay/levels/trung-trac")
def trung_trac():
    return render_chapter_level("trung-trac", 1, "Màn 1: Vượt ải")

@pages_bp.get("/gameplay/level/level%20test/level-test-inline.html")
@pages_bp.get("/gameplay/level/level test/level-test-inline.html")
@pages_bp.get("/gameplay/levels/level-test")
def level_test():
    return render_template("gameplay/levels/level-test.html")

@pages_bp.get("/gameplay/levels/trung-trac/2")
def trung_trac_level_2():
    return render_chapter_level("trung-trac", 2, "Màn 2: Chiêu mộ hiền tài")


@pages_bp.get("/gameplay/levels/trung-trac/3")
def trung_trac_level_3():
    return render_chapter_level("trung-trac", 3, "Màn 3: Trận Luy Lâu")


# Chương Bà Triệu (BT-SKELETON): khung 3 màn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/ba-trieu")
def ba_trieu():
    return render_chapter_level("ba-trieu", 1, "Màn 1: Rừng núi Nưa")


@pages_bp.get("/gameplay/levels/ba-trieu/2")
def ba_trieu_level_2():
    return render_chapter_level("ba-trieu", 2, "Màn 2: Chiêu mộ hiền tài")


@pages_bp.get("/gameplay/levels/ba-trieu/3")
def ba_trieu_level_3():
    return render_chapter_level("ba-trieu", 3, "Màn 3: Chiến lũy Bồ Điền")


# Chương Lý Nam Đế (LND-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/ly-nam-de")
def ly_nam_de():
    return render_chapter_level("ly-nam-de", 1, "Màn 1: Từ quan chiêu binh")


@pages_bp.get("/gameplay/levels/ly-nam-de/2")
def ly_nam_de_level_2():
    return render_chapter_level("ly-nam-de", 2, "Màn 2: Chiêu mộ hiền tài")


@pages_bp.get("/gameplay/levels/ly-nam-de/3")
def ly_nam_de_level_3():
    return render_chapter_level("ly-nam-de", 3, "Màn 3: Công phá thành Long Biên")


# Chương Triệu Việt Vương (TQP-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/trieu-quang-phuc")
def trieu_quang_phuc():
    return render_chapter_level("trieu-quang-phuc", 1, "Màn 1: Tuổi trẻ rèn luyện")


@pages_bp.get("/gameplay/levels/trieu-quang-phuc/2")
def trieu_quang_phuc_level_2():
    return render_chapter_level("trieu-quang-phuc", 2, "Màn 2: Hiền tài Dạ Trạch")


@pages_bp.get("/gameplay/levels/trieu-quang-phuc/3")
def trieu_quang_phuc_level_3():
    return render_chapter_level("trieu-quang-phuc", 3, "Màn 3: Đại phá Dương Sàn")


# Chương Mai Hắc Đế (MHD-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/mai-hac-de")
def mai_hac_de():
    return render_chapter_level("mai-hac-de", 1, "Màn 1: Gánh cống Hoan Châu")


@pages_bp.get("/gameplay/levels/mai-hac-de/2")
def mai_hac_de_level_2():
    return render_chapter_level("mai-hac-de", 2, "Màn 2: Dựng cờ Vạn An")


@pages_bp.get("/gameplay/levels/mai-hac-de/3")
def mai_hac_de_level_3():
    return render_chapter_level("mai-hac-de", 3, "Màn 3: Công phá Tống Bình")


# Chương Phùng Hưng (PH-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/phung-hung")
def phung_hung():
    return render_chapter_level("phung-hung", 1, "Màn 1: Trai tráng Đường Lâm")


@pages_bp.get("/gameplay/levels/phung-hung/2")
def phung_hung_level_2():
    return render_chapter_level("phung-hung", 2, "Màn 2: Tụ nghĩa chiêu hiền")


@pages_bp.get("/gameplay/levels/phung-hung/3")
def phung_hung_level_3():
    return render_chapter_level("phung-hung", 3, "Màn 3: Vây phủ Tống Bình")


# Chương Ngô Quyền (NQ-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/ngo-quyen")
def ngo_quyen():
    return render_chapter_level("ngo-quyen", 1, "Màn 1: Hành quân ra Bắc")


@pages_bp.get("/gameplay/levels/ngo-quyen/2")
def ngo_quyen_level_2():
    return render_chapter_level("ngo-quyen", 2, "Màn 2: Trận địa cọc ngầm")


@pages_bp.get("/gameplay/levels/ngo-quyen/3")
def ngo_quyen_level_3():
    return render_chapter_level("ngo-quyen", 3, "Màn 3: Đại thắng Bạch Đằng")


# Chương Đinh Bộ Lĩnh (DBL-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/dinh-bo-linh")
def dinh_bo_linh():
    return render_chapter_level("dinh-bo-linh", 1, "Màn 1: Cờ lau Hoa Lư")


@pages_bp.get("/gameplay/levels/dinh-bo-linh/2")
def dinh_bo_linh_level_2():
    return render_chapter_level("dinh-bo-linh", 2, "Màn 2: Chiêu mộ hiền tài")


@pages_bp.get("/gameplay/levels/dinh-bo-linh/3")
def dinh_bo_linh_level_3():
    return render_chapter_level("dinh-bo-linh", 3, "Màn 3: Phá thành Đỗ Động")


# Chương Lê Hoàn (LH-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/le-hoan")
def le_hoan():
    return render_chapter_level("le-hoan", 1, "Màn 1: Thập đạo tướng quân")


@pages_bp.get("/gameplay/levels/le-hoan/2")
def le_hoan_level_2():
    return render_chapter_level("le-hoan", 2, "Màn 2: Chiêu mộ hiền tài")


@pages_bp.get("/gameplay/levels/le-hoan/3")
def le_hoan_level_3():
    return render_chapter_level("le-hoan", 3, "Màn 3: Phá Tống")


# Chương Lý Công Uẩn (LCU-SKELETON): khung 3 màn bằng asset mượn, chưa mở trên trang chủ.
@pages_bp.get("/gameplay/levels/ly-cong-uan")
def ly_cong_uan():
    return render_chapter_level("ly-cong-uan", 1, "Màn 1: Từ mái chùa đến kinh đô")


@pages_bp.get("/gameplay/levels/ly-cong-uan/2")
def ly_cong_uan_level_2():
    return render_chapter_level("ly-cong-uan", 2, "Màn 2: Thuận lòng người")


@pages_bp.get("/gameplay/levels/ly-cong-uan/3")
def ly_cong_uan_level_3():
    return render_chapter_level("ly-cong-uan", 3, "Màn 3: Rồng bay lên")
