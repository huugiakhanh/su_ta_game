# REPORT LH-L1 — Màn 1 "Thập đạo tướng quân" + đợt asset LH_ART_01

Ngày: 30/11/2026 • **PASS**. Người dùng chơi tay, báo ổn (09/12/2026). Còn 1 phần chưa kiểm: **chưa mô phỏng nhân vật nữ** (L11).

Task card: [SUTA_LH_TASK_L1_01.md](SUTA_LH_TASK_L1_01.md).

**Yêu cầu người dùng:**
- soạn prompt Codex `LH_ART_01` và soát từng Gate;
- chép đợt asset vào game;
- viết task card LH-L1;
- "Duyệt, code đi".

## Hiện trạng / đo trước khi sửa
- Màn 1 là khung 6 chunk phẳng, chạy bằng asset chương 8 (`images/dinh-bo-linh/`).
- Thẻ Lê Hoàn trên trang chủ khoá cứng.
- `pytest tests`: 194 passed, 1 skipped.

## Quyết định (người dùng chốt)
- **LH_ART_01 Gate A1 (30/11):**
  - giữ trang phục Lê Hoàn trẻ: áo chiến đỏ sẫm, giáp da, đao;
  - duyệt 4 màu xám nâu cho sói (thay 4 slot `#54446F #999583 #ACC276 #A8B18A` của palette LH), bỏ 2 màu đỏ;
  - vẽ lại tông rừng (bản đầu giống thảo nguyên khô);
  - sửa lưỡi đao `victory` cho bằng bao, tư thế giơ đao ăn mừng.
- **Gate A2 (30/11):**
  - icon huy hiệu hiện ~32 px trên HUD, không vẽ lại cho 24 px;
  - giữ ngoại lệ nguồn của asset chép: màu đá/bình ngoài palette, alpha bán trong suốt của gió;
  - vẽ lại nền trại: lều nón kiểu tipi lạc bối cảnh → lều chữ A, chòi tre, kênh + bờ ruộng.
- **Gate A2-R (30/11):** duyệt, chép vào game.
- **LH-L1 Q1–Q5 (30/11, theo đề xuất):**
  - **Q1** cảnh cuối cố định: Lê Hoàn chờ trước đích, giơ đao + panel bậc 3;
  - **Q2** Lê Hoàn chỉ dẫn đầu màn và chờ cuối màn;
  - **Q3** sói không bắt buộc hạ;
  - **Q4** huy hiệu cạnh ô Lướt, 32 px;
  - **Q5** bố cục cố định.

## Soát asset LH_ART_01 (chuyển từ `CODEX_PROMPT_LH_ART_01.md`, đã xoá)
Claude đo lại bằng script chỉ đọc. Kết quả khớp report Codex (`assets/{sprites,maps}-32bit/le-hoan/*_REPORT_LH_32.md`).

| Asset | Kết quả | Số đo |
|---|---|---|
| `NPC_LE_HOAN_YOUNG` idle/talk/run/victory | PASS (victory sau A1-R) | 18 ô, baseline 187, đỉnh sọ 34,5 logic; lưỡi đao victory 43 px ảnh = bao; ≤ 32 màu |
| `EN_LH_WOLF` 5 strip | PASS (đổi màu A1-R) | 25 ô, baseline 187; mặt nạ alpha trùng bản trước 25/25; 16–20 màu |
| `PORTRAIT_LE_HOAN_YOUNG` | PASS | 256×256, 26 màu |
| `ICON_LH_RANK_1..3` | PASS | 128×128, 21–22 màu; 24 px khó phân biệt → hiện 32 px |
| `BG_LH_MID_THANH_HOA_FOREST` | PASS (A1-R) | 3072×640, 32 màu, nối 5,38 ≤ p95 10,06; lặp 256 logic |
| `BG_LH_MID_DELTA_CAMP` | PASS (A2-R) | 3072×640, 52 màu, nối 3,47 ≤ p95 6,31; ba cụm trại khác nhau |
| 6 ID chép (`EN_DBL_SQ_SPEARMAN`, `EN_DBL_SQ_ARCHER`, `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT`, `FX_NQ_GUST`) | PASS | SHA-256 nguồn = đích, manifest chỉ khác `status` |

