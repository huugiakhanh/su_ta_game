// Vẽ thực thể trong thế giới: cổng đích + cờ, bia câu hỏi, vật phẩm, vật cản
// tĩnh, hazard, đạn, quân địch, NPC. Bảng ánh xạ asset lấy từ CHAPTER.sprites.

import { images } from '../assets.js';
import { state, bossAlive, enemyArtKey, npcLocked } from '../state.js';
import { platformActive } from '../entities.js';
import { getAnimMeta, frameIndex } from '../animation.js';
import { VIEW_W, GROUND_Y, PROJECTILE_MAX_RANGE, PROJECTILE_FADE_RANGE, ITEM_BOB_AMPLITUDE, HEAL_PICKUP, HEART_ICON } from '../config.js';
import { CHAPTER, LEVEL } from '../chapter.js';
import {
  ctx, debugLabels, drawMapImage, mapWidth, mapHeight, drawSprite, spriteImage, drawAnimated, drawPlaceholder,
  drawHealthBar, facingDirection
} from './canvas.js';

// Điều kiện thắng về NỘI DUNG đã đủ (boss/mini-boss đã hạ + nhặt hết vật phẩm)
// — cổng mở trước khi người chơi chạm finishX; trigger về đích ở level-flow.js.
function finishGateOpen() {
  // Đấu trường: cổng đóng suốt trận, chỉ mở trong cutscene (state.gateOpen).
  if (LEVEL.arena) return state.gateOpen;
  return !bossAlive() && state.itemsCollected >= state.items.length;
}

// Cổng đích: x1, pivot bottom-center (manifest map), đáy ở GROUND_Y.
// Màn không có cổng (LEVEL.gate = null) thì bỏ qua.
export function drawFinishGate(time = 0) {
  const gate = LEVEL.gate;
  if (!gate) return;
  const prop = images.maps.props[finishGateOpen() ? gate.open : gate.closed]
    || images.maps.props[gate.closed];
  const w = prop ? mapWidth(prop.image) : 131;
  const h = prop ? mapHeight(prop.image) : 150;
  const pivot = prop?.asset.pivot || { x: w / 2, y: h };
  const left = Math.round(gate.worldX - pivot.x - state.cameraX);
  if (left + w < -48 || left > VIEW_W + 48) return;
  // `sink`: chìm thêm xuống đất (ảnh có hàng trống ở đáy — cổng trại Bà Triệu).
  const top = GROUND_Y - pivot.y + (gate.sink || 0);
  if (prop) drawMapImage(ctx, prop.image, 0, 0, w, h, left, top);
  else drawLandmarkFallback(left, top, w, h);
  if (state.gateOpen && gate.flag) drawVictoryFlag(gate.flag, prop, left, top, time);
}

// Cờ chiến thắng cắm trên cổng mở (cutscene): `flag` = { id, attach } của
// LEVEL.gate; pivot bottom-left đặt tại flag.attach (null thì dùng flag_attach
// của cổng mở trong manifest map), strip lặp theo fps manifest. Thiếu ảnh/điểm
// gắn -> bỏ (TODO_MISSING).
function drawVictoryFlag(flagSpec, gateProp, gateLeft, gateTop, time) {
  const flag = images.maps.props[flagSpec.id];
  const attach = flagSpec.attach || gateProp?.asset.flag_attach;
  if (!flag || !attach) return;
  const { frame_w: fw, frame_h: fh, frames = 1, fps = 6, pivot = { x: 0, y: fh } } = flag.asset;
  const frame = Math.floor(time * fps) % frames;
  drawMapImage(ctx, flag.image, frame * fw, 0, fw, fh, gateLeft + attach.x - pivot.x, gateTop + attach.y - pivot.y);
}

// Bia đá đánh dấu mốc câu hỏi (TT-QUIZ-01): x1, pivot bottom-center tại
// `quiz.x`, đáy ở GROUND_Y. Chưa hỏi -> strip `active` lặp theo fps manifest
// map; đã hỏi (`quiz.done`) -> ảnh `done`. Thiếu ảnh thì bỏ.
export function drawQuizSteles(time) {
  const stele = images.maps.props[CHAPTER.quizStele];
  if (!stele) return;
  const { frame_w: fw, frame_h: fh, frames = 1, fps = 6, pivot = { x: fw / 2, y: fh } } = stele.asset;
  state.quizzes.forEach(quiz => {
    const left = Math.round(quiz.x - pivot.x - state.cameraX);
    if (left + fw < 0 || left > VIEW_W) return;
    const top = (quiz.footY ?? GROUND_Y) - pivot.y;
    const done = quiz.done && stele.states.done;
    const image = done ? stele.states.done : (stele.states.active || stele.image);
    const frame = done ? 0 : Math.floor(time * fps) % frames;
    drawMapImage(ctx, image, frame * fw, 0, fw, fh, left, top);
  });
}

