// Lớp debug (F2): hitbox (đỏ; người chơi xanh), pivot bottom-center (vàng),
// nhãn animation + ô đang vẽ phía trên entity, vạch GROUND_Y. Không đụng state.
// Hộp riêng của chương (vd. hũ dầu, lửa, bóng kỹ năng): CHAPTER.hooks.debugEntities.

import { state, enemyArtKey } from '../state.js';
import { playerHidden } from '../damage.js';
import { VIEW_W, VIEW_TOP, GROUND_Y, ITEM_HITBOX } from '../config.js';
import { CHAPTER, LEVEL } from '../chapter.js';
import { lightSources } from '../light.js';
import { ctx, debugLabels } from './canvas.js';
import { zoneIndexAt, sceneryAt } from './backdrop.js';

export function drawDebugOverlay() {
  ctx.save();
  ctx.lineWidth = 1;
  ctx.font = '7px monospace';
  ctx.textAlign = 'center';
  const entities = [
    ...state.obstacles.filter(item => item.active),
    ...state.hazards.filter(item => item.alive && !(item.kind === 'roller' && !item.active)),
    ...state.enemies.filter(item => item.alive),
    ...state.npcs.filter(item => item.fade > 0),
    ...state.puzzles.filter(item => item.fade > 0),
    ...(state.guide?.fade > 0 ? [state.guide] : []),
    ...state.projectiles,
    ...(CHAPTER.hooks?.debugEntities?.() || []),
    state.player
  ];
  entities.forEach(entity => {
    const x = Math.round(entity.x - state.cameraX);
    if (x + entity.w < -20 || x > VIEW_W + 20) return;
    const y = Math.round(entity.y);
    ctx.strokeStyle = entity === state.player ? '#00ff9c' : '#ff3b3b';
    ctx.strokeRect(x + .5, y + .5, Math.round(entity.w) - 1, Math.round(entity.h) - 1);
    const pivotX = Math.round(x + entity.w / 2);
    const pivotY = Math.round(y + entity.h);
    ctx.fillStyle = '#ffe600';
    ctx.fillRect(pivotX - 1, pivotY - 1, 3, 3);
    const label = debugLabels.get(entity);
    if (label) {
      const textW = Math.ceil(ctx.measureText(label).width) + 4;
      ctx.fillStyle = 'rgba(0, 0, 0, .6)';
      ctx.fillRect(Math.round(pivotX - textW / 2), y - 10, textW, 9);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(label, pivotX, y - 3);
    }
  });
  // Công tắc ẩn của bẫy rơi (LND-ENGINE E3): vạch cam trên mặt đất.
  ctx.fillStyle = '#ff9f1c';
  state.hazards.forEach(hazard => {
    if (hazard.kind !== 'snare' || hazard.snareState !== 'idle') return;
    const center = hazard.x + hazard.w / 2 - state.cameraX;
    ctx.fillRect(Math.round(center - hazard.triggerWidth / 2), Math.round(hazard.floorY) - 2, Math.round(hazard.triggerWidth), 2);
  });
  // Dải sình (TQP-ENGINE E1): nâu; vùng ẩn nấp (E7): xanh lá.
  ctx.strokeStyle = '#c8873a';
  state.mud.forEach(span => {
    ctx.strokeRect(Math.round(span.x - state.cameraX) + .5, GROUND_Y - 10.5, Math.round(span.w) - 1, 12);
  });
  ctx.strokeStyle = '#5fdc5f';
  state.covers.forEach(cover => {
    ctx.strokeRect(Math.round(cover.x - state.cameraX) + .5, GROUND_Y - 60.5, Math.round(cover.w) - 1, 60);
  });
  // NQ-ENGINE: vùng nấp gió (xanh lá nhạt), vùng gió (trắng), tầm xoáy (lam) + lõi
  // (đỏ), mốc cắm cọc (vàng), triều (chữ góc trái).
  ctx.strokeStyle = '#b8ffb0';
  state.shelters.forEach(zone => {
    ctx.strokeRect(Math.round(zone.x - state.cameraX) + .5, GROUND_Y - 50.5, Math.round(zone.w) - 1, 50);
  });
  state.hazards.forEach(hazard => {
    if (!hazard.alive) return;
    const spec = CHAPTER.sprites.hazards[hazard.sprite];
    const cx = Math.round(hazard.x + hazard.w / 2 - state.cameraX);
    if (hazard.kind === 'gust') {
      ctx.strokeStyle = hazard.gustState === 'active' ? '#ffffff' : '#9aa4b0';
      ctx.strokeRect(Math.round(hazard.x - state.cameraX) + .5, Math.round(hazard.y) + .5, Math.round(hazard.w) - 1, Math.round(hazard.h) - 1);
    } else if (hazard.kind === 'whirl') {
      ctx.strokeStyle = '#58a8ff';
      ctx.strokeRect(cx - spec.radius + .5, GROUND_Y - 4.5, spec.radius * 2 - 1, 10);
      ctx.strokeStyle = '#ff5050';
      ctx.strokeRect(cx - spec.core + .5, GROUND_Y - 2.5, spec.core * 2 - 1, 6);
    } else if (hazard.kind === 'boat') {
      const hole = state.holes.find(item => item.water && hazard.x + hazard.w / 2 >= item.x && hazard.x + hazard.w / 2 <= item.x + item.w);
      ctx.fillStyle = '#58a8ff';
      if (hole) ctx.fillRect(Math.round(hole.x - state.cameraX), GROUND_Y + 2, Math.round(hole.w), 2);
    }
  });
  ctx.strokeStyle = '#ffe600';
  state.stakeSpots.forEach(spot => {
    ctx.strokeRect(Math.round(spot.x - 28 - state.cameraX) + .5, Math.round(spot.footY) - 30.5, 56, 30);
  });
  if (state.tide) {
    ctx.fillStyle = '#ffffff';
    ctx.fillText(`triều ${state.tide.phase} ${state.tide.time.toFixed(1)}s lv ${state.tide.level.toFixed(2)}`, 8, VIEW_TOP + 100);
  }
  // Khói trôi (E2): vạch quãng trôi; cá sấu (E3): vạch tầm kích hoạt; gọi viện (E4): đồng hồ.
  state.hazards.forEach(hazard => {
    if (!hazard.alive) return;
    if (hazard.kind === 'drift') {
      const from = hazard.originX + hazard.w / 2 - state.cameraX;
      const to = from + Math.sign(hazard.speed || -1) * hazard.travel;
      ctx.fillStyle = '#9fd36b';
      ctx.fillRect(Math.round(Math.min(from, to)), Math.round(hazard.baseY) + 1, Math.round(Math.abs(to - from)), 1);
    }
    if (hazard.kind === 'lurker') {
      const center = hazard.x + hazard.w / 2 - state.cameraX;
      ctx.fillStyle = '#4fd1ff';
      ctx.fillRect(Math.round(center - hazard.triggerRange), GROUND_Y + 2, Math.round(hazard.triggerRange * 2), 1);
    }
    // Thú vồ (MHD-ENGINE E2): vạch tầm kích hoạt, chấm điểm rơi.
    if (hazard.kind === 'pounce') {
      const center = hazard.x + hazard.w / 2 - state.cameraX;
      ctx.fillStyle = '#ffb347';
      ctx.fillRect(Math.round(center - hazard.triggerRange), GROUND_Y + 2, Math.round(hazard.triggerRange * 2), 1);
      if (hazard.pounceState === 'leap') ctx.fillRect(Math.round(hazard.leapTo - state.cameraX) - 2, GROUND_Y - 3, 4, 4);
    }
    // Vật nằm lại (E3): giây còn lại.
    if (hazard.life !== undefined) {
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${hazard.life.toFixed(1)}s`, Math.round(hazard.x + hazard.w / 2 - state.cameraX), Math.round(hazard.y) - 4);
    }
    if (hazard.callHelp && !hazard.helpCalled) {
      const left = (hazard.callHelp.after - hazard.helpTimer).toFixed(1);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`viện ${left}s`, Math.round(hazard.x + hazard.w / 2 - state.cameraX), Math.round(hazard.y) - 14);
    }
  });
  // DBL-ENGINE: tầm nhìn lính (E3 — vàng trước mặt, cam sau lưng; đỏ khi đã phát
  // hiện), đoạn rượt đuổi (E5), khúc trôi thân cây (E4), thời gian thuần trâu (E2),
  // số lần đỡ của thrower thu phục được (E1).
  state.enemies.forEach(enemy => {
    if (!enemy.alive) return;
    const vision = CHAPTER.sprites.enemies[enemyArtKey(enemy)]?.rules?.vision;
    if (!vision) return;
    const cx = enemy.x + enemy.w / 2 - state.cameraX;
    const dir = enemy.facing || -1;
    const front = vision.front ?? CHAPTER.sprites.enemies[enemyArtKey(enemy)].rules.aggroRange;
    ctx.fillStyle = enemy.alerted ? '#ff5050' : '#ffe600';
    ctx.fillRect(Math.round(dir > 0 ? cx : cx - front), Math.round(enemy.y) - 2, Math.round(front), 1);
    ctx.fillStyle = '#ff9f1c';
    ctx.fillRect(Math.round(dir > 0 ? cx - (vision.back ?? 0) : cx), Math.round(enemy.y) - 2, Math.round(vision.back ?? 0), 1);
  });
  // LCU-ENGINE: quầng đèn (E2 — chỉ khi màn có vùng tối), trạng thái thích khách (E3).
  if (state.darkZones.length) {
    ctx.strokeStyle = '#ffd24a';
    lightSources().forEach(light => {
      ctx.beginPath();
      ctx.arc(Math.round(light.x - state.cameraX), Math.round(light.y), light.r, 0, Math.PI * 2);
      ctx.stroke();
    });
  }
  ctx.fillStyle = '#ffffff';
  state.enemies.forEach(enemy => {
    if (enemy.alive && enemy.blinkState) ctx.fillText(`${enemy.blinkState} ${Math.max(0, enemy.blinkTimer).toFixed(1)}s`, Math.round(enemy.x + enemy.w / 2 - state.cameraX), Math.round(enemy.y) - 22);
  });
  if (state.chase) {
    const spec = state.chase.spec;
    ctx.fillStyle = '#ff5fd2';
    ctx.fillRect(Math.round(spec.startX - state.cameraX), GROUND_Y - 80, 1, 80);
    ctx.fillRect(Math.round(spec.endX - state.cameraX), GROUND_Y - 80, 1, 80);
    if (state.chase.active || state.chase.done) {
      const w = spec.w ?? 24;
      const h = spec.h ?? 40;
      ctx.strokeStyle = '#ff5fd2';
      ctx.strokeRect(Math.round(state.chase.x - w / 2 - state.cameraX) + .5, Math.round(state.chase.footY - h) + .5, w - 1, h - 1);
    }
  }
  state.hazards.forEach(hazard => {
    if (!hazard.alive) return;
    const cx = Math.round(hazard.x + hazard.w / 2 - state.cameraX);
    const spec = CHAPTER.sprites.hazards[hazard.sprite];
    if (hazard.kind === 'log' && hazard.span) {
      ctx.fillStyle = '#c8873a';
      ctx.fillRect(Math.round(hazard.span.x0 - state.cameraX), GROUND_Y + 4, Math.round(hazard.span.x1 - hazard.span.x0), 1);
    }
    ctx.fillStyle = '#ffffff';
    if (spec?.tameable?.by === 'mount' && hazard.tameTime) {
      ctx.fillText(`thuần ${hazard.tameTime.toFixed(1)}/${spec.tameable.time}s${hazard.bucking ? ' HẤT' : ''}`, cx, Math.round(hazard.y) - 14);
    }
    if (spec?.convert) ctx.fillText(hazard.converted ? 'đã phục' : `đỡ ${hazard.blocked || 0}/${spec.convert.blocks}`, cx, Math.round(hazard.y) - 14);
  });
  const p = state.player;
  if (p.mudTime > 0 || playerHidden(p)) {
    ctx.fillStyle = '#ffffff';
    ctx.fillText(playerHidden(p) ? 'ẨN' : `sình ${p.mudTime.toFixed(1)}s`, Math.round(p.x + p.w / 2 - state.cameraX), Math.round(p.y) - 14);
  }
  // Đòn gồng, cưỡi (PH-ENGINE E1–E2): số giây; mồi nhử (E4): khung vàng.
  ctx.fillStyle = '#ffffff';
  if (p.chargeTime > 0) ctx.fillText(`gồng ${p.chargeTime.toFixed(1)}s`, Math.round(p.x + p.w / 2 - state.cameraX), Math.round(p.y) - 24);
  if (p.mounted) ctx.fillText(`cưỡi ${state.mount.time.toFixed(1)}s`, Math.round(p.x + p.w / 2 - state.cameraX), Math.round(p.y) - 24);
  ctx.strokeStyle = '#ffe600';
  state.decoys.filter(decoy => decoy.up).forEach(decoy => {
    ctx.strokeRect(Math.round(decoy.x - decoy.w / 2 - state.cameraX) + .5, Math.round(decoy.footY - decoy.h) + .5, decoy.w - 1, decoy.h - 1);
  });
  // Bục một chiều (E6–E7): xanh lơ; bục gắn hazard chưa xuất hiện thì bỏ.
  ctx.strokeStyle = '#3ce0e0';
  state.platforms.forEach(platform => {
    if (platform.attached && !(platform.attached.alive && platform.attached.active)) return;
    const x = Math.round(platform.x - state.cameraX);
    if (x + platform.w < -20 || x > VIEW_W + 20) return;
    ctx.strokeRect(x + .5, Math.round(platform.y) + .5, Math.round(platform.w) - 1, platform.h - 1);
  });
  ctx.strokeStyle = '#ff6fae';
  state.pickups.forEach(pickup => {
    ctx.strokeRect(Math.round(pickup.x - state.cameraX) + .5, Math.round(pickup.y) + .5, pickup.w - 1, pickup.h - 1);
  });
  state.items.filter(item => !item.collected && !item.hidden).forEach(item => {
    const x = Math.round(item.x - state.cameraX);
    ctx.strokeStyle = '#4fa3ff';
    ctx.strokeRect(x - ITEM_HITBOX.w / 2 + .5, Math.round(item.y) - ITEM_HITBOX.h / 2 + .5, ITEM_HITBOX.w - 1, ITEM_HITBOX.h - 1);
  });
  ctx.strokeStyle = 'rgba(255, 255, 255, .5)';
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y + .5);
  ctx.lineTo(VIEW_W, GROUND_Y + .5);
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.fillText(`x ${Math.round(state.player.x)}  cam ${Math.round(state.cameraX)}  GROUND_Y ${GROUND_Y}`, 4, VIEW_TOP + 10);
  const mid = sceneryAt('mid');
  const sky = sceneryAt('sky');
  ctx.fillText(`zone ${LEVEL.zones[zoneIndexAt(state.cameraX + VIEW_W / 2)].id}  mid ${mid.to ? `${mid.from}>${mid.to} ${mid.t.toFixed(2)}` : mid.from}  sky ${sky.to ? `>${sky.to} ${sky.t.toFixed(2)}` : sky.from}`, 4, VIEW_TOP + 19);
  ctx.restore();
}
