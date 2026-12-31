// Hố đất và bờ sông vẽ bằng bộ prop chung (TERRAIN-01, engine/shared-terrain.js).
// Đọc từ `CHAPTER.tiles`:
//   pit       { back, floor, left, right, rocks? }
//   riverBank { left, right, back? } — hai bờ sông; back = vách đất bờ xa, lộ ra giữa
//             GROUND_Y và mặt nước
// Prop mép có `edge_x` (cột trùng mép hố). Chỉ là hình vẽ, không đụng va chạm.

import { images } from '../assets.js';
import { terrainLevelAt, terrainFlats } from '../geometry.js';
import { VIEW_BOTTOM, GROUND_Y } from '../config.js';
import { CHAPTER, LEVEL } from '../chapter.js';
import { ctx, drawMapImage } from './canvas.js';

// Đá cạnh miệng hố cách mép trái (DESIGN_BASELINE).
const ROCKS_GAP = 12;

const propOf = id => (id ? images.maps.props?.[id] || null : null);

// Đủ ảnh cho loại hố này chưa (thiếu thì terrain.js vẽ như cũ).
export function dressOf(hole) {
  const { pit, riverBank } = CHAPTER.tiles || {};
  const set = hole.water ? riverBank : pit;
  return set && propOf(set.left) && propOf(set.right) ? set : null;
}

function drawWhole(prop, x, y) {
  drawMapImage(ctx, prop.image, 0, 0, prop.asset.w, prop.asset.h, Math.round(x), Math.round(y));
}

// Lát ngang trong lòng hố, bắt đầu từ mép trái.
function tileInside(prop, left, width, top) {
  if (!prop) return;
  const { w, h } = prop.asset;
  for (let x = 0; x < width; x += w) {
    drawMapImage(ctx, prop.image, 0, 0, Math.min(w, width - x), h, left + x, top);
  }
}

const inFlat = x => terrainFlats().some(span => x >= span.x && x < span.x + span.w);

// Hai mép đặt theo `edge_x`; bên nào không phải đất ngang GROUND_Y (bậc cao, hố khác,
// bãi triều) thì bỏ qua.
export function drawEdges(set, hole, left, width) {
  [[set.left, left, hole.x - 1], [set.right, left + width, hole.x + hole.w + 1]].forEach(([id, edge, groundX]) => {
    const prop = propOf(id);
    if (prop && terrainLevelAt(groundX) === 0 && !inFlat(groundX)) drawWhole(prop, edge - prop.asset.edge_x, GROUND_Y);
  });
}

export function drawPit(set, hole, left, width) {
  tileInside(propOf(set.back), left, width, GROUND_Y);
  const floor = propOf(set.floor);
  if (floor) tileInside(floor, left, width, VIEW_BOTTOM - floor.asset.h);
  drawEdges(set, hole, left, width);
  const rocks = propOf(set.rocks);
  if (rocks) drawWhole(rocks, left - ROCKS_GAP - rocks.asset.w, GROUND_Y - rocks.asset.h);
}

// Vách bờ xa: vẽ trước vật nổi, mặt nước vẽ sau sẽ che phần dưới. Vùng có nền là mặt
// sông (`zone.farWater` = màu nước ở chân ảnh nền) thì tô màu đó thay vách đất.
export function drawFarBank(hole, left, width) {
  const middle = hole.x + hole.w / 2;
  const farWater = LEVEL.zones.find(zone => middle >= zone.x0 && middle < zone.x1)?.farWater;
  if (farWater) {
    ctx.fillStyle = farWater;
    ctx.fillRect(left, GROUND_Y, width, VIEW_BOTTOM - GROUND_Y);
    return;
  }
  tileInside(propOf(dressOf(hole)?.back), left, width, GROUND_Y);
}
