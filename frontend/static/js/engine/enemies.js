// Quân địch (state.enemies): hành vi chung + animation + xoá sau khi phát xong
// death, và hàng đợi sinh quân theo đợt. Hai hành vi chung (`behavior` trong
// CHAPTER.sprites.enemies[art]), thông số ở `rules` của sprite đó:
//   guard  — lính canh: đi tuần, người chơi vào tầm thì tiến tới, đâm.
//   rusher — quân cảm tử: chạy về phía người chơi, chạm tường quay đầu, đâm rồi nghỉ.
//   blink  — thích khách ẩn/hiện (LCU-ENGINE E3): báo trước, hiện sau lưng, đánh, ẩn.
// Art có `yields` (LCU-ENGINE E1): hết máu thì chịu phục (`yielded`), nằm lại màn.
// Enemy có `kind` riêng của chương (boss...) do CHAPTER.enemyKinds[kind].update lo.

import { state, enemyArtKey } from './state.js';
import { aabb, flatSpan, groundYAt } from './geometry.js';
import { setAnim, tickAnim, getAnimMeta, hitTime, animLength } from './animation.js';
import { CHAPTER, LEVEL } from './chapter.js';
import { playSfx } from './audio.js';
import { hurtPlayer, playerImmune, playerHidden } from './damage.js';
import { showMessage } from './ui.js';
import { litAt } from './light.js';

// Mũi kích/giáo của lính: dải rộng `reach` ngay trước mặt, cao boxH từ
// boxY tính từ đỉnh hitbox.
function meleeBox(enemy, rules) {
  return {
    x: enemy.facing > 0 ? enemy.x + enemy.w : enemy.x - rules.attackReach,
    y: enemy.y + rules.attackBoxY,
    w: rules.attackReach,
    h: rules.attackBoxH
  };
}

// Cú đâm đang diễn: gây sát thương khi animation ở đúng ô hit_frame (chỉ trong
// ô đó, 1 lần/cú); hết animation thì `onEnd` (bắt đầu nghỉ). Bị chém trúng
// giữa chừng thì cú đâm bị huỷ.
function advanceMeleeAttack(enemy, dt, art, onEnd) {
  const meta = getAnimMeta(art.id, art.anims.attack);
  const action = enemy.action;
  if (!meta || enemy.hitTimer > 0) {
    enemy.action = null;
    onEnd();
    return;
  }
  action.time += dt;
  const start = hitTime(meta);
  const p = state.player;
  if (!action.hit && action.time >= start && action.time < start + 1 / meta.fps
    && !playerImmune(p) && aabb(p, meleeBox(enemy, art.rules))) {
    action.hit = true;
    hurtPlayer(art.attackMessage, art.rules?.damage ?? 1);
  }
  if (action.time >= animLength(meta)) {
    enemy.action = null;
    onEnd();
  }
}

// Lính canh: đi tuần trong [patrolMin, patrolMax]; người chơi trong aggroRange
// -> quay về phía người chơi và đuổi tới tầm kích thì đứng lại đâm. Khi đuổi
// được ra khỏi đoạn tuần tra, chỉ dừng ở mép đoạn đất phẳng đang đứng (hố, bậc,
// nước) hoặc mép màn; mất dấu thì đi về đoạn tuần tra. Không bị đẩy lùi khi trúng đòn.
// Lính có thấy người chơi không. Tầm nhìn một phía (DBL-ENGINE E3 — `rules.vision =
// { front, back }`): trước mặt trong `front`, sau lưng chỉ trong `back` (nghe sát
// lưng); đã phát hiện thì giữ tới khi ra ngoài `front` (cả hai phía). Không khai báo
// thì như cũ: `aggroRange` cả hai phía.
function seesPlayer(enemy, rules, toPlayer) {
  const distance = Math.abs(toPlayer);
  const vision = rules.vision;
  if (!vision) return distance <= (enemy.aggroRange ?? rules.aggroRange);
  const front = vision.front ?? enemy.aggroRange ?? rules.aggroRange;
  if (enemy.alerted) return distance <= front;
  const ahead = Math.sign(toPlayer) === (enemy.facing || -1);
  return distance <= (ahead ? front : vision.back ?? 0);
}

