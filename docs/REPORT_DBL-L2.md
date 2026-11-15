# REPORT DBL-L2 — Màn 2 "Chiêu mộ hiền tài" (bố cục thật) + asset DBL_ART_02

Ngày: 14–15/11/2026 • **PASS.** Người dùng chơi thử 15/11 → sửa P1–P4. Chơi lại 15/11: "Chơi xong, ổn" (L2-13).

- Task card: [SUTA_DBL_TASK_L2_01.md](SUTA_DBL_TASK_L2_01.md).
- Asset: `CODEX_PROMPT_DBL_ART_02.md` (Gate C1 + C2 mục 11–12, sửa mục 13–14; đã xoá khi đóng việc theo rule `assets-32bit.md`, số đo tóm tắt ở report này).

## Quyết định (người dùng chốt, 14/11/2026)

- **Q1 – Khung thoại:**
  - `title` lấy theo tiêu đề mục DBL-00 §4: "Sứ quân Bố Hải Khẩu", "Sứ quân Đằng Châu", "Bạn từ thuở cờ lau".
  - NPC đôi: `name` "Đinh Điền & Nguyễn Bặc", mỗi câu thoại mở đầu bằng tên người nói.
- **Q2 – Đống cờ:** duyệt 3 đống, **đổi thành 5 đống** khi làm (người dùng chốt 14/11, xem "Thay đổi so với task card").
- **Q3 – Đồi xa:** mượn `BG_BT_FAR_PLAIN` (đồng trũng chương 2) cho cả màn, qua `LEVEL.farHills`.
- **Q4 – Asset tạm:** xoá `OB_NQ_STAKE_PILE`/`_SPOT` khỏi bản chạy chương 8.
- **Q5 – Câu chữ:** duyệt tip + `summary` như nháp; có sửa tip, xem bên dưới.

## Thay đổi so với task card (phát hiện khi làm)

1. **Đống cờ gây kẹt.**
   - Nguyên nhân (engine): chạm đống cờ là tự vác cờ; đang vác thì bấm Đánh chỉ để cắm, không đánh được, và không có cách bỏ cờ.
   - Hậu quả: đống cờ đặt trước đồn còn quân giữ (bố cục 3 đống) thì người chơi vác cờ rồi kẹt giữa quân giữ đồn.
   - Người dùng chốt: **5 đống, mỗi đồn 1 đống**.
   - Claude làm thêm (trong chương, **không sửa engine**):
     - mỗi đống dùng sprite `flagPileLocked` (cùng ảnh, không có `burdenSource`);
     - `level2Events` đổi sang `flagPile` khi đồn hết quân giữ;
     - chạm đống còn khoá thì nhắc `TEXT.pileGuarded`, tối đa 1 lần mỗi 2,5 s.
   - Đống đặt ngay ngoài mép trái hàng rào (`FORT.pileDx` −78; thân đồn ±54). Đặt −30 như ban đầu thì đống lẫn vào thân đồn.
2. **Cờ đã cắm bị đồn che.**
   - Engine vẽ mốc cắm (`drawStakeSpots`) trước lớp `beforeNpcs`, mà đồn được vẽ ở lớp đó.
   - Sửa: `render-extras.js` vẽ lại cờ `planted` ngay sau ảnh đồn, cùng ô và đồng hồ với engine.
3. **Câu chữ:**
   - Tip "Đống cờ lau! Bấm Đánh để vác một cờ." **sai cơ chế** (chạm là vác, không cần bấm). Gộp với tip đồn 1 thành: "Hạ hết quân giữ đồn, chạm đống cờ lau để vác cờ, rồi bấm Đánh ở mốc trước đồn để cắm."
   - Thêm 2 câu kỹ thuật:
     - `pileGuarded` "Hạ hết quân giữ đồn rồi mới lấy cờ lau.";
     - `burdenHint` "Đang vác cờ lau, chưa đánh được. Tới mốc trước đồn bấm Đánh để cắm."
   - **Chờ người dùng duyệt 3 câu này.**

## Sửa sau chơi thử (15/11/2026, người dùng chơi màn 2)

