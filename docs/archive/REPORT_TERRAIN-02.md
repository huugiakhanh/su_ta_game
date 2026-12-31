# REPORT TERRAIN-02 — Nền đất đồng bộ với mép hố, bờ sông

Task card: [SUTA_TERRAIN_TASK_02.md](SUTA_TERRAIN_TASK_02.md) • Prompt Codex: [gốc](CODEX_PROMPT_TERRAIN_ART_02.md), sửa [1](CODEX_PROMPT_TERRAIN_ART_02_FIX.md), [2](CODEX_PROMPT_TERRAIN_ART_02_FIX2.md), [3](CODEX_PROMPT_TERRAIN_ART_02_FIX3.md) • Trước đó: [TERRAIN-01](REPORT_TERRAIN-01.md)

## Quyết định người dùng chốt

- Đất theo màu bờ sông; cỏ mảnh, ngọn rủ như mép hố; một bộ nền cho mọi chương.
- Mép hố, bờ sông chỉ sửa phần giáp nền, phía trong giữ như đã duyệt.
- Đã chơi thử bản ghép và duyệt.

## Đã làm

- Asset: thêm `TILESET_GROUND_SOIL` (bức liền 8×4 ô), `TILESET_GROUND_TOP` (cỏ, góc, sườn); thay 4 prop `PROP_PIT_EDGE_*`, `PROP_RIVER_BANK_*`; gỡ `TILESET_GROUND_DEEP` khỏi bản chạy.
- Engine: `tiles.soil`, `tiles.top` thay `deep` (`shared-terrain.js`, `assets.js`, `chapter.js`); `render/terrain.js` lát đất theo toạ độ thế giới rồi vẽ đè cỏ, góc, sườn.
- Ô `inner-*` không vẽ lớp phủ: ảnh có trọn dải cỏ 16 px, lẹm vào thân bậc cao.

## Kết quả kiểm tra

| Mục | Kết quả |
|---|---|
| `pytest tests` | PASS — 206 đạt, 1 bỏ qua (`test_app.py` cần DB test, chưa chạy) |
| Hồi quy vật lý 52 lượt (30 màn, 22 lượt layout thử) | PASS — trùng 52/52, không lỗi JS; chạy lại 4 màn sau sửa cuối, trùng 4/4 |
| Xem 147 vị trí ở 30 màn, gồm đêm và giông | PASS |
| Thời gian vẽ một khung, canvas 1707 px (mới/cũ) | PASS — 0,27–0,40 / 0,31–0,36 ms |
| Người dùng chơi thử | PASS |
| Điện thoại thật | CHƯA CHẠY |

## Vấn đề asset, còn mở

- `TILESET_GROUND_TOP` — `inner-left/right` vẽ dư dải cỏ, engine đang bỏ qua; vẽ lại thành bóng góc nhỏ thì bật lại lớp phủ.
- Từ TERRAIN-01: đốm xanh ở `BG_NQ_MID_OUR_DOCK`.