// Cổng gỗ tạm (2 cột + xà ngang + cờ nhỏ) — chỉ dùng khi thiếu ảnh cổng.
function drawLandmarkFallback(left, top, w, h) {
  const x = Math.round(left);
  const y = Math.round(top);
  const postW = Math.max(5, Math.round(w * 0.09));
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(x, y, postW, h);
  ctx.fillRect(Math.round(x + w - postW), y, postW, h);
  ctx.fillStyle = '#7a4f2c';
  ctx.fillRect(x - 2, y, Math.round(w) + 5, 11);
  ctx.fillStyle = '#b23325';
  ctx.beginPath();
  ctx.moveTo(x + w - postW, y + 11);
  ctx.lineTo(x + w - postW + 18, y + 16);
  ctx.lineTo(x + w - postW, y + 22);
  ctx.closePath();
  ctx.fill();
}

// Vật phẩm thu thập: strip CHAPTER.item.sprite x1, tâm tại (item.x, item.y +
// bob), lặp CHAPTER.item.fps; bob làm tròn về pixel nguyên. Không quầng sáng (G5).
export function drawItems(time) {
  const prop = images.maps.props[CHAPTER.item?.sprite];
  state.items.forEach((item, index) => {
    if (item.collected || item.hidden) return;
    const x = Math.round(item.x - state.cameraX);
    if (x < -36 || x > VIEW_W + 36) return;
    const y = Math.round(item.y) + Math.round(Math.sin(time * 4 + index) * ITEM_BOB_AMPLITUDE);
    if (!prop) {
      ctx.fillStyle = '#f4d05c';
      ctx.fillRect(x - 8, y - 8, 16, 16);
      return;
    }
    const { frame_w: fw = mapWidth(prop.image), frame_h: fh = mapHeight(prop.image), frames = 1 } = prop.asset;
    const frame = Math.floor(time * CHAPTER.item.fps + index) % frames;
    drawMapImage(ctx, prop.image, frame * fw, 0, fw, fh, x - fw / 2, y - fh / 2);
  });
}

// Vật phẩm phụ (PH-ENGINE E6): strip CHAPTER.extraItems[kind].sprite, như vật phẩm chính.
export function drawExtras(time) {
  state.extras.forEach((item, index) => {
    if (item.collected || item.hidden) return;
    const x = Math.round(item.x - state.cameraX);
    if (x < -36 || x > VIEW_W + 36) return;
    const y = Math.round(item.y) + Math.round(Math.sin(time * 4 + index) * ITEM_BOB_AMPLITUDE);
    const spec = CHAPTER.extraItems[item.kind];
    const prop = images.maps.props[spec.sprite];
    // Ảnh nằm trong manifest sprite (LH-L2 — ITEM_LH_RICE_BAG): vẽ strip `spec.anim`
    // (mặc định idle) theo nhịp manifest, tâm ô tại (x, y).
    const meta = prop ? null : getAnimMeta(spec.sprite, spec.anim || 'idle');
    const image = meta && spriteImage(spec.sprite, spec.anim || 'idle');
    if (image) {
      drawSprite(image, meta, frameIndex(meta, time + index * .1), x, y + meta.frame_h / 2 - 1, 1);
      return;
    }
    if (!prop) {
      ctx.fillStyle = '#c9a0ff';
      ctx.fillRect(x - 8, y - 8, 16, 16);
      return;
    }
    const { frame_w: fw = mapWidth(prop.image), frame_h: fh = mapHeight(prop.image), frames = 1 } = prop.asset;
    const frame = Math.floor(time * (spec.fps ?? 8) + index) % frames;
    drawMapImage(ctx, prop.image, frame * fw, 0, fw, fh, x - fw / 2, y - fh / 2);
  });
}

// Bình máu rơi (LND-ENGINE E4b): sprite `CHAPTER.pickups.heal` ({ id, anim }) nếu
// chương có, không thì icon tim chung ICON_HUD_HEART; nháy HEAL_PICKUP.blink giây cuối.
export function drawPickups(time) {
  const heal = CHAPTER.pickups?.heal || { id: HEART_ICON, anim: 'idle' };
  state.pickups.forEach(pickup => {
    // Vật để ném (MHD-ENGINE E1) dùng ảnh của loại đó.
    const art = pickup.carry ? { id: CHAPTER.carry[pickup.carry].sprite, anim: CHAPTER.carry[pickup.carry].anim } : heal;
    const meta = getAnimMeta(art.id, art.anim);
    const image = meta ? spriteImage(art.id, art.anim) : null;
    const centerX = Math.round(pickup.x + pickup.w / 2 - state.cameraX);
    if (centerX < -24 || centerX > VIEW_W + 24) return;
    if (pickup.life < HEAL_PICKUP.blink && Math.floor(time * 8) % 2) return;
    const footY = Math.round(pickup.y + pickup.h) - 1;
    if (meta && image) drawSprite(image, meta, frameIndex(meta, time), centerX, footY, 1);
    else drawPlaceholder(pickup);
  });
}

