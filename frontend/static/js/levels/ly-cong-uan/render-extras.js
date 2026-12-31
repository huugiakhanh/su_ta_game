// Lớp vẽ màn 3 chương Lý Công Uẩn (LCU-L3), gắn vào engine qua CHAPTER.hooks.draw:
//   - beforeNpcs (sau mặt đất + bình máu): rồng vàng, thuyền cướp, thủy quái -> nước ->
//     thuyền rồng -> nước phía trước -> vẽ lại bình máu (lan can che) -> vua, quan văn;
//   - beforePlayer: xoáy, sóng, cướp đang nhảy, vệt báo sét, rồng cưỡi;
//   - afterPlayer: sét, trang kinh, hiệu ứng, dấu báo lao.
// Sprite qua drawSprite, ảnh map qua drawMapImage — vẽ ×1, không co giãn.

import { state } from '../../engine/state.js';
import { CHAPTER } from '../../engine/chapter.js';
import { images } from '../../engine/assets.js';
import { getAnimMeta, frameIndex, animLength } from '../../engine/animation.js';
import { VIEW_W, VIEW_BOTTOM, GROUND_Y } from '../../engine/config.js';
import { ctx, drawSprite, drawMapImage, mapWidth, mapHeight, spriteImage, drawPropCell } from '../../engine/render/canvas.js';
import { drawPickups } from '../../engine/render/entities.js';
import {
  DECK, DRAGON_BOAT, TILES, PIRATE, PIRATE_BOAT, SPEAR, LIGHTNING, MONSTER, SUTRA, RIVER_WAVE, WHIRL, SKILLS, KING, FINALE3
} from './config.js';
import { handOf } from './boss.js';
import { riding } from './skills.js';

const screenX = worldX => Math.round(worldX - state.cameraX);

function drawFrame(id, name, pickFrame, x, footY, facing = 1, alpha = 1) {
  const meta = getAnimMeta(id, name);
  const image = spriteImage(id, name);
  if (!meta || !image) return;
  const sx = screenX(x);
  if (sx < -meta.frame_w || sx > VIEW_W + meta.frame_w) return;
  drawSprite(image, meta, pickFrame(meta), sx, Math.round(footY), facing, alpha);
}
const drawAt = (id, name, time, ...rest) => drawFrame(id, name, meta => frameIndex(meta, time), ...rest);

// 1 dải nước ngang khung, mép nước ở `top`, trôi theo nền.
function drawWaterRow(top, time) {
  const prop = images.maps.props?.[TILES.water];
  if (!prop) return;
  const { w } = prop.asset;
  const shift = Math.round(state.cameraX + state.backdropDrift.x);
  for (let x = -(((shift % w) + w) % w); x < VIEW_W; x += w) {
    drawPropCell(prop, x, top - DRAGON_BOAT.waterRow, time);
  }
}

function drawPirateBoats() {
  state.battle.boats.forEach(boat => {
    drawAt(PIRATE_BOAT.id, 'move', boat.age, boat.x, PIRATE_BOAT.footY, -boat.side);
    if (!boat.crew) return;
    const throwing = boat.throwTime !== null;
    drawAt(PIRATE.id, throwing ? 'throw' : 'idle', throwing ? boat.throwTime : boat.age, boat.x, PIRATE_BOAT.footY - PIRATE_BOAT.deck, -boat.side);
  });
}

function drawMonster() {
  const { monster } = state.battle;
  if (!monster) return;
  const facing = -monster.side;
  const at = (name, time) => drawAt(MONSTER.id, name, time, monster.x, MONSTER.footY, facing);
  const { mode, time, clock } = monster;
  if (mode === 'dive') {
    // Lặn = strip `rise` chạy ngược, rồi mất hẳn tới lúc nổi bên kia.
    drawFrame(MONSTER.id, 'rise', meta => frameIndex(meta, Math.max(0, animLength(meta) - time - .001)),
      monster.x, MONSTER.footY, facing, time < animLength(getAnimMeta(MONSTER.id, 'rise')) ? 1 : 0);
  } else if (mode === 'rise') at('rise', time);
  // Đang cúi thì giữ dáng cúi khi trúng kinh (strip `soothed` là dáng ngẩng đầu).
  else if (mode === 'bow') at('bow', time);
  else if (mode === 'calm') at('calm', clock);
  else if (monster.soothe > 0) at('soothed', animLength(getAnimMeta(MONSTER.id, 'soothed')) - monster.soothe);
  else if (mode === 'attack' && time < animLength(getAnimMeta(MONSTER.id, 'roar'))) at('roar', time);
  else at('idle', clock);
}

function drawGoldenDragon() {
  const { dragon } = state.battle;
  if (!dragon) return;
  const x = DECK.center + FINALE3.dragonDx;
  const rise = animLength(getAnimMeta(FINALE3.dragonId, 'rise'));
  if (dragon.time < rise) drawAt(FINALE3.dragonId, 'rise', dragon.time, x, FINALE3.dragonY);
  else drawAt(FINALE3.dragonId, 'loop', dragon.time - rise, x, FINALE3.dragonY);
}

function drawDragonBoat() {
  const image = images.maps.props?.[DRAGON_BOAT.id]?.image;
  if (!image) return;
  const w = mapWidth(image);
  drawMapImage(ctx, image, 0, 0, w, mapHeight(image), screenX(DECK.center - w / 2), GROUND_Y - DRAGON_BOAT.deckY);
}

