// Lớp vẽ riêng chương Đinh Bộ Lĩnh, gắn vào engine qua CHAPTER.hooks.draw.
// Màn 1 (DBL-L1) + màn 2 (DBL-L2):
//   - beforeNpcs (sau vật cản, trước hazard): đồn sứ quân PROP_DBL_WARLORD_POST
//     (`held`/`taken`, màn 2), miệng hang PROP_MHD_CAVE_MOUTH sau
//     rắn, đài canh PROP_DBL_WATCH_PLATFORM sau cung thủ, cầu Đàm Gia
//     (`intact`/`broken`) trên lạch chunk 12;
//   - beforePlayer: Đinh Bộ Lĩnh chạy trước người chơi lúc bị đuổi, rơi khi cầu gãy;
//   - afterPlayer: bụi lau PROP_TQP_REED_COVER (lặp mỗi 64 px trong vùng nấp, mờ
//     khi người chơi ở trong), đôi rồng vàng FX_DBL_GOLDEN_DRAGON trên lạch.
// Màn 3 (DBL-L3): đài PROP_DBL_DO_DONG_TOWER (beforeNpcs, trước Thạc); vạch báo + tên
// nỏ loạt, viện binh FX_DBL_DANG_CHAU_GUARD, cờ lau FX_DBL_CO_LAU dưới chân, choáng
// FX_BT_STUN trên đầu lính, Đinh Bộ Lĩnh trưởng thành ở cutscene (beforePlayer);
// tia lửa gạt đòn FX_BT_ARMOR_SPARK (afterPlayer).
// Ảnh prop map vẽ ×1 qua drawMapImage, sprite qua drawSprite (không co giãn).

import { state } from '../../engine/state.js';
import { images } from '../../engine/assets.js';
import { getAnimMeta, frameIndex, animLength } from '../../engine/animation.js';
import { VIEW_W, GROUND_Y } from '../../engine/config.js';
import { ctx, drawSprite, drawMapImage, mapWidth, mapHeight, spriteImage } from '../../engine/render/canvas.js';
import { CAVE, WATCH, BRIDGE, RUNNER, REED_COVER, FORT, STAKES, TOWER, VOLLEY, SKILLS, DBL_CUTSCENE } from './config.js';
import { guardPhase } from './skills.js';

const screenX = worldX => Math.round(worldX - state.cameraX);

// Ô `time` của animation `name` (sprite `id`) tại pivot thế giới; `loop` = lặp theo
// thời lượng strip (dùng đồng hồ vẽ khi game dừng vì khung thoại).
function drawAt(id, name, time, pivotWorldX, footY, facing = 1, loop = false) {
  const meta = getAnimMeta(id, name);
  const image = spriteImage(id, name);
  if (!meta || !image) return false;
  const length = animLength(meta);
  const t = loop && length > 0 ? time % length : time;
  drawSprite(image, meta, frameIndex(meta, t), screenX(pivotWorldX), Math.round(footY), facing);
  return true;
}

// Prop map pivot giữa đáy, tâm tại worldX `centerX`, đáy ở `bottomY`.
function drawGroundProp(image, centerX, bottomY = GROUND_Y) {
  if (!image) return;
  const w = mapWidth(image);
  const h = mapHeight(image);
  const left = Math.round(centerX - w / 2 - state.cameraX);
  if (left + w < -16 || left > VIEW_W + 16) return;
  drawMapImage(ctx, image, 0, 0, w, h, left, Math.round(bottomY - h));
}

// OB_DBL_FLAG_SPOT `planted`: hố + đá kê nằm ở 5 logic dưới cùng ô (hàng ảnh 104–123).
const FLAG_BASE_CUT = 6;

