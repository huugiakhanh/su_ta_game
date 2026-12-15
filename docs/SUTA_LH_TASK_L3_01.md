# SỬ TA — CHƯƠNG 9: LÊ HOÀN
# TASK CARD: LH-L3 — MÀN 3 "PHÁ TỐNG" (BẠCH ĐẰNG → CHI LĂNG)

TASK_ID: LH-L3 • Version 1.0 • 10/12/2026 • **ĐÃ DUYỆT 10/12/2026** (người dùng duyệt card + Q1–Q6 theo đề xuất của Claude)

- Task card tổng: [SUTA_LH_TASK_00.md](SUTA_LH_TASK_00.md):
  - §0 quyết định 3 (đoàn thuyền không tên tướng; Bảo ngã ngựa, không có cảnh chém), 5 (cắm cọc), Q1–Q2 (chữ "chặn cửa sông", cutscene trung tính), Q6;
  - §3.4 thiết kế màn 3 + 3 phần thưởng;
  - §5.1 câu cắm cọc, §5.2 cutscene, §5.3 panel kết chương (nguyên văn đã duyệt);
  - §6 đợt `LH_ART_03`.
- Mẫu (chép cách làm, **không import**):
  - màn 3 Ngô Quyền (`ngo-quyen/boss.js`, `skills.js`, `render-extras.js`): đấu trường cửa sông, triều do trận ép (`forceTide`), thuyền lái, lâu thuyền là hazard `prop` vẽ theo `pose`, nền hoà `midAlt`;
  - màn 2 Ngô Quyền: đống cọc + mốc cắm, cọc ngầm theo triều;
  - màn 3 Đinh Bộ Lĩnh (`dinh-bo-linh/boss.js`, `skills.js`): boss cưỡi ngựa (`HORSE`), ngã ngựa, gạt đòn, ô boss HUD, cutscene "Sử chép", bình máu rơi.
- Tiến trình: số bao lương thảo màn 2 đọc qua `options.stakes` (LH-L2 E2).
- Rule: `le-hoan-gameplay.md`, `engine.md`, `assets-32bit.md`, `history-content.md`.
- Mọi số trong card là `DESIGN_BASELINE`, chỉnh khi chơi thử.

---

## 0. MỤC TIÊU

Thay đấu trường tạm (3 đợt lính) bằng trận thật, 2 trận địa nối nhau trong 1 màn:

- **Bạch Đằng** (1 chunk):
  - **GĐ 0 — Cắm cọc**: nước ròng, vác cọc cắm vào 6 mốc trên bãi trước khi triều lên. Cần tối thiểu 3.
  - **GĐ 1 — Đoàn chiến thuyền**: triều lên, cọc chìm thành cọc ngầm. Người chơi lái thuyền nhỏ, né tên lửa, dụ thuyền Tống đi qua chỗ có cọc. Mắc cọc 3 thuyền → câu cutscene 1 → sang Chi Lăng.
- **Chi Lăng** (2 chunk):
  - **GĐ 2 — Trá hàng**: Hầu Nhân Bảo cưỡi ngựa, chém ra sóng xung kích, gạt mọi đòn đánh. Người chơi lùi vào hẻm núi để nhử.
  - **GĐ 3 — Phục kích**: Bảo vào giữa hẻm thì mưa tên từ hai vách → Bảo ngã ngựa, rơi đao, choáng → **Liên hoàn đao**. Bảo đứng dậy, lên ngựa, lặp lại.
- Hết máu: Bảo ngã hẳn → cutscene (§5.2) → cờ Đại Cồ Việt → panel kết chương (§5.3).
- **3 phần thưởng màn 2 có tác dụng**. Lương thảo màn 2 thành bình máu. Không có kỹ năng (vào bằng URL) vẫn qua được.

**Không làm:** nhạc riêng (bước Nhạc), đổi màn 1–2.

## 1. ASSET + ENGINE

### 1.1 Asset — đợt `LH_ART_03` (Codex vẽ sau khi card này được duyệt)

ID đề xuất, chốt bằng `/codex-prompt` (không tạo ID gần giống ID đã có):