function drawCourt(time) {
  const { officials, kingTime } = state.battle;
  if (kingTime === null) drawAt(KING.id, 'idle', time, KING.x, GROUND_Y);
  else drawAt(KING.id, 'raise', kingTime, KING.x, GROUND_Y);
  officials.forEach((official, index) => {
    const anim = kingTime !== null ? 'cheer' : official.panic > 0 ? 'panic' : 'idle';
    drawAt(KING.officialId, anim, time + index * .2, official.x, GROUND_Y, official.facing);
  });
}

function drawScene(time) {
  drawGoldenDragon();
  ctx.fillStyle = CHAPTER.tiles.waterDeep;
  ctx.fillRect(0, DRAGON_BOAT.backWaterY, VIEW_W, VIEW_BOTTOM - DRAGON_BOAT.backWaterY);
  drawWaterRow(DRAGON_BOAT.backWaterY, time);
  drawWaterRow(DRAGON_BOAT.backWaterY + 18, time);
  drawPirateBoats();
  drawMonster();
  drawDragonBoat();
  drawWaterRow(DRAGON_BOAT.frontWaterY, time);
  drawPickups(time);
  drawCourt(time);
}

function drawBoltWarning() {
  const { bolt } = state.battle;
  if (!bolt || bolt.struck) return;
  ctx.fillStyle = Math.floor(bolt.time * 12) % 2 ? 'rgba(255, 240, 150, .85)' : 'rgba(255, 190, 60, .6)';
  ctx.fillRect(screenX(bolt.x - LIGHTNING.w / 2), GROUND_Y - 3, LIGHTNING.w, 3);
  ctx.fillStyle = 'rgba(255, 235, 150, .16)';
  ctx.fillRect(screenX(bolt.x - LIGHTNING.w / 2), 0, LIGHTNING.w, GROUND_Y - 3);
}

function drawLeapers() {
  const meta = getAnimMeta(PIRATE.id, 'jump');
  state.battle.leapers.forEach(leaper => {
    if (leaper.time < 0) return;
    const t = leaper.time / PIRATE.leapTime;
    const fromY = PIRATE_BOAT.footY - PIRATE_BOAT.deck;
    const footY = fromY + (GROUND_Y - fromY) * t - Math.sin(Math.PI * t) * PIRATE.leapHeight;
    drawFrame(PIRATE.id, 'jump', () => frameIndex(meta, t * animLength(meta)), leaper.from + (leaper.to - leaper.from) * t, footY, leaper.facing);
  });
}

function drawBehindPlayer() {
  const { battle, player } = state;
  if (battle.whirl) drawAt(WHIRL.id, 'idle', battle.whirl.time, battle.whirl.side > 0 ? WHIRL.right : WHIRL.left, WHIRL.footY);
  battle.waves.forEach(wave => drawAt(RIVER_WAVE.id, 'move', wave.time, wave.x, GROUND_Y, wave.dir));
  battle.fallen.forEach(spear => drawAt(SPEAR.id, 'idle', 0, spear.x, spear.y + 4, spear.dir, Math.min(1, (SPEAR.fallenLife - spear.time) / .3)));
  drawLeapers();
  drawBoltWarning();
  const ride = riding();
  const rong = SKILLS.SK_LCU_RONG_CUON;
  if (ride) drawAt(rong.fx, 'loop', ride.time, player.x + player.w / 2, ride.y + rong.back, player.facing);
}

// Báo lao: nét đứt từ tay cướp tới quan văn + dấu "!" trên đầu quan.
function drawAim(time) {
  const { aim } = state.battle;
  if (!aim) return;
  const hand = handOf(aim.boat);
  const bright = Math.floor(time * 10) % 2 === 0;
  ctx.save();
  ctx.strokeStyle = bright ? 'rgba(255, 225, 110, .95)' : 'rgba(225, 60, 40, .9)';
  ctx.lineWidth = 1;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(screenX(hand.x), Math.round(hand.y));
  ctx.lineTo(screenX(aim.official.x), GROUND_Y - SPEAR.aimY);
  ctx.stroke();
  const x = screenX(aim.official.x);
  ctx.fillStyle = '#2b110d';
  ctx.fillRect(x - 3, GROUND_Y - 58, 6, 16);
  ctx.fillStyle = bright ? '#ffe16e' : '#ff6a4a';
  ctx.fillRect(x - 1, GROUND_Y - 56, 2, 8);
  ctx.fillRect(x - 1, GROUND_Y - 46, 2, 2);
  ctx.restore();
}

function drawFront(time) {
  const { bolt, pages, fxs } = state.battle;
  if (bolt?.struck) drawAt(LIGHTNING.id, 'strike', bolt.time - LIGHTNING.warn, bolt.x, GROUND_Y);
  pages.forEach(page => drawAt(SUTRA.id, 'idle', page.time, page.x, page.y + 8));
  fxs.forEach(fx => drawAt(fx.id, fx.anim, fx.time, fx.x, fx.footY));
  drawAim(time);
}

const inBattle = draw => time => { if (state.battle) draw(time); };

export const LEVEL3_DRAW = {
  beforeNpcs: inBattle(drawScene),
  beforePlayer: inBattle(drawBehindPlayer),
  afterPlayer: inBattle(drawFront)
};