Đã chép 31 PNG + `manifest_lh.json` + `maps_lh.json` sang `frontend/static/assets/images/le-hoan/{sprites,maps}-32bit/`, status `IN_GAME`, SHA-256 nguồn = đích. Server trả đủ 31 ảnh đúng cỡ.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `frontend/static/assets/images/le-hoan/**` (mới) | Bản chạy đợt `LH_ART_01` |
| `js/levels/le-hoan/config.js` | Trỏ `images/le-hoan/`. `BORROWED_MAPS` thêm chương 8 (Hoa Lư, đồi xa, nền tạm màn 2–3). `PORTRAITS`/`RANK_ICONS`, `LEVEL_SPRITES[1]`. Màn 1: 12 chunk, 3 vùng, `LEVEL1_TERRAIN`, `LEVEL1`, `FINALE`, `WOLF`, `ARCHER`. Sprite `wolf`, `archer`, `gust` (`FX_NQ_GUST`), đạn `crossbowBolt`, NPC `leHoan`. Bỏ `caveSnake`. `TEXT.gustWarn` |
| `js/levels/le-hoan/level1.js` | Bố cục thật, thăng chức + huy hiệu HUD, cảnh cuối (`updateFinale`), lớp vẽ Lê Hoàn chờ đích. Layout thử chunk 4 đổi sang sói |
| `js/levels/le-hoan/chapter.js` | `stateFields`, `hooks.draw`, màn 1 `events`/`cutscene`/`guide` |
| `js/levels/le-hoan/dialogue-data.js` | `STORY_LH_INTRO`, `STORY_LH_RANKS`, `RANK_NAMES` — nguyên văn LH-00 §5.1 (đối chiếu script 5/5) |
| `templates/gameplay/levels/le-hoan.html`, `css/levels/le-hoan.css` (mới) | Khung `#rankBadge` trong hàng ô kỹ năng + CSS |
| `templates/components/home/{timeline,chapter}.html` | Thẻ Lê Hoàn `data-unlock-after="8"` + `data-route` |
| `.claude/rules/{le-hoan-gameplay,assets-32bit}.md`, `docs/SUTA_LH_TASK_00.md`, `docs/SUTA_LH_TASK_L1_01.md` | Trạng thái, link |
| `docs/CODEX_PROMPT_LH_ART_01.md` | Xoá (đợt xong, kết quả soát ở mục trên) |
| Vùng Codex `assets/{sprites,maps}-32bit/le-hoan/manifest_lh.json`, `maps_lh.json` (ngoài git) | `status` → `IN_GAME` |

Không sửa `js/engine/` và file chương 1–8.

**Thay đổi nhỏ so với task card:**
- **Gờ đá cho cung thủ cao 32 px** (task card ghi 48). Nhảy lên dễ hơn mà vẫn che được cung thủ. Đỉnh nhảy đo được 79 px.
- **Gò đất chunk 10 cao 16 px.**
- **Không tạo `render-extras.js`.** Lớp vẽ Lê Hoàn chờ đích nằm trong `level1.js`.

## Kết quả test
Server `su-ta-flask-5057` đã khởi động lại vì template bị cache. Mô phỏng bằng `update(1/60)` + phím qua `input.js`. Panel câu hỏi bấm đáp án đầu, panel truyện bấm "Tiếp".

