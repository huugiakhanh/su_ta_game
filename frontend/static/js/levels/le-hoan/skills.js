// Phần thưởng màn 2 thành kỹ năng ở màn 3 (LH-L3 §4, LH-00 §3.4), gắn vào khe kỹ năng
// của engine (CHAPTER.skills — engine lo phím K, ô HUD, nút cảm ứng, sở hữu):
//   Gia Tăng Chí Khí (bị động: đòn chém +1, cộng cả vào Liên hoàn đao),
//   Lương Thảo Dồi Dào (bị động: thiếu máu thì cứ 20 s hồi 1),
//   Đánh Đòn Tâm Lý (K: quân Tống đứng im 3 s).
// Không import boss.js (boss.js import file này): K hỏi `battle.freezable()` do boss.js
// gắn vào trận, boss.js đọc `frozen()` mỗi frame.

import { state } from '../../engine/state.js';
import { playSfx } from '../../engine/audio.js';
import { showMessage } from '../../engine/ui.js';
import { SKILLS, BOSS, BOSS_TEXT } from './config.js';

const CHI_KHI = SKILLS.BUFF_LH_CHI_KHI;
const LUONG_THAO = SKILLS.BUFF_LH_LUONG_THAO;
const TAM_LY = SKILLS.SK_LH_TAM_LY;

const owns = id => Boolean(state.skills?.owned.has(id));

function createState() {
  return { luongThao: { time: 0 }, tamLy: { cooldown: 0, left: 0 } };
}

// Quân Tống đang đứng im vì kỹ năng K.
export const frozen = () => (state.skills?.tamLy.left ?? 0) > 0;

// `freezable()`: 'none' = chưa có quân Tống (nhắc, không tốn hồi chiêu); 'stunned' = Bảo
// đang ngã ngựa (không cộng thêm choáng, không tốn hồi chiêu); 'ready' = dùng được.
function castTamLy(skill) {
  const target = state.battle?.freezable?.() ?? 'none';
  if (target === 'none') showMessage(BOSS_TEXT.noEnemy, 2000);
  if (target !== 'ready') return;
  Object.assign(skill, { cooldown: TAM_LY.cooldown, left: TAM_LY.freeze });
  playSfx('stun');
}

function updateLuongThao(dt) {
  const skill = state.skills.luongThao;
  if (!owns('BUFF_LH_LUONG_THAO') || state.health >= state.maxHealth) {
    skill.time = 0;
    return;
  }
  skill.time += dt;
  if (skill.time < LUONG_THAO.interval) return;
  skill.time = 0;
  state.health = Math.min(state.maxHealth, state.health + 1);
  playSfx('heal');
}

// Mỗi frame (engine gọi khi màn có khe kỹ năng). K không dùng được khi choáng.
function update(dt, triggered) {
  const { tamLy } = state.skills;
  const waiting = tamLy.cooldown > 0;
  tamLy.cooldown = Math.max(0, tamLy.cooldown - dt);
  tamLy.left = Math.max(0, tamLy.left - dt);
  if (waiting && tamLy.cooldown <= 0) playSfx('skillReady');
  if (triggered.has('SK_LH_TAM_LY') && tamLy.cooldown <= 0 && !(state.player.stun > 0)) castTamLy(tamLy);
  updateLuongThao(dt);
}

// Tắt kỹ năng đang chạy (chuyển trận địa, cutscene kết chương).
export function stopSkills() {
  if (state.skills) state.skills.tamLy.left = 0;
}

const defs = {
  SK_LH_TAM_LY: {
    slot: TAM_LY.slot, portrait: TAM_LY.icon,
    timer: ({ tamLy }) => (tamLy.left > 0
      ? { left: tamLy.left, total: TAM_LY.freeze, active: true }
      : { left: tamLy.cooldown, total: TAM_LY.cooldown, active: false })
  },
  BUFF_LH_CHI_KHI: { slot: CHI_KHI.slot, portrait: CHI_KHI.icon, timer: () => ({ left: 0, total: 1, active: false }) },
  BUFF_LH_LUONG_THAO: {
    slot: LUONG_THAO.slot, portrait: LUONG_THAO.icon,
    timer: ({ luongThao }) => ({
      left: luongThao.time > 0 ? LUONG_THAO.interval - luongThao.time : 0, total: LUONG_THAO.interval, active: false
    })
  }
};

// Nhát thứ k liên tiếp lúc Bảo choáng (Liên hoàn đao): 1, 1, 2, 2, 3, 3…
const comboDamage = k => Math.min(1 + Math.floor((k - 1) / 2), BOSS.comboMax);

function attackDamage(target) {
  const base = target.kind === 'bao' && target.mode === 'stunned' ? comboDamage(state.battle.combo + 1) : 1;
  return base + (owns('BUFF_LH_CHI_KHI') ? CHI_KHI.damage : 0);
}

export const LH_SKILLS = { defs, createState, update, attackDamage };
