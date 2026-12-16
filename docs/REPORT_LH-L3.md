# REPORT LH-L3 — Màn 3 "Phá Tống" (chương 9 Lê Hoàn)

Task card: [SUTA_LH_TASK_L3_01.md](SUTA_LH_TASK_L3_01.md) (duyệt 10/12/2026). Ngày code: 14/12/2026. **Xong: test tự động đạt, người dùng đã chơi thử (14/12/2026).**

## Đã làm

- **Engine E1** (`level-flow.js`, `player.js`, 2 dòng hợp đồng ở `chapter.js`): `state.arenaBounds { x0, x1 }` kẹp camera + người chơi trong 1 trận địa. Không đặt thì như cũ.
- **Chương**: `boss.js`, `skills.js`, `render-extras.js` (mới); `level3.js` viết lại; `config.js`, `chapter.js`, `dialogue-data.js`. Bỏ khung tạm (`WAVES`, `ARENA`, nền `BG_DBL_MID_DANG_CHAU`).
- **Ngoài danh sách file ở card mục 7, nhưng bắt buộc**: template (ô kỹ năng, nút cảm ứng, dòng trợ giúp), CSS (chân dung boss trên HUD), `audio-data.js` (7 tiếng chép số từ chương 7–8).
- Asset `LH_ART_03` đã chép, `IN_GAME`. Prompt Codex đã xoá theo duyệt.

## Khác / thêm so với card

| Điểm | Lý do |
|---|---|
| Ranh giới vùng nền ở x 900 thay vì 768 | Dải hoà cảnh 192 px không lọt vào khung trận nào |
| Thuyền nhỏ nhấc lên mặt bùn, khoá chèo lúc nước ròng; bỏ trống thì trôi về bờ | Lớp bùn che hết thuyền; bỏ thuyền giữa bãi thì nước lên không với tới |
| Ngựa mờ đi / hiện lại quanh lúc ngã và lên ngựa | Không có sprite ngựa không người cưỡi |
| 2 vách hẻm vẽ sau lưng nhân vật | Vẽ trước thì che người chơi |
| 4 câu cắm cọc chép từ chương 7 | Card không liệt kê; là câu kỹ thuật, không phải nội dung lịch sử |

## Kết quả test (14/12/2026)

Chạy trong Browser pane, đẩy từng frame 1/60 s bằng phím giả lập. Một số ca đặt sẵn trạng thái (ghi rõ).

| # | Kết quả | Số đo |
|---|---|---|
| L3-1 | PASS | `194 passed, 1 skipped` (`test_app.py` cần DB test — **chưa chạy**) |
| L3-2 | PASS | Console không lỗi; camera 0–288 ở Bạch Đằng, ≥ 768 ở Chi Lăng |
| L3-3 | PASS | 1 cọc khi triều rút → báo cắm tiếp; ngập thì không cắm được; 3 cọc + lần báo triều 2 → GĐ 1; đủ 6 (đặt sẵn 5, cắm 1) → GĐ 1 ngay |
| L3-4 | PASS | Thuyền dừng cách đúng 200 px; tên có vạch báo, trúng −1; 3 thuyền mắc cọc → câu §5.2-1 → Chi Lăng |
| L3-5 | PASS | Chèo được khi ngập, không chèo được khi cạn; đứng sát bờ vẫn trúng tên |
| L3-6 | PASS | Nhảy qua sóng 4→4 máu, đứng im 4→3; lướt xuyên ngựa không mất máu; đánh bị gạt, boss không mất máu |
| L3-7 | PASS | Ngã tại x 1273 (ngựa 1247, lệch 26,75); choáng 4 s; nhát 1-1-2-2-3-3 (có Chí Khí: 2-2-3-3-4-4); lên ngựa lại 4 lần liên tiếp đúng chu trình |
| L3-8 | PASS | Đặt sẵn số bao: 0 → chỉ 1 bình; 3 → 3 bình + 1; 6 → phần Chi Lăng rơi đủ 3 bình + 1 (3 bình phần thuyền chỉ đo ở ca 3 bao) |
| L3-9 | PASS | Hồi máu đúng 20 s; K làm thuyền + ngựa đứng im 3 s; chưa có địch thì không tốn hồi chiêu. Với 36 máu, người chơi giữ 5 máu: đủ kỹ năng thắng sau 2 lần phục kích (24 s), không kỹ năng thắng sau 3 lần (37 s), tới panel kết chương |
| L3-10 | PASS | 3 câu §5.2 và câu trong trận so chuỗi khớp card; panel kết chương hiện. Lưu tiến trình khi chơi thật: **CHƯA CHẠY** (lượt thử không gửi kỷ lục) |
| L3-11 | PASS | Màn 3 chương 1–8, 900 frame mỗi màn: camera + người chơi không ra ngoài biên, không lỗi. Không so từng frame với bản cũ |
| L3-12 | PASS một phần | Cửa sổ 800×848 và 844×390. Nút cảm ứng trên điện thoại thật: **CHƯA CHẠY** |
| L3-13 | PASS | Người dùng chơi thử 14/12/2026: "đã chơi ổn" |