// Lính gọi viện (LH-L2 E1 — art `callHelp { after, message? }`): thấy người chơi
// (`alerted`) LIÊN TỤC `after` giây thì đứng lại phát strip `signal` hết 1 lượt
// (không đánh, không đi), tiếng báo động + `message`, gọi
// `CHAPTER.hooks.onCallHelp(enemy)` — chương sinh lính viện + hình tín hiệu. 1 lần.
// Trả true khi đang phát tín hiệu (bỏ qua hành vi thường frame này).
function updateEnemyCallHelp(enemy, dt, art) {
  const help = art.callHelp;
  if (!help) return false;
  if (enemy.signal) {
    enemy.walking = false;
    enemy.signal.time += dt;
    const meta = getAnimMeta(art.id, art.anims.signal);
    if (!meta || enemy.signal.time >= animLength(meta)) enemy.signal = null;
    return true;
  }
  if (enemy.helpCalled) return false;
  enemy.helpTimer = enemy.alerted ? (enemy.helpTimer || 0) + dt : 0;
  if (enemy.helpTimer < help.after) return false;
  enemy.helpCalled = true;
  enemy.action = null;
  enemy.walking = false;
  enemy.signal = { time: 0 };
  playSfx('alarm');
  if (help.message) showMessage(help.message, 2600);
  CHAPTER.hooks?.onCallHelp?.(enemy);
  return true;
}

function updateGuard(enemy, dt, art) {
  const rules = art.rules;
  enemy.attackCooldown = Math.max(0, enemy.attackCooldown - dt);
  if (updateEnemyCallHelp(enemy, dt, art)) return;
  if (enemy.action) {
    enemy.walking = false;
    advanceMeleeAttack(enemy, dt, art, () => { enemy.attackCooldown = rules.attackCooldown; });
    return;
  }
  const p = state.player;
  const center = enemy.x + enemy.w / 2;
  const toPlayer = p.x + p.w / 2 - center;
  let direction;
  let canWalk;
  // aggroRange riêng của từng lính (vd. lính đấu trường = cả đấu trường), mặc định rules.
  // Người chơi đang ẩn trong lau sậy (TQP-ENGINE E7) thì không phát hiện —
  // `alerted` dùng cho đánh úp (player.js ambushMultiplier).
  enemy.alerted = seesPlayer(enemy, rules, toPlayer) && !playerHidden(p);
  if (enemy.alerted) {
    // Quay mặt chậm (DBL-ENGINE E6 — `rules.turnDelay`): người chơi vừa sang bên kia
    // thì đứng chờ `turnDelay` giây mới quay, không đâm ra sau lưng.
    const want = Math.sign(toPlayer) || -1;
    if (rules.turnDelay && enemy.facing && want !== enemy.facing) {
      enemy.turnTimer = (enemy.turnTimer || 0) + dt;
      enemy.walking = false;
      if (enemy.turnTimer < rules.turnDelay) return;
    }
    enemy.turnTimer = 0;
    enemy.facing = want;
    const gap = Math.abs(toPlayer) - (p.w + enemy.w) / 2;
    if (gap <= rules.attackReach - 4) {
      enemy.walking = false;
      if (enemy.attackCooldown <= 0 && enemy.hitTimer <= 0) enemy.action = { time: 0, hit: false };
      return;
    }
    direction = enemy.facing;
    // Đuổi được hết đoạn đất phẳng đang đứng (tính lúc chạy vì địa hình có thể
    // đổi giữa trận), không rơi hố / xuyên bậc / ra khỏi màn.
    const [flatMin, flatMax] = flatSpan(center);
    const halfW = enemy.w / 2;
    const nextCenter = center + direction * rules.speed * dt;
    canWalk = nextCenter >= Math.max(flatMin, 0) + halfW
      && nextCenter <= Math.min(flatMax, LEVEL.worldWidth) - halfW;
  } else {
    // Bước kế tiếp sẽ ra khỏi đoạn tuần tra -> quay đầu (lính vừa đuổi ra ngoài
    // đoạn cũng nhờ đó quay về).
    direction = enemy.facing;
    const step = direction * rules.speed * dt;
    if (center + step < enemy.patrolMin) direction = 1;
    else if (center + step > enemy.patrolMax) direction = -1;
    enemy.facing = direction;
    const nextCenter = center + direction * rules.speed * dt;
    canWalk = (nextCenter >= enemy.patrolMin && nextCenter <= enemy.patrolMax)
      || (center < enemy.patrolMin && direction > 0)
      || (center > enemy.patrolMax && direction < 0);
  }
  enemy.walking = canWalk;
  if (enemy.walking) enemy.x += direction * rules.speed * dt;
}