| Asset ID đề xuất | Ô logic | Animation | Dùng làm |
|---|---|---|---|
| `OB_SONG_WARSHIP` | 128×64 | `move` (chèo, lặp), `shoot` (cung thủ trên boong nhả tên, `hit_frame`), `impale` (mũi đâm cọc, khựng), `sink` (nghiêng, chìm qua đáy ô) | chiến thuyền Tống, mũi quay **phải** (render lật khi đi sang trái) |
| `BOSS_HAU_NHAN_BAO_HORSE` | 128×96 | `gallop` (lặp), `turn`, `slash` (vung đại đao, `hit_frame` = lúc sóng rời lưỡi), `parry` (gạt đòn), `panic` (ngựa chồm hoảng, ô cuối Bảo rời yên) | Bảo cưỡi ngựa GĐ 2 |
| `BOSS_HAU_NHAN_BAO` | 64×64 | `fall` (ngã từ ngựa xuống, nối từ ô cuối `panic`), `stunned` (ngồi choáng, lặp), `hurt`, `rise` (đứng dậy), `defeat` (ngã hẳn, nằm im — **không máu, không vết chém**) | Bảo đánh bộ khi ngã; khi ngã đại đao rơi cạnh người |
| `PORTRAIT_HAU_NHAN_BAO` | 64×64 | `idle` | ô boss HUD |
| `PJ_LH_BLADE_WAVE` | 48×24 | `loop` | sóng xung kích bò sát đất |
| `FX_LH_ARROW_RAIN` | 96×96 | `fall` (lặp) | mưa tên rơi xuống hẻm (vẽ lặp theo bề rộng vùng phục kích) |
| `OB_LH_DAI_CO_VIET_FLAG` | 32×64 | `raise`, `wave` (lặp) | cờ Đại Cồ Việt cuối trận |
| `NPC_LE_HOAN_KING` + `PORTRAIT_LE_HOAN_KING` | 48×48 / 64×64 | `idle`, `walk`, `victory` (giơ tay về phía cờ) | Lê Hoàn làm vua trong cutscene |
| `BG_LH_MID_BACH_DANG_ESTUARY` (+ `_HIGH_TIDE` cùng bố cục) | như nền giữa các chương | — | nền Bạch Đằng; nước ròng → hoà sang nước lớn bằng `midAlt` (như NQ-L3) |
| `BG_LH_MID_CHI_LANG_GORGE` | như trên | — | nền Chi Lăng: đồng trống bên phải, hẻm núi hai vách bên trái |
| `PROP_LH_GORGE_CLIFF` | 96×160 | — | vách núi tiền cảnh hai bên vùng phục kích (vẽ qua `hooks.draw`, không va chạm) |

**Chép cùng ID** (mục + ảnh, không vẽ mới) vào `manifest_lh.json`:
- `OB_NQ_BOAT` (thuyền nhỏ của người chơi);
- `OB_NQ_STAKE_PILE`, `OB_NQ_STAKE_SPOT`, `OB_NQ_HIDDEN_STAKE`;
- `PJ_FIRE_ARROW`, `FX_NQ_SPLASH`, `FX_NQ_WOOD_SPLINTER`;
- `FX_BT_STUN`, `FX_BT_ARMOR_SPARK`.

Strip người chơi `stake_idle`/`stake_run` (vác cọc) và `row` (chèo) đã có ở `manifest_shared.json`. Icon 3 phần thưởng đã có (`LH_ART_02`). Mượn qua `BORROWED_MAPS`: nước `PROP_LND_RIVER_WATER` (đã mượn), bãi triều `PROP_NQ_TIDAL_FLAT` (đã mượn). Bỏ `BG_DBL_MID_DANG_CHAU` (nền tạm) và `WAVES`/`SOLDIER` khỏi màn 3.

### 1.2 Engine — 1 bổ sung nhỏ (Q1)