| # | Test | Kết quả |
|---|---|---|
| L1 | Màn + asset | PASS. `finishX` 9120, 3 vùng nạp đúng nền: rừng, Hoa Lư (mượn), châu thổ. Không còn sprite nào nạp từ `dinh-bo-linh/sprites-32bit/`; map chương 8 chỉ còn 2 nền mượn + manifest. Console: chỉ có cảnh báo `stage_length` của `maps_dbl.json` (mượn) |
| L2 | Lê Hoàn dẫn màn | PASS. 2 câu nguyên văn hiện đúng thứ tự, tên "Lê Hoàn", có chân dung |
| L3 | Sói | PASS. Báo `warn` 0,60 s → vồ → trúng −1 máu (1,08 s) → nghỉ `recover` 0,8 s → vồ tiếp. Lướt lúc bắt đầu vồ thì né được. Chém 2 lần thì chết. `span` sói 2 = [2244, 2540], không vượt bậc đất |
| L4 | Gió + hố | PASS. Nhảy qua hố 96 px lúc gió đang thổi: bị đẩy lùi, rơi hố. Lúc gió lặng: qua được, tiếp đất x 1963 |
| L5 | Cung thủ trên gờ | PASS. Bắn chéo trúng sau 1,55 s; mặt đất gờ 216 (cao 32). Nhảy từ chân gờ: đỉnh chân y 169, vượt qua gờ |
| L6 | Đá lăn, nghỉ chân | PASS. Đá lăn trúng −1 máu; nghỉ chân chunk 7 hồi 3 → 4 máu, bình biến mất |
| L7 | Thăng chức | PASS. Panel bậc 1 ở x 3020, bậc 2 ở x 6092, mỗi bậc 1 lần, đúng nguyên văn. Huy hiệu ẩn trước bậc 1, đổi `icon_lh_rank_1` → `_2` sau khi đóng panel |
| L8 | Cảnh cuối | PASS. Tới cách Lê Hoàn 39 px thì cảnh bắt đầu; Lê Hoàn giơ đao, quay về người chơi (ảnh chụp); 70 frame sau hiện panel bậc 3 có chân dung; huy hiệu `_3`; qua đích → "Hoàn thành Màn 1" |
| L9 | Sách, câu hỏi | PASS. 4 câu không trùng ở x 620 / 3004 / 5298 / 7592, `quizTotal` 4; 5/5 sách nhặt được trên đường (sách chunk 4 nằm trên bậc đất) |
| L10 | Trang chủ | PASS. Chưa qua chương 8: thẻ dòng thời gian khoá "🔒 Qua chương Đinh Bộ Lĩnh". Đặt `suta.cleared.8`: dòng thời gian mở, thẻ chọn tướng "▶ Bắt đầu chơi" `/gameplay/levels/le-hoan`. Đã xoá cờ thử |
| L11 | Hồi quy | Một phần. Đã mô phỏng hết màn bằng nhân vật nam (2883 frame). **Chưa mô phỏng nữ.** `?layout=engine`: 2 lính thủy + gió + sói (thay rắn), không lỗi. Màn 2 (2 lính) và màn 3 (spawner) nạp đúng, huy hiệu ẩn. Không sửa engine nên chưa chạy lại chương 1–8 |
| L12 | Chơi tay | PASS — người dùng chơi thử, báo "ổn" (09/12/2026); không ghi lại thời gian |
| L13 | `pytest`, giao diện | PASS. `pytest tests`: 194 passed, 1 skipped. 812×375: huy hiệu 34×34 ở x 51 cạnh ô Lướt (x 12), không chồng hàng máu, trang không tràn (scrollWidth 797) |

## Vấn đề asset
Không có lỗi còn mở.
- Ghi nhận: rừng lặp nhịp 256 logic; huy hiệu 24 px khó đọc (đã hiện 32 px).
- Ngoại lệ nguồn của 3 asset chép được giữ theo quyết định Gate A2.

## Câu hỏi cho team / TODO
- `TODO_MISSING`: nhạc riêng chương 9.
- Tiếp theo: prompt Codex `LH_ART_02` + LH-L2.
