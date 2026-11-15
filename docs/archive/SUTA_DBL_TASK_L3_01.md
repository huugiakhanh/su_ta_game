# SUTA — DBL-L3: Màn 3 "Phá thành Đỗ Động" (chương 8 Đinh Bộ Lĩnh)

> Trạng thái: **ĐÃ DUYỆT 15/11/2026** (Q1–Q4 theo đề xuất của Claude). **XONG 15/11** — [report](REPORT_DBL-L3.md); người dùng chơi thử ổn.
> Nguồn: [SUTA_DBL_TASK_00.md](../SUTA_DBL_TASK_00.md) §0 Q1–Q2 (Thạc khuỵu rồi rút chạy; Vạn Thắng Vương theo Cương mục), §3.4 (thiết kế màn 3 + 3 phần thưởng — đã duyệt), §5.2 (cutscene — nguyên văn), §5.3 (panel kết chương). Asset: `DBL_ART_03` (đã chép 15/11, số đo ở [report](REPORT_DBL-L3.md) mục "Số đo asset"; prompt đã xoá) + `DBL_ART_02` (icon 3 phần thưởng, `FX_DBL_CO_LAU`).
> Mẫu: màn 3 chương 7 (`ngo-quyen/boss.js`, `skills.js` — 3 GĐ, ô boss HUD, cutscene), lính khiên chương 3 (`ly-nam-de/boss.js` — khiên chặn đòn phía trước, `turnDelay`).
> Mọi số trong card là `DESIGN_BASELINE`, chỉnh khi chơi thử.

## 0. MỤC TIÊU

Thay đấu trường tạm (3 đợt lính) bằng trận boss thật trước thành Đỗ Động lúc chạng vạng:

- **GĐ 1 — Đốt kho lương:** Thạc đứng trên đài bắn nỏ loạt; lính khiên giáo canh. Nhặt thùng đuốc, ném vào **2 kho lương**. Số lính khiên giáo giảm theo số đồn đã chiếm ở màn 2.
- **GĐ 2 — Kỵ mã:** kho cháy, lính bỏ đi chữa cháy; Thạc cưỡi ngựa xông ngang màn. Làm ngựa vấp (K viện binh, hoặc dụ ngựa lao qua hào chông) → Thạc ngã ngựa.
- **GĐ 3 — Đại đao:** Thạc đánh bộ, chém quét rộng phía trước, gạt đòn trực diện. Lướt xuyên qua ra sau lưng, đánh úp ×2.
- Hết máu → khuỵu → rút chạy → cutscene §5.2 → panel kết chương §5.3.
- **3 phần thưởng màn 2 có tác dụng.** Không có kỹ năng (vào bằng URL) vẫn qua được.

## 1. ASSET + ENGINE

### 1.1 Khai báo asset