Mọi cơ chế khác đã có:
- triều do trận ép (`forceTide`, NQ-L3);
- thuyền lái `boat`;
- đống cọc + mốc cắm (NQ-ENGINE E5), cọc ngầm theo triều;
- đạn nhắm `aim`;
- khe kỹ năng (`attackDamage`, K);
- bình máu `state.pickups`;
- ô boss `hooks.updateHud`;
- `options.stakes`.

| # | Thiếu | Đề xuất |
|---|---|---|
| E1 | Đấu trường neo camera và kẹp người chơi theo **cả** `LEVEL.worldWidth`. Màn này có 2 trận địa trong 1 thế giới (Bạch Đằng x 0–768, Chi Lăng 768–2304): đang ở Bạch Đằng thì không được thấy hay đi sang Chi Lăng | `state.arenaBounds = { x0, x1 }` (tuỳ chọn): có thì `updateCamera` kẹp camera trong `[x0, x1 − VIEW_W]`, `player.js` kẹp người chơi trong `[x0, x1]`. Không đặt thì như cũ. Thêm 1 dòng hợp đồng ở `engine/chapter.js` + mục `engine.md` |

### 1.3 Hitbox (`DESIGN_BASELINE`, đo lại khi asset về)

| Thực thể | Khai báo |
|---|---|
| Chiến thuyền Tống | thân 110×28 (không đứng lên được); mũi = mép trước thân; tên lửa rời từ đầu cung trên boong (đo ở ô `hit_frame` của `shoot`) |
| Bảo cưỡi ngựa | thân 72×60; chạm thân −1 máu + đẩy lùi 80 px |
| Sóng xung kích | 40×14, bay sát đất 260 px/s, tối đa 420 px rồi tan; trúng −1 máu; nhảy qua được |
| Bảo đánh bộ | 26×44 |
| Vùng phục kích | x 1056–1248 (giữa hẻm, rộng 192) |

## 2. BẠCH ĐẰNG (x 0–768)

| x (px) | Thứ |
|---|---|
| 0–96 | bờ đất: chỗ xuất phát + **đống cọc** (cọc vô hạn) |
| 96–768 | bãi triều `,` (ngập khi triều lên) + sông |
| 200, 290, 380, 470, 560, 650 | **6 mốc cắm cọc** trên bãi |
| 120 | thuyền nhỏ `OB_NQ_BOAT` (nằm trên bãi lúc ròng, nổi khi triều lên) |

### GĐ 0 — Cắm cọc
- Vào màn: câu nguyên văn LH-00 §5.1 "Nước đang ròng. Mau cắm cọc chặn cửa sông trước khi thủy triều lên!".
- Nhịp triều riêng GĐ 0: ròng 14 s, báo 3 s, lớn 6 s. Bãi ngập thì không cắm được (`text.stakeFlooded`). Đứng bãi lúc ngập thì −1 máu, về chỗ đứng vững (engine).
- Ô đếm cọc `x/6` (`#extraHud`).
- Sang GĐ 1:
  - đủ 6 cọc thì sang ngay;
  - hết **2 lần ròng** mà đã có ≥ 3 cọc thì sang lúc báo triều lần 2;
  - chưa đủ 3 thì triều rút, cắm tiếp, kiểm lại ở mỗi lần báo triều sau.

### GĐ 1 — Đoàn chiến thuyền
- Triều ép **lớn** cả GĐ (`forceTide('high')`). Cọc đã cắm thành cọc ngầm (vẽ mờ dưới nước, như NQ-L2); nền hoà sang nước lớn (`midAlt`).
- Người chơi đứng trên bờ hoặc lái thuyền nhỏ.
- **3 chiến thuyền** lần lượt, mỗi lúc 1 chiếc:
  - Thuyền vào từ mép phải và chèo về phía người chơi, giữ cách người chơi **200 px**.
  - `shoot` mỗi 2,6 s: vạch báo 0,6 s → 1 tên lửa nhắm thân người chơi (`PJ_FIRE_ARROW`, 240 px/s), trúng −1 máu. Đứng trên bờ vẫn bị bắn.
  - Nếu mũi thuyền đi qua 1 cọc ngầm thì **mắc cọc**: `impale` → `sink` + `FX_NQ_WOOD_SPLINTER` + `FX_NQ_SPLASH`, cọc đó gãy (không dùng lại). 2 s sau chiếc kế tiếp vào.
  - Cách dụ: lùi thuyền nhỏ về phía bờ để thuyền Tống đuổi qua cọc. Càng nhiều cọc thì càng ít phải lùi.
