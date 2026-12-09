# REPORT LH-ENGINE — Cơ chế chung mới cho chương 9

Ngày: 30/11/2026 • **PASS**. Chơi thử bằng mô phỏng `update(1/60)` trên trình duyệt thật, chưa chơi tay.
Task card: [SUTA_LH_TASK_ENGINE_01.md](SUTA_LH_TASK_ENGINE_01.md). Yêu cầu người dùng: "Làm LH-ENGINE", sau đó duyệt task card ("Duyệt, code đi").

## Hiện trạng / đo trước khi sửa
- `lurker` chỉ biết ngoi lên chồm cắn, không ném đạn. Đạn trúng chỉ trừ máu hoặc gây choáng, không có đạn nào kéo người chơi.
- `gust` cộng `windVx` mà không kiểm `grounded`, nên engine **đã** đẩy người chơi cả lúc đang nhảy. Vì vậy E2 không cần sửa code.
- `pytest tests` trước khi sửa: 194 passed, 1 skipped (lần chạy lúc commit `62cf1d7`).

## Quyết định (người dùng chốt 30/11/2026, theo đề xuất)
- **Q1:** lao móc trúng thì −1 máu và người chơi bị kéo 64 px trong 0,25 s về phía người ném. Lúc bị kéo không điều khiển được. Lực kéo dừng ở mép hố/khe sông (không kéo rơi xuống nước) và dừng cách người ném 8 px.
- **Q2:** lính thủy nổi tại chỗ (không chồm), ném 1 lao rồi lặn. Chạm thân lính không mất máu. Lúc lính nổi thì chém được; `upTime` 1,2 s.
- **Q3:** gió không thêm cờ `air`, chỉ đo xác nhận. Muốn đẩy mạnh hơn thì tăng `force` ở dữ liệu màn.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `js/engine/hazards.js` | Lurker có cờ `lurkThrow` → `updateLurkThrow`: nổi tại chỗ, quay về người chơi, đạn rời tay ở hit_frame của `throw`. Lurker bị loại khỏi nhánh ném chung. `hitPlayer` gọi `startPull` khi đạn có `pull` |
| `js/engine/player.js` | `p.pull` bỏ qua phím như choáng, không cộng gió. Thêm `limitPull` kẹp bước kéo theo quãng còn lại, `stopX` và mép hố |
| `js/engine/state.js`, `damage.js` | Thêm trường `player.pull: null`. `respawnAfterFall` xoá `p.pull` |
| `js/engine/chapter.js` | Hợp đồng: `lurkThrow`, `throwAt?`, `anims.throw?`, `projectiles[…].pull` |
| `js/levels/le-hoan/{config,level1,chapter}.js` | Thêm `hookSpear`, `waterSoldier`, `caveSnake`, `gust`, `ENGINE_TEST`. Thêm layout `engineTestLayout()` và `testLayout: 'engine'`. `LEVEL_SPRITES[1]` thêm `EN_DBL_SQ_ARCHER`, `EN_DBL_CAVE_SNAKE`, `PJ_CROSSBOW_BOLT` |
| `.claude/rules/{engine,le-hoan-gameplay}.md` | Mục "Cơ chế LH-ENGINE", ghi chú gió đẩy lúc nhảy, layout thử |
| `docs/SUTA_LH_TASK_ENGINE_01.md` (mới), `docs/SUTA_LH_TASK_00.md`, `docs/REPORT_LH-ENGINE.md` (mới) | Task card, link lộ trình, report |

Không sửa file nào của chương 1–8. Thay đổi hành vi nhỏ ngoài yêu cầu: không có.

## Kết quả test
Server `su-ta-flask-5057`, trang `/gameplay/levels/le-hoan?layout=engine&debug=1`. Ô trình duyệt bị bóp nhịp (đồng hồ màn chạy chậm khoảng 15 lần), nên mọi số đo dưới đây lấy bằng cách gọi `update(1/60)` từng frame.

