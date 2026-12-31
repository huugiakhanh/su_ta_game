# TASK CARD: TERRAIN-02 — NỀN ĐẤT ĐỒNG BỘ VỚI MÉP HỐ, BỜ SÔNG

Trạng thái: XONG, người dùng đã chơi thử và duyệt • 31/12/2026 • Đầu việc trước: [REPORT_TERRAIN-01.md](REPORT_TERRAIN-01.md)

## 1. Quyết định (người dùng chốt)

Đất theo màu bờ sông • cỏ rủ như mép hố • mép hố, bờ sông chỉ sửa phần giáp nền • một bộ cho mọi chương.

## 2. Việc của Codex

[CODEX_PROMPT_TERRAIN_ART_02.md](CODEX_PROMPT_TERRAIN_ART_02.md): 2 bộ tile mới, sửa 4 prop.

### Soát lần 1 (31/12/2026)

`TILESET_GROUND_SOIL` `NEED_REDRAW` (RGB 101,75,51 so với bờ sông 117,81,42: đỏ xám, lộ dải ở chỗ giáp); 4 prop và hàng góc/sườn của `TILESET_GROUND_TOP` `NORMALIZE`; 8 tile cỏ `PASS`. Cỡ, alpha, bảng màu, vùng khoá, chỗ nối đều đạt. Prompt sửa: [CODEX_PROMPT_TERRAIN_ART_02_FIX.md](CODEX_PROMPT_TERRAIN_ART_02_FIX.md).

### Soát lần 2 (31/12/2026)

`TILESET_GROUND_SOIL` (RGB 118,79,38), `TILESET_GROUND_TOP` `PASS`. 2 mép hố `NORMALIZE`: dải dọc ở mép trái, rễ và vách bị cắt thẳng ở mép phải. 2 bờ sông `NORMALIZE` nhẹ: mảng xám dưới cỏ. Prompt: [CODEX_PROMPT_TERRAIN_ART_02_FIX2.md](CODEX_PROMPT_TERRAIN_ART_02_FIX2.md).

### Soát lần 3 (31/12/2026)

`PROP_PIT_EDGE_LEFT`, `PROP_RIVER_BANK_LEFT/RIGHT` `PASS`. `PROP_PIT_EDGE_RIGHT` `NORMALIZE` nhẹ: dải loang nhạt cạnh vách, viên đá bị cắt. Prompt: [CODEX_PROMPT_TERRAIN_ART_02_FIX3.md](CODEX_PROMPT_TERRAIN_ART_02_FIX3.md). Cỡ và neo không đổi nên chép đè được sau khi ghép.

### Soát lần 4 (31/12/2026)

`PROP_PIT_EDGE_RIGHT` `PASS`: hết dải loang nhạt (`#725636` 0%, khe tối 43,8%, đất nền 43%), viên đá vẽ trọn, ngoài vùng cho phép không đổi pixel nào. Đủ 6/6 asset: 2 tileset, 4 prop.

## 3. Việc của Claude (sau khi asset được duyệt)

| File | Sửa |
|---|---|
| `engine/shared-terrain.js` | `tiles.soil`, `tiles.top` thay `deep` |
| `engine/assets.js` | nạp 2 bộ tile, bỏ `loadDeepTiles` |
| `engine/render/terrain.js` | `drawGroundAutotile`: lát `soil` theo (cột mod 8, hàng tính từ `GROUND_Y` mod 4), rồi vẽ đè `top` theo vai trò; thiếu ảnh thì dùng bộ cũ |
| `engine/chapter.js`, rules | cập nhật hợp đồng, quy ước |

Va chạm, vị trí hố/sông/bậc không đổi. Cỏ, lau trang trí lấy từ `TILESET_TT_GROUND` giữ nguyên; nếu lạc màu với cỏ mới thì báo người dùng.

## 4. Test case

1. Hồi quy vật lý 48 lượt trùng bản trước. 2. Xem mọi màn có hố, sông, bậc đất, hào, bãi triều, và mỗi màn ít nhất một đoạn nền phẳng. 3. Trời ngày, trời đêm, trời giông. 4. `pytest tests` không FAIL. 5. Đo thời gian vẽ một khung so với trước.

### Kết quả (31/12/2026)

1. PASS: 52/52 lượt bot (30 màn + 22 lượt layout thử) trùng vị trí, máu, điểm, câu hỏi với bản trước khi ghép; 0 lỗi JS.
2–3. PASS: xem 147 vị trí ở 30 màn. Sửa khi ghép: ô `inner-*` của `TILESET_GROUND_TOP` vẽ trọn dải cỏ 16 px, lẹm vào thân bậc cao → engine không phủ ô này.
4. `pytest`: 206 passed, 1 skipped.
5. Thời gian vẽ một khung (ms, canvas 1707 px, mới/cũ): Lý Công Uẩn 1 0,318/0,361; Lê Hoàn 1 0,397/0,364; Ngô Quyền 2 0,267/0,309.

`TILESET_GROUND_DEEP` đã gỡ khỏi bản chạy (không còn dùng), bản nguồn trong `assets/` giữ nguyên. Chưa kiểm: điện thoại thật.

## 5. Rủi ro

Nền sẫm hơn hiện nay (sáng 97 → khoảng 80) ở cả 30 màn: soát quân và vật cản màu nâu còn nổi rõ không.