// 1 ảnh hoạt hình theo `age`, tâm ngang `x`, chân `footY` (toạ độ world); thiếu ảnh
// thì hộp dự phòng w×h.
function drawPiece(id, anim, age, x, footY, w, h, facing = 1) {
  const pivotX = Math.round(x - state.cameraX);
  if (pivotX < -40 || pivotX > VIEW_W + 40) return;
  const meta = getAnimMeta(id, anim);
  const image = meta ? spriteImage(id, anim) : null;
  if (meta && image) drawSprite(image, meta, frameIndex(meta, age), pivotX, Math.round(footY), facing);
  else drawPlaceholder({ x: x - w / 2, y: footY - h, w, h });
}

// Vật người chơi đang cầm trên đầu, vật bay, hiệu ứng vỡ (MHD-ENGINE E1).
export function drawCarried(time) {
  const p = state.player;
  const held = p.carrying && CHAPTER.carry?.[p.carrying];
  if (held) drawPiece(held.sprite, held.anim, time, p.x + p.w / 2, p.y - 2, held.w, held.h);
  state.thrown.forEach(item => {
    const spec = CHAPTER.carry[item.kind];
    drawPiece(spec.sprite, spec.anim, item.age, item.x, item.y + item.h / 2, item.w, item.h, item.facing);
  });
  state.impacts.forEach(impact => {
    drawPiece(impact.id, impact.anim, impact.age, impact.x, impact.footY, impact.w, impact.h);
  });
}

// Người được giải cứu chạy thoát (MHD-ENGINE E5).
export function drawRunners() {
  const spec = CHAPTER.rescue?.runner;
  if (!spec) return;
  state.runners.forEach(runner => {
    drawPiece(spec.id, spec.anim, runner.age, runner.x, runner.footY, spec.w ?? 16, spec.h ?? 32, runner.direction);
  });
}

// Mồi nhử (PH-ENGINE E4): `idle` khi dựng, `down` khi đổ; thiếu ảnh thì hộp dự phòng.
// Mốc cắm cọc (NQ-ENGINE E5): `CHAPTER.stakes = { sprite, w, h }`, anim `spot` (mốc
// trống, chỉ vẽ khi đất lộ) / `planted`; thiếu ảnh thì hộp tạm.
export function drawStakeSpots(time) {
  if (!state.stakeSpots.length) return;
  const spec = CHAPTER.stakes || { w: 8, h: 24 };
  state.stakeSpots.forEach(spot => {
    if (!spot.planted && state.holes.some(hole => spot.x > hole.x && spot.x < hole.x + hole.w)) return;
    const h = spot.planted ? spec.h : 6;
    if (spec.sprite) drawPiece(spec.sprite, spot.planted ? 'planted' : 'spot', time, spot.x, spot.footY, spec.w, h);
    else drawPlaceholder({ x: spot.x - spec.w / 2, y: spot.footY - h, w: spec.w, h });
  });
}

export function drawDecoys(time) {
  state.decoys.forEach(decoy => {
    if (decoy.sprite) drawPiece(decoy.sprite, decoy.up ? 'idle' : 'down', time, decoy.x, decoy.footY, decoy.w, decoy.up ? decoy.h : 6);
    else drawPlaceholder({ x: decoy.x - decoy.w / 2, y: decoy.footY - (decoy.up ? decoy.h : 6), w: decoy.w, h: decoy.up ? decoy.h : 6 });
  });
}

// Trâu đang cưỡi hoặc vừa chạy đi (PH-ENGINE E2), vẽ trước người chơi.
export function drawMount() {
  const mount = state.mount;
  if (!mount) return;
  const p = state.player;
  const sprite = CHAPTER.sprites.hazards[mount.sprite];
  const x = mount.riding ? p.x + p.w / 2 : mount.x;
  const footY = mount.riding ? p.y + p.h : mount.footY;
  drawPiece(sprite.id, mount.spec.anims.ride, mount.age, x, footY, sprite.w, sprite.h, mount.dir);
}

// Đồ dùng chưa nhặt (DBL-ENGINE E1): CHAPTER.gear[kind] = { sprite, anim, w, h },
// lơ lửng như vật phẩm; thiếu ảnh thì hộp tạm.
export function drawGear(time) {
  state.gear.forEach(item => {
    if (item.collected) return;
    const spec = CHAPTER.gear?.[item.kind] || {};
    const w = spec.w ?? 14;
    const h = spec.h ?? 18;
    const footY = item.y + h / 2 + Math.sin(time * 3) * ITEM_BOB_AMPLITUDE;
    if (spec.sprite) drawPiece(spec.sprite, spec.anim || 'idle', time, item.x, footY, w, h);
    else drawPlaceholder({ x: item.x - w / 2, y: footY - h, w, h });
  });
}