| Asset | Dùng làm | Khai báo |
|---|---|---|
| `BOSS_DO_CANH_THAC` (idle, attack_01, volley, walk, blocked, hurt, kneel, flee) + `PORTRAIT_DO_CANH_THAC` | boss đi bộ/đứng đài; thân + đòn do `boss.js` lo | `LEVEL_SPRITES[3]`, `PORTRAITS`, `BOSS` |
| `BOSS_DO_CANH_THAC_HORSE` (gallop, turn, stumble, hurt) | GĐ 2; `gallop` neo theo pivot (ô 4–6 vó hở — ngoại lệ đã duyệt) | `HORSE` |
| `EN_DBL_DD_SHIELD_GUARD` (idle, blocked, walk, attack_01, hurt, death) | lính khiên giáo: hitbox 20×34, giáo +42 logic ở ô 4 | `SHIELD_GUARD` |
| `OB_DBL_GRANARY` (idle, ignite, burn, ash) | 2 kho lương, `visible_bbox` 4/14/56/49 | `GRANARY` |
| `ITEM_DBL_TORCH_BARREL` | vật mang + ném (`CHAPTER.carry.torch`) | `CARRY` |
| `FX_DBL_DANG_CHAU_GUARD` | kỹ năng K | `SKILLS` |
| `FX_DBL_CO_LAU`, `ICON_BUFF_DBL_BO_HAI`, `ICON_SK_DBL_DANG_CHAU`, `ICON_SK_DBL_CO_LAU` (`DBL_ART_02`, đã ở bản chạy) | kỹ năng L, ô HUD | `SKILLS` |
| `NPC_DINH_BO_LINH` (idle, talk, victory) + `PORTRAIT_DINH_BO_LINH` | cutscene | `NPC_SPRITES`, `PORTRAITS` |
| `BG_DBL_SKY_DUSK`, `BG_DBL_MID_DO_DONG_DUSK` | trời + lớp giữa | `LEVEL3_ZONES` (+ trời riêng màn — xem 1.2) |
| `PROP_DBL_DO_DONG_TOWER` | đài boss, sàn 83 logic, vẽ qua `hooks.draw` | `MAP_PROPS_IN_GAME`, `TOWER` |
| Có sẵn: `PJ_CROSSBOW_BOLT`, `ITEM_LND_HEAL`; mượn map `PROP_PH_SPIKE_TRENCH` (hào chông `'^'`) | | `LEVEL_SPRITES[3]`, `BORROWED_MAPS`, `TILES.spikes` |
| **Chép cùng ID** vào `manifest_dbl.json` bản chạy: `FX_BT_STUN` (lính/ngựa choáng), `FX_BT_ARMOR_SPARK` (khiên/đao gạt đòn) — lấy mục + ảnh từ `manifest_nq.json` | | như 4 mục chép riêng đã có |

Bỏ `WAVES`, `SOLDIER`, `EN_DBL_SB_SPEARMAN` khỏi màn 3.

### 1.2 Engine

Dự kiến **không đổi engine**: số đồn sang màn 3 đã có (`options.stakes`, NQ-L3), mang/ném (`carry.js`, `hooks.onThrownHit`), máu tối đa (`state.maxHealth`), `moveFactor`/`blockHurt`/`attackDamage` của khe kỹ năng, hào chông `'^'`, lướt xuyên thân, ô boss `hooks.updateHud` đều có sẵn.

Cần kiểm khi code (nếu thiếu thì dừng, báo trước khi sửa engine):
- **Trời riêng màn 3** (`BG_DBL_SKY_DUSK`): engine có chỗ đặt trời theo màn chưa (như `farHills` theo màn)? Không có thì đề xuất 1 thay đổi nhỏ `LEVEL.sky`.
- **Ném trúng prop không phải enemy** (kho lương): dùng kho dạng hazard/enemy giả để `updateThrown` thấy, như mảng giáp chương 7.

## 2. TRẬN ĐẤU (`DESIGN_BASELINE`)

**Đấu trường** 1 chunk (768 px), `arena: true`, người chơi vào từ trái (x ≈ 60).

| x (px) | Thứ |
|---|---|
| 0–120 | chỗ xuất phát + **giá thùng đuốc** (luôn có 1 thùng; ném đi thì 2 s sau có thùng mới) |
| 200 | kho lương 1 |
| 296–328 | **hào chông** `'^'` (2 cột; rơi xuống −1 máu, về `p.safeSpot`) |
| 440 | kho lương 2 |
| 600 | **đài** (Thạc đứng sàn 83 logic, không với tới) |

### GĐ 1 — Đốt kho lương

- **Thạc** trên đài, `volley` mỗi 3,4 s: vạch đỏ báo 0,8 s ở chỗ người chơi → nhả ở ô 5, **3 tên quạt** (`PJ_CROSSBOW_BOLT`, lệch ±12°) từ đầu nỏ (55,5; 28,25) nhắm người chơi; trúng −1 máu. Không đánh được Thạc ở GĐ này.
- **Lính khiên giáo**: `4 − (đồn − 3)` con, kẹp [2, 4] (5 đồn = 2 con, 3 đồn hoặc vào bằng URL = 4 con). Đứng gác giữa 2 kho, quay về người chơi, đi tới đâm giáo (hit ô 4, −1 máu).
  - **Khiên chặn đòn chém phía trước** (`blocked` + `FX_BT_ARMOR_SPARK` + câu nhắc); người chơi lướt xuyên ra sau thì lính đợi `turnDelay` 0,7 s mới quay → chém sau lưng ×2 (`backstab`). hp 3.
  - Thùng đuốc trúng lính: lính **choáng 1,5 s** (`FX_BT_STUN`), không mất máu.