## Ghi chú còn lại

- Máu Bảo: 18 → **36** (người dùng chốt 14/12/2026). Với 18 thì 6 nhát là hết máu, chỉ 1 lần phục kích; card ước 2–3 lần. Các ca L3-2 tới L3-8 chạy lúc còn 18.
- Cọc cắm xa bờ: thuyền Tống mắc cọc ngoài khung nếu người chơi đứng sát bờ (chỉ thấy câu báo, rung, tiếng gỗ vỡ).
- GĐ 0 hiện số cọc 2 chỗ (thanh trạng thái của engine và ô boss).
- Nhạc riêng chương 9: xong 16/12/2026 ([prompt + kết quả kiểm](archive/GEMINI_PROMPT_LH_MUSIC.md)).

## Soát asset `LH_ART_03`

### Gate C1 (10/12/2026, `/asset-review`)

Claude đo lại bằng script chỉ đọc (cỡ, alpha, palette, lỗ trong suốt bị bao kín, baseline, độ lệch thân) và xem concept + mockup camera.

| Asset ID | Animation | Kết quả | Số đo |
|---|---|---|---|
| `BOSS_HAU_NHAN_BAO_HORSE` | gallop | PASS | 4096×384, 8@18 lặp; alpha 0/255; 32 màu, đều trong `palette_32_lh.png`. Hông lệch ngang 2,0 logic (Codex đo), tâm bbox lệch 1 logic. Vó thấp nhất hàng ảnh 379. Lỗ bao kín 140–386 px/ô: đã xem tô hồng, đều là khe thật (dây cương, đuôi, giữa chân), không lỗ trong thân. Màu người: chàm `#2B3957` 11,2–12 %, xám xanh 0,5–0,7 % |
| `BOSS_HAU_NHAN_BAO` | stunned | PASS | 1536×256, 6@8; 32 màu trong palette; lỗ ≤ 10 px/ô; đáy hàng 250 (62,5 logic), tâm không lệch. Chàm 9,1–9,5 % |
| `OB_SONG_WARSHIP` | move | PASS | 3072×256, 6@8; 32 màu trong palette; mép trước thân cố định +56,25 logic so pivot (6 ô). Lỗ bao kín 673–1378 px/ô: đã xem, là khe giữa buồm–cột–cung thủ và giữa các mái chèo dưới thân, không lỗ trong thân gỗ |
| `NPC_LE_HOAN_KING` | idle | PASS | 1152×192, 6@9; 32 màu trong palette; lỗ ≤ 5 px/ô; chân hàng 186; cao ~33,3 logic |
| `BG_LH_MID_CHI_LANG_GORGE` | — | PASS (có ghi chú) | 3072×640, alpha 0/255; chỗ nối 3,99 ≤ p95 7,37; hàng đáy đục. Ghi chú: nền đọc như **thung lũng trống có núi đá vôi**, chưa ra "hẻm hẹp hai vách" — cảm giác hẻm sẽ do vách tiền cảnh `PROP_LH_GORGE_CLIFF` (Gate C2). Dải đất đáy chép từ nền Thần Phù |

Concept `CONCEPT_LH_L3.png`: Bảo (áo choàng đỏ sẫm, mũ trụ tua đỏ, đại đao), ngựa nâu yên đỏ, chiến thuyền buồm trơn, Lê Hoàn áo bào vàng đất, cờ đỏ trơn — đúng prompt, phe Tống đọc được qua giáp xám + áo chàm.

**Người dùng duyệt Gate C1 10/12/2026**, chốt 2 câu prompt mục 6: **giữ như concept** — trang phục Bảo (áo choàng đỏ sẫm, mũ trụ tua đỏ, đại đao), Lê Hoàn làm vua (áo bào vàng đất, râu ngắn, khăn vấn), cờ Đại Cồ Việt đỏ viền vàng đất trơn không chữ. Diễn giải game, độ chắc chắn lịch sử thấp. Tiếp: Gate C2.

### Gate C2 (10/12/2026, `/asset-review`)

Đo lại bằng script chỉ đọc: cỡ ×4, số ô, alpha, palette, lỗ trong suốt bao kín (tô hồng để xem), cụm pixel rời, đáy/tâm từng ô; so byte 9 ID chép với nguồn chương 7; so mục cũ của `manifest_lh.json`/`maps_lh.json` với bản chạy.

