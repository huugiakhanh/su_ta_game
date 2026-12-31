# CODEX PROMPT — TERRAIN_ART_02: NỀN ĐẤT ĐỒNG BỘ VỚI MÉP HỐ, BỜ SÔNG (32-bit)

Ngày soạn: 31/12/2026 • Người giao: team Sử Ta (Claude soạn) • **ĐÃ DUYỆT 31/12/2026** • Skill: agent-sprite-forge / `$generate2dmap`

> Đọc **[SUTA_TT_ART_BRIEF_32.md](../../SUTA_TT_ART_BRIEF_32.md)** trước: mật độ ×4, alpha 0/255, QA mục 5, mẫu report mục 6. Mâu thuẫn thì theo prompt này và ghi vào report.
> Task card: [SUTA_TERRAIN_TASK_02.md](SUTA_TERRAIN_TASK_02.md). Đợt trước: [CODEX_PROMPT_TERRAIN_ART_01.md](CODEX_PROMPT_TERRAIN_ART_01.md).

## 0. MỤC TIÊU

Nền đất đang là bộ tile cũ (hoa văn kẻ ô như gạch, cỏ dày phẳng), đặt cạnh mép hố và bờ sông mới thì lộ vết ghép. Vẽ lại nền để **đất, cỏ chạy liền** từ nền sang mép hố và bờ sông, và không lộ ô lặp.

Người dùng đã chốt:

- Đất theo **bờ sông** (`PROP_RIVER_BANK_LEFT/RIGHT`): nâu cam tự nhiên, thớ ngang, lác đác đá và rễ nhỏ.
- Cỏ **mảnh, ngọn rủ không đều** như cỏ trên mép hố, bờ sông.
- Mép hố, bờ sông: chỉ sửa **phần giáp nền**; vách, rễ, đá phía lòng hố và sông giữ nguyên.
- Một bộ cho mọi chương.

Số đo hiện tại (sáng trung bình 0–255, hàng ảnh 40–200): nền cũ 97; bờ sông 72–86; mép hố trái 44–64 (cột sát nền 82); mép hố phải 69–88. Cỏ nền cũ sâu 14–18 px ảnh, cỏ mép hố sâu tối đa 14.

## 1. DANH SÁCH ASSET

Thư mục `assets/maps-32bit/shared/`, manifest `maps_shared.json`. Cỡ logic → ảnh ×4.

| # | Asset ID | Loại | Cỡ → ảnh | Mục |
|---|---|---|---|---|
| 1 | `TILESET_GROUND_SOIL` | mới | 128×64 → 512×256 | 2.1 |
| 2 | `TILESET_GROUND_TOP` | mới | 128×32 → 512×128 | 2.2 |
| 3 | `PROP_PIT_EDGE_LEFT`, `PROP_PIT_EDGE_RIGHT` | sửa phần giáp nền | 32×56, giữ `edge_x` 16 | 2.3 |
| 4 | `PROP_RIVER_BANK_LEFT`, `PROP_RIVER_BANK_RIGHT` | sửa phần giáp nền | 48×56, giữ `edge_x` 32 / 16 | 2.3 |

Khoá byte mọi asset khác, gồm `TILESET_TT_TERRAIN`, `TILESET_TT_GROUND`, `TILESET_GROUND_DEEP`.

## 2. THIẾT KẾ

### 2.1 `TILESET_GROUND_SOIL` — thân đất

- **Một bức đất liền** 128×64, không phải các ô rời: đá, rễ, vệt đất được vắt qua ranh giới 16 px. Engine cắt theo lưới 8 cột × 4 hàng và lát theo toạ độ thế giới.
- Đục hoàn toàn. **Lặp liền cả ngang lẫn dọc** (hàng 64 nối lại hàng 0).
- Sáng trung bình 74–86, chênh giữa hai ô 16×16 bất kỳ ≤ 8. Không vật nào nổi bật tới mức mắt đếm được chu kỳ 128 px: đá to nhất ≤ 10×6 px logic, 4–6 viên, rễ nhỏ 2–3 cụm.
- Không cỏ, không viền tối quanh ô, không hoa văn thẳng hàng.
- JSON: 32 tile, `role: "soil"`, `rect` logic, `column` 0–7, `row` 0–3.

