// Khung hội thoại: gặp NPC (TT-NPC-01 §3.2.3–3.2.4: thoại -> câu hỏi -> vì
// sao đúng -> phần thưởng), cốt truyện, và câu hỏi lịch sử chặn đường
// (`openQuiz`, TT-QUIZ-01: câu hỏi -> kết quả + giải thích). Là DOM phủ lên
// canvas. Mở panel thì tạm dừng game (state.paused), đóng thì chạy tiếp.
// Thoại NPC + chân dung lấy từ chương (CHAPTER.dialogues, CHAPTER.sprites.npcs).
// Đố ghép tiếng (`openWordPuzzle` — LCU-ENGINE E5): bấm các ô tiếng đúng thứ tự.
// Không import vòng mô phỏng (level-flow mở panel qua các hàm dưới đây); khi
// trả lời sai tới hết máu thì gọi `onDefeat` do main.js truyền vào (initDialogue).

import { state } from './state.js';
import { ui, updateHud, setSpriteImage } from './ui.js';
import { clearInput } from './input.js';
import { addReward } from './progress.js';
import { QUESTION_SCORE, QUIZ_SCORE } from './config.js';
import { CHAPTER } from './chapter.js';
import { playSfx, duckMusic } from './audio.js';
import { isSettingsOpen } from './settings.js';

const el = {
  panel: document.getElementById('dialoguePanel'),
  portrait: document.getElementById('dialoguePortrait'),
  name: document.getElementById('dialogueName'),
  title: document.getElementById('dialogueTitle'),
  label: document.getElementById('dialogueLabel'),
  text: document.getElementById('dialogueText'),
  slots: document.getElementById('dialogueSlots'),
  answers: document.getElementById('dialogueAnswers'),
  hint: document.getElementById('dialogueHint'),
  next: document.getElementById('dialogueNext')
};

let current = null;
let onDefeat = () => {};

export function initDialogue(options) {
  onDefeat = options.onDefeat;
  el.next.addEventListener('click', advance);
  // Bàn phím: 1–4 chọn đáp án (số ngoài số đáp án thì bỏ qua), Enter/Space
  // sang bước tiếp. Chặn mặc định để Enter không "bấm" thêm lần nữa vào nút
  // đang focus; input.js vẫn ghi phím Space vào `pressed.jump` nên đóng panel
  // phải clearInput().
  window.addEventListener('keydown', event => {
    // Menu cài đặt đang mở (TT-TIME-01): phím thuộc về menu.
    if (!current || isSettingsOpen()) return;
    const digit = /^(Digit|Numpad)([1-6])$/.exec(event.code);
    if (current.step === 'puzzle') {
      // Ô tiếng 1–6, Backspace lấy lại ô vừa đặt.
      if (digit) placeTile(Number(digit[2]) - 1);
      else if (event.code === 'Backspace') takeBack(current.placed.length - 1);
      if (digit || ['Backspace', 'Enter', 'NumpadEnter', 'Space'].includes(event.code)) event.preventDefault();
      return;
    }
    if (digit && Number(digit[2]) <= 4) {
      event.preventDefault();
      if (current.step === 'question') choose(Number(digit[2]) - 1);
      return;
    }
    if (event.code === 'Enter' || event.code === 'NumpadEnter' || event.code === 'Space') {
      event.preventDefault();
      if (!event.repeat && !el.next.hidden) advance();
    }
  });
}

export function dialogueOpen() {
  return current !== null;
}

// Id asset chân dung: `portraitId` (cốt truyện chỉ định), không có thì lấy theo NPC.
function portraitId(npcId, id = null) {
  return id || CHAPTER.sprites.npcs[npcId]?.portrait || null;
}

