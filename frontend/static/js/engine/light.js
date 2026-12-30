// Nguồn sáng trong vùng tối (LCU-ENGINE E2) — chỉ logic, vẽ ở render/darkness.js.
// Nội dung màn khai báo `darkZones: [{ x, w, alpha?, edge? }]` và đèn đứng yên
// `lights: [{ x, y, r }]`; nguồn sáng đi theo vật: `light: { r, dy? }` trên
// CHAPTER.sprites.enemies[…] / hazards[…] (dy = độ cao so với chân).

import { state, enemyArtKey } from './state.js';
import { CHAPTER } from './chapter.js';

// Phần bán kính tính là "sáng" (mép quầng sáng đã tối dần).
const LIT_RATIO = .85;

const carriedLight = (body, spec) => ({ x: body.x + body.w / 2, y: body.y + body.h - (spec.dy ?? body.h * .6), r: spec.r });

// Đèn + quân/vật mang đèn. KHÔNG gồm quầng sáng quanh người chơi và vật phẩm. Lính
// cầm đuốc đã chịu phục vẫn sáng (đuốc rơi xuống đất).
export function lightSources() {
  const sources = [...state.lights];
  state.enemies.forEach(enemy => {
    const spec = CHAPTER.sprites.enemies[enemyArtKey(enemy)]?.light;
    if (spec && (enemy.alive || enemy.yielded) && enemy.exposed !== false) sources.push(carriedLight(enemy, spec));
  });
  state.hazards.forEach(hazard => {
    const spec = CHAPTER.sprites.hazards[hazard.sprite]?.light;
    if (spec && hazard.alive) sources.push(carriedLight(hazard, spec));
  });
  return sources;
}

export function inDarkZone(x) {
  return state.darkZones.some(zone => x >= zone.x && x <= zone.x + zone.w);
}

// Điểm (x, y) có sáng không: ngoài mọi vùng tối, hoặc trong quầng của một nguồn sáng.
export function litAt(x, y) {
  if (!inDarkZone(x)) return true;
  return lightSources().some(light => Math.hypot(light.x - x, light.y - y) <= light.r * LIT_RATIO);
}
