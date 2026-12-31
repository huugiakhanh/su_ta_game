# CODEX PROMPT — TERRAIN_ART_01: SỬA GATE C

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Bổ sung cho [CODEX_PROMPT_TERRAIN_ART_01.md](CODEX_PROMPT_TERRAIN_ART_01.md)

## 1. KẾT QUẢ SOÁT

`PASS`, **khoá từng byte**: toàn bộ Gate A, toàn bộ Gate B, `BG_NQ_MID_RIVERSIDE_FOREST`, `BG_LCU_MID_RED_RIVER_STORM`, `BG_TQP_SKY_NIGHT`.

`NORMALIZE`: 5 ảnh ở mục 2. Lỗi chính: phần **nước ở xa** còn để nâu nên trông thành bãi cát, thuyền đang bơi hoá ra nằm trên cát. Mục 6 của prompt gốc chưa nói rõ chỗ này: ở các ảnh dưới đây, dải nâu sát chân trời **là nước**.

## 2. SỬA (toạ độ là pixel ảnh 3072×640)

| Asset | Vị trí | Lỗi | Yêu cầu |
|---|---|---|---|
| `BG_NQ_MID_BACH_DANG_ESTUARY` | hàng ~420–457, cả chiều ngang | dải nâu xa thành bãi cát; thuyền nhỏ, cọc nằm trên cát | đổi dải này thành nước xanh, nhạt dần về chân trời; rễ cây ngập mặn, thuyền, cọc, núi giữ nguyên từng pixel |
| `BG_NQ_MID_BACH_DANG_BATTLE` | như trên | hai thuyền lớn nằm trên cát | như trên; nước ôm sát đáy thuyền, có thể thêm vệt bóng nước mảnh |
| `BG_NQ_MID_BACH_DANG_LOW_TIDE` | dải xa như trên | phải khớp với BATTLE khi hoà chéo | nước xa giống BATTLE từng pixel, trừ chỗ thuyền nghiêng |
| `BG_NQ_MID_BACH_DANG_LOW_TIDE` | x 507, y 517–537 • x 622, y 532–540 • x 2344, y 532–540 | lạch nước **kết thúc bằng đường cắt đứng** | cho lạch thon nhọn hoặc bo tự nhiên; rà mọi lạch khác, kể cả hai mép ảnh |
| `BG_NQ_MID_OUR_DOCK` | hàng ~420–510 | cọc cầu bến và thuyền buộc dây nằm trên cát | nước xanh tới chân cọc, đáy thuyền và rễ cây; chỉ giữ dải đất hẹp ở chân cầu thang và bờ cây |
| `BG_LCU_MID_DAI_LA_WHARF` | hàng ~416–442, x ~210–680 | bóng cọc còn màu cam, cụt vuông; một mẩu cam rời quanh x 215 | đổi thành bóng nước xanh đậm, mờ dần xuống; xoá mẩu rời |

Mặt nước của 5 ảnh hiện là một màu phẳng rải các vệt đậm bằng nhau. Thêm độ xa: vệt **mảnh, dày, nhạt** ở gần chân trời, to và thưa dần về phía trước. Không thêm chi tiết nổi bật hơn nhân vật.

Giữ nguyên cỡ, ID, neo, alpha, manifest (trừ `status`, `qa_notes`), lặp ngang. Màu nước thuộc dải Gate A.

## 3. ACCEPTANCE

1. Mỗi ảnh nộp: ảnh khác biệt, 2 bản ghép cạnh nhau ×1, khung chơi ×4.
2. Cắt phóng ×2 quanh từng vị trí ở mục 2. Không thuyền nào nằm trên cát, trừ thuyền mắc cạn trong LOW_TIDE. Không lạch nào có đầu cắt đứng quá 6 px ảnh.
3. BATTLE và LOW_TIDE hoà 50%: núi, cây, đường chân trời không nhoè đôi.
4. SHA-256 các asset đã khoá không đổi.

## 4. BÁO CÁO

Ghi vào `assets/maps-32bit/shared/MAP_REPORT_SHARED_32.md`. Không đụng `frontend/`, `tools/`. Status tối đa `NORMALIZED`. Dừng chờ duyệt.