| Asset ID | Animation | Kết quả | Số đo |
|---|---|---|---|
| `BOSS_HAU_NHAN_BAO_HORSE` | turn | **NEED_REDRAW** | Hướng ngựa không xoay một chiều: ô 1 phải → ô 2 ¾ phải → ô 3 **trái** → ô 4 lưng → ô 5 ¾ phải → ô 6 phải. Ô 1–2 thừa nên ngựa giật ngược 2 lần. Lỗi do prompt viết mơ hồ ("ô cuối đã quay phải lại"). Cỡ, màu, lỗ đều đạt |
| `BOSS_HAU_NHAN_BAO_HORSE` | slash, parry | PASS | Đáy hàng 378, tâm lệch ≤ 0,1 logic; 32 màu trong palette. Lỗ lớn (slash ô 4: 1167 px) là khe giữa hai tay giơ cao và đao — khe thật. Lưỡi chạm đất ô 5 |
| `BOSS_HAU_NHAN_BAO_HORSE` | panic | PASS (NORMALIZE nhẹ) | Bảo văng khỏi lưng ngựa, ô 8 khớp `fall` ô 1 (Codex: 0 px khác). Ô 7 có 3 cụm pixel rời 25–38 px ảnh (~1 logic) bên phải ngựa — gần như không thấy ở cỡ chơi |
| `BOSS_HAU_NHAN_BAO` | fall, hurt, rise, defeat | PASS | Đáy hàng 250 cả 4 strip, tâm ≤ 0,1 logic (trừ fall ô 1 −7,4 do dáng văng). Đứng ở rise ô 6 cao 38,75 logic. Lỗ lớn còn lại là khe tay–thân/đao (fall ô 1–2, rise ô 2). Tông màu áo chàm/giáp/áo choàng giống stunned; % chàm cao hơn ở fall (15,7) và defeat (14,4) do dáng nằm lộ nhiều quần, không phải lệch tông. Không máu |
| `OB_SONG_WARSHIP` | shoot, impale, sink | PASS | shoot hit 4/6; đáy 248 như move; impale chúi mũi, sink chìm dần, ô 7–8 chỉ còn cột buồm. Cụm rời ở sink là mảnh gỗ văng (cố ý) |
| `NPC_LE_HOAN_KING` | walk, victory | PASS | Đáy 186, tâm ≤ 0,1 logic, lỗ ≤ 2 px. Victory giơ tay ra hiệu, cao 34,75 logic |
| `PORTRAIT_HAU_NHAN_BAO`, `PORTRAIT_LE_HOAN_KING` | — | PASS | 256×256, 32 màu trong palette |
| `OB_LH_DAI_CO_VIET_FLAG` | raise, wave | PASS | Cờ đỏ trơn, cán cố định; 21 màu |
| `PJ_LH_BLADE_WAVE` | loop | PASS | 13 màu; các vụn nhỏ là đuôi sóng (cố ý) |
| `FX_LH_ARROW_RAIN` | fall | PASS | Lặp ngang khép kín (ghép 3 bản); tên không lửa |
| 9 ID chép (`OB_NQ_*`, `PJ_FIRE_ARROW`, `FX_NQ_*`, `FX_BT_*`) | — | PASS | Ảnh trùng byte nguồn chương 7, mục manifest trùng trừ `status`/`qa_notes`. 10/11 ảnh giữ màu chương 7 (ngoài palette LH) — đúng luật chép cùng ID |
| `BG_LH_MID_BACH_DANG_ESTUARY` / `_HIGH_TIDE` | — | PASS | 3072×640; chỗ nối 3,02 ≤ 3,55 và 2,91 ≤ 2,93; 2 bản chỉ khác hàng ảnh 448–511 (dải nước), ngoài dải 0 px khác |
| `PROP_LH_GORGE_CLIFF` | — | PASS (ghi chú) | 384×640, cao 159,5 logic, đáy đục, 32 màu. Ghi chú: vách là khối gần chữ nhật, hai cạnh đều dựng đứng, đỉnh phẳng — trông như cột đá hơn là vách núi |

Mục cũ trong 2 manifest không đổi; thêm 18 ID sprite và 4 ID map.

**Người dùng chốt 10/12/2026:** giữ `PROP_LH_GORGE_CLIFF` như hiện tại; chỉ giao Codex vẽ lại `turn` (prompt mục 7, lượt 2).

### Gate C2 lượt 2 (14/12/2026, `/asset-review`)

| Asset ID | Animation | Kết quả | Số đo |
|---|---|---|---|
| `BOSS_HAU_NHAN_BAO_HORSE` | turn | **PASS** | Xoay một chiều: trái → ¾ trái → chính diện (ô 3–4) → ¾ phải → phải. 3072×384, 6 ô; alpha 0/255; 32 màu trong palette. Vó hàng 379 cả 6 ô; hông lệch 0,25 logic (Codex đo). Ô 6 trùng từng pixel `gallop` ô 1, ô 1 là ảnh gương của nó. Lỗ bao kín 60–206 px/ô; ô 1 và 6 là khe dây cương/đuôi đã duyệt ở `gallop` |

3 cụm pixel rời ở `panic` ô 7 (mục tuỳ chọn): Codex không sửa, chấp nhận. Cả đợt `LH_ART_03` PASS, chờ người dùng duyệt để chép vào game.

**Lưu ý khi code:** lật `facing` **lúc bắt đầu** `turn` (chương 8 lật lúc kết thúc) — chép nguyên `updateHorse` của Đinh Bộ Lĩnh sẽ làm ngựa quay ngược.