- **Không đủ cọc giữa trận** (vd. 3 cọc mà 1 cọc chưa bị đi qua): mỗi chiếc thuyền chưa chìm vẫn chèo tới, nên chỉ cần dụ đúng chỗ. Cọc nằm sau lưng người chơi (sát bờ hơn) vẫn dùng được khi người chơi lên bờ.
- Chìm đủ 3 → dừng bắn, người chơi miễn sát thương → khung "Sử chép" câu §5.2-1 "Thủy quân Tống bị chặn ở cửa sông, không tiến sâu được." → màn tối 0,6 s → sang Chi Lăng (`state.arenaBounds` = Chi Lăng, người chơi đặt ở x 1500 đầu đồng trống, quay phải; Bảo vào từ mép phải 2304).

## 3. CHI LĂNG (x 768–2304)

| x (px) | Thứ |
|---|---|
| 768–1440 | **hẻm núi**: 2 vách tiền cảnh `PROP_LH_GORGE_CLIFF` ở x 1000 và 1300 (chỉ là hình) |
| 1056–1248 | **vùng phục kích** (giữa hẻm) |
| 1440–2304 | đồng trống, chỗ Bảo xuất hiện + chỗ người chơi vào |

### GĐ 2 — Trá hàng
- Vào: tip (Q5). Bảo phi ngựa vào từ mép phải.
- **Bảo cưỡi ngựa** (`gallop` 200 px/s) đuổi người chơi:
  - Cách người chơi ≤ 160 px và đang quay về phía người chơi: `slash` → **sóng xung kích** bò sát đất về phía người chơi. Nghỉ 2,2 s giữa 2 lần chém.
  - Chạy quá người chơi 140 px thì `turn` rồi đuổi lại. Lướt xuyên thân ngựa không mất máu (miễn chạm thân lúc lướt, như DBL-L3).
  - **Gạt mọi đòn đánh** khi đang trên ngựa: `parry` + `FX_BT_ARMOR_SPARK` + câu nhắc (Q3).
  - Bảo không vào hẻm nếu người chơi không ở trong hẻm. Người chơi ra đồng thì Bảo đuổi ra đồng.
- **Nhử**: người chơi chạy vào hẻm (x < 1440). Bảo đuổi theo.

### GĐ 3 — Phục kích
- Tâm Bảo vào vùng phục kích (x 1056–1248) → **mưa tên** từ hai vách (`FX_LH_ARROW_RAIN` phủ cả vùng 1,2 s). Mưa tên là quân ta bắn, **không trúng người chơi** (Q2).
- Ngựa `panic` → Bảo ngã khỏi ngựa tại chỗ (chân khớp ô cuối `panic`), `fall` → `stunned` **4 s** (+ `FX_BT_STUN`), đao rơi cạnh người, ngựa chạy khỏi màn sang phải.
- **Liên hoàn đao** trong lúc choáng:
  - Nhát thứ k liên tiếp gây `min(1 + floor((k − 1) / 2), 3)` sát thương: 1, 1, 2, 2, 3, 3…, cộng +1 của Chí Khí nếu có.
  - Câu ngắn hiện số nhát.
  - Hết choáng thì chuỗi về 0.
- Hết choáng: `rise` → ngựa quay lại, Bảo lên ngựa ở chỗ đứng → phi ra đồng (x ≥ 1700) rồi chờ người chơi tới gần mới đuổi. Lặp GĐ 2 → GĐ 3.
- Bảo **hp 36** (2–3 lần phục kích; người dùng chốt 14/12/2026, trước là 18). Hết máu (kể cả trong lúc choáng) → `defeat`.