| # | Test | Kết quả |
|---|---|---|
| G1 | `pytest tests` | PASS — 194 passed, 1 skipped (`test_app.py` skip vì thiếu `SUTA_TEST_DATABASE_URL`, không đổi backend) |
| G2 | Lính thủy | PASS. Ngoài tầm 220 px thì ẩn. Vào tầm thì báo bọt 0,6 s → nổi (animation `throw`, quay trái về người chơi) → ném lao 0,27 s sau khi nổi (hit_frame) → lặn sau 1,2 s → nghỉ 1,5 s. Mỗi lần nổi đúng **1** lao (2 lần nổi liên tiếp, 2 lao). Thân chồng lên người chơi 20 frame: máu 5 → 5. Chém lúc nổi: máu lính 2 → 1. Chém lúc ẩn: 2 → 2 |
| G3 | Lao kéo | PASS. Đứng xa mép nước: bị kéo **64,0 px** trong 0,267 s (16 frame; đặt 0,25 s), máu −1. Đứng ở x 200, mép sông 256: bị kéo 30 px, dừng ở mép phải 255 (mép sông −1), vẫn đứng trên đất, không rơi sông. Giữ ← kèm bấm nhảy + lướt trong lúc kéo: vẫn đi đủ +64 px, không lướt; thả ra thì đi lại bình thường. Lao nhắm từ dưới nước lên bờ cao (mặt đất 232): bay chéo lên (vx −0,98, vy −0,21) và trúng; bị kéo 38 px, dừng ở mép 1023. Đạn không có `pull` (đạn bùn chương 8) trúng: −1 máu, `p.pull` null |
| G4 | Gió | PASS. Nhảy tại chỗ lúc `active` (`force` 90): lệch **−54 px**, bay 0,68 s (theo lý thuyết 90 × 0,68 ≈ 61). Lúc `off`: lệch 0. Bị kéo lúc gió `active`: đi đúng 64,0 px, không cộng gió. Chương 7 (`?layout=engine`) gió `force` 120 trong 20 frame: −38 px (lý thuyết 40). Chưa đo riêng tác dụng nấp gió `shelters` vì phần này không sửa |
| G5 | Lurker cũ | PASS. Rắn hang (layout chương 9): warn → attack (gây sát thương, −1 máu) → dive, 0 đạn. Cá sấu chương 4 (`?layout=engine`): warn/attack/dive/hidden, chồm cao 56 px, gây sát thương, 0 đạn |
| G6 | F2, `?viewer=1`, console | PASS. F2 vẽ nhãn hazard. Viewer mở được. Console: chỉ có cảnh báo `stage_length` của `maps_dbl.json` (do mượn map chương 8), không có lỗi |
| G7 | Hồi quy | PASS (chỉ nạp trang + mô phỏng các cơ chế liên quan). Đã nạp: 3 màn Trưng Trắc, `?layout=p2`, `?layout=skills`; `?layout=engine` màn 1 chương 2, 3, 5, 6; 3 màn khung chương 9. Cuối loạt không có lỗi console. Đã mô phỏng: cá sấu chương 4, gió chương 7, thrower chương 8. **Chưa chơi tay** |
| G8 | Giao diện | PASS ở 812×375: canvas 523×221, trang không tràn ngang (scrollWidth 812). Câu "Bạn bị lao móc kéo về phía mép nước!" hiện trên khung chơi, không che ô máu. Desktop xem ở cỡ pane mặc định |

## Vấn đề asset
- Không có ảnh mới. Lính thủy dùng tạm cung thủ `EN_DBL_SQ_ARCHER`, đứng gần như trên mặt nước, chưa chìm nửa người. Lao móc dùng tạm mũi tên `PJ_CROSSBOW_BOLT`. Cả hai chờ `LH_ART_02`.
- Gió chưa có ảnh, đang vẽ vệt gió bằng code (`LH_ART_01`).

## Câu hỏi cho team / TODO
- Lính thủy nổi giữa sông, kiếm người chơi không với tới nếu người chơi đứng trên bờ. Thiết kế màn 2 (LH-L2) cần đặt lính sát bờ, hoặc cho người chơi đứng trên cọc/thuyền, để còn đường phản đòn.
- Tiếp theo: prompt Codex `LH_ART_01` (`/codex-prompt`), rồi đến LH-L1.