function drawProps(time) {
  const props = images.maps.props || {};
  // Đồn sứ quân (màn 2): `taken` khi mốc trước đồn đã cắm cờ, chìm FORT.sink cho chạm đất.
  // Cờ đã cắm vẽ trên ngọn cọc tre của đồn (`spot.flagFootY`, level2.js onStakePlanted),
  // cắt bỏ FLAG_BASE_CUT logic dưới cùng của sprite (hố đất + đá kê ở chân cờ) để cán
  // cờ nối liền cột tre. Engine không vẽ bản này (spot.footY đã đẩy ra ngoài khung).
  const fort = props[FORT.prop];
  if (fort?.image) {
    state.forts?.forEach(item => {
      const image = item.spot.planted ? fort.states?.taken || fort.image : fort.states?.held || fort.image;
      drawGroundProp(image, item.x, GROUND_Y + FORT.sink);
      if (item.spot.planted && item.spot.flagFootY != null) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, VIEW_W, Math.round(item.spot.flagFootY - FLAG_BASE_CUT));
        ctx.clip();
        drawAt(STAKES.sprite, 'planted', time, item.spot.x, item.spot.flagFootY, 1, true);
        ctx.restore();
      }
    });
  }
  state.caves?.forEach(x => drawGroundProp(props[CAVE.prop]?.image, x));
  state.watchTowers?.forEach(x => drawGroundProp(props[WATCH.prop]?.image, x));
  const bridge = props[BRIDGE.prop];
  if (state.bridge && bridge?.image) {
    const image = state.bridge.broken ? bridge.states.broken || bridge.image : bridge.image;
    // Mặt cầu (hàng `deck` từ đỉnh ảnh) ngang mặt đất.
    drawGroundProp(image, BRIDGE.centerX, GROUND_Y - BRIDGE.deck + mapHeight(image));
  }
}

function drawRunner() {
  const runner = state.runner;
  if (!runner || runner.phase === 'hidden' || runner.phase === 'gone') return;
  const name = runner.phase === 'fall' ? 'idle' : 'run';
  drawAt(RUNNER.id, name, runner.time, runner.x, runner.footY, 1, true);
}

// Người chơi đứng trong bụi thì bụi vẽ mờ để còn thấy mình.
function drawReeds() {
  const prop = images.maps.props?.[REED_COVER.prop];
  if (!state.covers?.length || !prop?.image) return;
  const p = state.player;
  const center = p.x + p.w / 2;
  state.covers.forEach(cover => {
    const inside = center >= cover.x && center <= cover.x + cover.w;
    ctx.globalAlpha = inside ? REED_COVER.insideAlpha : 1;
    const count = Math.max(1, Math.round(cover.w / REED_COVER.w));
    for (let i = 0; i < count; i++) drawGroundProp(prop.image, cover.x + REED_COVER.w * (i + .5));
  });
  ctx.globalAlpha = 1;
}

// Rồng: appear (đồng hồ cảnh) -> loop (đồng hồ vẽ, chạy cả khi khung thoại dừng game)
// -> vanish.
function drawDragon(time) {
  const dragon = state.dragon;
  if (!dragon || dragon.phase === 'hidden') return;
  const footY = GROUND_Y + BRIDGE.dragonFootY;
  const appear = getAnimMeta(BRIDGE.dragon, 'appear');
  if (dragon.phase === 'appear' && appear && dragon.time < animLength(appear)) {
    drawAt(BRIDGE.dragon, 'appear', dragon.time, BRIDGE.centerX, footY);
  } else if (dragon.phase === 'vanish') {
    drawAt(BRIDGE.dragon, 'vanish', dragon.time, BRIDGE.centerX, footY);
  } else {
    drawAt(BRIDGE.dragon, 'loop', time, BRIDGE.centerX, footY, 1, true);
  }
}

// ---- Màn 3 ----
function drawTower() {
  if (!state.battle) return;
  drawGroundProp(images.maps.props?.[TOWER.prop]?.image, TOWER.x);
}

