/**
 * Smart glasses (narrow FOV + voice), smart mic (pronunciation), smart headphones (MediaSession).
 */

/** @typedef {{
 *   step: (delta: number) => void,
 *   toggleFlip: () => void,
 *   grade: (rating: string) => void,
 *   speak: () => void,
 *   stopSpeak: () => void,
 *   setMode: (mode: string) => void,
 *   pronounce: () => void,
 *   getCard: () => { es: string, zh: string } | null,
 *   getConjAnswer: () => string | null,
 *   getMode: () => string,
 *   setStatus: (text: string, kind?: string) => void,
 *   onPronounceOk: () => void,
 *   onRender: (cb: () => void) => void,
 * }} SmartDeviceActions */

/** 智能眼镜窄 FOV：宽 ≤420 且高 ≤340，或宽 ≤340 且高 ≤420 */
export function isGlassesMode() {
  const w = Math.min(window.innerWidth, screen.width || 9999);
  const h = Math.min(window.innerHeight, screen.height || 9999);
  return (w <= 420 && h <= 340) || (w <= 340 && h <= 420);
}

/** @param {string} s */
export function normalizeSpanish(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[¿?¡!,."']/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * @param {string} spoken
 * @param {string} expected
 */
export function matchPronunciation(spoken, expected) {
  const a = normalizeSpanish(spoken);
  const b = normalizeSpanish(expected);
  if (!a || !b) return false;
  if (a === b) return true;
  if (a.includes(b) || b.includes(a)) return true;
  const aw = a.split(/\s+/);
  const bw = b.split(/\s+/);
  const overlap = aw.filter((w) => bw.includes(w)).length;
  return overlap >= Math.ceil(bw.length * 0.6);
}

/**
 * @param {string} text
 * @returns {string|null}
 */
export function parseVoiceCommand(text) {
  const t = text.trim().toLowerCase();
  if (!t) return null;

  if (/下一个|下一题|下一|siguiente|next|adelante/.test(t)) return 'next';
  if (/上一个|上一题|上一|anterior|prev|atrás|atras/.test(t)) return 'prev';
  if (/翻面|翻转|voltear|flip|girar|ver/.test(t)) return 'flip';
  if (/朗读|读出来|leer|speak|hablar|pronuncia/.test(t)) return 'speak';
  if (/记住|记住了|correcto|good|bien|fácil|facil|easy/.test(t)) return 'good';
  if (/模糊|hard|difícil|dificil/.test(t)) return 'hard';
  if (/忘了|不会|olvid|again|mal|no/.test(t)) return 'again';
  if (/闪卡|卡片|tarjeta|learn|estudiar/.test(t)) return 'mode-learn';
  if (/测验|选择|quiz|examen|prueba/.test(t)) return 'mode-quiz';
  if (/变位|conjug/.test(t)) return 'mode-conj';
  if (/跟读|发音|pronunc|repetir|micrófono|microfono/.test(t)) return 'pronounce';
  if (/停|暂停|stop|parar|silencio/.test(t)) return 'stop';

  return null;
}

function getSpeechRecognition() {
  const w = window;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** @param {SmartDeviceActions} actions */
function dispatchCommand(cmd, actions) {
  switch (cmd) {
    case 'next': actions.step(1); break;
    case 'prev': actions.step(-1); break;
    case 'flip': actions.toggleFlip(); break;
    case 'speak': actions.speak(); break;
    case 'good': actions.grade('good'); break;
    case 'hard': actions.grade('hard'); break;
    case 'again': actions.grade('again'); break;
    case 'mode-learn': actions.setMode('learn'); break;
    case 'mode-quiz': actions.setMode('quiz'); break;
    case 'mode-conj': actions.setMode('conj'); break;
    case 'pronounce': actions.pronounce(); break;
    case 'stop': actions.stopSpeak(); break;
    default: break;
  }
}

/** @param {SmartDeviceActions} actions */
export function initSmartDevices(actions) {
  const glassesDot = document.getElementById('glasses-dot');
  const micDot = document.getElementById('mic-dot');
  const hpDot = document.getElementById('headphone-dot');
  const enableBtn = document.getElementById('smart-enable');

  let glassesRec = null;
  let micRec = null;
  let micListening = false;
  let pronounceMode = false;
  /** @type {HTMLAudioElement|null} */
  let silentAudio = null;

  function setDot(el, state) {
    if (!el) return;
    el.classList.remove('active', 'listening', 'command');
    if (state) el.classList.add(state);
  }

  function syncGlassesLayout() {
    const on = isGlassesMode();
    document.body.classList.toggle('glasses-mode', on);
    if (on) startGlassesVoice();
    else stopGlassesVoice();
    if (glassesDot) glassesDot.title = on ? '智能眼镜模式已启用' : '智能眼镜（窄屏自动启用）';
  }

  function stopGlassesVoice() {
    if (glassesRec) {
      try { glassesRec.stop(); } catch { /* */ }
      glassesRec = null;
    }
    setDot(glassesDot, null);
  }

  function startGlassesVoice() {
    const SR = getSpeechRecognition();
    if (!SR || glassesRec) return;

    glassesRec = new SR();
    glassesRec.lang = 'es-ES';
    glassesRec.continuous = true;
    glassesRec.interimResults = false;
    glassesRec.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const t = e.results[i][0].transcript;
        const cmd = parseVoiceCommand(t);
        if (cmd) {
          setDot(glassesDot, 'command');
          dispatchCommand(cmd, actions);
          setTimeout(() => setDot(glassesDot, 'listening'), 600);
        }
      }
    };
    glassesRec.onerror = () => setDot(glassesDot, null);
    glassesRec.onend = () => {
      if (isGlassesMode()) {
        try { glassesRec?.start(); setDot(glassesDot, 'listening'); } catch { /* */ }
      }
    };
    try {
      glassesRec.start();
      setDot(glassesDot, 'listening');
    } catch { /* */ }
  }

  function stopMic() {
    pronounceMode = false;
    micListening = false;
    if (micRec) {
      try { micRec.stop(); } catch { /* */ }
      micRec = null;
    }
    setDot(micDot, null);
  }

  function startMicPronounce() {
    const SR = getSpeechRecognition();
    if (!SR) {
      actions.setStatus('此设备不支持语音识别', 'warn');
      return;
    }
    stopMic();

    const expected = actions.getMode() === 'conj'
      ? actions.getConjAnswer()
      : actions.getCard()?.es;
    if (!expected) {
      actions.setStatus('当前没有可跟读的内容', 'warn');
      return;
    }

    pronounceMode = true;
    micListening = true;
    micRec = new SR();
    micRec.lang = 'es-ES';
    micRec.continuous = false;
    micRec.interimResults = false;
    micRec.onstart = () => setDot(micDot, 'listening');
    micRec.onresult = (e) => {
      const spoken = e.results[0]?.[0]?.transcript ?? '';
      const ok = matchPronunciation(spoken, expected);
      actions.setStatus(
        ok ? `¡Muy bien! 发音正确：${spoken}` : `再试一次。听到：${spoken}`,
        ok ? 'ok' : 'warn',
      );
      if (ok && actions.getMode() === 'learn') actions.grade('good');
      else if (ok) actions.onPronounceOk();
      setDot(micDot, ok ? 'active' : 'command');
      setTimeout(() => setDot(micDot, null), 1200);
    };
    micRec.onerror = () => {
      actions.setStatus('麦克风未听清，请再试', 'warn');
      setDot(micDot, null);
    };
    micRec.onend = () => {
      micListening = false;
      pronounceMode = false;
    };
    try {
      micRec.start();
      actions.setStatus('请用西班牙语跟读…', 'busy');
    } catch {
      actions.setStatus('无法启动麦克风', 'err');
    }
  }

  function setupHeadphones() {
    if (!navigator.mediaSession) return;

    navigator.mediaSession.setActionHandler('previoustrack', () => actions.step(-1));
    navigator.mediaSession.setActionHandler('nexttrack', () => actions.step(1));
    navigator.mediaSession.setActionHandler('play', () => actions.speak());
    navigator.mediaSession.setActionHandler('pause', () => actions.stopSpeak());
    navigator.mediaSession.setActionHandler('seekbackward', () => actions.step(-1));
    navigator.mediaSession.setActionHandler('seekforward', () => actions.step(1));

    setDot(hpDot, 'active');
    if (hpDot) hpDot.title = '智能耳机：线控上一曲/下一曲 · 播放/暂停朗读';
  }

  /** @param {{ title?: string, artist?: string }} meta */
  function updateMediaSession(meta) {
    if (!navigator.mediaSession) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: meta.title ?? 'Espa Coach',
      artist: meta.artist ?? '西班牙语自学',
      album: 'Espa Coach',
    });
  }

  async function ensureSilentAudio() {
    if (silentAudio) return silentAudio;
    silentAudio = new Audio(
      'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA',
    );
    silentAudio.loop = true;
    silentAudio.volume = 0.01;
    return silentAudio;
  }

  async function enableAll() {
    syncGlassesLayout();

    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        stream.getTracks().forEach((t) => t.stop());
        setDot(micDot, 'active');
        if (micDot) micDot.title = '智能麦克风：点击「跟读」或说「跟读」';
      }
    } catch {
      actions.setStatus('麦克风权限未授予', 'warn');
    }

    setupHeadphones();
    try {
      const audio = await ensureSilentAudio();
      await audio.play();
    } catch { /* headset keys may still work via MediaSession on some devices */ }

    if (enableBtn) enableBtn.textContent = '智能设备已启用';
    actions.setStatus('眼镜/麦克风/耳机已就绪', 'ok');
  }

  window.addEventListener('resize', syncGlassesLayout);

  actions.onRender(() => {
    syncGlassesLayout();
    const card = actions.getCard();
    if (card) {
      updateMediaSession({ title: card.es, artist: card.zh });
    } else if (actions.getMode() === 'conj') {
      updateMediaSession({ title: actions.getConjAnswer() ?? '变位练习', artist: 'Espa Coach' });
    }
  });

  if (enableBtn) {
    enableBtn.addEventListener('click', () => enableAll().catch(() => {}));
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('#mic-pronounce')) startMicPronounce();
  });

  syncGlassesLayout();

  return {
    startMicPronounce,
    stopMic,
    updateMediaSession,
    isGlassesMode,
  };
}
