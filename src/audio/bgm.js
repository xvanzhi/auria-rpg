/* ============================================================
   音效系统 — 8-bit BGM & 交互音效
   使用 Web Audio API 在浏览器端合成
   ============================================================ */

let audioCtx = null;
let masterGain = null;
let bgmGain = null;
let sfxGain = null;

let isMuted = false;
let bgmPlaying = false;
let currentOscillators = [];
let bgmTimeout = null;

/* ---- 音高频率表 (C4-B5) ---- */
const NOTES = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00,
  A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
  F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77, C6: 1046.50,
  REST: 0
};

/* ---- BGM 旋律 (简单 8-bit 循环) ---- */
const MELODY = [
  // 乐句 1 — 上行
  { note: 'E4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'A4', dur: 0.25 },
  { note: 'C5', dur: 0.25 },
  { note: 'D5', dur: 0.25 },
  { note: 'C5', dur: 0.25 },
  { note: 'A4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  // 乐句 2 — 下行变奏
  { note: 'E4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'B4', dur: 0.25 },
  { note: 'D5', dur: 0.25 },
  { note: 'C5', dur: 0.25 },
  { note: 'A4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'E4', dur: 0.25 },
  // 乐句 3 — 低音铺垫
  { note: 'A4', dur: 0.25 },
  { note: 'B4', dur: 0.25 },
  { note: 'C5', dur: 0.5 },
  { note: 'REST', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'A4', dur: 0.25 },
  { note: 'B4', dur: 0.5 },
  { note: 'REST', dur: 0.25 },
  // 乐句 4 — 结束感
  { note: 'C5', dur: 0.25 },
  { note: 'B4', dur: 0.25 },
  { note: 'A4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'E4', dur: 0.25 },
  { note: 'G4', dur: 0.25 },
  { note: 'A4', dur: 0.5 },
  { note: 'REST', dur: 0.25 },
];

/* ---- 低音声部 (简单的根音伴奏) ---- */
const BASS_LINE = [
  { note: 'C3', dur: 0.5 },
  { note: 'G3', dur: 0.5 },
  { note: 'A3', dur: 0.5 },
  { note: 'E3', dur: 0.5 },
  { note: 'F3', dur: 0.5 },
  { note: 'C3', dur: 0.5 },
  { note: 'G3', dur: 1.0 },
];

/**
 * 初始化音频上下文（必须在用户交互后调用）
 */
function initAudio() {
  if (audioCtx) return;

  audioCtx = new (window.AudioContext || window.webkitAudioContext)();

  // 主音量
  masterGain = audioCtx.createGain();
  masterGain.gain.value = 0.5;
  masterGain.connect(audioCtx.destination);

  // BGM 音量
  bgmGain = audioCtx.createGain();
  bgmGain.gain.value = 0.3;
  bgmGain.connect(masterGain);

  // SFX 音量
  sfxGain = audioCtx.createGain();
  sfxGain.gain.value = 0.5;
  sfxGain.connect(masterGain);
}

/**
 * 播放一个 8-bit 音符
 */
function playNote(frequency, duration, type = 'square', gainNode = bgmGain) {
  if (!audioCtx || !frequency) return null;

  const osc = audioCtx.createOscillator();
  const env = audioCtx.createGain();

  osc.type = type;
  osc.frequency.value = frequency;

  // 包络：平滑起音和释音
  const now = audioCtx.currentTime;
  env.gain.setValueAtTime(0, now);
  env.gain.linearRampToValueAtTime(0.7, now + 0.02);
  env.gain.setValueAtTime(0.7, now + duration - 0.05);
  env.gain.linearRampToValueAtTime(0, now + duration);

  osc.connect(env);
  env.connect(gainNode);

  osc.start(now);
  osc.stop(now + duration + 0.05);

  return { osc, env };
}

/**
 * 播放旋律序列
 */
function playSequence(seq, gainNode, type = 'square', tempoMultiplier = 1) {
  if (!audioCtx) return [];
  const started = [];
  let time = 0;

  seq.forEach(item => {
    if (item.note === 'REST') {
      time += item.dur * tempoMultiplier;
      return;
    }

    const freq = NOTES[item.note];
    if (!freq) {
      time += item.dur * tempoMultiplier;
      return;
    }

    const dur = item.dur * tempoMultiplier;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();

    osc.type = type;
    osc.frequency.value = freq;

    env.gain.setValueAtTime(0, now + time);
    env.gain.linearRampToValueAtTime(0.6, now + time + 0.02);
    env.gain.setValueAtTime(0.6, now + time + dur - 0.04);
    env.gain.linearRampToValueAtTime(0, now + time + dur);

    osc.connect(env);
    env.connect(gainNode);

    osc.start(now + time);
    osc.stop(now + time + dur + 0.05);

    started.push({ osc, env, endTime: time + dur });
    time += dur;
  });

  return started;
}

/* ============================================================
   对外接口
   ============================================================ */

/**
 * 开始播放 BGM（需用户交互后调用）
 */
export function playBGM() {
  initAudio();
  if (bgmPlaying || !audioCtx) return;
  bgmPlaying = true;

  // 如果被静音则不播放
  if (isMuted) {
    bgmPlaying = false;
    return;
  }

  scheduleBGM();
}

function scheduleBGM() {
  if (!bgmPlaying || !audioCtx) return;

  const tempoMul = 0.4; // 播放速度

  // 旋律
  const melodyResult = playSequence(MELODY, bgmGain, 'square', tempoMul);
  currentOscillators.push(...melodyResult.map(r => r.osc));

  // 低音（延迟一点开始）
  setTimeout(() => {
    const bassResult = playSequence(BASS_LINE, bgmGain, 'triangle', tempoMul * 1.5);
    currentOscillators.push(...bassResult.map(r => r.osc));
  }, 200);

  // 计算旋律总时长，循环播放
  const totalDur = MELODY.reduce((sum, item) => sum + item.dur * tempoMul, 0) * 1000;

  bgmTimeout = setTimeout(() => {
    if (bgmPlaying) scheduleBGM();
  }, totalDur + 100);
}

/**
 * 播放点击确认音
 */
export function playClickSFX() {
  if (isMuted) return;
  initAudio();
  if (!audioCtx) return;

  playNote(NOTES.C5, 0.1, 'square', sfxGain);
}

/**
 * 播放弹窗打开音效
 */
export function playOpenSFX() {
  if (isMuted) return;
  initAudio();
  if (!audioCtx) return;

  if (!audioCtx) return;

  // 上升音阶
  const now = audioCtx.currentTime;
  const notes = [NOTES.E4, NOTES.G4, NOTES.C5];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, now + i * 0.06);
    env.gain.linearRampToValueAtTime(0.5, now + i * 0.06 + 0.02);
    env.gain.linearRampToValueAtTime(0, now + i * 0.06 + 0.12);
    osc.connect(env);
    env.connect(sfxGain);
    osc.start(now + i * 0.06);
    osc.stop(now + i * 0.06 + 0.15);
  });
}

/**
 * 播放弹窗关闭音效
 */
export function playCloseSFX() {
  if (isMuted) return;
  initAudio();
  if (!audioCtx) return;

  // 下降音
  const now = audioCtx.currentTime;
  const notes = [NOTES.C5, NOTES.G4, NOTES.E4];
  notes.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const env = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.value = freq;
    env.gain.setValueAtTime(0, now + i * 0.05);
    env.gain.linearRampToValueAtTime(0.4, now + i * 0.05 + 0.01);
    env.gain.linearRampToValueAtTime(0, now + i * 0.05 + 0.1);
    osc.connect(env);
    env.connect(sfxGain);
    osc.start(now + i * 0.05);
    osc.stop(now + i * 0.05 + 0.12);
  });
}

/**
 * 切换静音
 * @returns {boolean} 当前静音状态 (true=已静音)
 */
export function toggleMute() {
  isMuted = !isMuted;

  if (masterGain) {
    masterGain.gain.value = isMuted ? 0 : 0.5;
  }

  if (isMuted) {
    // 停止 BGM
    bgmPlaying = false;
    if (bgmTimeout) {
      clearTimeout(bgmTimeout);
      bgmTimeout = null;
    }
    // 停止所有振荡器
    currentOscillators.forEach(osc => {
      try { osc.stop(); } catch (e) { /* 可能已经停止 */ }
    });
    currentOscillators = [];
  } else {
    // 恢复 BGM
    playBGM();
  }

  return isMuted;
}

/**
 * 获取当前静音状态
 */
export function getMuted() {
  return isMuted;
}

/**
 * 首次交互时初始化音频（浏览器自动播放策略）
 */
export function initOnInteraction() {
  initAudio();
  if (!audioCtx) return;
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}
