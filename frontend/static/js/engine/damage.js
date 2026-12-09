// Sát thương lên người chơi: trúng đòn, rơi hố, miễn thương. Mọi nguồn gây
// sát thương (vật cản, hazard, quân, đạn, boss của chương) đi qua đây.

import { state } from './state.js';
import { showMessage } from './ui.js';
import { groundYAt } from './geometry.js';
import { CHUNK_W, HURT_ANIMATION_TIME } from './config.js';
import { CHAPTER } from './chapter.js';
import { playSfx } from './audio.js';
import { endGame } from './end-game.js';

// Miễn sát thương từ lính, hazard và đạn: đang nhấp nháy sau khi trúng đòn,
// hoặc đang dash (dash bất tử tạm thời — quyết định team 25/09). Vật cản tĩnh
// (`obstacles`) KHÔNG dùng hàm này: dash vẫn chỉ xuyên được loại requiresDash.
// Ngay sau đòn bổ trúng (TQP-ENGINE E5) cũng miễn va chạm `plungeGrace` giây.
export function playerImmune(p) {
  return p.invulnerable > 0 || p.dashing || p.plungeGrace > 0 || p.mounted;
}

// Người chơi đang ẩn trong vùng ẩn nấp (TQP-ENGINE E7 — lau sậy): tâm thân
// trong 1 vùng `state.covers`, đứng đất, không đánh/lướt/bổ và hết thời gian lộ.
export function playerHidden(p = state.player) {
  if (!state.covers?.length || !p.grounded || p.dashing || p.plunging) return false;
  if (p.attackCooldown > 0 || p.revealTimer > 0) return false;
  const center = p.x + p.w / 2;
  return state.covers.some(cover => center >= cover.x && center <= cover.x + cover.w);
}

// `amount`: số máu mất (BT-ENGINE E3 — đòn nặng như búa lính đốn gỗ); thống kê
// `hitsTaken` vẫn chỉ +1 mỗi lần trúng đòn.
export function hurtPlayer(reason, amount = 1) {
  const p = state.player;
  // Đang cưỡi (PH-ENGINE E2): miễn mọi sát thương, kể cả vật cản tĩnh.
  if (p.invulnerable > 0 || p.mounted || state.won) return;
  // Kỹ năng chặn đòn của chương (BT-L3 E1 — Khiên mây tre) -> bỏ qua sát thương.
  if (state.skills && CHAPTER.skills.blockHurt?.(reason)) return;
  playSfx('hurt');
  state.health = Math.max(0, state.health - amount);
  state.stats.hitsTaken += 1;
  state.score = Math.max(0, state.score - 50);
  p.invulnerable = 1.25;
  p.hurtTimer = HURT_ANIMATION_TIME;
  p.dashing = false;
  p.dashTimer = 0;
  p.vy = -198;
  p.vx = -138 * p.facing;
  // Kỹ năng bị động của chương đếm thời gian kể từ lần trúng đòn gần nhất
  // (Trưng Trắc: Ý chí kiên cường).
  if (state.skills) CHAPTER.skills.onPlayerHurt?.();
  showMessage(reason);
  if (state.health <= 0) endGame(false);
}

// Choáng (BT-L3 E2): `time` giây không điều khiển được (player.js), không mất
// máu. Kỹ năng chặn đòn của chương chặn được. Trả về true nếu đã choáng.
export function stunPlayer(reason, time) {
  const p = state.player;
  if (state.won) return false;
  if (state.skills && CHAPTER.skills.blockHurt?.(reason)) return false;
  p.stun = Math.max(p.stun || 0, time);
  showMessage(reason);
  return true;
}

export function respawnAfterFall() {
  const p = state.player;
  playSfx('fall');
  state.health -= 1;
  state.stats.hitsTaken += 1;
  if (state.health <= 0) {
    endGame(false);
    return;
  }
  // Rơi xuống sông (hố `water` — LND-ENGINE E1): hiện lại ở chỗ đứng vững cuối
  // cùng (player.js rememberSafeSpot). Hào chông (PH-ENGINE E5) cũng vậy. Hố
  // thường: đầu chunk +72 như cũ. Đang cưỡi mà rơi thì xuống luôn.
  if (p.mounted) {
    p.mounted = false;
    state.mount = null;
  }
  const center = p.x + p.w / 2;
  const holeHere = state.holes.find(hole => center >= hole.x && center <= hole.x + hole.w);
  const river = holeHere?.water || holeHere?.spikes;
  if (river && p.safeSpot) {
    p.x = p.safeSpot.x;
    p.y = p.safeSpot.feetY - p.normalH;
  } else {
    const chunkStart = Math.floor(p.x / CHUNK_W) * CHUNK_W;
    p.x = Math.max(48, chunkStart + 72);
    p.y = groundYAt(p.x + p.w / 2) - p.normalH;
  }
  p.h = p.normalH;
  p.dashing = false;
  p.dashTimer = 0;
  p.vx = 0;
  p.pull = null;
  p.vy = 0;
  p.invulnerable = 1.5;
  showMessage((holeHere?.spikes && CHAPTER.text.spikeFell) || CHAPTER.text.fell);
}
