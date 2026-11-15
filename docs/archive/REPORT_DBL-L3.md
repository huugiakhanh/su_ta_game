# REPORT DBL-L3 — Màn 3 "Phá thành Đỗ Động" + kỹ năng 3 phần thưởng

Ngày: 15/11/2026 • **XONG.** Code + test harness PASS. Chơi thử lần 1: "quá dễ" → tăng độ khó mức vừa (mục dưới); vẽ lại đòn đâm lính khiên giáo. Người dùng chơi lại 15/11: "ổn, đóng DBL-L3".

- Task card: [SUTA_DBL_TASK_L3_01.md](SUTA_DBL_TASK_L3_01.md) (Q1–Q4 người dùng chốt 15/11 theo đề xuất).
- Asset: đợt `DBL_ART_03` (Gate D1 + D2 + 3 lần sửa lính khiên giáo, đã chép vào game 15/11). Prompt Codex đã xoá khi đóng việc; số đo dùng cho code chép ở mục "Số đo asset" dưới đây, báo cáo đầy đủ của Codex ở `assets/sprites-32bit/dinh-bo-linh/SPRITE_REPORT_DBL_32.md` (ngoài git).

## Quyết định (người dùng chốt, 15/11/2026)

- **Q1 – Cutscene:** khung "Sử chép", không chân dung; Đinh Bộ Lĩnh trưởng thành đứng giơ cờ trên màn.
- **Q2 – Thùng đuốc trúng lính khiên giáo:** choáng 1,5 s, không mất máu.
- **Q3 – Ngựa vấp:** 1 lần là Thạc ngã ngựa.
- **Q4 – Câu thông báo mục 5:** duyệt như nháp.

## Đã làm

| File | Nội dung |
|---|---|
| `levels/dinh-bo-linh/config.js` | `LEVEL_SPRITES[3]`, `PORTRAITS` (+2 chân dung, +3 icon kỹ năng), `BORROWED_MAPS` + `PROP_PH_SPIKE_TRENCH`, đấu trường `ARENA`/`LEVEL3_ZONES` (trời + thành chạng vạng)/`LEVEL3_FAR_HILLS`/`LEVEL3_TERRAIN` (hào chông cột 18–21)/`LEVEL3_TILES`/`TRENCH`, `TORCH_RACK`, `CARRY.torch`, `GRANARY`, `TOWER`, `VOLLEY`, `SHIELD_GUARD`, `BOSS`, `HORSE`, `PHASE2_INTRO`, `DBL_CUTSCENE`, `SKILLS`, `LEVEL3_TEST_LAYOUT`, `BOSS_TEXT`; `ENEMY_SPRITES` `ddGuard`/`thac`/`thacHorse`/`granary` (bỏ `arena`); `NPC_SPRITES.dinhBoLinhAdult`; `TEXT.spikeFell`; bỏ `WAVES` |
| `level3.js` | viết lại: hào chông, 2 kho, lính khiên giáo `guardCount(stakes)`, Thạc trên đài; `?layout=horse` vào thẳng GĐ 2 |
| `boss.js` (mới) | 3 GĐ, nỏ loạt (tên code chương), thùng đuốc, kho lương, lính khiên giáo, ngựa, đại đao, cutscene, ô HUD, `onThrownHit` |
| `skills.js` (mới) | `BUFF_DBL_BO_HAI` (+1 máu tối đa, đòn chém 2), K `SK_DBL_DANG_CHAU` (viện binh dựng khiên), L `SK_DBL_CO_LAU` (×1,4 tốc độ + né 50%) |
| `render-extras.js` | đài, vạch báo + tên nỏ (xoay theo góc bay), viện binh, cờ lau dưới chân, choáng, tia lửa, Đinh Bộ Lĩnh trưởng thành mờ dần vào |
| `chapter.js` | `carry`, `skills`, `enemyKinds`, hooks `onThrownHit`/`updateHud`; `levels[3]` (`farHills`, `tiles`, `update`, `cutscene`, `testLayout`, `skills: true`) |
| `dialogue-data.js` | `STORY_DBL_VICTORY` — 3 câu DBL-00 §5.2 nguyên văn (script so khớp: 3/3) |
| `audio-data.js` | 9 tiếng chiptune của trận (`fire`, `stun`, `spearThrust`, `bladeSwing`, `armorClank`, `horse`, `horseFall`, `guardsRaise`, `coLau`) |
| `templates/gameplay/levels/dinh-bo-linh.html` | ô kỹ năng K/L + buff, nút cảm ứng, dòng hướng dẫn phím |
| `images/dinh-bo-linh/sprites-32bit/` | chép cùng ID `FX_BT_STUN`, `FX_BT_ARMOR_SPARK` (mục + ảnh từ `manifest_nq.json`) |

