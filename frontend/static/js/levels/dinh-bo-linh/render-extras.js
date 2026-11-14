// Lớp vẽ riêng chương Đinh Bộ Lĩnh, gắn vào engine qua CHAPTER.hooks.draw.
// Màn 1 (DBL-L1):
//   - beforeNpcs (sau vật cản, trước hazard): miệng hang PROP_MHD_CAVE_MOUTH sau
//     rắn, đài canh PROP_DBL_WATCH_PLATFORM sau cung thủ, cầu Đàm Gia
//     (`intact`/`broken`) trên lạch chunk 12;
//   - beforePlayer: Đinh Bộ Lĩnh chạy trước người chơi lúc bị đuổi, rơi khi cầu gãy;
//   - afterPlayer: bụi lau PROP_TQP_REED_COVER (lặp mỗi 64 px trong vùng nấp, mờ
//     khi người chơi ở trong), đôi rồng vàng FX_DBL_GOLDEN_DRAGON trên lạch.
// Ảnh prop map vẽ ×1 qua drawMapImage, sprite qua drawSprite (không co giãn).

import { state } from '../../engine/state.js';
import { images } from '../../engine/assets.js';
import { getAnimMeta, frameIndex, animLength } from '../../engine/animation.js';
import { VIEW_W, GROUND_Y } from '../../engine/config.js';
import { ctx, drawSprite, drawMapImage, mapWidth, mapHeight, spriteImage } from '../../engine/render/canvas.js';
import { CAVE, WATCH, BRIDGE, RUNNER, REED_COVER } from './config.js';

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

function drawProps() {
  const props = images.maps.props || {};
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

export const DRAW_LAYERS = {
  beforeNpcs: drawProps,
  beforePlayer: drawRunner,
  afterPlayer: time => {
    drawReeds();
    drawDragon(time);
  }
};
