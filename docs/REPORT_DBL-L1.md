# REPORT DBL-L1 — Màn 1 "Cờ lau Hoa Lư" (bố cục thật) + asset DBL_ART_01

Ngày: 14/11/2026 • **PASS**. Người dùng đã chơi thử (L12).
Task card: [SUTA_DBL_TASK_L1_01.md](SUTA_DBL_TASK_L1_01.md). Yêu cầu người dùng: "Duyệt, sang DBL-L1" (sau `/asset-review` Gate A2), "Duyệt, bắt đầu làm".

## Quyết định (người dùng chốt, 14/11/2026)
- **Q1 – Cầu gãy:** kịch bản cố định. Người chơi dừng ở đầu cầu. Bộ Lĩnh chạy trước rồi rơi xuống lạch. Rồng hiện trên lạch, người chú sợ hãi. Đóng thoại thì qua màn.
- **Q2 – Thiếu sách:** chặn ở mốc người chú lên tiếng (cuối chunk 11), trước đoạn đuổi. Mọi sách và bia đặt trước mốc này.
- **Q3 – Trâu:** không bắt buộc thuần. Thuần xong được +300 điểm và cưỡi băng qua chunk 2–3.
- **Q4 – Bố cục:** cố định, không xáo.

## Asset DBL_ART_01 (soát `/asset-review`, người dùng duyệt Gate A1 + A2 ngày 14/11)
- **Gate A1 PASS:**
  - `NPC_DINH_BO_LINH_YOUNG`, `EN_DBL_HERD_KID`, `EN_DBL_SB_SPEARMAN`, `BG_DBL_MID_HERDING_FIELD`, 2 bảng màu (96 + 192 màu, 0 pixel ngoài bảng).
  - Chân ở hàng 187 trong 76/76 ô.
  - Chỗ nối nền 0,73 (p95 3,01).
- Quyết định cho A2 (mục 6b của prompt):
  - giữ màu phe sách Bông;
  - rồng giản lược kiểu Việt;
  - chấp nhận cách diễn giải trang phục;
  - `stage_length` = 9216.
- **Gate A2 PASS:**
  - 13 sprite, strip `buck` của trâu, 3 nền, 2 prop.
  - Mọi strip đúng cỡ ×4, alpha 0/255, 0 màu ngoài bảng.
  - Chân: rắn hàng 59 (19/19 ô), heo 123 (19/19), cung thủ và người chú 187.
  - Sọ→chân: người chú 34,75–35,25 logic, cung thủ 33,5–34,25.
  - `buck` lệch lưng 0 px so với `charge`, màu chỉ lấy từ `charge`.
  - Đài canh có sàn ở 56 logic.
  - Cầu `intact`/`broken` chỉ khác nhau trong vùng x 216–423.
  - Nền: chỗ nối karst 1,58 (p95 7,11), sách Bông 1,07 (2,53), đồi xa 0,55 (1,74); hàng đáy đục kín.
  - Ảnh A1 không bị đổi.
- **Điểm còn mở:** đôi rồng vàng khá nhỏ (~60×16 logic mỗi con). Người dùng chọn dùng bản này, chơi thử rồi mới quyết định.
- **Đã chép sang bản chạy** `images/dinh-bo-linh/{sprites,maps}-32bit/`, `status` → `IN_GAME` (cả bản nguồn).
  - `EN_PH_BUFFALO` gộp 3 strip chương 6 + `buck` vào `manifest_dbl.json` bản chạy. Bản nguồn của Codex không chứa mục này, đúng theo prompt.
  - Chép thêm cùng ID từ bản chạy chương 7: `OB_BOULDER`, `ITEM_LND_HEAL`, `PJ_CROSSBOW_BOLT`, `OB_NQ_STAKE_PILE`, `OB_NQ_STAKE_SPOT` (đống/mốc cờ là PLACEHOLDER tới `DBL_ART_02`).
  - Lưu ý: 6 mục chép thêm (gồm trâu) **chỉ có ở bản chạy**. Nếu chép lại `manifest_dbl.json` từ bản nguồn thì phải gộp lại 6 mục này.
- Prompt `CODEX_PROMPT_DBL_ART_01.md` đã xoá theo quy ước; kết quả soát ghi ở mục này.