// Quân cảm tử (TT-BOSS-01 §3.3): chạy theo `direction` (chọn về phía người
// chơi lúc xuất hiện và sau mỗi lần nghỉ), chạm tường màn thì quay đầu; người
// chơi ở phía trước trong attackRange -> đâm (sát thương ở ô hit_frame), rồi
// nghỉ `rest` giây. Không bị đẩy lùi.
function updateRusher(enemy, dt, art) {
  const rules = art.rules;
  const p = state.player;
  const toPlayer = p.x + p.w / 2 - (enemy.x + enemy.w / 2);
  if (enemy.action) {
    enemy.walking = false;
    advanceMeleeAttack(enemy, dt, art, () => { enemy.rest = rules.rest; });
    return;
  }
  if (enemy.rest > 0) {
    enemy.walking = false;
    enemy.rest -= dt;
    if (enemy.rest <= 0) enemy.direction = Math.sign(toPlayer) || enemy.direction;
    enemy.facing = enemy.direction;
    return;
  }
  const gap = Math.abs(toPlayer) - (p.w + enemy.w) / 2;
  if (Math.sign(toPlayer) === enemy.direction && gap <= rules.attackRange) {
    enemy.walking = false;
    enemy.facing = enemy.direction;
    enemy.action = { time: 0, hit: false };
    return;
  }
  enemy.walking = true;
  enemy.x += enemy.direction * rules.speed * dt;
  if (enemy.x <= 0) {
    enemy.x = 0;
    enemy.direction = 1;
  } else if (enemy.x + enemy.w >= LEVEL.worldWidth) {
    enemy.x = LEVEL.worldWidth - enemy.w;
    enemy.direction = -1;
  }
  enemy.facing = enemy.direction;
}

// Chỗ thích khách hiện ra: sau lưng người chơi `appearGap` px (tâm–tâm), không đủ đất
// thì trước mặt; trong đoạn đất phẳng người chơi đang đứng (không hiện trên hố, không
// xuyên bậc), trong `enemy.span` và trong màn. Không có chỗ -> null.
function blinkSpot(enemy, rules, p) {
  const center = p.x + p.w / 2;
  const half = enemy.w / 2;
  const [flatMin, flatMax] = flatSpan(center);
  const min = Math.max(flatMin, 0, enemy.span?.[0] ?? 0) + half;
  const max = Math.min(flatMax, LEVEL.worldWidth, enemy.span?.[1] ?? Infinity) - half;
  const gap = rules.appearGap ?? 30;
  return [center - p.facing * gap, center + p.facing * gap].find(x => x >= min && x <= max) ?? null;
}

