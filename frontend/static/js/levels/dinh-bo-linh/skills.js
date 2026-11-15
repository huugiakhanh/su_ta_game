// Phần thưởng màn 2 thành kỹ năng ở màn 3 (DBL-L3 §3, DBL-00 §3.4), gắn vào khe kỹ
// năng của engine (CHAPTER.skills). Engine lo phím K/L, ô HUD, nút cảm ứng, sở hữu;
// ở đây lo hồi chiêu và hiệu ứng:
//   Binh Lực Bố Hải (bị động: +1 máu tối đa — bonusHealth; đòn chém 2 — attackDamage),
//   Thần Tướng Đằng Châu (K: 2 viện binh dựng khiên hai bên người chơi),
//   Kỵ Binh Cờ Lau (L: chạy ×1,4 + né 50% đòn trong 4 s).
// Không import boss.js (boss.js import file này): boss.js hỏi `shieldBoxes()` mỗi
// frame để lính khựng, tên bị chặn, ngựa vấp.

import { state } from '../../engine/state.js';
import { playSfx } from '../../engine/audio.js';
import { GROUND_Y } from '../../engine/config.js';
import { getAnimMeta, animLength } from '../../engine/animation.js';
import { SKILLS } from './config.js';

const BO_HAI = SKILLS.BUFF_DBL_BO_HAI;
const DANG_CHAU = SKILLS.SK_DBL_DANG_CHAU;
const CO_LAU = SKILLS.SK_DBL_CO_LAU;

const owns = id => Boolean(state.skills?.owned.has(id));
const centerOf = body => body.x + body.w / 2;

function animSeconds(id, name) {
  const meta = getAnimMeta(id, name);
  return meta ? animLength(meta) : 0;
}

function createState() {
  return {
    dangChau: { cooldown: 0, time: 0, active: false, guards: [] },
    coLau: { cooldown: 0, left: 0, time: 0 }
  };
}

// Viện binh: 2 người dựng khiên cách tâm người chơi `offset` px, quay ra ngoài
// (bên trái lật ảnh). Pha: raise -> hold -> leave theo thời gian kỹ năng.
function castDangChau() {
  const skill = state.skills.dangChau;
  const center = centerOf(state.player);
  Object.assign(skill, {
    cooldown: DANG_CHAU.cooldown, time: 0, active: true,
    guards: [-1, 1].map(side => ({ x: center + side * DANG_CHAU.offset, facing: side, blockTime: 0 }))
  });
  playSfx('guardsRaise');
}

function castCoLau() {
  Object.assign(state.skills.coLau, { cooldown: CO_LAU.cooldown, left: CO_LAU.duration, time: 0 });
  playSfx('coLau');
}

// Pha hiện tại của viện binh (render-extras.js vẽ theo đây).
export function guardPhase(skill) {
  const raise = animSeconds(DANG_CHAU.fx, 'raise');
  const leave = animSeconds(DANG_CHAU.fx, 'leave');
  if (skill.time < raise) return { name: 'raise', time: skill.time };
  if (skill.time < DANG_CHAU.duration - leave) return { name: 'hold', time: skill.time - raise };
  return { name: 'leave', time: skill.time - (DANG_CHAU.duration - leave) };
}

// Hộp khiên viện binh đang dựng (không tính lúc hạ khiên): trước mặt mỗi người `front` px.
export function shieldBoxes() {
  const skill = state.skills?.dangChau;
  if (!skill?.active || guardPhase(skill).name === 'leave') return [];
  const { w, h, front } = DANG_CHAU.shield;
  return skill.guards.map(guard => ({
    x: guard.x + guard.facing * front - w / 2, y: GROUND_Y - h, w, h, guard
  }));
}

// Khiên vừa chặn (lính / tên / ngựa): viện binh phát `block`.
export function markShieldBlock(box) {
  if (box?.guard) box.guard.blockTime = animSeconds(DANG_CHAU.fx, 'block');
}

// Mỗi frame (engine gọi khi màn có khe kỹ năng). Không dùng được khi choáng/cutscene.
function update(dt, triggered) {
  const { dangChau, coLau } = state.skills;
  const ready = !(state.player.stun > 0) && !state.cutscene;
  const dangWaiting = dangChau.cooldown > 0;
  const coLauWaiting = coLau.cooldown > 0;
  if (ready && triggered.has('SK_DBL_DANG_CHAU') && dangChau.cooldown <= 0) castDangChau();
  if (ready && triggered.has('SK_DBL_CO_LAU') && coLau.cooldown <= 0) castCoLau();
  dangChau.cooldown = Math.max(0, dangChau.cooldown - dt);
  coLau.cooldown = Math.max(0, coLau.cooldown - dt);
  if (dangChau.active) {
    dangChau.time += dt;
    dangChau.guards.forEach(guard => { guard.blockTime = Math.max(0, guard.blockTime - dt); });
    if (dangChau.time >= DANG_CHAU.duration) Object.assign(dangChau, { active: false, guards: [] });
  }
  coLau.left = Math.max(0, coLau.left - dt);
  coLau.time += dt;
  if (dangWaiting && dangChau.cooldown <= 0 && owns('SK_DBL_DANG_CHAU')) playSfx('skillReady');
  if (coLauWaiting && coLau.cooldown <= 0 && owns('SK_DBL_CO_LAU')) playSfx('skillReady');
}

// Tắt mọi kỹ năng đang chạy (cutscene kết chương).
export function stopSkills() {
  if (!state.skills) return;
  Object.assign(state.skills.dangChau, { active: false, guards: [] });
  state.skills.coLau.left = 0;
}

const defs = {
  BUFF_DBL_BO_HAI: { slot: BO_HAI.slot, portrait: BO_HAI.icon, timer: () => ({ left: 0, total: 1, active: false }) },
  SK_DBL_DANG_CHAU: {
    slot: DANG_CHAU.slot, portrait: DANG_CHAU.icon,
    timer: ({ dangChau }) => (dangChau.active
      ? { left: DANG_CHAU.duration - dangChau.time, total: DANG_CHAU.duration, active: true }
      : { left: dangChau.cooldown, total: DANG_CHAU.cooldown, active: false })
  },
  SK_DBL_CO_LAU: {
    slot: CO_LAU.slot, portrait: CO_LAU.icon,
    timer: ({ coLau }) => (coLau.left > 0
      ? { left: coLau.left, total: CO_LAU.duration, active: true }
      : { left: coLau.cooldown, total: CO_LAU.cooldown, active: false })
  }
};

// Binh Lực Bố Hải: +1 máu tối đa, đòn chém 2.
const bonusHealth = owned => (owned.has('BUFF_DBL_BO_HAI') ? BO_HAI.health : 0);
const attackDamage = () => (owns('BUFF_DBL_BO_HAI') ? BO_HAI.damage : 1);

// Kỵ Binh Cờ Lau: chạy ×1,4 (engine player.js moveFactor) + né `dodge` phần đòn.
const moveFactor = () => ((state.skills?.coLau.left ?? 0) > 0 ? CO_LAU.factor : 1);
const blockHurt = () => (state.skills?.coLau.left ?? 0) > 0 && Math.random() < CO_LAU.dodge;

export const DBL_SKILLS = { defs, createState, update, moveFactor, blockHurt, bonusHealth, attackDamage };