### Ô boss trên HUD (`hooks.updateHud`)
- GĐ 0: "Cọc chặn cửa sông" x/6.
- GĐ 1: "Chiến thuyền Tống" mắc cọc x/3.
- GĐ 2–3: chân dung `PORTRAIT_HAU_NHAN_BAO` + "Hầu Nhân Bảo" máu x/36.

### Máu + lương thảo (Q6)
- Đầu màn: máu mặc định của chương.
- Bình máu `ITEM_LND_HEAL` rơi ở **6 thời điểm cố định**: chiến thuyền 1, 2, 3 chìm (rơi trên bờ) và lần phục kích 1, 2, 3 (rơi cạnh chỗ Bảo ngã).
- **r bao lương thảo** (0–6, `options.stakes`) → chỉ r thời điểm đầu rơi bình. Thêm 1 bình **luôn có** khi vào Chi Lăng, để vào màn bằng URL (r = 0) vẫn qua được.

## 4. KỸ NĂNG (`CHAPTER.skills`, LH-00 §3.4)

| Id | Phím | Tác dụng | Hồi |
|---|---|---|---|
| `BUFF_LH_CHI_KHI` Gia Tăng Chí Khí | bị động | đòn chém +1 sát thương (`attackDamage`), cộng cả vào Liên hoàn đao | — |
| `BUFF_LH_LUONG_THAO` Lương Thảo Dồi Dào | bị động | thiếu máu thì cứ 20 s hồi 1 máu; ô HUD hiện vòng đếm | — |
| `SK_LH_TAM_LY` Đánh Đòn Tâm Lý | K | mọi địch trên màn đứng im 3 s: thuyền Tống ngừng chèo + ngừng bắn (tên đang bay vẫn bay); ngựa Bảo khựng (không chém, không đuổi); `FX_BT_STUN` trên đầu. Đang choáng vì mưa tên thì không cộng thêm. GĐ 0 không có địch → câu báo, không tốn hồi | 16 s |

Màn bật `LEVEL.skills: true`. Kỹ năng lấy từ phần thưởng đã nhận ở màn 2 (`state.skills.owned`).

## 5. CUTSCENE + KẾT CHƯƠNG

1. Bảo `defeat` (ngã hẳn, nằm im). Dừng điều khiển, camera giữ.
2. Lê Hoàn làm vua (`NPC_LE_HOAN_KING`) đi vào từ trái tới cạnh người chơi. Cờ Đại Cồ Việt `raise` → `wave` cạnh Lê Hoàn; Lê Hoàn `victory`.
3. Câu §5.2-2 rồi §5.2-3 **nguyên văn** qua khung cốt truyện (người nói: Q4).
4. `endGame(true)` → panel `CHAPTER_END` (§5.3, đã có trong `dialogue-data.js`).

## 6. NỘI DUNG CHỮ

- Nguyên văn đã duyệt: §5.1 câu cắm cọc, §5.2 ba câu cutscene, §5.3 panel. `STORY_LH_VICTORY` thêm vào `dialogue-data.js`, kiểm bằng script so chuỗi với LH-00.
- Câu kỹ thuật mới — Claude soạn, **chờ duyệt (Q5)**:

| Khi | Câu nháp |
|---|---|
| Cắm cọc | `Đã cắm cọc ${n}/6` |
| Báo triều lên (GĐ 0) | "Nước triều sắp lên! Lên bờ hoặc xuống thuyền." |
| Triều rút lại (chưa đủ 3 cọc) | "Chưa đủ 3 cọc. Nước lại ròng, cắm tiếp!" |
| Vào GĐ 1 | "Thuyền Tống tới! Lái thuyền lùi về phía bờ, dụ chúng đi qua bãi cọc." |
| Thuyền mắc cọc | `Thuyền Tống mắc cọc! (${n}/3)` |
| Vào GĐ 2 | "Hầu Nhân Bảo đuổi tới! Giả thua, chạy vào hẻm núi để dụ hắn." |
| Bảo gạt đòn | "Bảo gạt đòn! Đừng đánh thẳng, dụ hắn vào hẻm." |
| Mưa tên | "Phục binh bắn tên! Hầu Nhân Bảo ngã ngựa — đánh liên tiếp!" |
| Liên hoàn đao | `Liên hoàn đao ×${k}!` |
| Bảo đứng dậy | "Bảo lên ngựa lại! Dụ hắn vào hẻm lần nữa." |
| Trúng tên lửa / sóng đao / ngựa | "Bạn trúng tên lửa!" / "Bạn trúng sóng đao!" / "Bạn bị ngựa húc!" |
| Bấm K ở GĐ 0 | "Chưa có quân Tống để dùng mưu." |