// Thích khách (LCU-ENGINE E3): hidden -> warn (bóng mờ + dấu báo bám sau lưng người
// chơi, đứng yên `lockTime` giây cuối) -> attack (cú đâm chung) -> expose (đứng thở,
// chém được) -> vanish -> hidden, nghỉ `rest`. `exposed === false` = không đánh trúng,
// không va chạm. Màn có vùng tối: đứng chỗ sáng (light.js litAt) thì lộ (`lit`), đánh
// như lính canh tới khi ra khỏi chỗ sáng LIT_HOLD giây. Màn không có vùng tối: ẩn tự do.
const LIT_HOLD = .4;
function updateBlink(enemy, dt, art) {
  const rules = art.rules;
  const p = state.player;
  const enter = (next, time = 0) => {
    enemy.blinkState = next;
    enemy.blinkTimer = time;
    enemy.exposed = ['attack', 'expose', 'lit'].includes(next);
  };
  if (!enemy.blinkState) enter('hidden');
  const center = enemy.x + enemy.w / 2;
  const lit = state.darkZones.length > 0 && litAt(center, enemy.y + enemy.h / 2);
  enemy.blinkTimer -= dt;

  if (enemy.blinkState === 'lit') {
    if (lit) enemy.blinkTimer = LIT_HOLD;
    updateGuard(enemy, dt, art);
    if (enemy.blinkTimer <= 0 && !enemy.action) enter('vanish', rules.vanishTime ?? .3);
    return;
  }
  enemy.walking = false;
  if (lit && ['hidden', 'vanish'].includes(enemy.blinkState)) {
    enter('lit', LIT_HOLD);
    return;
  }
  if (enemy.blinkState === 'hidden') {
    const playerCenter = p.x + p.w / 2;
    const onGround = p.grounded && Math.abs(p.y + p.h - groundYAt(playerCenter)) <= 4;
    if (enemy.blinkTimer > 0 || !onGround || playerHidden(p)) return;
    if (Math.abs(playerCenter - center) > (rules.triggerRange ?? 200)) return;
    if (blinkSpot(enemy, rules, p) === null) return;
    enter('warn', rules.warnTime ?? .7);
    playSfx('trap');
  }
  if (enemy.blinkState === 'warn') {
    if (enemy.blinkTimer > (rules.lockTime ?? .2)) {
      const spot = p.grounded ? blinkSpot(enemy, rules, p) : null;
      if (spot !== null) {
        enemy.x = spot - enemy.w / 2;
        enemy.y = groundYAt(spot) - enemy.h;
        enemy.facing = Math.sign(p.x + p.w / 2 - spot) || 1;
      }
    }
    if (enemy.blinkTimer > 0) return;
    enter('attack');
    enemy.action = { time: 0, hit: false };
  } else if (enemy.blinkState === 'attack') {
    if (enemy.action) advanceMeleeAttack(enemy, dt, art, () => {});
    if (!enemy.action) enter('expose', rules.exposeTime ?? 1.1);
  } else if (enemy.blinkState === 'expose' && enemy.blinkTimer <= 0) {
    if (lit) enter('lit', LIT_HOLD);
    else enter('vanish', rules.vanishTime ?? .3);
  } else if (enemy.blinkState === 'vanish' && enemy.blinkTimer <= 0) {
    enter('hidden', rules.rest ?? 1.6);
  }
}

// Quân chịu phục (LCU-ENGINE E1): chỉ phát animation; có `yieldTime` thì hết giờ là mất.
function yieldExpired(enemy) {
  const time = CHAPTER.sprites.enemies[enemyArtKey(enemy)].yieldTime;
  return time !== undefined && enemy.yieldAge >= time;
}

