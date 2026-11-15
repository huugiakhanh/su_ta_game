// Âm thanh riêng chương Đinh Bộ Lĩnh. TODO_MISSING: nhạc nền riêng chương (prompt
// Gemini ở bước Nhạc của DBL-00). PLACEHOLDER — tạm phát nhạc chương 7 Ngô Quyền.
// Định dạng: xem engine/sfx-data.js.

export const MUSIC_FILES = {
  level1: '/static/assets/audio/ngo-quyen/level1.mp3',
  level2: '/static/assets/audio/ngo-quyen/level2.mp3',
  level3: '/static/assets/audio/ngo-quyen/level3.mp3'
};

export const MUSIC = {};
// Tiếng trận Đỗ Động (DBL-L3) tổng hợp chiptune. Mọi số DESIGN_BASELINE.
export const SFX = {
  fire: [{ wave: 'noise', filter: { type: 'lowpass', f: [900, 250] }, dur: .5, vol: .22 }],
  stun: [{ wave: 'triangle', notes: [880, 660, 880], step: .06, vol: .1 }],
  spearThrust: [{ wave: 'noise', filter: { type: 'highpass', f: [1800, 3600] }, dur: .12, vol: .14 }],
  bladeSwing: [{ wave: 'noise', filter: { type: 'bandpass', f: [2200, 900] }, dur: .18, vol: .2 }],
  armorClank: [
    { wave: 'square', f: [1300, 1150], dur: .1, vol: .12 },
    { wave: 'triangle', f: [2600, 2400], dur: .09, vol: .1 }
  ],
  horse: [
    { wave: 'square', notes: [196, 247, 196, 247], step: .07, vol: .08 },
    { wave: 'noise', filter: { type: 'lowpass', f: [700, 300] }, dur: .3, vol: .15 }
  ],
  horseFall: [
    { wave: 'noise', filter: { type: 'lowpass', f: [1200, 160] }, dur: .5, vol: .32 },
    { wave: 'square', f: [140, 50], dur: .3, vol: .16 }
  ],
  guardsRaise: [
    { wave: 'noise', filter: { type: 'lowpass', f: [600, 1400] }, dur: .2, vol: .2 },
    { wave: 'square', notes: [392, 523], step: .07, vol: .1 }
  ],
  coLau: [
    { wave: 'noise', filter: { type: 'highpass', f: [2500, 900] }, dur: .35, vol: .18 },
    { wave: 'triangle', notes: [523, 659, 784], step: .06, vol: .1 }
  ]
};
