# SỬ TA — CHƯƠNG 10: LÝ CÔNG UẨN
# TASK CARD: LCU-L2 — MÀN 2 "THUẬN LÒNG NGƯỜI" (BỐ CỤC THẬT)

TASK_ID: LCU-L2 • Version 1.0 • 30/12/2026 • **ĐÃ DUYỆT 30/12/2026**, chờ asset `LCU_ART_02`
Task card tổng: [SUTA_LCU_TASK_00.md](SUTA_LCU_TASK_00.md) (§3.2, §3.3, §4, §5.1) • Asset: `LCU_ART_02` ([prompt](CODEX_PROMPT_LCU_ART_02.md), đã duyệt) • Cơ chế: LCU-ENGINE ([report](REPORT_LCU-ENGINE.md))
Mẫu: màn 2 Lê Hoàn (`js/levels/le-hoan/level2.js`). Chỉ đọc, không import.
Rule: `ly-cong-uan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`

Mọi số là `DESIGN_BASELINE`.

---

## 0. MỤC TIÊU

Thay khung 4 chunk bằng màn 2 thật, 10 chunk, bố cục cố định:
- làng Diên Uẩn (1–3, ngày): lính ngự lâm lùng bắt người họ Lý; gặp Vạn Hạnh;
- cung điện Hoa Lư (4–7, đêm): thích khách, sứ giả Tống; gặp Đào Cam Mộc;
- bến thuyền Hoàng Long (8–10, ngày): đá lở, sứ giả Tống lần 2; gặp Lý Khánh Văn.

Kèm: 10 Quyển Sách Tinh Hoa, 6 trang kinh (không bắt buộc, lưu sang màn 3), 3 bia câu hỏi, 1 điểm nghỉ chân, 3 phần thưởng.

**Không làm:** tác dụng của 3 phần thưởng và trang kinh (LCU-L3), nhạc riêng, cảnh kết màn.

**Không sửa engine.** Mọi cơ chế đã có: NPC khoá sách và lính vây, `makePuzzleGate`, `extraItems`, `saveStakes`, `blink`, `darkZones`, `snare`. Cần sửa thì **dừng và báo**.

## 1. ASSET

- Chép `LCU_ART_02` sang `images/ly-cong-uan/` khi mọi asset đạt; `status` → `IN_GAME` ở bản nguồn rồi chép.
- `NPC_SPRITES`: `vanHanh`, `daoCamMoc`, `lyKhanhVan`, `suTong` (có `bow`), kèm chân dung và `holdGap` đo từ mép đạo cụ.
- `PORTRAITS`: 4 chân dung + 3 icon. `EXTRA_ITEMS.sutra`: `ITEM_LCU_SUTRA_PAGE`, 8 fps.
- `MAP_PROPS_IN_GAME`: `PROP_LCU_KAPOK_TREE`, vẽ qua `hooks.draw` lớp sau nhân vật, không va chạm.
- `LEVEL_SPRITES[2]`: 4 NPC, trang kinh, ngự lâm, thích khách, đèn lồng, đá lở, choáng, bình máu. `LEVEL_SPRITES[1]` thêm `NPC_LCU_SONG_ENVOY` để layout thử hết vẽ hộp.
- Bỏ nền mượn `BG_LH_MID_HOA_LU_CAPITAL`; giữ `BG_LH_MID_THAN_PHU_ESTUARY` cho màn 3 khung.

## 2. BỐ CỤC

| Chunk | Vùng | Nội dung | Sách | Kinh |
|---|---|---|---|---|
| 1 | Làng, ngày | câu mở màn; 1 ngự lâm tuần, bắt đầu quay lưng | 1 | 1 |
| 2 | Làng | hố 96 px; 1 ngự lâm | 2 (đủ 3) | 1 |
| 3 | Làng | **cây gạo**; bia; **Vạn Hạnh** (cần 3), 2 lính vây | | |
| 4 | Cung điện, đêm | đèn lồng; **thích khách 1** | 1 | 1 |
| 5 | Cung điện | **sứ giả Tống 1** (ĐẠI – CỒ – VIỆT) dưới đèn; 1 ngự lâm tuần | 1 | |
| 6 | Cung điện | **thích khách 2**, sau đó tới đèn lồng | 1 (đủ 6) | 1 |
| 7 | Cung điện | nghỉ chân; bia; **Đào Cam Mộc** (cần 6), 2 lính vây; 2 đèn lồng | | |
| 8 | Bến thuyền, ngày | **2 đá lở**; 1 ngự lâm | 2 | 1 |
| 9 | Bến thuyền | **sứ giả Tống 2** (CHIẾU – DỜI – ĐÔ); hố 96 px; 1 đá lở | 2 (đủ 10) | 1 |
| 10 | Bến thuyền | bia; **Lý Khánh Văn** (cần 10), 2 lính vây; đích | | |

Nguyên tắc đặt:
- Sách nằm trên đường chính. Trang kinh đặt cao hơn hoặc gần thử thách, bỏ hết vẫn qua màn.
- Vùng tối chỉ ở chunk 4–7, độ tối 55%. Không đặt hố trong vùng tối. Hai thích khách không ở cùng chỗ với sứ giả hay lính vây.
- Sứ giả và NPC chặn đường lần lượt theo x, nên không thể bỏ sót sách rồi kẹt: người chơi luôn quay lại được để nhặt.
- Kiểm bằng `checkNpcClearance`, `checkTerrainFootprints`.

## 3. CƠ CHẾ RIÊNG MÀN

### 3.1 Ba NPC
- Hạ 2 lính vây (chịu phục là đủ) và đủ sách thì nói chuyện. Lính quỳ phải được tính là đã hạ: engine xét `alive`, có test riêng.
- Thoại, câu hỏi, gợi ý, giải thích, phần thưởng: chép **nguyên văn** LCU-00 §4, bỏ ghi chú trong ngoặc.
- Bia trước mỗi NPC rút 1 câu trong pool của người đó (§3.3).

