// Đòn đánh trúng mục tiêu: quân địch (enemy) và hazard có máu. Dùng chung
// cho đòn chém của người chơi và đòn kỹ năng của chương (strike()).

import { state, enemyArtKey } from './state.js';
import { showMessage } from './ui.js';
import { setAnim } from './animation.js';
import { CHAPTER } from './chapter.js';
import { playSfx } from './audio.js';
import { groundYAt } from './geometry.js';
import { HEAL_PICKUP } from './config.js';

// Vùng mũi giáo của một thân người (người chơi, bóng kỹ năng): dải 48px ngay
// trước mặt theo `facing`.
export function spearBox(body, facing) {
  return {
    x: facing > 0 ? body.x + body.w : body.x - 48,
    y: body.y + 7,
    w: 48,
    h: Math.max(25, body.h - 10)
  };
}

// Một đòn trúng enemy (chém, đòn kỹ năng). KHÔNG xét hitTimer — đòn chém
// thường tự chặn khi hitTimer > 0; đòn phụ của kỹ năng thì không (để cộng thêm
// đòn trong cùng lúc). Bao cát (`harmless`) không cho điểm.
// Enemy có `kind` riêng của chương (CHAPTER.enemyKinds): `blockStrike` chặn
// đòn (vd. chiến xa còn khiên), `onStruck` thay phần xử lý trúng đòn/hết máu.
// `damage`: số hp mất (mặc định 1; > 1 khi chí mạng — BT-ENGINE E4).
export function strikeEnemy(enemy, damage = 1) {
  const kind = CHAPTER.enemyKinds?.[enemy.kind];
  if (kind?.blockStrike?.(enemy)) return;
  // Quân đang ẩn (LCU-ENGINE E3 — `blink`): không đòn nào trúng, kể cả đòn kỹ năng.
  if (enemy.exposed === false) return;
  const art = CHAPTER.sprites.enemies[enemyArtKey(enemy)];
  const yields = Boolean(art?.yields) && !kind?.onStruck;
  enemy.hp -= damage;
  enemy.hitTimer = .18;
  playSfx(enemy.hp > 0 ? 'hit' : yields && CHAPTER.audio?.sfx?.yield ? 'yield' : 'enemyDie');
  if (!enemy.harmless) state.score += enemy.boss ? 150 : 100;
  if (kind?.onStruck) {
    kind.onStruck(enemy, damage);
    return;
  }
  if (enemy.hp > 0) return;
  // Tắt va chạm ngay; animation death phát nốt rồi mới xoá (updateEnemies).
  // Art có `yields` (LCU-ENGINE E1) thì không chết: quỳ chịu phục, nằm lại màn.
  enemy.alive = false;
  enemy.action = null;
  enemy.dying = !yields;
  enemy.yielded = yields;
  setAnim(enemy, yields ? 'yield' : 'death');
  if (yields) CHAPTER.hooks?.onYield?.(enemy);
  if (enemy.harmless) return;
  // Vật phẩm `carrier` = id enemy (mini-boss rơi sách — TQP-L1).
  if (enemy.id) revealCarriedItems(enemy);
  dropHeal(enemy);
  dropCarry(enemy);
  state.score += enemy.boss ? 700 : 250;
  // Quân ra thành đợt đông (art không có defeatMessage) — không thông báo từng con.
  const message = enemy.boss ? CHAPTER.text.bossDefeated : art?.defeatMessage;
  if (message) showMessage(message);
}

// Vật xoay theo nhịp (LCU-ENGINE E4 — kind `spinner`) đang xoay thì gạt mọi đòn.
export function spinning(target) {
  return target.spinnerState === 'spin';
}

export function strikeHazard(hazard, damage = 1) {
  if (spinning(hazard)) {
    hazard.blockTimer = .2;
    return;
  }
  hazard.hp -= damage;
  hazard.hitTimer = .18;
  playSfx(hazard.hp > 0 ? 'hit' : 'enemyDie');
  state.score += hazard.hitScore ?? 100;
  if (hazard.hp <= 0) breakHazard(hazard);
}

// Đòn kỹ năng trúng 1 mục tiêu (enemy hoặc hazard).
export function strike(target, damage = 1) {
  if (state.enemies.includes(target)) strikeEnemy(target, damage);
  else strikeHazard(target, damage);
}

// Sát thương 1 đòn chém của người chơi lên `target` (BT-ENGINE E4): chương
// quyết qua `CHAPTER.skills.attackDamage(target)` -> số hoặc { damage, crit }
// (chỉ ở màn bật khe kỹ năng). Không có hook = 1, không chí mạng.
export function attackDamage(target) {
  const result = state.skills ? CHAPTER.skills.attackDamage?.(target) : null;
  if (typeof result === 'number') return { damage: result, crit: false };
  return { damage: result?.damage ?? 1, crit: Boolean(result?.crit) };
}