// Vạch báo nỏ loạt: dải đỏ nhấp nháy trên mặt đất ở chỗ tên sẽ rơi.
function drawVolleyWarning(time) {
  const volley = state.battle?.volley;
  if (volley?.targetX == null) return;
  const width = VOLLEY.markW;
  ctx.fillStyle = `rgba(214, 48, 32, ${.35 + .25 * Math.sin(time * 18)})`;
  ctx.fillRect(screenX(volley.targetX - width / 2), GROUND_Y - 3, width, 4);
}

function drawBolts() {
  const bolts = state.battle?.bolts;
  if (!bolts?.length) return;
  const meta = getAnimMeta(VOLLEY.sprite, 'idle');
  const image = spriteImage(VOLLEY.sprite, 'idle');
  if (!meta || !image) return;
  bolts.forEach(bolt => {
    const cx = screenX(bolt.x);
    const cy = Math.round(bolt.y);
    const footY = cy - Math.round(meta.frame_h / 2) + meta.frame_h - 1;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(bolt.angle);
    ctx.translate(-cx, -cy);
    drawSprite(image, meta, frameIndex(meta, bolt.age), cx, footY, 1);
    ctx.restore();
  });
}

// Viện binh (kỹ năng K) + cờ lau dưới chân (kỹ năng L).
function drawSkillFx(time) {
  const skills = state.skills;
  if (!skills || !state.battle) return;
  const dang = skills.dangChau;
  if (dang?.active) {
    const phase = guardPhase(dang);
    dang.guards.forEach(guard => {
      const name = guard.blockTime > 0 && phase.name === 'hold' ? 'block' : phase.name;
      const t = name === 'block' ? animLength(getAnimMeta(SKILLS.SK_DBL_DANG_CHAU.fx, 'block')) - guard.blockTime : phase.time;
      drawAt(SKILLS.SK_DBL_DANG_CHAU.fx, name, t, guard.x, GROUND_Y, guard.facing, name === 'hold');
    });
  }
  if ((skills.coLau?.left ?? 0) > 0) {
    const p = state.player;
    drawAt(SKILLS.SK_DBL_CO_LAU.fx, 'loop', skills.coLau.time, p.x + p.w / 2, p.y + p.h, p.facing < 0 ? -1 : 1, true);
  }
}

// Choáng trên đầu lính khiên giáo (trúng thùng đuốc / khiên viện binh).
function drawStuns(time) {
  state.battle?.guards.forEach(guard => {
    if (guard.alive && guard.stun > 0) drawAt('FX_BT_STUN', 'loop', time, guard.x + guard.w / 2, guard.y + 4, 1, true);
  });
}

// FX ngắn (tia lửa, choáng Thạc ngã ngựa) — boss.js addFx.
function drawBattleFx(time) {
  state.battle?.fxs.forEach(fx => drawAt(fx.id, fx.anim, fx.time, fx.x, fx.footY, 1, fx.anim === 'loop'));
}

// Cutscene: Đinh Bộ Lĩnh trưởng thành mờ dần vào rồi giơ cờ (`victory` giữ ô cuối).
function drawAdult() {
  const adult = state.battle?.adult;
  if (!adult) return;
  const meta = getAnimMeta(DBL_CUTSCENE.npc, 'victory');
  const image = spriteImage(DBL_CUTSCENE.npc, 'victory');
  if (!meta || !image) return;
  const t = Math.max(0, adult.time - DBL_CUTSCENE.fadeIn);
  drawSprite(image, meta, frameIndex(meta, t), screenX(adult.x), GROUND_Y, adult.facing, adult.alpha);
}

export const DRAW_LAYERS = {
  beforeNpcs: time => {
    drawProps(time);
    drawTower();
  },
  beforePlayer: time => {
    drawRunner();
    drawVolleyWarning(time);
    drawSkillFx(time);
    drawStuns(time);
    drawAdult();
    drawBolts();
  },
  afterPlayer: time => {
    drawReeds();
    drawDragon(time);
    drawBattleFx(time);
  }
};