// Khiên trên tay người chơi (DBL-ENGINE E1): CHAPTER.shield = { sprite, anim, w, h,
// offsetX, offsetY } (offset tính từ tâm-chân người chơi theo hướng mặt). Thiếu ảnh
// thì hình bầu dục lá; vừa đỡ đạn thì sáng lên.
export function drawShield(time) {
  const p = state.player;
  if (!p.shield || p.mounted) return;
  const spec = CHAPTER.shield || {};
  const x = p.x + p.w / 2 + p.facing * (spec.offsetX ?? p.w / 2);
  const footY = p.y + p.h - (spec.offsetY ?? 6);
  const w = spec.w ?? 8;
  const h = spec.h ?? 16;
  if (spec.sprite && getAnimMeta(spec.sprite, p.shieldFlash > 0 && spec.blockAnim ? spec.blockAnim : spec.anim || 'idle')) {
    drawPiece(spec.sprite, p.shieldFlash > 0 && spec.blockAnim ? spec.blockAnim : spec.anim || 'idle', time, x, footY, w, h, p.facing);
    return;
  }
  ctx.save();
  ctx.fillStyle = p.shieldFlash > 0 ? '#e8f5a0' : '#5f8a35';
  ctx.strokeStyle = '#2f4a1c';
  ctx.beginPath();
  ctx.ellipse(Math.round(x - state.cameraX), Math.round(footY - h / 2), w / 2, h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// Kẻ đuổi (DBL-ENGINE E5): LEVEL.chase.sprite + anims { run, stagger, idle }; thiếu
// ảnh thì hộp tạm. Xong đoạn đuổi thì đứng `idle` tại chỗ dừng.
export function drawChaser() {
  const chase = state.chase;
  if (!chase || (!chase.active && !chase.done)) return;
  const spec = chase.spec;
  const anims = spec.anims || {};
  const anim = chase.done ? anims.idle || anims.run : chase.stagger > 0 ? anims.stagger || anims.run : anims.run;
  const w = spec.w ?? 24;
  const h = spec.h ?? 40;
  if (spec.sprite && anim) drawPiece(spec.sprite, anim, chase.age, chase.x, chase.footY, w, h, 1);
  else drawPlaceholder({ x: chase.x - w / 2, y: chase.footY - h, w, h });
}

// Toạ độ world (trái, trên) để vẽ ảnh vật cản x1 sao cho PHẦN NHÌN THẤY trùng
// hitbox: có `visible_bbox` -> góc bbox trùng góc hitbox; không có -> đáy-giữa
// canvas trùng đáy-giữa hitbox, chìm thêm groundSink px.
export function obstacleDrawRect(obstacle, asset) {
  const bbox = asset.visible_bbox;
  if (bbox) return { x: obstacle.x - bbox.x, y: obstacle.y - bbox.y };
  return {
    x: Math.round(obstacle.x + obstacle.w / 2 - asset.w / 2),
    y: obstacle.y + obstacle.h + obstacle.groundSink - asset.h
  };
}

// Vật cản tĩnh: ảnh theo cỡ logic (không co giãn, không quầng — G5). Thiếu ảnh thì
// vẽ hộp tạm đúng hitbox.
export function drawObstacles() {
  state.obstacles.forEach(obstacle => {
    if (!obstacle.active) return;
    const prop = images.maps.props[CHAPTER.sprites.obstacles[obstacle.type]?.id];
    debugLabels.set(obstacle, obstacle.type);
    if (!prop) {
      if (obstacle.x - state.cameraX + obstacle.w < -48 || obstacle.x - state.cameraX > VIEW_W + 48) return;
      drawPlaceholder(obstacle);
      return;
    }
    const asset = prop.asset;
    // Asset nhiều ô trạng thái (cột đá: intact/cracked — `frame_states`): vẽ ô
    // theo obstacle.state, đáy-giữa ô trùng đáy-giữa hitbox. `alpha` = mờ dần
    // khi cột vỡ (Phase B).
    if (asset.frame_w && asset.frames > 1) {
      const frame = Math.max(0, asset.frame_states?.indexOf(obstacle.state) ?? 0);
      const left = Math.round(obstacle.x + obstacle.w / 2 - asset.frame_w / 2 - state.cameraX);
      if (left + asset.frame_w < -48 || left > VIEW_W + 48) return;
      const top = Math.round(obstacle.y + obstacle.h + obstacle.groundSink - asset.frame_h);
      ctx.globalAlpha = obstacle.alpha ?? 1;
      drawMapImage(ctx, prop.image, frame * asset.frame_w, 0, asset.frame_w, asset.frame_h, left, top);
      ctx.globalAlpha = 1;
      debugLabels.set(obstacle, `${obstacle.type} ${obstacle.state || ''}`);
      return;
    }
    const rect = obstacleDrawRect(obstacle, asset);
    const left = Math.round(rect.x - state.cameraX);
    const w = mapWidth(prop.image);
    if (left + w < -48 || left > VIEW_W + 48) return;
    drawMapImage(ctx, prop.image, 0, 0, w, mapHeight(prop.image), left, Math.round(rect.y));
  });
}

// Vật có trạng thái (sprite, pivot bottom-center = tâm ngang + chân
// hitbox). Chia làm 2 lượt vẽ theo `grounded`:
//   submerged (thuyền, grounded = false) vẽ TRƯỚC drawHoles() để thân thuyền
//     chìm dưới lớp tối của khe sông.
//   còn lại vẽ sau vật cản, trước enemy.
// Hazard đang chết (dying) vẫn vẽ để phát nốt death/break; xác xe nằm lại.
export function drawHazards(time, submerged = false) {
  state.hazards.forEach(hazard => {
    if (!hazard.alive && !hazard.dying) return;
    if (hazard.grounded === submerged) return;
    // Roller chưa được kích hoạt thì chưa xuất hiện trên màn — nó đang "chờ"
    // ngoài tầm nhìn, vẽ ra sẽ thành vật đứng im giữa đường.
    if (hazard.kind === 'roller' && !hazard.active) return;
    // Khói đang nghỉ, cá sấu dưới nước (TQP-ENGINE E2–E3): không vẽ.
    if (hazard.invisible && !hazard.dying) return;
    const sprite = CHAPTER.sprites.hazards[hazard.sprite];
    const centerX = hazard.x + hazard.w / 2;
    const pivotX = Math.round(centerX - state.cameraX);
    if (pivotX < -80 || pivotX > VIEW_W + 80) return;
    // `lift`: cá sấu đang chồm lên (TQP-ENGINE E3).
    const footY = Math.round(hazard.baseY + (sprite?.sink || 0) - (hazard.lift || 0));
    const facing = facingDirection(centerX, hazard.facing, hazard.kind === 'thrower');
    // Thân cây đang chìm (DBL-ENGINE E4) mà không có animation `sink`: mờ dần.
    const sinkTime = sprite?.log?.sinkTime ?? .8;
    const alpha = hazard.kind === 'log' && hazard.sinking !== null && hazard.sinking !== undefined && !sprite?.anims?.sink
      ? Math.max(0, 1 - hazard.sinking / sinkTime) : 1;
    const drawn = sprite && drawAnimated(sprite.id, sprite.anims, sprite.durations, hazard, pivotX, footY, facing, alpha);
    if (!drawn) {
      if (alpha < 1) {
        drawPlaceholder(hazard, alpha);
        return;
      }
      if (hazard.kind === 'vent') drawVentFallback(hazard);
      else if (hazard.kind === 'drift') drawDriftFallback(hazard);
      else if (hazard.kind === 'gust') drawGustFallback(hazard, time);
      else if (hazard.kind === 'whirl') drawWhirlFallback(hazard, time);
      else if (hazard.kind === 'spinner') drawSpinnerFallback(hazard);
      else if (hazard.kind === 'lurker' && hazard.lurkState === 'warn') drawBubblesFallback(hazard, time);
      else drawPlaceholder(hazard);
      const extra = hazard.kind === 'vent' ? ` ${hazard.ventState}` : hazard.kind === 'gust' ? ` ${hazard.gustState}` : hazard.kind === 'lurker' ? ` ${hazard.lurkState}` : hazard.kind === 'spinner' ? ` ${hazard.spinnerState}` : '';
      debugLabels.set(hazard, `${hazard.sprite} (placeholder${extra})`);
      return;
    }
    debugLabels.set(hazard, drawn.label);
    if (hazard.alive && hazard.maxHp > 0 && hazard.hp > 0 && hazard.exposed !== false) {
      const barW = hazard.w + 8;
      drawHealthBar(pivotX - barW / 2, drawn.top - 5, barW, hazard.hp / hazard.maxHp, hazard.boss ? '#e34c36' : '#e2ad45');
    }
  });
}

// Vent thiếu asset (TODO_MISSING): vùng tím bán trong suốt theo trạng thái —
// off: vệt mờ sát đất, warn: nhấp nháy thấp, active: cả cột khí.
function drawVentFallback(hazard) {
  const x = Math.round(hazard.x - state.cameraX);
  const bottom = Math.round(hazard.y + hazard.h);
  const height = hazard.ventState === 'active' ? hazard.h : hazard.ventState === 'warn' ? 10 : 3;
  const alpha = hazard.ventState === 'active' ? .45 : hazard.ventState === 'warn' ? .35 + .25 * Math.sin(hazard.phase * 20) : .25;
  ctx.fillStyle = `rgba(150, 70, 190, ${alpha})`;
  ctx.fillRect(x, bottom - height, Math.round(hazard.w), height);
}

// Vật xoay thiếu asset (LCU-ENGINE E4): thân gỗ + 2 tay đòn quét ngang lúc xoay, rung
// lúc sắp xoay, đứng yên lúc khựng.
function drawSpinnerFallback(hazard) {
  const spin = hazard.spinnerState === 'spin';
  const shake = hazard.spinnerState === 'warn' ? Math.round(Math.sin(hazard.phase * 60)) : 0;
  const cx = Math.round(hazard.x + hazard.w / 2 - state.cameraX) + shake;
  const top = Math.round(hazard.y);
  ctx.fillStyle = hazard.hitTimer > 0 ? '#e8c890' : spin ? '#8a4a2a' : '#a8794a';
  ctx.fillRect(cx - 5, top, 10, Math.round(hazard.h));
  const arm = Math.round((hazard.w / 2) * (spin ? Math.abs(Math.cos(hazard.phase * 14)) : 1));
  ctx.fillRect(cx - arm, top + 10, arm * 2, 4);
  ctx.fillRect(cx - arm, top + 22, arm * 2, 4);
}

// Gió ngược thiếu asset (NQ-ENGINE E3): vệt gió trắng chạy theo hướng gió; warn thưa
// và mờ, active dày; off không vẽ.
function drawGustFallback(hazard, time) {
  if (!hazard.gustState || hazard.gustState === 'off') return;
  const sprite = CHAPTER.sprites.hazards[hazard.sprite];
  const dir = hazard.dir ?? sprite?.dir ?? -1;
  const left = Math.round(hazard.x - state.cameraX);
  const bottom = Math.round(hazard.y + hazard.h);
  const count = hazard.gustState === 'active' ? 7 : 3;
  ctx.fillStyle = hazard.gustState === 'active' ? 'rgba(235, 245, 255, .7)' : 'rgba(235, 245, 255, .35)';
  for (let i = 0; i < count; i += 1) {
    const span = hazard.w + 40;
    const offset = ((time * 220 * -dir) + i * span / count) % span;
    const x = dir < 0 ? left + hazard.w - ((offset + span) % span) : left + ((offset + span) % span) - 40;
    const y = bottom - 10 - ((i * 37) % Math.max(12, hazard.h - 12));
    ctx.fillRect(Math.round(x), y, 24, 1);
  }
}

// Xoáy nước thiếu asset (NQ-ENGINE E4): 2 vòng elip xoay trên mặt nước + vạch `core`.
function drawWhirlFallback(hazard, time) {
  const sprite = CHAPTER.sprites.hazards[hazard.sprite];
  const cx = Math.round(hazard.x + hazard.w / 2 - state.cameraX);
  const cy = GROUND_Y + 10;
  ctx.save();
  ctx.strokeStyle = 'rgba(200, 235, 255, .75)';
  [sprite?.core || 12, (sprite?.radius || 48) * .6].forEach((r, i) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, Math.max(3, r / 4), (time * (i ? 1.5 : -2.5)) % (Math.PI * 2) * .1, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();
}

// Khói trôi thiếu asset (TODO_MISSING): mảng xám lục bán trong suốt.
function drawDriftFallback(hazard) {
  ctx.fillStyle = 'rgba(120, 150, 90, .55)';
  ctx.fillRect(Math.round(hazard.x - state.cameraX), Math.round(hazard.y), Math.round(hazard.w), Math.round(hazard.h));
}

// Cá sấu sắp ngoi (`warn`) thiếu asset: chuỗi bọt nước nhấp nháy trên mặt nước.
function drawBubblesFallback(hazard, time) {
  ctx.fillStyle = 'rgba(220, 240, 250, .85)';
  const left = Math.round(hazard.x - state.cameraX);
  for (let i = 0; i < 4; i++) {
    const bob = Math.round(Math.sin(time * 12 + i) * 2);
    ctx.fillRect(left + 4 + i * Math.round((hazard.w - 8) / 3), GROUND_Y + 4 + bob, 3, 3);
  }
}

// Bục một chiều tĩnh (BT-ENGINE E6): có `sprite` (prop trong map manifest) thì
// vẽ ảnh x1 — mặt bục = hàng `pivot.y` của ảnh (mặc định 0), mép trái hitbox =
// cột `visible_bbox.x` (thân cành) nên ảnh lùi trái theo đó; thiếu ảnh thì
// khối gỗ dẹt dự phòng (TODO_MISSING).
// Bục gắn hazard không vẽ riêng (lưng con vật đã có trong sprite).
export function drawPlatforms() {
  state.platforms.forEach(platform => {
    if (platform.attached || !platformActive(platform)) return;
    const left = Math.round(platform.x - state.cameraX);
    if (left + platform.w < -40 || left > VIEW_W + 40) return;
    const top = Math.round(platform.y);
    const prop = platform.sprite ? images.maps.props[platform.sprite] : null;
    if (prop) {
      const pivotY = prop.asset.pivot?.y || 0;
      const insetX = prop.asset.visible_bbox?.x || 0;
      drawMapImage(ctx, prop.image, 0, 0, mapWidth(prop.image), mapHeight(prop.image), left - insetX, top - pivotY);
      return;
    }
    ctx.fillStyle = '#6b4526';
    ctx.fillRect(left, top, Math.round(platform.w), platform.h);
    ctx.fillStyle = '#8f6236';
    ctx.fillRect(left, top, Math.round(platform.w), 2);
  });
}

export function drawProjectiles() {
  state.projectiles.forEach(projectile => {
    const art = CHAPTER.sprites.projectiles[projectile.sprite];
    const centerX = Math.round(projectile.x + projectile.w / 2 - state.cameraX);
    const centerY = Math.round(projectile.y + projectile.h / 2);
    if (centerX < -40 || centerX > VIEW_W + 40) return;
    // Đoạn cuối tầm bay mờ dần để đạn không biến mất đột ngột.
    const alpha = Math.max(0, Math.min(1, (PROJECTILE_MAX_RANGE - projectile.traveled) / PROJECTILE_FADE_RANGE));
    const meta = art ? getAnimMeta(art.id, art.anim) : null;
    const image = art ? spriteImage(art.id, art.anim) : null;
    if (!meta || !image) {
      drawPlaceholder(projectile, alpha);
      return;
    }
    // Strip đạn lặp theo tuổi của viên đạn (đồng hồ riêng); tâm ô vẽ trùng
    // tâm hitbox; ảnh gốc quay PHẢI nên bay sang trái thì lật.
    const frame = frameIndex(meta, projectile.age);
    const footY = centerY - Math.round(meta.frame_h / 2) + meta.frame_h - 1;
    if (projectile.angle) {
      // Đạn nhắm (LND-ENGINE E2): xoay ảnh (gốc quay PHẢI) theo góc bay quanh tâm hitbox.
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(projectile.angle);
      ctx.translate(-centerX, -centerY);
      drawSprite(image, meta, frame, centerX, footY, 1, alpha);
      ctx.restore();
    } else {
      drawSprite(image, meta, frame, centerX, footY, projectile.direction < 0 ? -1 : 1, alpha);
    }
    debugLabels.set(projectile, `${art.anim} ${frame + 1}/${meta.frames}`);
  });
}

// Lính canh / boss đứng yên (sprite, pivot = tâm ngang + chân hitbox).
// Boss không có animation `hurt` nên trúng đòn thì nháy mờ như bản cũ.
// Độ mờ riêng (LCU-ENGINE): quân chịu phục sắp hết `yieldTime` (E1), thích khách
// đang hiện/đang biến mất mà thiếu animation riêng (E3).
const YIELD_FADE = .8;
function fadeOf(enemy, art) {
  if (enemy.yielded) return art.yieldTime === undefined ? 1 : Math.max(0, Math.min(1, (art.yieldTime - (enemy.yieldAge || 0)) / YIELD_FADE));
  if (enemy.blinkState === 'warn' && !art.anims.appear) return .4;
  if (enemy.blinkState === 'vanish' && !art.anims.vanish) return Math.max(0, enemy.blinkTimer / (art.rules.vanishTime ?? .3));
  return 1;
}

// Dấu báo chỗ thích khách sắp hiện (E3): bóng dưới chân + "!" — vẽ TRÊN lớp đêm tối.
export function drawBlinkMarks(time) {
  state.enemies.forEach(enemy => {
    if (!enemy.alive || enemy.blinkState !== 'warn') return;
    const x = Math.round(enemy.x + enemy.w / 2 - state.cameraX);
    const y = Math.round(enemy.y);
    ctx.fillStyle = 'rgba(190, 40, 60, .45)';
    ctx.beginPath();
    ctx.ellipse(x, y + enemy.h, enemy.w * .8, 3, 0, 0, Math.PI * 2);
    ctx.fill();
    const bob = Math.round(Math.sin(time * 16));
    ctx.fillStyle = '#2b110d';
    ctx.fillRect(x - 3, y - 17 + bob, 6, 14);
    ctx.fillStyle = '#ffd24a';
    ctx.fillRect(x - 1, y - 15 + bob, 2, 6);
    ctx.fillRect(x - 1, y - 7 + bob, 2, 2);
  });
}

export function drawEnemies() {
  state.enemies.forEach(enemy => {
    if (!enemy.alive && !enemy.dying && !enemy.yielded) return;
    const art = CHAPTER.sprites.enemies[enemyArtKey(enemy)];
    // Thích khách đang ẩn (LCU-ENGINE E3).
    if (art.behavior === 'blink' && enemy.alive && (enemy.blinkState ?? 'hidden') === 'hidden') return;
    const kind = CHAPTER.enemyKinds?.[enemy.kind];
    const centerX = enemy.x + enemy.w / 2;
    const pivotX = Math.round(centerX - state.cameraX);
    if (pivotX < -80 || pivotX > VIEW_W + 80) return;
    const footY = Math.round(enemy.y + enemy.h);
    const alpha = (enemy.hitTimer > 0 && !art.anims.hurt && enemy.alive ? .45 : 1) * fadeOf(enemy, art);
    // Chịu phục (E1) thiếu animation `yield`: giữ ô cuối của `death`.
    const anims = enemy.yielded && !art.anims.yield ? { ...art.anims, yield: art.anims.death } : art.anims;
    // Rung ngang do chương quyết định (vd. chiến xa đứng báo trước khi lao).
    const shake = kind?.shake?.(enemy) || 0;
    // Lính thường có hướng riêng (`facing`, theo hướng đi/về phía người chơi);
    // boss không có -> luôn quay về phía người chơi.
    const drawn = drawAnimated(art.id, anims, null, enemy, pivotX + shake, footY, facingDirection(centerX, enemy.facing || 0, true), alpha);
    if (!drawn) {
      // Bao cát (layout thử) không có asset: hộp tạm + thanh máu + số máu.
      drawPlaceholder(enemy, alpha);
      debugLabels.set(enemy, `${enemyArtKey(enemy)} hp ${enemy.hp}`);
      if (enemy.harmless && enemy.alive) drawHealthBar(pivotX - (enemy.w + 8) / 2, enemy.y - 6, enemy.w + 8, enemy.hp / enemy.maxHp, '#e2ad45');
      return;
    }
    debugLabels.set(enemy, kind?.debugLabel ? kind.debugLabel(enemy, drawn.label) : drawn.label);
    if (enemy.alive && !enemy.noBar && enemy.exposed !== false) {
      const barW = enemy.w + 8;
      drawHealthBar(pivotX - barW / 2, drawn.top - 5, barW, enemy.hp / enemy.maxHp, enemy.boss ? '#e34c36' : '#e2ad45');
    }
  });
}

// NPC: sprite theo cỡ logic, pivot bottom-center tại (centerX, mặt đất = npc.y + npc.h),
// quay về phía người chơi. `idle`, hoặc `talk` khi đang nói thoại — cả hai
// lặp theo đồng hồ chung `time` (game tạm dừng lúc hội thoại nên không dùng
// đồng hồ riêng tick trong mô phỏng). Gặp xong thì mờ dần theo npc.fade.
const MEMORIAL_ALPHA = .7;
export function drawNpcs(time) {
  // + NPC dẫn đầu màn (state.guide — TT-HERO-01), người đố chữ (state.puzzles —
  // LCU-ENGINE E5: giải xong thì cúi chào `bow`), vẽ như NPC.
  [...state.npcs, ...state.puzzles, state.guide].filter(Boolean).forEach(npc => {
    if (npc.fade <= 0) return;
    // Chưa nhặt đủ vật phẩm để gặp (TQP-ENGINE E6): vẽ mờ.
    const alpha = npc.fade * (npcLocked(npc) ? .45 : 1);
    const sprite = CHAPTER.sprites.npcs[npc.id];
    const pivotX = Math.round(npc.centerX - state.cameraX);
    if (pivotX < -60 || pivotX > VIEW_W + 60) return;
    const bowing = npc.met && npc.bowTime !== undefined && sprite?.anims.bow;
    const pose = { anim: bowing ? { name: 'bow', time: npc.bowTime } : { name: npc.talking ? 'talk' : 'idle', time } };
    // NPC hồi tưởng (NQ-L2 L2-E2, `memorial`): vẽ xám + mờ.
    ctx.save();
    if (sprite?.memorial) ctx.filter = 'grayscale(1)';
    const drawn = sprite && drawAnimated(sprite.id, sprite.anims, null, pose, pivotX, npc.y + npc.h, facingDirection(npc.centerX, 0, true), alpha * (sprite.memorial ? MEMORIAL_ALPHA : 1));
    ctx.restore();
    if (!drawn) {
      drawPlaceholder(npc, alpha);
      debugLabels.set(npc, `${npc.id} (placeholder)`);
      return;
    }
    debugLabels.set(npc, `${npc.id} ${drawn.label}`);
  });
}
