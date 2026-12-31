// Lớp phủ đêm tối (LCU-ENGINE E2): tô tối theo `state.darkZones` rồi khoét sáng
// quanh người chơi, đèn, quân cầm đuốc (light.js) và vật phẩm/bia/NPC. Vẽ trên canvas
// phụ cỡ LOGIC (không nhân backingScale) rồi phóng lên 1 lần — nhẹ trên điện thoại.
// Màn không có vùng tối trong khung nhìn thì không làm gì.

import { state } from '../state.js';
import { VIEW_W, VIEW_H, VIEW_TOP } from '../config.js';
import { CHAPTER } from '../chapter.js';
import { lightSources } from '../light.js';
import { ctx } from './canvas.js';

// DESIGN_BASELINE — chương ghi đè từng số qua CHAPTER.darkness.
const DARKNESS = { alpha: .7, edge: 64, color: '8, 10, 30', playerRadius: 110, itemRadius: 40 };

let layer = null;
function layerContext() {
  layer ||= document.createElement('canvas');
  if (layer.width !== VIEW_W || layer.height !== VIEW_H) {
    layer.width = VIEW_W;
    layer.height = VIEW_H;
  }
  const target = layer.getContext('2d');
  // Vẽ theo toạ độ thế giới, cùng độ dời với canvas chính.
  target.setTransform(1, 0, 0, 1, 0, -VIEW_TOP);
  target.globalCompositeOperation = 'source-over';
  target.clearRect(0, VIEW_TOP, VIEW_W, VIEW_H);
  return target;
}

// 1 vùng tối: đậm ở giữa, nhạt dần trong `edge` px ở hai mép.
function fillZone(target, zone, spec) {
  const x0 = zone.x - state.cameraX;
  const edge = Math.min(zone.edge ?? spec.edge, zone.w / 2);
  const alpha = zone.alpha ?? spec.alpha;
  const shade = target.createLinearGradient(x0, 0, x0 + zone.w, 0);
  const t = edge / zone.w;
  shade.addColorStop(0, `rgba(${spec.color}, 0)`);
  shade.addColorStop(t, `rgba(${spec.color}, ${alpha})`);
  shade.addColorStop(1 - t, `rgba(${spec.color}, ${alpha})`);
  shade.addColorStop(1, `rgba(${spec.color}, 0)`);
  target.fillStyle = shade;
  target.fillRect(x0, VIEW_TOP, zone.w, VIEW_H);
}

function cutLight(target, light) {
  const x = light.x - state.cameraX;
  if (x + light.r < 0 || x - light.r > VIEW_W) return;
  const hole = target.createRadialGradient(x, light.y, 0, x, light.y, light.r);
  hole.addColorStop(0, 'rgba(0, 0, 0, 1)');
  hole.addColorStop(.55, 'rgba(0, 0, 0, .95)');
  hole.addColorStop(1, 'rgba(0, 0, 0, 0)');
  target.fillStyle = hole;
  target.fillRect(x - light.r, light.y - light.r, light.r * 2, light.r * 2);
}

// Vật phẩm, bia câu hỏi, NPC tự sáng nhẹ để không bị bỏ sót.
function glowPoints(r) {
  return [
    ...[...state.items, ...state.extras].filter(item => !item.collected && !item.hidden).map(item => ({ x: item.x, y: item.y, r })),
    ...state.quizzes.filter(quiz => !quiz.done).map(quiz => ({ x: quiz.x, y: quiz.footY - 24, r })),
    ...state.pickups.map(pickup => ({ x: pickup.x + pickup.w / 2, y: pickup.y + pickup.h / 2, r })),
    ...[...state.npcs, ...state.puzzles, state.guide].filter(npc => npc?.fade > 0)
      .map(npc => ({ x: npc.centerX, y: npc.y + npc.h / 2, r }))
  ];
}

export function drawDarkness() {
  const zones = state.darkZones.filter(zone => zone.x < state.cameraX + VIEW_W && zone.x + zone.w > state.cameraX);
  if (!zones.length) return;
  const spec = { ...DARKNESS, ...CHAPTER.darkness };
  const target = layerContext();
  zones.forEach(zone => fillZone(target, zone, spec));
  target.globalCompositeOperation = 'destination-out';
  const p = state.player;
  cutLight(target, { x: p.x + p.w / 2, y: p.y + p.h / 2, r: spec.playerRadius });
  lightSources().forEach(light => cutLight(target, light));
  glowPoints(spec.itemRadius).forEach(light => cutLight(target, light));
  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(layer, 0, VIEW_TOP, VIEW_W, VIEW_H);
  ctx.restore();
}
