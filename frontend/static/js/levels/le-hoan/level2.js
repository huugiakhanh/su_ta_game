// Màn 2 "Chiêu mộ hiền tài" (LH-L2, docs/SUTA_LH_TASK_L2_01.md): 10 chunk ĐẶT CỐ ĐỊNH —
// kinh đô Hoa Lư (1–3) -> cửa biển Thần Phù (4–7) -> đường lên biên ải Lạng Sơn (8–10).
//   - 3 NPC: Phạm Cự Lượng (chunk 3, cần 3 sách), Thái hậu Dương Vân Nga (chunk 7, cần 6),
//     Khuông Việt & Pháp Thuận (chunk 10, cần 10); mỗi NPC 2 lính Tống vây + 1 bia rút
//     câu từ pool của NPC đó (LH-00 §3.3).
//   - Thủy triều ở bãi cửa biển (chunk 4–6), đứng trên cọc gỗ (bục PROP_LH_TIDE_POST);
//     cọc cũng bắc qua 2 khe sông có lính thủy Chiêm ném lao móc kéo người chơi.
//   - Thám báo Tống (tầm nhìn một phía): thấy người chơi liên tục 2,5 s thì thả bồ câu,
//     1 lính giáo Tống hiện sau lưng người chơi (LH-L2 E1 — hooks.onCallHelp).
//   - Đá lở (snare) + gió chướng ở hẻm Lạng Sơn; 1 điểm nghỉ chân.
//   - 6 bao lương thảo (vật phẩm phụ), số bao ghi vào `stakes` khi qua màn (E2).
// Mọi số DESIGN_BASELINE.

import { GROUND_Y } from '../../engine/config.js';
import { worldX, setTerrain, buildTerrain, terrainHoles, makeHazard, groundYAt } from '../../engine/geometry.js';
import {
  makeEnemy, makeNpc, makeQuiz, makeItem, makeExtra, makeRestHeal, makePlatform, pick,
  checkTerrainFootprints, checkNpcClearance, checkPlatformReach
} from '../../engine/entities.js';
import { state } from '../../engine/state.js';
import { LEVEL } from '../../engine/chapter.js';
import { showMessage } from '../../engine/ui.js';
import { getAnimMeta, frameIndex, animLength } from '../../engine/animation.js';
import { drawSprite, spriteImage } from '../../engine/render/canvas.js';
import {
  QUIZ, SOLDIER, LEVEL2, LEVEL2_CHUNKS, LEVEL2_TERRAIN, LEVEL2_NPCS, CAPTORS, TIDE_POST, WATER_SOLDIER,
  ROCKFALL, SCOUT, PIGEON
} from './config.js';
import { NPC_QUESTION_POOLS } from './questions-data.js';
import { makeSoldier, makeGust } from './level1.js';

const soldier = (spot, art) => ({ ...makeSoldier(...spot), art });

// Thám báo: bắt đầu quay mặt sang phải (đi trước người chơi, quay lưng lại) — dạy lẻn từ sau.
function makeScout([chunk, localX], index) {
  return {
    ...makeEnemy(worldX(chunk, localX) - SCOUT.w / 2, SCOUT.w, SCOUT.h, SCOUT.hp, false),
    art: 'scout', id: `scout${index + 1}`, facing: 1
  };
}

// 2 lính Tống vây NPC: tuần trong đoạn [min, max] quanh tâm NPC, `captorOf` giữ hội thoại.
function makeCaptors(npc) {
  return CAPTORS.map(side => ({
    ...makeEnemy(npc.centerX + side.dx - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false, {
      patrolMin: npc.centerX + side.patrol[0], patrolMax: npc.centerX + side.patrol[1]
    }),
    art: 'song',
    captorOf: npc.id
  }));
}

// Cọc gỗ đứng: bục rộng TIDE_POST.w căn giữa tại localX, mặt cao TIDE_POST.height.
const makePost = ([chunk, localX]) => makePlatform(chunk, localX - TIDE_POST.w / 2, TIDE_POST.height, TIDE_POST.w, {
  sprite: TIDE_POST.sprite
});

// Lính thủy Chiêm nổi trong khe sông cố định (không theo triều), ném lao móc.
const makeWaterSoldier = ([chunk, localX, aim], index) => makeHazard('lurker', 'waterSoldier', chunk, localX, {
  id: `waterSoldier${index + 1}`, groundY: GROUND_Y, floatY: WATER_SOLDIER.floatY, hp: WATER_SOLDIER.hp,
  triggerRange: WATER_SOLDIER.trigger, projectile: 'hookSpear', aim
});

const makeRockfall = ([chunk, localX]) => makeHazard('snare', 'rockfall', chunk, localX, {
  dropHeight: ROCKFALL.dropHeight, triggerWidth: ROCKFALL.triggerWidth
});