// Hành vi + animation từng quân, rồi xoá quân đã phát xong death. Trạng thái
// animation: death > hurt > attack > walk > idle.
export function updateEnemies(dt) {
  state.enemies.forEach(enemy => {
    if (enemy.yielded) {
      enemy.yieldAge = (enemy.yieldAge || 0) + dt;
      tickAnim(enemy, dt);
      return;
    }
    const kind = CHAPTER.enemyKinds?.[enemy.kind];
    if (kind) {
      kind.update(enemy, dt);
      return;
    }
    const art = CHAPTER.sprites.enemies[enemyArtKey(enemy)];
    // Boss có `behavior` trên sprite (mini-boss đội trưởng giáo dài — TQP-L1)
    // chạy hành vi chung như lính thường; boss khác do chương lo.
    if ((!enemy.boss || art.behavior) && enemy.alive) {
      if (art.behavior === 'rusher') updateRusher(enemy, dt, art);
      else if (art.behavior === 'blink') updateBlink(enemy, dt, art);
      else if (!enemy.harmless) updateGuard(enemy, dt, art);
    }
    enemy.blockTimer = Math.max(0, (enemy.blockTimer || 0) - dt);
    let next = 'idle';
    if (enemy.dying) next = 'death';
    // Vừa gạt đòn chém ngang (plungeOnly — player.js blockedByGuard).
    else if (enemy.blockTimer > 0 && art.anims.blocked) next = 'blocked';
    else if (enemy.hitTimer > 0 && art.anims.hurt) next = 'hurt';
    else if (enemy.blinkState === 'warn') next = art.anims.appear ? 'appear' : 'idle';
    else if (enemy.blinkState === 'vanish') next = art.anims.vanish ? 'vanish' : 'idle';
    else if (enemy.signal && art.anims.signal) next = 'signal';
    else if (enemy.action && art.anims.attack) next = 'attack';
    else if (enemy.walking && art.anims.walk) next = 'walk';
    setAnim(enemy, next);
    tickAnim(enemy, dt);
    // Cú đâm vẽ theo đúng đồng hồ của action để ô hit_frame khớp lúc gây sát thương.
    if (next === 'attack') enemy.anim.time = enemy.action.time;
    // Không có `idle` riêng (vd. quân cảm tử): đứng ở ô 1 của strip chạy.
    if (next === 'idle' && art.idleHold) enemy.anim.time = 0;
    if (enemy.dying) {
      const meta = getAnimMeta(art.id, art.anims.death);
      if (!meta || enemy.anim.time >= animLength(meta)) enemy.dying = false;
    }
  });
  state.enemies = state.enemies.filter(enemy => enemy.alive || enemy.dying || (enemy.yielded && !yieldExpired(enemy)));
}

// Quân chạm thân người chơi (không đang miễn thương): enemy `kind` riêng thì
// chương quyết định (onContact); boss -> CHAPTER.text.bossContact; còn lại
// `contactMessage` của sprite.
// Người chơi đang ẩn nấp (TQP-ENGINE E7) thì lính tuần đi ngang không va trúng.
export function touchEnemies(p) {
  const hidden = playerHidden(p);
  state.enemies.forEach(enemy => {
    if (!enemy.alive || enemy.harmless || enemy.passive || enemy.exposed === false || playerImmune(p)) return;
    if (hidden && !enemy.boss && !enemy.kind) return;
    if (!aabb(p, enemy)) return;
    const kind = CHAPTER.enemyKinds?.[enemy.kind];
    if (kind?.onContact) kind.onContact(enemy, p);
    else if (enemy.boss) hurtPlayer(CHAPTER.text.bossContact);
    else hurtPlayer(CHAPTER.sprites.enemies[enemyArtKey(enemy)].contactMessage);
  });
}

// Sinh quân theo nhóm (entities.js makeSpawner): nhóm sau bắt đầu khi quân của
// nhóm trước chết hết + gap giây; trong nhóm, mỗi quân ra ở giây `at` tính từ
// đầu nhóm, tại spawner.x + dx (spawner.spawn dựng quân).
function spawnEntry(spawner, entry) {
  state.enemies.push(spawner.spawn(entry, spawner.x + (entry.dx || 0)));
}

export function updateSpawner(dt) {
  const spawner = state.spawner;
  if (!spawner) return;
  if (spawner.pending.length) {
    spawner.time += dt;
    while (spawner.pending.length && spawner.pending[0].at <= spawner.time) spawnEntry(spawner, spawner.pending.shift());
    return;
  }
  if (state.enemies.some(enemy => enemy.alive && !enemy.harmless)) {
    spawner.wait = spawner.gap;
    return;
  }
  if (spawner.index >= spawner.groups.length) {
    if (!spawner.loop) {
      spawner.done = true;
      return;
    }
    spawner.index = 0;
  }
  spawner.wait -= dt;
  if (spawner.wait > 0) return;
  spawner.pending = [...spawner.groups[spawner.index]].sort((a, b) => a.at - b.at);
  if (spawner.sfx) playSfx(spawner.sfx);
  spawner.index += 1;
  spawner.time = 0;
  spawner.wait = spawner.gap;
  while (spawner.pending.length && spawner.pending[0].at <= 0) spawnEntry(spawner, spawner.pending.shift());
}
