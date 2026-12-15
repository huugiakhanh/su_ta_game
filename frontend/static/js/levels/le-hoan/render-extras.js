// Lớp vẽ màn 3 chương Lê Hoàn (LH-L3), gắn vào engine qua CHAPTER.hooks.draw:
//   - beforeNpcs: cọc ngầm mờ dưới nước (GĐ 1), 2 vách hẻm PROP_LH_GORGE_CLIFF — vẽ SAU
//     lưng nhân vật để không che người chơi;
//   - beforeEnemies: ngựa mờ dần khi Bảo ngã / hiện dần khi lên ngựa lại (không có sprite
//     ngựa không người cưỡi);
//   - beforePlayer: vạch báo tên lửa, sóng xung kích, cờ + Lê Hoàn ở cutscene;
//   - afterPlayer: mưa tên, gỗ vỡ / nước bắn / tia lửa, dấu choáng.
// Sprite qua drawSprite, ảnh map qua drawMapImage — vẽ ×1, không co giãn.

import { state } from '../../engine/state.js';
import { images } from '../../engine/assets.js';
import { getAnimMeta, frameIndex } from '../../engine/animation.js';
import { VIEW_W, GROUND_Y } from '../../engine/config.js';
import { ctx, drawSprite, drawMapImage, mapWidth, mapHeight, spriteImage } from '../../engine/render/canvas.js';
import { HIDDEN_STAKE, GORGE, RAIN, HORSE, BLADE_WAVE, LH_CUTSCENE as CUT } from './config.js';
import { frozen } from './skills.js';

const screenX = worldX => Math.round(worldX - state.cameraX);
const STUN = 'FX_BT_STUN';

function drawAt(id, name, time, pivotWorldX, footY, facing = 1, alpha = 1) {
  const meta = getAnimMeta(id, name);
  const image = spriteImage(id, name);
  if (!meta || !image) return;
  const x = screenX(pivotWorldX);
  if (x < -96 || x > VIEW_W + 96) return;
  drawSprite(image, meta, frameIndex(meta, time), x, Math.round(footY), facing, alpha);
}

function drawHiddenStakes() {
  state.battle.stakes.forEach(stake => {
    if (!stake.broken) drawAt(HIDDEN_STAKE.id, 'idle', 0, stake.x, GROUND_Y + HIDDEN_STAKE.sink, 1, HIDDEN_STAKE.alpha);
  });
}

function drawCliffs() {
  const image = images.maps.props?.[GORGE.cliff]?.image;
  if (!image || state.battle.phase < 2) return;
  const w = mapWidth(image);
  const h = mapHeight(image);
  GORGE.cliffs.forEach(x => drawMapImage(ctx, image, 0, 0, w, h, screenX(x - w / 2), GROUND_Y - h));
}

function drawGhost() {
  const ghost = state.battle.ghost;
  if (!ghost) return;
  const t = Math.min(1, ghost.time / HORSE.fade);
  drawAt(HORSE.id, ghost.anim, ghost.frameTime, ghost.x, GROUND_Y, ghost.facing, ghost.show ? t : 1 - t);
}

// Vạch báo tên lửa: nét đứt nhấp nháy từ đầu cung tới thân người chơi.
function drawAimLine(time) {
  const aim = state.battle.ship?.aim;
  if (!aim) return;
  const p = state.player;
  ctx.save();
  ctx.strokeStyle = Math.floor(time * 10) % 2 === 0 ? 'rgba(240, 200, 80, .9)' : 'rgba(210, 40, 30, .85)';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(screenX(aim.x), Math.round(aim.y));
  ctx.lineTo(screenX(p.x + p.w / 2), Math.round(p.y + p.h / 2));
  ctx.stroke();
  ctx.restore();
}

function drawWaves() {
  state.battle.waves.forEach(wave => {
    // 60 px cuối tầm bay mờ dần.
    const alpha = Math.max(0, Math.min(1, (BLADE_WAVE.range - wave.traveled) / 60));
    drawAt(BLADE_WAVE.id, BLADE_WAVE.anim, wave.age, wave.x, GROUND_Y, wave.dir, alpha);
  });
}

function drawRain() {
  const rain = state.battle.rain;
  if (!rain) return;
  for (let x = GORGE.ambush.x0; x < GORGE.ambush.x1; x += RAIN.w) drawAt(RAIN.id, RAIN.anim, rain.time, x + RAIN.w / 2, GROUND_Y);
}

// Dấu choáng: Bảo ngã ngựa, hoặc quân Tống đứng im vì kỹ năng K.
function drawStuns(time) {
  const { boss, ship } = state.battle;
  if (boss?.alive && boss.mode === 'stunned') drawAt(STUN, 'loop', time, boss.x + boss.w / 2, GROUND_Y - 38);
  if (!frozen()) return;
  if (boss?.alive && boss.art === 'baoHorse') drawAt(STUN, 'loop', time, boss.x + boss.w / 2, GROUND_Y - 76);
  if (ship?.mode === 'sail') drawAt(STUN, 'loop', time, ship.x, GROUND_Y - 30);
}

function drawFinale(time) {
  const { king, flag } = state.battle;
  // Cờ dựng xong thì `wave` lặp theo đồng hồ vẽ (chạy cả lúc khung thoại dừng game).
  if (flag) drawAt(CUT.flag, flag.anim, flag.anim === 'wave' ? time : flag.time, flag.x, GROUND_Y);
  if (king) drawAt(CUT.king, king.anim, king.time, king.x, GROUND_Y, king.facing);
}

const inBattle = draw => time => { if (state.battle) draw(time); };

export const LEVEL3_DRAW = {
  beforeNpcs: inBattle(() => {
    drawHiddenStakes();
    drawCliffs();
  }),
  beforeEnemies: inBattle(drawGhost),
  beforePlayer: inBattle(time => {
    drawAimLine(time);
    drawWaves();
    drawFinale(time);
  }),
  afterPlayer: inBattle(time => {
    drawRain();
    state.battle.fxs.forEach(fx => drawAt(fx.id, fx.anim, fx.time, fx.x, fx.footY));
    drawStuns(time);
  })
};