| # | Người dùng báo | Sửa |
|---|---|---|
| P1 | Cờ lau phải cắm trên **ngọn cọc tre** của đồn | Cột cờ đồn ở tâm +41, ngọn cao 46 logic. `hooks.onStakePlanted` (level2.js) ghi `spot.flagFootY` = mặt đất − `FORT.poleLift` (20) và đẩy `spot.footY` ra ngoài khung để engine không vẽ bản thấp. `render-extras.js` vẽ cờ `planted` ở `flagFootY` sau ảnh đồn, cắt 6 logic chân sprite (hố + đá kê) nên cán cờ nối liền cột, bó lau + dải đỏ ở ngọn (chụp phóng to) |
| P2 | Cắm xong quay lại đống lau vẫn vác được cờ → có thể kẹt | Cắm xong thì đống cờ của đồn khoá hẳn (`flagPileLocked`, `fort.done`, không nhắc). Harness: cắm cờ đồn 1 rồi chạm lại đống → không vác (`burden` false) |
| P3 | Lính giáo sứ quân có khiên nhưng hai tay đều cầm giáo → vẽ lại | `EN_DBL_SQ_SPEARMAN` **NEED_REDRAW**. Người dùng chốt: **khiên đeo sau lưng**, giữ dáng hai tay cầm giáo và tầm đâm. Codex vẽ lại theo prompt `DBL_ART_02` mục 13. `/asset-review` PASS 5/5 animation (mũi giáo ô 4 lệch 0, chân 187, 32 màu, 62 strip khác trùng byte), người dùng duyệt, **đã chép vào game** 15/11. Code không đổi. Chụp trong màn 2: khiên sau lưng |
| P4 | Strip vác cờ nam/nữ lệch màu so với các strip khác | Đo: cùng bảng màu nhưng gán tông sai theo vùng (nam: áo dùng `#FBCE9F` 11–12 % so với 3,8 % ở `idle`; nữ: mất màu viền `#291610`). Gốc lỗi ở `stake_idle`/`stake_run` chương 7 (`NQ_ART_02`), strip vác cờ thừa hưởng. Người dùng chốt chuẩn hoá cả 8 strip (vác cờ + vác cọc, nam/nữ) → Codex prompt `DBL_ART_02` mục 14. `/asset-review` PASS 8/8 (alpha khác 0 px; nam `#FBCE9F` còn 1–2 %, thân (138, 91, 60) so với `run` (133, 92, 65); nữ có lại viền `#291610`), người dùng duyệt, **đã chép vào game** 15/11 — sửa luôn màn 2 chương 7 |

## File đã sửa / tạo

| File | Việc |
|---|---|
| `js/levels/dinh-bo-linh/config.js` | Bản đồ mượn thêm `BG_BT_FAR_PLAIN`; `LEVEL2_FAR_HILLS`; `PORTRAITS` +3; `LEVEL_SPRITES[1]` (cờ thật) + `[2]`; `LEVEL2_*` (10 chunk, 3 vùng, `LEVEL2_TERRAIN` 2 khe sông, `LEVEL2_NPCS`, `CAPTORS`, `FORT`, `LEVEL2`); `QUIZ.level2Spots`; `MAP_PROPS_IN_GAME` + đồn; `ENEMY_SPRITES.sq`/`sqPatrol`; `HAZARD_SPRITES.sqArcher`/`flagPile` (ảnh thật)/`flagPileLocked`; `STAKES` → `OB_DBL_FLAG_SPOT`; `BURDEN_ANIMS` `flag_idle`/`flag_run`; `NPC_SPRITES` +3 (NPC đôi `holdGap` 40); `TEXT` +2 |
| `js/levels/dinh-bo-linh/level2.js` | Viết lại: `buildForts` (mốc `requiresClear`, đống khoá, đài canh), lính vây NPC, 3 bia theo pool, sự kiện mở đống + tip |
| `js/levels/dinh-bo-linh/level1.js` | Chỉ export `makeRoller`, `makeLog`, `makeArcher` (thêm tham số sprite), `coverZone`. Màn 1 không đổi |
| `js/levels/dinh-bo-linh/render-extras.js` | Vẽ đồn `held`/`taken` (chìm 1 logic) + vẽ lại cờ đã cắm |
| `js/levels/dinh-bo-linh/chapter.js` | `burdenAnims`; `levels[2]`: `farHills`, `events`, `stakesRequired` 3, `summary` |
| `js/levels/dinh-bo-linh/dialogue-data.js` | `NPC_DIALOGUES` 3 NPC (DBL-00 §4, nguyên văn) |
| `images/dinh-bo-linh/sprites-32bit/manifest_dbl.json` + ảnh | +14 mục `DBL_ART_02`; xoá `OB_NQ_STAKE_PILE`/`_SPOT` (manifest + 3 PNG) |
| `images/dinh-bo-linh/maps-32bit/maps_dbl.json` + ảnh | +3 nền, +đồn |
| `images/shared/sprites-32bit/manifest_shared.json` + 4 PNG | `flag_idle`/`flag_run` nam/nữ |
| `docs/SUTA_DBL_TASK_L2_01.md` (mới), `docs/CODEX_PROMPT_DBL_ART_02.md` (tạo rồi xoá khi đóng việc), `docs/SUTA_DBL_TASK_00.md` | Task card, prompt, lộ trình |
| `.claude/rules/dinh-bo-linh-gameplay.md`, `.claude/rules/assets-32bit.md` | Trạng thái màn 2, asset |

Không sửa `js/engine/`.

## Kết quả test