Engine **không đổi**.

## Thay đổi so với task card (phát hiện khi làm)

1. **Template chương** (`dinh-bo-linh.html`) không có trong danh sách file của card, nhưng ô kỹ năng HUD do template khai báo (`data-skill`) nên phải sửa — làm theo mẫu `ngo-quyen.html`.
2. **Tên nỏ loạt là code chương**, không dùng đạn engine: đạn engine tự tan sau `PROJECTILE_MAX_RANGE` 276 px, không tới được người chơi từ đài (x 640). Tên bay 420 px/s thẳng tới 3 điểm đất (±26 px quanh vạch báo); vạch báo giữ tới khi tên chạm đất.
3. **Thùng đuốc bay thấp** (`gravity` 250, `flightTime` 0,6): với 600 (như hũ dầu) thùng bay vượt đầu lính, đốt được kho 1 ngay từ chỗ xuất phát. Giờ lính đứng chắn thì đỡ mất thùng (choáng — Q2).
4. **Ngựa né hào chông** trừ khi bị dụ: mũi ngựa tới mép hào mà người chơi không đứng bên kia hào trong 90 px thì ngựa quay đầu ngay trước hào. Hệ quả: người chơi đứng xa hào ở bờ trái thì an toàn (ngựa chỉ phi ở bờ phải) — phải lại gần hào để dụ, hoặc dùng K.
5. **Thạc đi bộ không bước xuống hào** (đứng chờ ở mép hào bên mình) — không có vật lý rơi cho boss.
6. **Một layout thử** (`?layout=horse`): engine chỉ nhận 1 `testLayout` mỗi màn; card ghi thêm `?layout=glaive` (GĐ 3) — bỏ, GĐ 2 dụ ngựa 1 lần là sang GĐ 3.
7. **Câu kỹ thuật mới chưa duyệt:** `TEXT.spikeFell` "Bạn rơi xuống hào chông và mất 1 máu." (engine dùng khi rơi hào chông; không có thì hiện câu rơi xuống nước).
8. Lính khiên giáo có thanh máu trên đầu (như lính thường); Thạc không có (ô HUD).

## Chơi thử 15/11 — "độ khó màn 3 đang quá dễ"

Người dùng chọn: tăng **cả màn**, mức **vừa**.

| Số | Trước | Sau |
|---|---|---|
| Thạc máu / nghỉ giữa đòn / quay khi bị vòng ra sau | 12 / 1,4 s / 0,9 s | **20 / 1 s / 0,55 s** |
| Nỏ loạt: nhịp / số tên | 3,4 s / 3 | **2,6 s / 4** (±13, ±39 px quanh vạch báo) |
| Lính khiên giáo: máu / quay | 3 / 0,7 s | **4 / 0,5 s** |
| Thùng đuốc mỗi kho | 1 | **2** (thùng 1: `ignite` giữ ô cuối — bén lửa ở góc; thùng 2: `burn`, mới tính cháy). Không thêm câu chữ |
| Ngựa: tốc độ / tầm dụ qua hào | 220 px/s / 90 px | **260 px/s / 70 px** |

