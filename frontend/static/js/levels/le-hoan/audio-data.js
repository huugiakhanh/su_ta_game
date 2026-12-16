// Âm thanh riêng chương Lê Hoàn. Nhạc nền 3 màn do team nộp 16/12/2026
// (docs/archive/GEMINI_PROMPT_LH_MUSIC.md). Định dạng: xem engine/sfx-data.js.

export const MUSIC_FILES = {
  level1: '/static/assets/audio/le-hoan/level1.mp3',
  level2: '/static/assets/audio/le-hoan/level2.mp3',
  level3: '/static/assets/audio/le-hoan/level3.mp3'
};

export const MUSIC = {};
// Tiếng trận màn 3 (LH-L3) tổng hợp chiptune, số chép từ chương 7–8. DESIGN_BASELINE.
export const SFX = {
  splash: [
    { wave: 'noise', filter: { type: 'highpass', f: [4000, 1200] }, dur: .5, vol: .28 },
    { wave: 'triangle', f: [700, 250], dur: .25, vol: .1 }
  ],
  woodBreak: [
    { wave: 'noise', filter: { type: 'lowpass', f: [1800, 300] }, dur: .35, vol: .3 },
    { wave: 'square', notes: [330, 247, 196], step: .06, vol: .1 }
  ],
  bladeSwing: [{ wave: 'noise', filter: { type: 'bandpass', f: [2200, 900] }, dur: .18, vol: .2 }],
  armorClank: [
    { wave: 'square', f: [1300, 1150], dur: .1, vol: .12 },
    { wave: 'triangle', f: [2600, 2400], dur: .09, vol: .1 }
  ],
  stun: [{ wave: 'triangle', notes: [880, 660, 880], step: .06, vol: .1 }],
  horse: [
    { wave: 'square', notes: [196, 247, 196, 247], step: .07, vol: .08 },
    { wave: 'noise', filter: { type: 'lowpass', f: [700, 300] }, dur: .3, vol: .15 }
  ],
  horseFall: [
    { wave: 'noise', filter: { type: 'lowpass', f: [1200, 160] }, dur: .5, vol: .32 },
    { wave: 'square', f: [140, 50], dur: .3, vol: .16 }
  ]
};