- **Thùng đuốc**: chạm giá khi tay không → cầm trên đầu (`carry`), bấm Đánh để ném vòng cung như hũ dầu chương 5. Trúng kho → kho `ignite` → `burn`. Rơi đất → tắt, mất.
- Cả 2 kho cháy → GĐ 2.

### GĐ 2 — Kỵ mã

- Chuyển cảnh 2 s (người chơi miễn sát thương): lính khiên giáo còn sống quay lưng chạy về phía kho rồi biến mất (đi chữa cháy); Thạc xuống đài (ẩn) rồi phi ngựa vào từ mép phải.
- **Ngựa phi** (`gallop`, 220 px/s) về phía người chơi, chạy quá người chơi 140 px (kẹp trong đấu trường) → `turn` → phi ngược lại. Chạm thân ngựa −1 máu + đẩy lùi. Né: **lướt xuyên thân** (miễn chạm thân lúc lướt) — ngựa cao 81 logic, không nhảy qua được.
- **Ngựa vấp** (`stumble`) khi:
  - đường phi cắt qua hào chông (người chơi đứng bên kia hào để dụ), hoặc
  - đâm vào khiên viện binh (kỹ năng K).
- Vấp ở ô cuối → Thạc ngã khỏi ngựa tại toạ độ chân (53; 87,25) logic → `hurt` (đi bộ), ngựa biến mất → GĐ 3. **Một lần vấp là đủ** (xem Q3).
- 1 **bình máu** rơi ở chỗ Thạc ngã.

### GĐ 3 — Đại đao

- Thạc **hp 12**, đi (`walk` 34 px/s) về người chơi.
- **`attack_01` chém quét**: báo trước ô 1–4, chạm ô 5, tầm +57 logic phía trước (cao 0–40 trên chân); −1 máu; nghỉ 1,4 s giữa đòn.
- **Gạt đòn trực diện**: chém từ phía trước → `blocked` + `FX_BT_ARMOR_SPARK` + câu nhắc, không mất máu.
- **Đánh sau lưng**: lướt xuyên thân Thạc ra sau; Thạc đợi `turnDelay` 0,9 s mới quay → chém sau lưng ×2 (`backstab: 2`, engine E6).
- Hết máu → `kneel` (giữ 1,2 s) → `flee` chạy ra mép phải → cutscene.

### Ô boss trên HUD (`hooks.updateHud`)

GĐ 1: "Kho lương" cháy x/2. GĐ 2: "Đỗ Cảnh Thạc (kỵ mã)" — không có thanh máu. GĐ 3: "Đỗ Cảnh Thạc" máu x/12.

### Máu
Đầu màn 5 (`BUFF_DBL_BO_HAI` +1 → 6). 1 bình máu ở GĐ 2.

## 3. KỸ NĂNG (`CHAPTER.skills`, DBL-00 §3.4)

| Id | Phím | Tác dụng | Hồi |
|---|---|---|---|
| `BUFF_DBL_BO_HAI` Binh Lực Bố Hải | bị động | +1 máu tối đa (`state.maxHealth`), đòn chém +1 sát thương (`attackDamage`) | — |
| `SK_DBL_DANG_CHAU` Thần Tướng Đằng Châu | K | 2 viện binh `FX_DBL_DANG_CHAU_GUARD` dựng khiên hai bên người chơi (cách 28 px, bên trái lật ảnh) trong 5 s (`raise` → `hold` → `leave`). Lính chạm khiên: khựng 1,5 s (`block` + `FX_BT_STUN`); tên nỏ chạm khiên: chặn; ngựa đâm khiên: **vấp** | 16 s |
| `SK_DBL_CO_LAU` Kỵ Binh Cờ Lau | L | 4 s chạy ×1,4 (`moveFactor`) + né 50% đòn (`blockHurt` tung đồng xu theo lần trúng), `FX_DBL_CO_LAU` dưới chân | 15 s |