## File đã sửa / tạo
| File | Việc |
|---|---|
| `js/levels/dinh-bo-linh/config.js` | Trỏ `images/dinh-bo-linh/`; `BORROWED_MAPS` thêm nước (ch.3), bụi lau (ch.4), miệng hang (ch.5); đồi xa `BG_DBL_FAR_HOA_LU`; `LEVEL1` 12 chunk, `LEVEL1_TERRAIN`, `CHASE`, `RUNNER`, `BRIDGE`, `BOAR`, `WATCH`, `CAVE`, `REED_COVER`; hitbox mọi asset mới; `SHIELD`/`GEAR` có ảnh thật; màn 2–3 đổi lính + nền tạm sang asset chương 8 |
| `js/levels/dinh-bo-linh/level1.js` | Bố cục thật; sự kiện (câu nhắc, trẻ đổi sang `cheer`, cưỡi trâu luôn về phía trước + điểm, chặn thiếu sách, thoại người chú, Bộ Lĩnh chạy trước); `onConvert`; cảnh cầu (`onChaseEnd` + `updateBridgeScene`); layout thử dùng asset thật |
| `js/levels/dinh-bo-linh/render-extras.js` (mới) | Miệng hang, đài canh, cầu nguyên/gãy, Bộ Lĩnh chạy/rơi, bụi lau, rồng (appear → loop theo đồng hồ vẽ → vanish) |
| `js/levels/dinh-bo-linh/chapter.js` | `guide`, `chase`, `cutscene`, `events`, `stateFields`, `hooks` (`onConvert`, `onChaseEnd`, `draw`) |
| `js/levels/dinh-bo-linh/dialogue-data.js` | `STORY_DBL_INTRO`, `STORY_DBL_KID`, `STORY_DBL_UNCLE`, `STORY_DBL_DRAGON` (nguyên văn DBL-00 §5.1) |
| `templates/components/home/{timeline,chapter}.html` | Thẻ Năm 968: `data-unlock-after="7"`, `data-route`, câu khoá "Qua chương Ngô Quyền" |
| `images/dinh-bo-linh/**` (mới) | Asset bản chạy (mục trên) |
| Tài liệu | `.claude/rules/{dinh-bo-linh-gameplay,assets-32bit}.md`, `docs/SUTA_DBL_TASK_00.md` §2, task card, report này |

Không sửa `js/engine/` và file của chương 1–7. `pytest` không đổi.

**Thay đổi trong lúc làm (đo rồi mới sửa):**
- **Cưỡi trâu chạy ngược:** lần đầu, thuần xong thì cưỡi ngược về đầu màn (−732 px). Lý do: trâu lao sang trái nên người chơi đang quay trái, mà engine cưỡi theo hướng mặt. Sửa ở chương: lúc bắt đầu cưỡi thì đặt `mount.dir = 1`. Đo lại: cưỡi tiến +784 px trong 3,0 s.
- **Rắn không cắn trúng:** hộp 40×14 thì rắn vươn tới mà không gây sát thương (người đứng cách 50 px). Đổi hộp sang 80×14 (phủ tới đầu rắn −44). Đo lại: cách 50 px bị cắn −1, cách 70 px an toàn.
- **Khiên vẽ quá thấp** (ở đầu gối): `SHIELD.offsetY` 2 → 9, giờ ngang thân.
- **Người chú ở ngoài khung** lúc cầu gãy (cách xa 444 px): cho ông chạy vào (170 px/s) tới cách người chơi 90 px rồi phát `fear`.

**Câu kỹ thuật mới** (`config.js`, không phải nội dung lịch sử):
- `tameBonus`: "Thuần phục trâu mộng: +300 điểm!"
- `fell` đổi thành "Bạn rơi xuống nước và mất 1 máu."
- Câu nhắc theo vị trí:
  - "Rắn độc trong hang! Thấy rắn ngóc đầu thì lùi lại hoặc chém."
  - "Đá lăn xuống dốc! Nhảy hoặc lướt qua."
  - "Nước xiết! Nhảy lên thân cây trôi để qua."
  - "Heo rừng lao tới! Nhảy hoặc lướt để né."
  - "Lính tuần chỉ nhìn phía trước. Núp bụi lau, đánh từ sau lưng."
  - "Cung thủ trên đài canh! Nhảy lên chém hoặc chạy nhanh qua."
- Nhãn tên trong khung thoại do Claude đặt: "Người chú · Tương truyền" (khung cốt truyện không có dòng chú riêng), "Trẻ chăn trâu", "Cầu Đàm Gia".

## Kết quả test
Mô phỏng `update(1/60)` trên trình duyệt thật (Browser pane, `su-ta-flask-5057`). Vòng vẽ của trang được tắt khi mô phỏng để không chạy hai lần.