### 2.2 `TILESET_GROUND_TOP` — cỏ và viền, vẽ đè lên thân đất

Lưới 8 cột × 2 hàng, nền trong suốt.

- **Hàng 0: 8 tile `surface`**, là một dải cỏ liền 128 px, lặp ngang. Hàng ảnh 0–3 **đục kín mọi cột** (mặt đất ở đúng đỉnh ô). Ngọn cỏ rủ xuống không đều, sâu 6–14 px ảnh, dưới cỏ có bóng đất tối 2–4 px. Phần còn lại trong suốt.
- **Hàng 1**, theo thứ tự cột: `corner-left`, `corner-right`, `corner-single`, `wall-left`, `wall-right`, `wall-single`, `inner-left`, `inner-right`. Dùng cho bậc đất cao 16–32 px.
  - `corner-*`: cỏ như `surface`, vòng xuống phía sườn lộ ra (trái / phải / hai bên).
  - `wall-*`: viền sườn đất lộ ra, rộng 2–4 px logic, gồ ghề nhẹ, sáng ở sườn trái, tối ở sườn phải. Cột ngoài cùng đục kín (sườn trùng va chạm).
  - `inner-*`: bóng tối nhỏ ở góc nơi mặt đất thấp gặp chân bậc.
- Mọi tile hàng 1 phải nối được với `surface` bất kỳ ở bên cạnh.

### 2.3 Phần giáp nền của mép hố và bờ sông

- Vùng **được sửa** (cột ảnh): `PIT_EDGE_LEFT` 0–47, `PIT_EDGE_RIGHT` 80–127, `RIVER_BANK_LEFT` 0–79, `RIVER_BANK_RIGHT` 112–191. **Ngoài vùng này giữ nguyên từng pixel**, trừ dải cỏ (hàng 0–17) được sửa trên toàn chiều ngang để liền với `surface`.
- Phía giáp nền **không có viền**: đất của prop tan vào thân đất bằng mép lởm chởm theo thớ đất và cụm sỏi, phần ngoài trong suốt. Bỏ dải xám nâu sát nền của `PIT_EDGE_LEFT` và mảng tối ngay dưới cỏ.
- `PIT_EDGE_LEFT` sẫm hơn nền nhiều: chuyển tông dần trong vùng được sửa bằng cụm pixel, không chuyển đột ngột tại một cột.
- Cỏ cùng màu, cùng chiều sâu với `surface`, hàng 0–3 đục kín tới mép hố / mép bờ.
- Prop sẽ nằm trên thân đất ở **bất kỳ cột nào** trong 8 cột.

Màu: `palette_terrain_32.png` hiện có, thêm tối đa 6 màu.

## 3. ACCEPTANCE

1. Nền phẳng 480 px logic ở ×1 và ×4: không thấy lưới 16 px; chu kỳ 128 px không lộ khi nhìn ×1.
2. Ghép 2×2 bản `TILESET_GROUND_SOIL`: chênh chỗ nối ngang, dọc không lớn hơn p95 giữa hai cột / hàng kề bên trong. **Không kéo nhoè mép** để đạt số này.
3. Mép hố và bờ sông đặt trên thân đất ở **cả 8 cột bắt đầu**, ảnh ×4: không thấy đường dọc quanh chỗ giáp. Đoạn thẳng đứng dài nhất ở mép giáp ≤ 12 px ảnh.
4. Ảnh khác biệt của 4 prop: ngoài vùng 2.3 bằng 0.
5. Mockup ở khung 480×270 (y 30–300), ảnh ×1 và ×4: (a) hố 96 px, (b) sông 384 px, (c) hai hố cách nhau 48 px, (d) bậc đất cao 16 và 32 px có cả hai sườn, (e) bậc cao 1 cột, (f) nhân vật nam đứng trên nền, dưới trời ngày và trời đêm `BG_TQP_SKY_NIGHT`. Mockup (a), (b) kèm ảnh cũ để so.
6. SHA-256 các asset đã khoá không đổi.

## 4. BÁO CÁO

Ghi vào `assets/maps-32bit/shared/MAP_REPORT_SHARED_32.md`, bản trước sửa của 4 prop lưu ở `raw/before_art_02/`, preview ở `preview/art_02/`. Status tối đa `NORMALIZED`. Không đụng `frontend/`, `tools/`. **Dừng chờ duyệt.**