## 4. CUTSCENE + KẾT CHƯƠNG

1. Thạc chạy khỏi màn → dừng điều khiển, camera giữ; 2 kho còn `ash`.
2. Đinh Bộ Lĩnh trưởng thành (`NPC_DINH_BO_LINH`) đi vào từ trái tới cạnh người chơi, `victory` (giơ cờ).
3. 3 câu DBL-00 §5.2 (**nguyên văn**) qua khung cốt truyện — người nói: xem **Q1**.
4. `endGame(true)` → panel `CHAPTER_END` (§5.3, đã có trong `dialogue-data.js`).

## 5. NỘI DUNG CHỮ

- Cutscene: nguyên văn DBL-00 §5.2 (đã duyệt).
- Câu thông báo kỹ thuật mới (Claude soạn, **người dùng duyệt 15/11 — Q4**):

| Khi | Câu nháp |
|---|---|
| Vào GĐ 1 | "Đốt kho lương! Lấy thùng đuốc, ném vào hai kho lương của Đỗ Động." |
| Cầm thùng đuốc lần đầu | "Đã cầm thùng đuốc. Bấm Đánh để ném." |
| Kho bắt lửa | `Kho lương bốc cháy! (${n}/2)` |
| Lính khiên gạt đòn | "Khiên chặn đòn! Lướt ra sau lưng mà đánh." |
| Vào GĐ 2 | "Đỗ Cảnh Thạc lên ngựa! Lướt để né, dụ ngựa lao qua hào chông." |
| Ngựa vấp | "Ngựa vấp! Đỗ Cảnh Thạc ngã ngựa." |
| Thạc gạt đòn (GĐ 3) | "Thạc gạt đòn! Lướt qua người hắn rồi đánh sau lưng." |
| Trúng tên nỏ / đao / ngựa | "Bạn trúng tên nỏ!" / "Bạn trúng đại đao!" / "Bạn bị ngựa húc!" |

- Tên HUD: "Kho lương", "Đỗ Cảnh Thạc (kỵ mã)", "Đỗ Cảnh Thạc".

## 6. FILE

| File | Việc |
|---|---|
| `levels/dinh-bo-linh/config.js` | `LEVEL_SPRITES[3]`, `PORTRAITS` (+2), `NPC_SPRITES` (+1), `LEVEL3_ZONES`, `ARENA`, `LEVEL3_TERRAIN`, `TILES.spikes`, `BORROWED_MAPS` (+hào chông), `TOWER`, `GRANARY`, `CARRY`, `SHIELD_GUARD`, `BOSS`, `HORSE`, `VOLLEY`, `SKILLS`, `BOSS_TEXT`, `MAP_PROPS_IN_GAME`; bỏ `WAVES`, `SOLDIER` |
| `levels/dinh-bo-linh/level3.js` | viết lại nội dung đấu trường + layout thử |
| `levels/dinh-bo-linh/boss.js` (mới) | `updateBattle` 3 GĐ, nỏ loạt, lính khiên, kho + thùng đuốc, ngựa, đại đao, `updateCutscene`, `updateBossHud`, `onThrownHit` |
| `levels/dinh-bo-linh/skills.js` (mới) | 3 kỹ năng |
| `levels/dinh-bo-linh/render-extras.js` | đài, kho, vạch báo, viện binh, FX |
| `levels/dinh-bo-linh/chapter.js` | `levels[3]` (`update`, `cutscene`, `skills: true`, `testLayout`), `skills`, `carry`, `hooks` |
| `levels/dinh-bo-linh/dialogue-data.js` | `STORY_DBL_VICTORY` (§5.2) |
| `assets/images/dinh-bo-linh/sprites-32bit/` | chép `FX_BT_STUN`, `FX_BT_ARMOR_SPARK` cùng ID |
| `.claude/rules/dinh-bo-linh-gameplay.md`, `.claude/rules/assets-32bit.md` | cập nhật |
| `docs/REPORT_DBL-L3.md` | report |

