import {
  CATEGORIES,
  filterVocab,
  filterConjugation,
  listCategories,
  VOCAB,
  CONJUGATION,
} from './cards.js';
import {
  loadSrs,
  saveSrs,
  defaultState,
  gradeCard,
  dueQueue,
  stats,
} from './srs.js';
import { makeQuiz, quizDeck, normalizeAnswer } from './quiz.js';
import { conjPrompt, conjDeck, checkConjugation } from './conjugation.js';
import { initSmartDevices } from './smart-devices.js';

const $ = (sel) => document.querySelector(sel);

const modeTabs = $('#mode-tabs');
const catSelect = $('#category');
const statsEl = $('#stats');
const statusEl = $('#status');
const mainEl = $('#main');
const progressEl = $('#progress');

/** @type {'learn'|'quiz'|'conj'} */
let mode = 'learn';
let category = 'all';
let srs = loadSrs();

/** @type {string[]} */
let queue = [];
let queueIdx = 0;
let flipped = false;
/** @type {ReturnType<typeof makeQuiz>|null} */
let currentQuiz = null;
/** @type {import('./cards.js').ConjCard|null} */
let currentConj = null;

function setStatus(text, kind = '') {
  statusEl.textContent = text;
  statusEl.dataset.kind = kind;
}

/** @type {(() => void)[]} */
const renderHooks = [];

function speakSpanish(text) {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'es-ES';
  u.rate = 0.92;
  window.speechSynthesis.speak(u);
}

function stopSpeak() {
  window.speechSynthesis?.cancel();
}

function speakCurrent() {
  if (mode === 'learn') {
    const card = currentCard();
    if (card) speakSpanish(card.es);
  } else if (mode === 'quiz') {
    const card = currentPool().find((c) => c.es === currentQuiz?.prompt);
    if (card) speakSpanish(card.es);
  } else if (currentConj) {
    speakSpanish(currentConj.answer);
  }
}

function currentPool() {
  return filterVocab(category);
}

function currentIds() {
  return currentPool().map((c) => c.id);
}

function refreshStats() {
  const ids = currentIds();
  const s = stats(ids, srs);
  const catLabel = category === 'all' ? '全部' : (CATEGORIES[category]?.label ?? category);
  statsEl.textContent = `${catLabel} · ${s.learned}/${s.total} 已学 · ${s.due} 待复习`;
}

function rebuildQueue() {
  queue = dueQueue(currentIds(), srs);
  if (!queue.length) queue = currentIds();
  queueIdx = 0;
  flipped = false;
  refreshStats();
}

function currentCard() {
  const id = queue[queueIdx];
  return currentPool().find((c) => c.id === id) ?? null;
}

function renderTabs() {
  modeTabs.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
}

function renderCategories() {
  catSelect.innerHTML = '<option value="all">全部主题</option>';
  for (const { id, label, emoji } of listCategories()) {
    const opt = document.createElement('option');
    opt.value = id;
    opt.textContent = `${emoji} ${label}`;
    catSelect.appendChild(opt);
  }
  catSelect.value = category;
}

function progressLabel() {
  return `${queueIdx + 1} / ${queue.length}`;
}