Harness trong Browser pane:
- tắt `requestAnimationFrame` của trang, tự gọi `update(1/60)` từng frame;
- tự trả lời khung thoại (chọn đáp án đúng);
- bot đi phải, đánh lính, nhảy chém cung thủ, né heo, qua sông bằng thân cây, lấy và cắm cờ;
- bật "god mode": máu < 3 thì hồi về 5, nên **chỉ chứng minh đi được, không đo độ khó**.

| # | Kiểm | Kết quả |
|---|---|---|
| L2-1 | `pytest tests` | **PASS** 182 passed, 1 skipped (`test_app.py` thiếu DB test) |
| L2-2 | Màn 2 nạp không lỗi | **PASS**. Console chỉ có 401 (khách chưa đăng nhập); không có cảnh báo `checkNpcClearance` / `checkTerrainFootprints`; nạp đủ 20 sprite + 5 nền |
| L2-3 | Strip vác cờ | **PASS**. Nam và nữ phát `flag_run` (chụp). Engine không đổi nên chương 5, 7 giữ strip cũ |
| L2-4 | Cắm cờ | **PASS**. Còn quân thì nhắc "Hạ hết quân giữ đồn rồi mới lấy cờ lau."; hạ hết thì đống mở → vác → cắm → đồn `taken`. HUD 0/5…5/5. 2 cờ: đích chặn "Còn thiếu 1 cờ lau phải cắm."; 3 cờ thì qua màn, tiến trình `stakes: 3`; 5 cờ thì `stakes: 5` |
| L2-5 | NPC | **PASS**. Khoá đúng: "Cần 6 Quyển Sách Tinh Hoa (đã có 5)", "Cần 10 … (đã có 9)". Lính vây giữ thoại ("Hãy hạ quân giặc đang vây Trần Lãm!"). Bia đúng pool: câu 44, 39, 25 lần chạy đầu. Nhận đủ 3 phần thưởng (`rewards` trong tiến trình) |
| L2-6 | Thoại khớp DBL-00 §4 | **PASS**. Script so 33 chuỗi: 30 trùng nguyên văn; 3 `title` theo Q1 |
| L2-7 | Lính tuần + bụi lau | **PASS** (dùng lại `patrol` màn 1, cùng `vision`/`backstab`; bot hạ được). Chưa đo riêng việc lẻn qua bụi |
| L2-8 | Khe sông | **PASS**. Bot qua cả 2 khe bằng thân cây; khe chunk 7 rơi 1 lần, về bờ −1 máu, không kẹt. Khe chunk 3 trùng bố trí khe chunk 6 màn 1 (384 px, 3 thân cây cùng độ lệch) |
| L2-9 | Vẽ đồn / mốc / cung thủ | **PASS** (chụp): đồn chạm đất; cờ cắm hiện ở chân cột cờ (sau khi sửa lớp vẽ); cung thủ đứng trên đài; đống cờ tách khỏi thân đồn |
| L2-10 | Đi hết màn | **PASS**. Nam: 10/10 sách, 5/5 cờ, qua màn, `summary` "Bạn thu thập 10/10 Quyển Sách Tinh Hoa, cắm 5/5 cờ lau và đạt 13300 điểm." Nữ: cắm 2 → chặn đích → về đồn 5 cắm cờ thứ 3 → qua màn. Bot sót sách treo trên sông (giới hạn của bot, không phải lỗi màn), Claude đánh dấu đã nhặt để chạy tiếp. Khoảng 13 000 frame ≈ 3,7 phút lượt bot |
| L2-11 | `?layout=engine` màn 1 | **PASS**: đống cờ / cờ cắm / vác cờ bằng asset thật, cắm 1/2 (chụp) |
| L2-12 | Hồi quy | **PASS**. Màn 1 chương 8 chạy 900 frame không lỗi. Engine không đổi nên không chạy lại chương 1–7 |
| L2-13 | Người dùng chơi thử | **PASS** 15/11 sau sửa P1–P4: "Chơi xong, ổn" |

Đã dọn sau test: `suta.dbl.progress`, chuỗi harness trong localStorage, giới tính nhân vật trả về "male".

## TODO

- 3 câu chữ kỹ thuật mới (`pileGuarded`, `burdenHint`, tip đồn 1) chưa được người dùng duyệt riêng (đã chơi qua, không phản hồi gì).
- Câu hỏi Codex gửi team (khăn quấn, giáp đan, chòi ruộng, rào trại) chưa có trả lời; không chặn việc.
- Chưa dùng ở màn 2, để DBL-L3: `FX_DBL_CO_LAU`, 3 icon phần thưởng, cơ chế 3 phần thưởng, số đồn giảm lính khiên giáo.
- Chuyển task card + report DBL (và chương 7) vào `docs/archive/` — việc dọn còn mở, chưa làm.
- `test_app.py` chưa chạy (thiếu `SUTA_TEST_DATABASE_URL`).