- Tên HUD: "Cọc chặn cửa sông", "Chiến thuyền Tống", "Hầu Nhân Bảo".

## 7. FILE

| File | Việc |
|---|---|
| `js/engine/{level-flow,player,chapter}.js` | E1 `state.arenaBounds` (mục 1.2) |
| `js/levels/le-hoan/config.js` | `LEVEL_SPRITES[3]`, `PORTRAITS` (+2), `NPC_SPRITES` (+1), `LEVEL3_ZONES` (Bạch Đằng + `midAlt`, Chi Lăng), `LEVEL3_TERRAIN`, `LEVEL3_TIDE`, `STAKE_SPOTS`, `WARSHIP`, `BOAT`, `HORSE`, `BOSS`, `BLADE_WAVE`, `AMBUSH`, `SKILLS`, `BOSS_TEXT`, `MAP_PROPS_IN_GAME`, `BORROWED_MAPS` (bỏ nền tạm); bỏ `WAVES`, `SOLDIER`, `ARENA` cũ |
| `js/levels/le-hoan/level3.js` | viết lại: dựng 2 trận địa + layout thử |
| `js/levels/le-hoan/boss.js` (mới) | `updateBattle` GĐ 0–3, chiến thuyền, ngựa + sóng, phục kích + liên hoàn đao, bình máu theo lương thảo, `updateCutscene`, `updateBossHud` |
| `js/levels/le-hoan/skills.js` (mới) | 3 kỹ năng |
| `js/levels/le-hoan/render-extras.js` (mới) | vách hẻm, mưa tên, vạch báo, cọc ngầm, cờ |
| `js/levels/le-hoan/chapter.js` | `levels[3]` (`update`, `cutscene`, `skills: true`, `tide`, `testLayout`), `skills`, `burden`/`burdenAnims`, `hooks` |
| `js/levels/le-hoan/dialogue-data.js` | `STORY_LH_VICTORY` (§5.2) |
| `frontend/static/assets/images/le-hoan/{sprites,maps}-32bit/` | chép `LH_ART_03` + mục chép cùng ID (1.1) |
| `assets/{sprites,maps}-32bit/le-hoan/` | chỉ đổi `status` → `IN_GAME` |
| `.claude/rules/{le-hoan-gameplay,engine,assets-32bit}.md` | cập nhật |
| `docs/REPORT_LH-L3.md` (mới), `docs/SUTA_LH_TASK_00.md` §2 | report; xoá prompt `LH_ART_03` khi xong |

Chỉ đọc: `ngo-quyen/{boss,skills,level2,level3,render-extras}.js`, `dinh-bo-linh/{boss,skills}.js`, engine.

Layout thử: `?layout=ships` vào thẳng GĐ 1 với 3 cọc, `?layout=chilang` vào thẳng GĐ 2 (thêm `?debug=1` để đủ 3 kỹ năng).

## 8. CÂU HỎI ĐÃ CHỐT (10/12/2026 — cả 6 câu theo đề xuất của Claude)

