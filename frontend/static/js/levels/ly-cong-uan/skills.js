// Phần thưởng màn 2 thành kỹ năng ở màn 3 (LCU-L3 §5), gắn vào khe kỹ năng của engine
// (CHAPTER.skills — engine lo phím K, ô HUD, nút cảm ứng, sở hữu):
//   Chân Mệnh Thiên Tử (bị động: sét, sóng, xoáy nước không làm mất máu),
//   Lòng Dân (bị động: cướp chịu phục dễ rơi bình máu hơn),
//   Rồng Cuộn (K: GĐ 1 chạy nhanh gấp đôi; GĐ 2 cưỡi rồng bay ngang đầu thủy quái).
// Không import boss.js (boss.js import file này).

import { state } from '../../engine/state.js';
import { playSfx } from '../../engine/audio.js';
import { GROUND_Y } from '../../engine/config.js';
import { SKILLS } from './config.js';

const RONG = SKILLS.SK_LCU_RONG_CUON;

export const owns = id => Boolean(state.skills?.owned.has(id));
export const blessed = () => owns('BUFF_LCU_CHAN_MENH');

const freshRong = () => ({ cooldown: 0, run: 0, ride: null });

function createState() {
  return { rong: freshRong() };
}

// Cú bay đang diễn { phase: 'up' | 'fly' | 'down', time, y, left } (y = chân người chơi) hoặc null.
export const riding = () => state.skills?.rong.ride ?? null;

// Rồng Cuộn dùng được ngay lúc này? (câu nhắc khi thủy quái ngẩng cao)
export const canRide = () => owns('SK_LCU_RONG_CUON') && !riding() && state.skills.rong.cooldown <= 0;

function castRong(rong) {
  const p = state.player;
  rong.cooldown = RONG.cooldown;
  if (state.battle?.phase === 2) rong.ride = { phase: 'up', time: 0, left: RONG.time, y: p.y + p.h };
  else rong.run = RONG.time;
  playSfx('skillReady');
}

function updateRide(rong, dt) {
  const ride = rong.ride;
  if (!ride) return;
  const p = state.player;
  ride.time += dt;
  if (ride.phase === 'up') {
    ride.y = Math.max(RONG.flyY, ride.y - RONG.riseSpeed * dt);
    if (ride.y <= RONG.flyY) ride.phase = 'fly';
  }
  if (ride.phase !== 'down') {
    ride.left -= dt;
    if (ride.left <= 0) ride.phase = 'down';
  } else ride.y = Math.min(GROUND_Y, ride.y + RONG.landSpeed * dt);
  p.y = ride.y - p.h;
  p.vy = 0;
  // Đứng trên lưng rồng: dùng animation đứng/chạy thay cho dáng nhảy.
  p.grounded = true;
  if (ride.phase === 'down' && ride.y >= GROUND_Y) rong.ride = null;
}

// Mỗi frame (engine gọi sau vật lý người chơi). K không dùng được khi choáng.
function update(dt, triggered) {
  const { rong } = state.skills;
  const waiting = rong.cooldown > 0;
  rong.cooldown = Math.max(0, rong.cooldown - dt);
  rong.run = Math.max(0, rong.run - dt);
  if (waiting && rong.cooldown <= 0) playSfx('skillReady');
  if (triggered.has('SK_LCU_RONG_CUON') && rong.cooldown <= 0 && !rong.ride && !(state.player.stun > 0)) castRong(rong);
  updateRide(rong, dt);
}

// Sang GĐ 2 (dùng được ngay) và vào cảnh cuối (thôi bay).
export function resetSkills() {
  if (state.skills) state.skills.rong = freshRong();
}

const passive = () => ({ left: 0, total: 1, active: false });
const defs = {
  SK_LCU_RONG_CUON: {
    slot: 'skill1', portrait: 'ICON_SK_LCU_RONG_CUON',
    timer: ({ rong }) => {
      const active = rong.ride ? Math.max(0, rong.ride.left) : rong.run;
      return active > 0
        ? { left: active, total: RONG.time, active: true }
        : { left: rong.cooldown, total: RONG.cooldown, active: false };
    }
  },
  BUFF_LCU_CHAN_MENH: { slot: null, portrait: 'ICON_BUFF_LCU_CHAN_MENH', timer: passive },
  BUFF_LCU_LONG_DAN: { slot: null, portrait: 'ICON_BUFF_LCU_LONG_DAN', timer: passive }
};

export const LCU_SKILLS = {
  defs, createState, update,
  moveFactor: () => (state.skills.rong.run > 0 ? RONG.speed : 1)
};

// Cướp sông chịu phục rơi bình máu (CHAPTER.hooks.dropHeal).
export function dropHeal(target) {
  if (target.art !== 'pirate') return false;
  const { chance, base } = SKILLS.BUFF_LCU_LONG_DAN;
  return Math.random() < (owns('BUFF_LCU_LONG_DAN') ? chance : base);
}