### 3.2 Sứ giả Tống
- Chặn đường, không đánh được. Ghép đúng ngay +500 điểm, từng sai +250; sai thì −1 máu, làm lại.
- **Câu gợi ý hiện ngay từ đầu** (Q1): ghép vào sau lời thách đố, ví dụ:
  > Ta là sứ nhà Tống. Ghép đúng chữ này, ta sẽ nhường đường! — Tên nước ta thời vua Lý Công Uẩn
- Thứ tự ô xáo trộn mỗi lần mở.

### 3.3 Trang kinh
- HUD đếm `x/6`. Trang đầu tiên hiện câu §5.1 "Trang kinh Phật! Mang theo, sẽ có lúc cần đến."
- `LEVEL.saveStakes` ghi số trang vào `stakes`, màn 3 đọc.

### 3.4 Câu hướng dẫn (mỗi câu 1 lần) — đã duyệt (Q2, Q3)

| Khi | Câu |
|---|---|
| Đầu màn | "Hãy gom Quyển Sách Tinh Hoa và tìm những người khuyên Lý Công Uẩn." |
| Tới cây gạo | "Cây gạo này bị sét đánh nứt thân. Trên thân có một bài thơ lạ!" |
| Vào cung điện | "Trời tối rồi. Đi gần đèn lồng, thích khách sẽ lộ mặt!" (đã duyệt §5.1) |
| Tới bến thuyền | "Lính canh bến chưa biết tin có vua mới. Hãy lẻn ra sau lưng điểm huyệt nhé!" |

`summary`: `` `Bạn thu thập ${sách}/10 Quyển Sách Tinh Hoa, ${kinh}/6 trang kinh và đạt ${điểm} điểm.` ``

## 4. FILE

| Loại | File |
|---|---|
| Tạo | `docs/REPORT_LCU-L2.md`, ảnh trong `static/assets/images/ly-cong-uan/**` |
| Sửa code | `js/levels/ly-cong-uan/{config,level2,chapter,dialogue-data}.js`; `level1.js` chỉ để export hàm dựng dùng chung |
| Tài liệu | `.claude/rules/{ly-cong-uan-gameplay,assets-32bit}.md`, LCU-00 §2; xoá prompt `LCU_ART_02` khi xong |

Không đụng engine, backend, migration, file chương 1–9.

## 5. TEST

| # | Test |
|---|---|
| M1 | 10 chunk = 7680 px, 3 vùng đúng chỗ, không hộp tạm, console sạch (trừ 401 của khách), không cảnh báo bố cục |
| M2 | NPC khoá đúng 3 / 6 / 10 sách; còn lính vây thì chưa nói chuyện; **lính đã quỳ thì nói chuyện được** |
| M3 | Thoại 3 NPC khớp LCU-00 §4 từng chữ (so bằng script); đúng chân dung; câu của bia đúng pool |
| M4 | Trả lời đúng nhận đúng phần thưởng, ghi vào tiến trình; trả lời sai thì có gợi ý và làm lại |
| M5 | Đố chữ: giải được bằng chuột, bàn phím, chạm; gợi ý thấy ngay; sai −1 máu; xong thì sứ giả `bow` rồi mờ, đi qua được |
| M6 | Trang kinh: nhặt 0, 3, 6 → `stakes` lưu 0, 3, 6; bỏ hết vẫn qua màn |
| M7 | Thích khách báo ≥ 0,7 s, lộ dưới đèn; đá lở chạy qua không trúng |
| M8 | Thiếu sách bị giữ lại, quay lại nhặt được, không kẹt ở bất kỳ trạm nào |
| M9 | Bot chơi hết màn cả nam và nữ; qua được sang màn 3; vào thẳng bằng URL vẫn chạy |
| M10 | Màn 1, `?layout=engine`, màn 3 khung không đổi hành vi |
| M11 | `pytest tests`; `/verify-ui` 5 cỡ màn hình; khung đố chữ không tràn ở điện thoại ngang |
| M12 | Người dùng chơi tay ít nhất 1 lần |

Không sửa engine nên không cần hồi quy chương 1–9; nếu phải sửa thì chạy lại như LCU-L1.

## 6. QUYẾT ĐỊNH ĐÃ CHỐT (người dùng, 30/12/2026)

| # | Câu hỏi | Quyết định |
|---|---|---|
| Q1 | Gợi ý của đố chữ hiện khi nào? | **Hiện ngay từ đầu.** Hiện nay chỉ hiện sau khi sai, trẻ phải đoán mò và mất 1 máu oan |
| Q2 | Sau khi Lý Công Uẩn lên ngôi, vì sao lính ở bến vẫn đánh? | **"Chưa biết tin có vua mới"** (câu ở mục 3.4). LCU-00 đặt ngự lâm ở vùng này nhưng chưa có lý do. Đây là tình huống của game |
| Q3 | Hai câu hướng dẫn mới ở đầu màn và cây gạo | Duyệt nguyên văn ở mục 3.4. Câu cây gạo dựa trên câu hỏi 7 đã duyệt |
| Q4 | Bố cục cố định hay xáo trộn? | **Cố định**, như màn 1 |

## 7. GATE
1. Card đã duyệt. Chờ `LCU_ART_02` đạt soát rồi mới code. Có thể code trước bằng hình tạm nếu người dùng muốn.
2. Test M1–M11 có số đo; FAIL → `BLOCKED`. M12 chờ người dùng.
3. Report `/task-report`. Chỉ commit khi người dùng yêu cầu. Sau đó: `LCU_ART_03` + LCU-L3.