Kiểm lại (harness): kho 1 sau thùng 1 `ignite1`, thùng 2 `burn2` (HUD 1/2); 2 kho × 2 thùng → chuyển GĐ 2; nỏ nhả 4 tên; lính 4 máu; người chơi đứng cách hào 47 px vẫn dụ ngựa vấp; HUD "Đỗ Cảnh Thạc 20/20"; có Binh Lực Bố Hải cần 5 đòn sau lưng (×2 × 2), không có thì 10. 0 lỗi console; `pytest` 182 passed.

## Lỗi asset phát hiện khi chơi thử (15/11)

- `EN_DBL_DD_SHIELD_GUARD.attack_01` (cả 9 ô) và `hurt` ô 1–2 **to người hơn** `idle`/`walk`: cùng chiều cao nhưng đầu, vai, khiên to hơn (diện tích đục 8 200–9 600 so với ~6 800 px ảnh). → **NEED_REDRAW**, giao Codex (prompt mục 13, đã xoá). Kết quả: `hurt` **PASS**; `attack_01` đúng cỡ người nhưng cán giáo ô 4 bị kéo dài gần gấp đôi và thân đứng im cả 9 ô → **NEED_REDRAW** lần 2 (mục 14). Bản mục 14: **PASS** — bước tấn + nghiêng người ở ô 4, giáo giữ 43,7–44,6 px ảnh mọi ô, diện tích 6 743–7 373 (ô 4: 8 266), chân hàng 187, 32 màu trong bảng; mũi ô 4 ở +40 logic (Codex báo, Claude đo lại khớp) → hạ `SHIELD_GUARD.spear.reach` 44 → 40 khi chép. Người dùng duyệt 15/11: đã chép `attack_01` + `hurt` vào game (SHA-256 nguồn = bản chạy), `reach` đã hạ 44 → 40; thử trong trình duyệt: lính đâm trúng người chơi trong tầm, cỡ người khi đâm bằng lính đứng; `pytest` 182 passed, 1 skipped.

## Kết quả test (harness trong trình duyệt: tắt `requestAnimationFrame`, gọi `update(1/60)`)

| # | Kiểm | Kết quả |
|---|---|---|
| L3-1 | `pytest tests` | **PASS** 182 passed, 1 skipped (`test_app.py` cần DB test) |
| L3-2 | Màn 3 nạp không lỗi | **PASS** 26 sprite/ảnh DOM nạp đủ, 0 lỗi/cảnh báo console, không hộp tạm |
| L3-3 | GĐ 1 | **PASS** `guardCount`: URL (stakes 0) = 4 lính. Thùng đuốc ném từ x 40 trúng lính đứng chắn → choáng 1,2 s còn lại, kho không cháy. Chém trước mặt: `blocked` 0,2 s, hp 3 → 3 + câu nhắc. Sau lưng: hp 3 → −1 (2 × 2). Ném từ x 60 → kho 1 `ignite`; từ x 262 (bờ trái hào) → kho 2 `ignite` → chuyển cảnh 2 s → GĐ 2 |
| L3-4 | Nỏ loạt | **PASS** vạch báo tại 112,5 (tâm người chơi 113); 3 tên rời đầu nỏ (612, 132); trúng −1 máu; có K: tên bị khiên chặn, máu giữ nguyên |
| L3-5 | GĐ 2 | **PASS** người chơi ở x 40: ngựa quay đầu trước hào (tâm 388) và phi qua lại 388–546. Đứng x 230 (cách hào 47 px): ngựa vấp ở mép hào (mũi 352) → Thạc ngã tại 399 → GĐ 3, bình máu rơi, 2 kho `ash`. K khi ngựa phi tới: đâm khiên (x 641) → vấp → GĐ 3 |
| L3-6 | GĐ 3 | **PASS** chém trước: hp 12 → 12 (gạt); sau lưng: 12 → 8; đao trúng: máu 6 → 5; lướt xuyên thân: người chơi 385 → 527 qua Thạc (433), Thạc vẫn quay trái. Hết máu → `kneel` → `flee` → Đinh Bộ Lĩnh mờ dần vào → khung "Sử chép" 3 câu đúng nguyên văn → panel "Hoàn thành chương Đinh Bộ Lĩnh", `won` true |
| L3-7 | Kỹ năng | **PASS** máu tối đa 6, đòn chém 2; L: 30 frame đi 84,0 → 117,6 px (×1,40); né 50,2 % / 2000 lần; K hồi 16 s, ô HUD hiện K/L/buff |
| L3-8 | Cutscene + panel + tiến trình | **PASS** phần client (cutscene, panel, `won`). Thành tựu chương phía server: `pytest` (chưa chạy `test_app.py` — không có DB test) |
| L3-9 | Đồ hoạ | **PASS** chụp: đài + Thạc đứng sàn, tên nỏ đang bay, viện binh 2 bên, sao choáng, kho cháy/tàn, ngựa vấp ở mép hào, Thạc chém quét, Đinh Bộ Lĩnh giơ cờ. Cỡ ngang 812×375: HUD + ô kỹ năng gọn trong khung |
| L3-10 | Hồi quy | **PASS** màn 1, màn 2, `?layout=engine` chương 8 chạy 900 frame: 0 lỗi/cảnh báo. Engine không đổi nên không chạy lại chương 1–7 |
| L3-11 | Người dùng chơi thử | **PASS** lần 1 "quá dễ" → tăng độ khó; lần 2 (độ khó mới + đòn đâm vẽ lại) "ổn" |