// Đòn chém của người chơi trúng `target`: tính sát thương (có thể chí mạng),
// trừ máu; chí mạng thì phát tiếng `crit` (nếu chương khai báo) và gọi
// `CHAPTER.hooks.onCrit(target)` để chương tự vẽ hiệu ứng/chữ.
// `multiplier` > 1 = đánh úp (TQP-ENGINE E7): nhân sát thương, gọi
// `CHAPTER.hooks.onAmbush(target)` để chương vẽ hiệu ứng.
export function playerStrike(target, strikeFn, multiplier = 1) {
  const { damage, crit } = attackDamage(target);
  strikeFn(target, damage * multiplier);
  if (multiplier > 1) CHAPTER.hooks?.onAmbush?.(target);
  if (!crit) return;
  if (CHAPTER.audio?.sfx?.crit) playSfx('crit');
  CHAPTER.hooks?.onCrit?.(target);
}

// Mục tiêu chỉ trúng đòn bổ từ trên (TQP-ENGINE E5 — lính giáo dài): cờ
// `plungeOnly` trên sprite enemy (CHAPTER.sprites.enemies[art]) hoặc hazard.
export function plungeOnly(target) {
  return Boolean(targetSprite(target)?.plungeOnly);
}

// Mục tiêu chỉ trúng đòn gồng (PH-ENGINE E1 — lính khiên, trâu, hổ): cờ `chargeOnly`.
export function chargeOnly(target) {
  return Boolean(targetSprite(target)?.chargeOnly);
}

// Bảng sprite của enemy (art) hoặc hazard.
function targetSprite(target) {
  return state.enemies.includes(target)
    ? CHAPTER.sprites.enemies[enemyArtKey(target)]
    : CHAPTER.sprites.hazards[target.sprite];
}

// Hazard hết máu: tắt va chạm/đạn/di chuyển NGAY, phát death (break) một lần.
// Loại `corpse` (vd. xe cống) đứng ở ô cuối và nằm lại map, vô hại; loại khác
// xoá khi animation phát xong (hazards.js). Thông báo: `breakMessage` của sprite
// hoặc CHAPTER.text.hazardDefeated; hazard `boss` phát thêm tiếng hạ boss.
export function breakHazard(hazard) {
  state.score += hazard.defeatScore ?? 250;
  hazard.alive = false;
  hazard.dying = true;
  hazard.harmful = false;
  hazard.speed = 0;
  hazard.projectile = null;
  hazard.action = null;
  setAnim(hazard, 'death');
  revealCarriedItems(hazard);
  dropHeal(hazard);
  dropCarry(hazard);
  freePeople(hazard);
  CHAPTER.hooks?.onHazardBroken?.(hazard);
  const spec = CHAPTER.sprites.hazards[hazard.sprite];
  if (hazard.boss && !spec?.corpse) playSfx('bossDefeat');
  showMessage(spec?.breakMessage ?? CHAPTER.text.hazardDefeated);
}

// Vật phẩm `carrier` = hazard này (LND-ENGINE E4a) hiện ra tại tâm hazard, cao
// `lift` như lúc đặt (x kẹp trong màn). Gọi khi hazard bị phá hoặc rời màn.
export function revealCarriedItems(hazard) {
  [...state.items, ...state.extras].forEach(item => {
    if (!item.hidden || item.carrier !== hazard.id) return;
    item.hidden = false;
    item.x = Math.max(24, Math.min(state.finishX - 24, hazard.x + hazard.w / 2));
    item.y = groundYAt(item.x) - item.lift;
  });
}

// Giải cứu (MHD-ENGINE E5): hazard có `frees` bị phá thì cộng state.rescued (kẹp
// CHAPTER.rescue.max), cộng điểm, thêm người chạy thoát (chỉ vẽ).
function freePeople(hazard) {
  const spec = CHAPTER.rescue;
  if (!spec || !hazard.frees) return;
  const freed = Math.min(hazard.frees, spec.max - state.rescued);
  if (freed <= 0) return;
  state.rescued += freed;
  state.score += freed * (spec.score ?? 0);
  const center = hazard.x + hazard.w / 2;
  const direction = center >= state.player.x + state.player.w / 2 ? 1 : -1;
  for (let i = 0; i < freed; i++) {
    state.runners.push({ x: center + i * 12, footY: groundYAt(center), direction, age: 0 });
  }
}

// Vật để nhặt rơi ra ở tâm (x, y) (MHD-ENGINE E1). Chương gọi thẳng được khi
// enemy có `onStruck` riêng; rơi tới đất như bình máu.
export function spawnCarry(kind, x, y) {
  const { w, h, life } = CHAPTER.carry[kind].pickup;
  state.pickups.push({ x: x - w / 2, y: y - h / 2, w, h, vy: 0, life, carry: kind });
}

// `CHAPTER.hooks.dropCarry(target)` trả loại vật rơi, không rơi thì null.
function dropCarry(target) {
  const kind = CHAPTER.hooks?.dropCarry?.(target);
  if (kind) spawnCarry(kind, target.x + target.w / 2, target.y + target.h / 2);
}

// Bình máu rơi khi hạ địch (LND-ENGINE E4b): chương quyết qua
// `CHAPTER.hooks.dropHeal(target)` (true = rơi 1 bình). Không có hook = không rơi.
function dropHeal(target) {
  if (!CHAPTER.hooks?.dropHeal?.(target)) return;
  state.pickups.push({
    x: target.x + target.w / 2 - HEAL_PICKUP.w / 2,
    y: target.y + target.h / 2 - HEAL_PICKUP.h / 2,
    w: HEAL_PICKUP.w, h: HEAL_PICKUP.h, vy: 0, life: HEAL_PICKUP.life
  });
}