function renderLearn() {
  const card = currentCard();
  if (!card) {
    mainEl.innerHTML = '<p class="empty">该主题暂无词汇</p>';
    return;
  }
  const st = srs[card.id] ?? defaultState();
  const dueTag = st.reps > 0 && st.nextReview <= Date.now() ? '<span class="tag due">复习</span>' : '';
  const catMeta = CATEGORIES[card.cat];

  mainEl.innerHTML = `
    <div class="flashcard ${flipped ? 'flipped' : ''}" id="flashcard">
      <div class="face front">
        <div class="card-meta">${catMeta?.emoji ?? ''} ${catMeta?.label ?? ''} ${dueTag}</div>
        <p class="card-es">${card.es}</p>
        ${card.hint ? `<p class="card-hint">${card.hint}</p>` : ''}
        <button type="button" class="icon-btn" id="speak-btn" aria-label="朗读">🔊</button>
      </div>
      <div class="face back">
        <p class="card-zh">${card.zh}</p>
        <p class="card-es-sm">${card.es}</p>
      </div>
    </div>
    <div class="row actions" id="flip-row">
      <button type="button" class="secondary" id="flip-btn">${flipped ? '看西班牙语' : '看中文'}</button>
      <button type="button" class="secondary" id="speak-btn2">朗读</button>
    </div>
    <div class="row grade ${flipped ? '' : 'hidden'}" id="grade-row">
      <button type="button" class="grade-btn again" data-grade="again">忘了</button>
      <button type="button" class="grade-btn hard" data-grade="hard">模糊</button>
      <button type="button" class="grade-btn good" data-grade="good">记住</button>
      <button type="button" class="grade-btn easy" data-grade="easy">简单</button>
    </div>
    <div class="row nav">
      <button type="button" class="secondary" id="prev-btn">← 上一张</button>
      <button type="button" class="secondary" id="next-btn">下一张 →</button>
    </div>
    <div class="row">
      <button type="button" class="secondary mic-btn" id="mic-pronounce">🎤 跟读</button>
    </div>
  `;

  progressEl.textContent = progressLabel();

  $('#flashcard')?.addEventListener('click', () => toggleFlip());
  $('#flip-btn')?.addEventListener('click', () => toggleFlip());
  $('#speak-btn')?.addEventListener('click', (e) => { e.stopPropagation(); speakSpanish(card.es); });
  $('#speak-btn2')?.addEventListener('click', () => speakSpanish(card.es));
  $('#prev-btn')?.addEventListener('click', () => step(-1));
  $('#next-btn')?.addEventListener('click', () => step(1));
  mainEl.querySelectorAll('[data-grade]').forEach((btn) => {
    btn.addEventListener('click', () => grade(btn.dataset.grade));
  });
}

function renderQuiz() {
  const cards = quizDeck(queue.length ? queue : currentIds(), currentPool());
  const card = cards[queueIdx % cards.length];
  if (!card) {
    mainEl.innerHTML = '<p class="empty">暂无测验题</p>';
    return;
  }
  currentQuiz = makeQuiz(card, currentPool());
  progressEl.textContent = progressLabel();

  mainEl.innerHTML = `
    <p class="quiz-prompt">${currentQuiz.prompt}</p>
    ${currentQuiz.hint ? `<p class="card-hint">${currentQuiz.hint}</p>` : ''}
    <div class="options" id="quiz-options"></div>
    <div class="row nav">
      <button type="button" class="secondary" id="quiz-speak">🔊 朗读</button>
      <button type="button" class="secondary" id="quiz-next">下一题 →</button>
    </div>
  `;

  const opts = $('#quiz-options');
  for (const opt of currentQuiz.options) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => answerQuiz(opt, btn));
    opts.appendChild(btn);
  }
  $('#quiz-speak')?.addEventListener('click', () => speakSpanish(card.es));
  $('#quiz-next')?.addEventListener('click', () => step(1));
}

function answerQuiz(choice, btn) {
  if (!currentQuiz) return;
  const ok = choice === currentQuiz.correct;
  mainEl.querySelectorAll('.opt-btn').forEach((b) => {
    b.disabled = true;
    if (b.textContent === currentQuiz.correct) b.classList.add('correct');
  });
  if (!ok) btn.classList.add('wrong');
  setStatus(ok ? '¡Correcto! 答对了' : `正确答案：${currentQuiz.correct}`, ok ? 'ok' : 'warn');

  const card = currentPool().find((c) => c.es === currentQuiz.prompt);
  if (card) {
    const id = card.id;
    srs[id] = gradeCard(srs[id] ?? defaultState(), ok ? 'good' : 'again');
    saveSrs(srs);
    refreshStats();
  }
}