Harness chưa chơi trọn GĐ 1 không dịch chuyển người chơi (bot không biết lướt ra sau lưng lính); từng cơ chế đã kiểm riêng ở trên.

## Số đo asset dùng cho code (từ `DBL_ART_03`, logic, so với pivot bottom-center)

| Asset | Số đo | Dùng ở |
|---|---|---|
| `BOSS_DO_CANH_THAC.volley` ô 5 | đầu nỏ (55,5; 28,25) trong ô → `VOLLEY.muzzle` dx 23,5, up 33,75 | `config.js` |
| `BOSS_DO_CANH_THAC.attack_01` ô 5 | tầm đao +57,25 → `BOSS.blade` reach 57 | `config.js` |
| `BOSS_DO_CANH_THAC_HORSE.stumble` ô cuối | chân Thạc (53; 87,25) → `HORSE.riderDx` −11 | `config.js` |
| `BOSS_DO_CANH_THAC_HORSE.gallop` ô 4–6 | vó treo trên hàng chân 23/39/35 px ảnh — ngoại lệ, neo theo pivot | rule asset |
| `EN_DBL_DD_SHIELD_GUARD.attack_01` ô 4 | mũi giáo +40 (cao ~24,5) → `SHIELD_GUARD.spear.reach` 40 | `config.js` |
| `FX_DBL_DANG_CHAU_GUARD` | mép khiên trước +10,5–10,75 → `SK_DBL_DANG_CHAU.shield.front` 10 | `config.js` |
| `PROP_DBL_DO_DONG_TOWER` | sàn 83 → `TOWER.deck` | `config.js` |
| `OB_DBL_GRANARY` | `visible_bbox` 4/14/56/49 → `GRANARY` w 56, h 49 | `config.js` |

## TODO

- ~~`TODO_MISSING`: nhạc nền riêng chương 8~~ — xong 15/11, [prompt + kết quả kiểm](GEMINI_PROMPT_DBL_MUSIC.md).
- Câu `TEXT.spikeFell` "Bạn rơi xuống hào chông và mất 1 máu." giữ như đang chạy (người dùng chơi lại không yêu cầu sửa).
- Dọn `docs/`: task card + report chương 7 (NQ) và DBL-00…L2 vẫn nằm ở `docs/`, chưa chuyển vào `docs/archive/`.
- Đổi số độ khó (DESIGN_BASELINE) nếu team chơi thử thấy lệch.