| # | Câu hỏi | Đề xuất của Claude |
|---|---|---|
| Q1 | 2 trận địa trong 1 màn: thêm `state.arenaBounds` vào engine (E1)? | **Thêm E1**: nhỏ, không chương nào đổi hành vi. Phương án khác: (b) không sửa engine — lúc chuyển cảnh code chương thay `LEVEL.zones`/`worldWidth`/địa hình tại chỗ. Được nhưng sửa đè dữ liệu màn lúc đang chạy, dễ lỗi khi bấm "Đánh lại" |
| Q2 | Mưa tên có trúng người chơi đứng trong vùng phục kích? | **Không** — tên của quân ta, trẻ nhỏ dễ hiểu. Phương án khác: trúng −1 máu (khó hơn, phải nhử rồi chạy ra kịp) |
| Q3 | Bảo trên ngựa có bị đánh khi chém sau lưng? | **Không, gạt mọi đòn** — buộc người chơi dùng mưu phục kích đúng LH-00. Phương án khác: chém sau lưng −1 (đánh thường vẫn thắng được, mưu kém quan trọng) |
| Q4 | Người nói trong khung cutscene §5.2 | **Khung "Sử chép", không chân dung** (câu là lời kể ngôi thứ ba, như DBL-L3 Q1); Lê Hoàn đứng cạnh cờ trên màn. Phương án khác: chân dung + tên Lê Hoàn |
| Q5 | Duyệt các câu kỹ thuật mục 6 | Duyệt như nháp |
| Q6 | Lương thảo → bình máu: r bao = r trong 6 thời điểm cố định + 1 bình luôn có ở Chi Lăng (mục 3)? | **Như đề xuất**. Phương án khác: r bình rơi ngay đầu màn (đơn giản hơn nhưng không giữ được nhịp trận) |

## 9. TEST

| # | Kiểm | Cách |
|---|---|---|
| L3-1 | `pytest tests` xanh | |
| L3-2 | Màn 3 nạp không lỗi console, không sprite hộp tạm; 2 trận địa không lộ sang nhau (E1) | `/verify-ui` |
| L3-3 | GĐ 0: cắm được khi ròng, không cắm khi ngập; đủ 6 → GĐ 1 ngay; 2 lần ròng + ≥ 3 → GĐ 1; < 3 → triều rút cho cắm tiếp | harness |
| L3-4 | GĐ 1: thuyền giữ cách 200 px; tên lửa có vạch báo, nhắm thân; đi qua cọc ngầm → mắc + chìm, cọc gãy; 3 thuyền → câu §5.2-1 → Chi Lăng | harness + chụp |
| L3-5 | Thuyền nhỏ nổi theo triều, chèo được; đứng bờ vẫn bị bắn | harness |
| L3-6 | GĐ 2: ngựa quay đầu trong vùng, sóng xung kích nhảy qua được, lướt xuyên ngựa không mất máu, đánh trên ngựa bị gạt | harness |
| L3-7 | GĐ 3: Bảo vào vùng → mưa tên → ngã (chân khớp, không nhảy vị trí) → choáng 4 s; liên hoàn đao 1,1,2,2,3…; lên ngựa lại; hp 36 → `defeat` | harness + chụp |
| L3-8 | Bình máu: r = 0/3/6 bao ra đúng số + 1 bình Chi Lăng | harness |
| L3-9 | Kỹ năng: không kỹ năng vẫn thắng; đủ 3: +1 đòn, hồi máu 20 s, K đứng im 3 s (thuyền ngừng bắn, ngựa khựng) | harness |
| L3-10 | Cutscene nguyên văn §5.2, khung đúng Q4; panel §5.3; tiến trình `level3Complete`, thành tựu chương (server) | harness + `pytest` |
| L3-11 | Hồi quy E1: các màn đấu trường chương 1–8 (900 frame) không đổi camera / kẹp người chơi | harness |
| L3-12 | `/verify-ui` desktop + điện thoại ngang (ô boss HUD, khe kỹ năng) | chụp |
| L3-13 | Người dùng chơi thử | người dùng |

## 10. GATE

1. Người dùng duyệt card + Q1–Q6.
2. `/codex-prompt` đợt `LH_ART_03` theo mục 1.1 → Codex vẽ → `/asset-review` → người dùng duyệt asset.
3. Code (mục 7) → test mục 9 → `/verify-ui` → `/task-report` → `docs/REPORT_LH-L3.md`; người dùng chơi thử.
4. Chỉ commit khi người dùng yêu cầu. Sau đó: Nhạc chương 9.