function renderConj() {
  const pool = filterConjugation(category);
  const ids = pool.map((c) => c.id);
  const deck = conjDeck(queue.length ? queue.filter((id) => ids.includes(id)) : ids, pool);
  currentConj = deck[queueIdx % deck.length] ?? null;
  if (!currentConj) {
    mainEl.innerHTML = '<p class="empty">暂无变位题</p>';
    return;
  }
  const p = conjPrompt(currentConj);
  progressEl.textContent = progressLabel();

  mainEl.innerHTML = `
    <div class="conj-card">
      <p class="conj-line1">${p.line1}</p>
      <p class="conj-line2">${p.line2}</p>
      <div class="row">
        <input id="conj-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${p.placeholder}" />
        <button type="button" id="conj-check">检查</button>
      </div>
      <p id="conj-feedback" class="feedback"></p>
    </div>
    <div class="row nav">
      <button type="button" class="secondary" id="conj-hint">提示</button>
      <button type="button" class="secondary" id="conj-next">下一题 →</button>
    </div>
    <div class="row">
      <button type="button" class="secondary mic-btn" id="mic-pronounce">🎤 跟读变位</button>
    </div>
  `;

  const input = $('#conj-input');
  const feedback = $('#conj-feedback');
  $('#conj-check')?.addEventListener('click', () => {
    const ok = checkConjugation(input.value, p.answer);
    feedback.textContent = ok ? `✓ ${p.answer}` : `✗ 正确答案：${p.answer}`;
    feedback.dataset.kind = ok ? 'ok' : 'err';
    setStatus(ok ? '变位正确' : '再试一次', ok ? 'ok' : 'warn');
    srs[currentConj.id] = gradeCard(srs[currentConj.id] ?? defaultState(), ok ? 'good' : 'again');
    saveSrs(srs);
    refreshStats();
  });
  input?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') $('#conj-check')?.click();
  });
  $('#conj-hint')?.addEventListener('click', () => {
    feedback.textContent = `首字母：${p.answer[0]}… (${p.answer.length} 字母)`;
    feedback.dataset.kind = '';
  });
  $('#conj-next')?.addEventListener('click', () => step(1));
  input?.focus();
}

function render() {
  renderTabs();
  if (mode === 'learn') renderLearn();
  else if (mode === 'quiz') renderQuiz();
  else renderConj();
  for (const hook of renderHooks) hook();
}

function setMode(next) {
  mode = /** @type {*} */ (next);
  queueIdx = 0;
  flipped = false;
  render();
}

function toggleFlip() {
  flipped = !flipped;
  const fc = $('#flashcard');
  if (fc) fc.classList.toggle('flipped', flipped);
  const flipBtn = $('#flip-btn');
  if (flipBtn) flipBtn.textContent = flipped ? '看西班牙语' : '看中文';
  $('#grade-row')?.classList.toggle('hidden', !flipped);
}

function grade(rating) {
  const card = currentCard();
  if (!card) return;
  srs[card.id] = gradeCard(srs[card.id] ?? defaultState(), /** @type {*} */ (rating));
  saveSrs(srs);
  refreshStats();
  setStatus('已记录', 'ok');
  step(1);
}

function step(delta) {
  if (!queue.length) rebuildQueue();
  queueIdx = (queueIdx + delta + queue.length) % queue.length;
  flipped = false;
  currentQuiz = null;
  render();
}

function resetProgress() {
  if (!confirm('清除本机学习进度？')) return;
  srs = {};
  saveSrs(srs);
  rebuildQueue();
  render();
  setStatus('进度已重置', 'ok');
}

modeTabs?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-mode]');
  if (!btn) return;
  setMode(btn.dataset.mode);
});

catSelect?.addEventListener('change', () => {
  category = catSelect.value;
  rebuildQueue();
  render();
});

$('#reset-progress')?.addEventListener('click', resetProgress);

let startMicPronounce = () => {};

const smart = initSmartDevices({
  step,
  toggleFlip,
  grade,
  speak: speakCurrent,
  stopSpeak,
  setMode,
  pronounce: () => startMicPronounce(),
  getCard: () => currentCard(),
  getConjAnswer: () => currentConj?.answer ?? null,
  getMode: () => mode,
  setStatus,
  onPronounceOk: () => {
    if (mode === 'conj' && currentConj) {
      srs[currentConj.id] = gradeCard(srs[currentConj.id] ?? defaultState(), 'good');
      saveSrs(srs);
      refreshStats();
      setStatus('变位发音正确', 'ok');
      step(1);
    }
  },
  onRender: (cb) => { renderHooks.push(cb); },
});
startMicPronounce = smart.startMicPronounce;

window.onWearableGesture = (name, detail) => {
  if (name === 'tilt') {
    if (detail?.dir === 'left') step(-1);
    else if (detail?.dir === 'right') step(1);
    else if (detail?.dir === 'up' && mode === 'learn') toggleFlip();
    else if (detail?.dir === 'down' && mode === 'learn') speakCurrent();
  } else if (name === 'shake') {
    if (mode === 'learn') {
      if (!flipped) toggleFlip();
      else grade('good');
    } else step(1);
  } else if (name === 'tap') {
    if (mode === 'learn') toggleFlip();
    else if (mode === 'quiz') speakCurrent();
  }
};

renderCategories();
rebuildQueue();
render();