| # | Test | Kết quả |
|---|---|---|
| L1 | Tải màn | PASS. 12 chunk, 3 vùng đúng; console chỉ có 401 của khách; không cảnh báo `stage_length`/sprite chưa nạp; 0 request tới `images/ngo-quyen/` |
| L2 | Đinh Bộ Lĩnh | PASS. Chunk 1, 2 câu; script đối chiếu §5.1: 9/9 câu khớp nguyên văn |
| L3 | Khiên + trẻ | PASS. Trẻ 1 chịu phục sau 6,1 s (3 lần đỡ), 0 mất máu, thoại 1 lần. Đổi sang `cheer` khi phát hết `convert`. Trẻ 2 + 3 hai phía: quay mặt theo bùn, cả hai chịu phục sau 7,4 s, 0 mất máu |
| L4 | Trâu | PASS. Lên lưng sau 2 s, thuần 3,0 s (2 lần nhảy né, 0 lần bị hất, 0 mất máu); +300 điểm; cưỡi tiến 784 px trong 3,0 s. Không thuần vẫn đi tiếp được |
| L5 | Rắn | PASS. warn → attack → dive → hidden. Cách 50 px: −1. Cách 70 px: 0. Chém lúc đớp: chết sau 0,55 s |
| L6 | Thân cây | PASS. Bot qua khe 384 px bằng 3 thân cây (1 lần rơi −1, về chỗ đứng vững x 3922). Không có thân cây thì không qua được |
| L7 | Heo + đá | PASS. Đứng yên −1. Nhảy khi heo cách 25 px: 0 mất máu (cách 10 px: trúng). Heo chết sau 2 đòn chém |
| L8 | Lính tuần + cung thủ | PASS. Cung thủ trên sàn đài (chân cao 56); nhảy chém hạ sau 0,4 s (chạm thân −1); rơi sách, nhặt được. Lính tuần, bụi lau dùng cơ chế DBL-ENGINE (G4/G7 đã đo) |
| L9 | Đuổi + cầu | PASS. Thiếu sách: giữ ở x 8318 (mốc 8320) + "Bạn còn thiếu 4 Quyển Sách Tinh Hoa.". Đủ sách: thoại người chú 1 lần → đuổi. Đứng yên bị bắt sau 1,68 s (−1, lùi 105 px). Bộ Lĩnh chạy trước 80 px. Tới đầu cầu (x 8931): cầu gãy, Bộ Lĩnh rơi, rồng `appear` → `loop`, người chú chạy vào rồi `fear`, thoại rồng 1 lần. Đóng thoại → `vanish` → panel "Hoàn thành Màn 1" sau 0,7 s; ghi `level1Complete` |
| L10 | Câu hỏi, nghỉ chân, trang chủ | PASS. 4 câu mỗi lượt (bot gặp 4 bia). Bình máu nghỉ chân nằm sẵn ở chunk 7. Thẻ dòng thời gian khoá ("Qua chương Ngô Quyền"), có `suta.cleared.7` thì mở |
| L11 | Chơi hết + hồi quy | PASS. Bot chơi hết màn cả **nam** (≈104 s, 5/5 sách, 3/3 trẻ) và **nữ** (≈104 s, 5/5). Cả hai lượt bot bỏ sót cung thủ 1 và bị chặn ở Q2, quay lại hạ rồi qua; bot thô nên được nạp lại máu 1 lần mỗi lượt. `?layout=engine` asset thật: khiên, trẻ chịu phục 7,0 s, kẻ đuổi là người chú, 0 lỗi JS. Màn 2, màn 3 khung: qua màn, 0 lỗi. `?viewer=1` mở không lỗi. Không sửa engine nên không chạy lại khói chương 1–7 |
| L12 | Chơi tay | PASS — người dùng chơi thử 14/11, báo ổn (không ghi thời gian; cỡ rồng giữ bản hiện tại) |
| L13 | pytest + giao diện | PASS. `pytest tests`: 182 passed, 1 skipped. 812×375: canvas 523×221, trang không tràn ngang; khung thoại rồng che nửa trên, rồng + người chú vẫn thấy |

Đã xoá dữ liệu do test ghi: `suta.dbl.progress`, cờ `suta.cleared.8` (lượt khói màn 3), harness tạm trong localStorage.

## Vấn đề asset / TODO
- Rồng vàng nhỏ: xem lại khi chơi tay (L12). Muốn to hơn thì phải giao Codex vẽ lại, engine không phóng to sprite.
- Thanh máu của hazard vẽ ngang miệng hang khi rắn hiện (hộp rộng 80). Đây là hành vi chung của engine, như cá sấu chương 7.
- `DESIGN_BASELINE` cần chơi thử:
  - nhịp ném bùn 2 s;
  - trâu −90 px/s, cưỡi 3 s;
  - heo 170 px/s;
  - rắn tầm 90;
  - kẻ đuổi 105 px/s;
  - người chú dừng cách 90 px.
- Tiếp theo: `DBL_ART_02` (`/codex-prompt`) + DBL-L2.
