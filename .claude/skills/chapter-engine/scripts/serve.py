"""Server tạm cho hồi quy: backend hiện tại, JS/CSS/template lấy từ <gốc>, kèm bot. Không ghi vào repo.

Chạy từ gốc repo, hai tiến trình nền:
python .claude/skills/chapter-engine/scripts/serve.py 5070 <thư mục bản cũ>
python .claude/skills/chapter-engine/scripts/serve.py 5071 .

Bản cũ: git archive <commit> backend frontend/templates frontend/static/js frontend/static/css | tar -x -C <thư mục>
Dừng bằng cách dừng đúng tiến trình đã bật.
"""
import sys
from pathlib import Path

if len(sys.argv) != 3:
    raise SystemExit(__doc__)
sys.path.insert(0, ".")
from flask import request, send_from_directory  # noqa: E402
from jinja2 import FileSystemLoader  # noqa: E402
from backend import create_app  # noqa: E402

base = Path(sys.argv[2]).resolve()
here = Path(__file__).resolve().parent
app = create_app()
app.jinja_loader = FileSystemLoader(str(base / "frontend/templates"))


@app.before_request
def files():
    path = request.path
    if path == "/static/js/_regression_bot.js":
        return send_from_directory(here, "regression_bot.js", max_age=0)
    if path.startswith(("/static/js/", "/static/css/")):
        return send_from_directory(base / "frontend/static", path[len("/static/"):], max_age=0)


app.run(host="127.0.0.1", port=int(sys.argv[1]), debug=False, threaded=True)