function shuffle(list) {
  const result = [...list];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function open(next) {
  current = next;
  state.paused = true;
  clearInput();
  // Game dừng thì thông báo đang hiện không tự tắt (tickMessage) — ẩn luôn.
  ui.message.classList.remove('message--visible');
  // Chân dung theo manifest (bản 32-bit nếu đã chọn); thiếu -> ẩn (TODO_MISSING).
  const id = portraitId(next.portraitNpc, next.portraitId);
  el.portrait.hidden = !(id && setSpriteImage(el.portrait, id));
  next.shownPortrait = id;
  // Cốt truyện mặc định chân dung trắng đen (Thi Sách); `memorial: false` = màu.
  // Thoại NPC thì ngược lại: chỉ trắng đen khi `memorial: true` (hồi tưởng — NQ-L2).
  const memorial = next.kind === 'story' ? next.data.memorial !== false : next.kind === 'npc' && next.data.memorial === true;
  el.portrait.classList.toggle('dialogue__portrait--memorial', memorial);
  el.panel.classList.add('panel--visible');
  duckMusic(true);
  playSfx(next.kind === 'quiz' ? 'quizOpen' : 'talk');
  render();
}

// Gặp NPC: `npc` là entity trong state.npcs (render đọc npc.talking để phát
// `talk`). `onDone` chạy khi đóng panel sau khi nhận phần thưởng.
export function openNpcDialogue(npc, onDone) {
  const data = CHAPTER.dialogues[npc.id];
  open({
    kind: 'npc', npc, data, onDone, portraitNpc: npc.id,
    step: 'line', lineIndex: 0,
    // Đáp án xáo mỗi lần câu hỏi hiện; `correct` đánh dấu đáp án đúng (đáp án
    // đầu tiên trong dữ liệu thoại của chương).
    options: shuffle(data.answers.map((text, index) => ({ text, correct: index === 0 }))),
    wrong: new Set(),
    gained: 0
  });
}

// Cốt truyện: chỉ có các dòng chữ, chân dung trắng đen.
export function openStory(story, onDone) {
  open({
    kind: 'story', data: story, onDone, portraitNpc: story.portraitNpc, portraitId: story.portrait || null,
    step: 'line', lineIndex: 0
  });
}

// Câu hỏi lịch sử chặn đường (TT-QUIZ-01): `question` là 1 mục của
// CHAPTER.questions. Không chân dung, trả lời 1 lần, đáp án xáo mỗi lần hiện.
// `title` = tiêu đề khung; `onDone` chạy khi đóng panel.
export function openQuiz(question, { title = 'Câu hỏi lịch sử', onDone } = {}) {
  const answer = question.answers[question.correct];
  open({
    kind: 'quiz', onDone, portraitNpc: null,
    data: { title, question: question.question, explain: question.explain, answer, score: QUIZ_SCORE },
    step: 'question',
    options: shuffle(question.answers.map((text, index) => ({ text, correct: index === question.correct }))),
    wrong: new Set(), correct: false
  });
}

// Đố ghép tiếng (LCU-ENGINE E5): `puzzle` = { name, portrait?, intro, hint, answer,
// extra, done } (entities.js makePuzzleGate). Đủ ô thì tự chấm: đúng -> điểm + dòng
// `done`; sai -> −1 máu, hiện gợi ý, làm lại. Không tính vào thống kê câu hỏi (Q4).
export function openWordPuzzle(puzzle, { npc = null, onDone } = {}) {
  open({
    kind: 'puzzle', data: puzzle, onDone, portraitNpc: npc, portraitId: puzzle.portrait || null,
    step: 'puzzle', tiles: shuffle([...puzzle.answer, ...(puzzle.extra || [])]),
    // Thứ tự các ô đã đặt (chỉ số trong `tiles`), số lần ghép sai.
    placed: [], misses: 0, gained: 0
  });
}

function placeTile(index) {
  if (current.tiles[index] === undefined || current.placed.includes(index)) return;
  current.placed.push(index);
  if (current.placed.length < current.data.answer.length) {
    playSfx('click');
    render();
    return;
  }
  // So theo chữ: hai ô trùng chữ thì đặt ô nào cũng đúng.
  const right = current.placed.every((tile, slot) => current.tiles[tile] === current.data.answer[slot]);
  playSfx(right ? 'correct' : 'wrong');
  if (right) {
    current.gained = current.misses ? QUESTION_SCORE.retry : QUIZ_SCORE;
    state.score += current.gained;
    current.step = 'solved';
  } else {
    current.misses += 1;
    current.placed = [];
    state.health -= 1;
    if (state.health <= 0) {
      updateHud();
      closeDialogue();
      onDefeat();
      return;
    }
  }
  updateHud();
  render();
}

function takeBack(slot) {
  if (slot < 0 || slot >= current.placed.length) return;
  current.placed.splice(slot, 1);
  playSfx('click');
  render();
}

function tileButton(text, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.addEventListener('click', onClick);
  return button;
}

function renderPuzzle() {
  const { tiles, placed, data } = current;
  el.slots.innerHTML = '';
  data.answer.forEach((_, slot) => {
    const tile = tiles[placed[slot]];
    const button = tileButton(tile ?? '', () => takeBack(slot));
    button.disabled = tile === undefined;
    button.setAttribute('aria-label', tile ? `Ô ${slot + 1}: ${tile}, bấm để lấy ra` : `Ô ${slot + 1} còn trống`);
    el.slots.appendChild(button);
  });
  el.answers.innerHTML = '';
  tiles.forEach((tile, index) => {
    const button = tileButton(`${index + 1}. ${tile}`, () => placeTile(index));
    button.disabled = placed.includes(index);
    el.answers.appendChild(button);
  });
}

function setText(label, text) {
  el.label.hidden = !label;
  el.label.textContent = label || '';
  el.text.textContent = text;
}

function render() {
  const { kind, data, step, npc } = current;
  const isNpc = kind === 'npc';
  const isQuiz = kind === 'quiz';
  // Cốt truyện có `name` (vd. NPC dẫn đầu màn) thì hiện tên người nói.
  el.name.hidden = !isNpc && !isQuiz && !data.name;
  el.title.hidden = !isNpc;
  if (isNpc) {
    el.name.textContent = data.name;
    el.title.textContent = data.title;
    // NPC trên canvas phát `talk` khi đang nói thoại.
    npc.talking = step === 'line';
  } else if (isQuiz) {
    el.name.textContent = data.title;
  } else if (data.name) {
    el.name.textContent = data.name;
  }
  const isPuzzle = step === 'puzzle';
  el.slots.hidden = !isPuzzle;
  el.answers.hidden = step !== 'question' && !isPuzzle;
  el.answers.classList.toggle('answers--tiles', isPuzzle);
  el.hint.hidden = true;
  el.next.hidden = step === 'question' || isPuzzle;
  el.next.textContent = 'Tiếp ▸';

  // Dòng thoại là chuỗi, hoặc `{ text, portrait }` để đổi chân dung theo người nói
  // (LH-L2 E3 — NPC đôi); các bước khác dùng lại chân dung mặc định của khung.
  const line = step === 'line' ? data.lines[current.lineIndex] : null;
  const linePortrait = typeof line === 'object' && line?.portrait;
  const portrait = linePortrait || portraitId(current.portraitNpc, current.portraitId);
  if (portrait !== current.shownPortrait) {
    current.shownPortrait = portrait;
    el.portrait.hidden = !(portrait && setSpriteImage(el.portrait, portrait));
  }

  if (step === 'line') {
    setText(null, typeof line === 'object' ? line.text : line);
    const last = current.lineIndex === data.lines.length - 1;
    if (!isNpc && last) el.next.textContent = 'Đóng';
  } else if (step === 'question') {
    setText(isQuiz ? null : 'Câu hỏi', data.question);
    renderAnswers();
    if (!isQuiz && current.wrong.size) {
      el.hint.hidden = false;
      el.hint.textContent = `Gợi ý: ${data.hint}`;
    }
  } else if (isPuzzle) {
    setText(null, data.intro);
    renderPuzzle();
    if (current.misses) {
      el.hint.hidden = false;
      el.hint.textContent = `Chưa đúng · −1 máu · Gợi ý: ${data.hint}`;
    }
  } else if (step === 'solved') {
    setText(`Chính xác! · +${current.gained} điểm`, data.done);
    el.next.textContent = 'Đóng';
  } else if (step === 'why') {
    setText('Vì sao đúng', data.why);
  } else if (step === 'reward') {
    setText(`Phần thưởng · +${current.gained} điểm`, data.reward.text);
    el.next.textContent = 'Đóng';
  } else if (step === 'result') {
    setText(
      current.correct ? `Chính xác! · +${data.score} điểm` : `Chưa đúng · −1 máu · Đáp án: ${data.answer}`,
      data.explain
    );
    el.next.textContent = 'Đóng';
  }
  if (!el.next.hidden) el.next.focus({ preventScroll: true });
}

function renderAnswers() {
  el.answers.innerHTML = '';
  current.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${index + 1}. ${option.text}`;
    const wrong = current.wrong.has(index);
    button.disabled = wrong;
    button.classList.toggle('is-wrong', wrong);
    button.addEventListener('click', () => choose(index));
    el.answers.appendChild(button);
  });
}

// Chọn sai: mất 1 máu, hiện gợi ý, làm mờ đáp án đó, được chọn lại; hết máu
// thì thua theo luật hiện tại. Chọn đúng: cộng điểm (đúng ngay lần đầu nhiều
// hơn — QUESTION_SCORE), ghi phần thưởng vào tiến trình, sang "Vì sao đúng".
function choose(index) {
  const option = current.options[index];
  if (!option || current.wrong.has(index)) return;
  if (current.kind === 'quiz') return chooseQuiz(option);
  playSfx(option.correct ? 'correct' : 'wrong');
  if (!option.correct) {
    current.wrong.add(index);
    state.health -= 1;
    updateHud();
    if (state.health <= 0) {
      closeDialogue();
      onDefeat();
      return;
    }
    render();
    return;
  }
  current.gained = current.wrong.size ? QUESTION_SCORE.retry : QUESTION_SCORE.firstTry;
  state.stats.quizTotal += 1;
  if (!current.wrong.size) state.stats.quizCorrect += 1;
  state.score += current.gained;
  addReward(current.data.reward.id);
  updateHud();
  current.step = 'why';
  render();
}

// Câu hỏi chặn đường: trả lời 1 lần. Đúng +score; sai −1 máu, hết máu thì
// thua ngay. Còn chơi tiếp thì hiện kết quả + giải thích, Enter để đóng.
function chooseQuiz(option) {
  current.correct = option.correct;
  state.stats.quizTotal += 1;
  if (option.correct) state.stats.quizCorrect += 1;
  playSfx(option.correct ? 'correct' : 'wrong');
  if (option.correct) {
    state.score += current.data.score;
  } else {
    state.health -= 1;
    if (state.health <= 0) {
      updateHud();
      closeDialogue();
      onDefeat();
      return;
    }
  }
  updateHud();
  current.step = 'result';
  render();
}

function advance() {
  if (!current || current.step === 'puzzle') return;
  const { kind, data, step } = current;
  if (step === 'result' || step === 'solved') return finish();
  if (step === 'line') {
    if (current.lineIndex < data.lines.length - 1) current.lineIndex += 1;
    else if (kind === 'npc') current.step = 'question';
    else return finish();
  } else if (step === 'why') {
    current.step = 'reward';
  } else if (step === 'reward') {
    return finish();
  }
  playSfx(current.step === 'reward' ? 'reward' : 'talk');
  render();
}

function finish() {
  const done = current.onDone;
  closeDialogue();
  state.paused = false;
  done?.();
}

// Đóng panel (cũng dùng khi chơi lại màn giữa lúc đang hội thoại).
export function closeDialogue() {
  if (current?.npc) current.npc.talking = false;
  current = null;
  el.panel.classList.remove('panel--visible');
  duckMusic(false);
  el.answers.innerHTML = '';
  el.slots.innerHTML = '';
  clearInput();
}