Chỉ đọc: `ngo-quyen/{boss,skills,level3}.js`, `ly-nam-de/boss.js` (lính khiên), `mai-hac-de` (ném hũ dầu), engine.

Layout thử: `?layout=horse` vào thẳng GĐ 2, `?layout=glaive` vào thẳng GĐ 3 (thêm `?debug=1` để đủ 3 kỹ năng).

## 7. TEST

| # | Kiểm | Cách |
|---|---|---|
| L3-1 | `pytest tests` xanh | |
| L3-2 | Màn 3 nạp không lỗi, không hộp tạm | `/verify-ui` |
| L3-3 | GĐ 1: số lính khiên đúng `clamp(4 − (stakes − 3), 2, 4)` với stakes 0/3/4/5; khiên chặn chém trước, chém sau lưng ×2; thùng đuốc làm lính choáng; trúng kho → cháy; 2 kho → GĐ 2 | harness |
| L3-4 | Nỏ loạt: vạch báo đúng chỗ, 3 tên từ đầu nỏ, đứng dưới đài vẫn trúng/né được | harness + chụp |
| L3-5 | GĐ 2: ngựa quay đầu trong đấu trường; lướt xuyên thân không mất máu; ngựa vấp khi qua hào chông và khi đâm khiên K; chân Thạc lúc ngã khớp (không nhảy vị trí) | harness + chụp |
| L3-6 | GĐ 3: gạt đòn trước, sau lưng ×2; chém quét đúng tầm; hp 12 → kneel → flee → cutscene → panel | harness |
| L3-7 | Không kỹ năng vẫn thắng; có đủ 3 kỹ năng: máu 6, đòn +1, K/L đúng số | harness |
| L3-8 | Cutscene nguyên văn §5.2; panel §5.3; tiến trình `level3Complete`, thành tựu chương (server) | harness + `pytest` |
| L3-9 | Đồ hoạ: trời + thành chạng vạng, đài, kho cháy/tàn, viện binh, ngựa phi không trôi | chụp |
| L3-10 | Hồi quy: màn 1–2 chương 8 + `?layout=engine` chương 8, 900 frame các chương 1–7 | harness |
| L3-11 | Người dùng chơi thử | |

## 8. CÂU HỎI — ĐÃ CHỐT 15/11/2026 (người dùng)

Q1 (a) khung "Sử chép" • Q2 choáng 1,5 s • Q3 1 lần vấp • Q4 duyệt như nháp.

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | 3 câu cutscene §5.2 viết ở ngôi thứ ba ("Đinh Bộ Lĩnh được tôn là…"). Khung cốt truyện ghi người nói là ai? | **(a) khung "Sử chép", không chân dung** — vì câu là lời kể; Đinh Bộ Lĩnh trưởng thành vẫn đứng giơ cờ trên màn. (b) Chân dung + tên Đinh Bộ Lĩnh (như chương 7 dùng Ngô Quyền) |
| Q2 | Lính khiên giáo: thùng đuốc trúng lính làm gì? | **Choáng 1,5 s, không mất máu** (thùng là để đốt kho); (b) mất 1 máu như ném thường |
| Q3 | GĐ 2 cần mấy lần ngựa vấp để Thạc ngã ngựa? | **1 lần** (asset `stumble` ô cuối nối thẳng sang đi bộ); (b) 2 lần — lần 1 Thạc kịp ghì cương đứng dậy (dài hơn, phải thêm nhịp hồi) |
| Q4 | Duyệt các câu thông báo mục 5 | Duyệt như nháp |

## 9. GATE

1. Người dùng duyệt card + Q1–Q4 → code.
2. Xong: test mục 7, `/verify-ui`, `/task-report` → `docs/REPORT_DBL-L3.md`; người dùng chơi thử.
3. Chỉ commit khi người dùng yêu cầu. Sau DBL-L3: chương 8 xong (còn nhạc riêng — `TODO_MISSING`); xoá `CODEX_PROMPT_DBL_ART_03.md`.