export function level2Content() {
  const L = LEVEL2;
  setTerrain(buildTerrain(LEVEL2_TERRAIN, LEVEL2_CHUNKS));
  const npcs = Object.entries(LEVEL2_NPCS).map(([id, [chunk, localX, requires]]) => makeNpc(id, chunk, localX, { requires }));
  const content = {
    obstacles: [],
    hazards: [
      ...L.waterSoldiers.map(makeWaterSoldier),
      ...L.rockfalls.map(makeRockfall),
      ...L.gusts.map(spot => makeGust(...spot))
    ],
    platforms: L.posts.map(makePost),
    holes: terrainHoles(),
    items: L.books.map(([chunk, localX, lift]) => makeItem(chunk, localX, lift)),
    extras: L.rice.map(([chunk, localX, lift]) => makeExtra('rice', chunk, localX, lift)),
    pickups: [makeRestHeal(...L.rest)],
    enemies: [
      ...L.soldiers.map(spot => soldier(spot, 'song')),
      ...L.patrols.map(spot => soldier(spot, 'songPatrol')),
      ...L.scouts.map(makeScout),
      ...npcs.flatMap(makeCaptors)
    ],
    npcs,
    // Bia trước mỗi NPC: 1 câu rút ngẫu nhiên trong pool của NPC (LH-00 §3.3).
    quizzes: npcs.map(npc => makeQuiz(...QUIZ.level2Spots[npc.id], pick(NPC_QUESTION_POOLS[npc.id]), npc.id))
  };
  checkNpcClearance(content);
  checkPlatformReach(content);
  // Vùng gió + bẫy rơi treo trên đầu không chiếm chỗ đất — chỉ kiểm phần còn lại.
  checkTerrainFootprints({ ...content, hazards: content.hazards.filter(hazard => hazard.kind === 'lurker') });
  return content;
}

// ---- Thám báo gọi viện (CHAPTER.hooks.onCallHelp — LH-L2 E1) ----
// 1 lính giáo Tống hiện sau lưng người chơi (phía xa thám báo) cách SCOUT.behind px; chỗ
// đó ngoài màn / trên hố thì đổi sang phía kia. Bồ câu bay lên từ lồng (chỉ là hình).
const onGround = x => x > 40 && x < LEVEL.worldWidth - 40 && !state.holes.some(hole => x > hole.x - 16 && x < hole.x + hole.w + 16);
export function onCallHelp(scout) {
  const p = state.player;
  const playerCenter = p.x + p.w / 2;
  const scoutCenter = scout.x + scout.w / 2;
  const away = Math.sign(playerCenter - scoutCenter) || 1;
  let x = playerCenter + away * SCOUT.behind;
  if (!onGround(x)) x = playerCenter - away * SCOUT.behind;
  if (onGround(x)) {
    state.enemies.push({
      ...makeEnemy(x - SOLDIER.w / 2, SOLDIER.w, SOLDIER.h, SOLDIER.hp, false, { aggroRange: SCOUT.behind + 160 }),
      art: 'song'
    });
  }
  state.pigeons.push({
    x: scoutCenter + (scout.facing || 1) * PIGEON.startX,
    y: groundYAt(scoutCenter) - PIGEON.startY,
    dir: scout.facing || 1,
    age: -PIGEON.delay
  });
}

// ---- Sự kiện mỗi frame (LEVEL.events) ----
export function level2Events(p, dt) {
  state.pigeons = state.pigeons.filter(bird => (bird.age += dt) < PIGEON.time);
  const center = p.x + p.w / 2;
  const tip = LEVEL2.tips[state.tipIndex];
  if (tip && center > worldX(tip[0], tip[1])) {
    state.tipIndex += 1;
    showMessage(tip[2], 3200);
  }
}

// Lớp vẽ afterPlayer: bồ câu bay chéo lên theo hướng thám báo đang quay mặt.
function drawPigeons(time) {
  if (LEVEL.id !== 2 || !state.pigeons?.length) return;
  const meta = getAnimMeta(PIGEON.id, 'fly');
  const image = spriteImage(PIGEON.id, 'fly');
  if (!meta || !image) return;
  state.pigeons.forEach(bird => {
    if (bird.age < 0) return;
    const x = bird.x + bird.dir * PIGEON.vx * bird.age;
    const y = bird.y + PIGEON.vy * bird.age;
    drawSprite(image, meta, frameIndex(meta, time % animLength(meta)), Math.round(x - state.cameraX), Math.round(y), bird.dir);
  });
}

export const LEVEL2_DRAW = { afterPlayer: drawPigeons };

// Trường state riêng màn 2 (gộp vào CHAPTER.stateFields).
export function level2StateFields() {
  return { pigeons: [] };
}
