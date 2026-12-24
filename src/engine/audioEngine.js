/**
 * Studio Audio Engine
 * - Real-time Web Audio API frequency analyzer for live waveform/equalizer canvas
 * - Graceful animated fallback when playing local file:// or TTS
 * - A-B Loop for Micro-Listening Dictation
 * - Playback speed (0.75x - 1.25x), ±5s skip, CD-IELTS single-play Exam Lock
 * - Drop-in local MP3 blob loading + Tapescript Web Speech API fallback (en-GB preferred)
 */

export class StudioAudioEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = 'metadata';
    this.audioCtx = null;
    this.analyser = null;
    this.sourceNode = null;
    this.freqData = null;
    this.webAudioConnected = false;

    this.loopA = null;
    this.loopB = null;
    this.examLocked = false;
    this.hasPlayedOnceInExam = false;
    this.customObjectUrl = null;
    this.ttsActive = false;
    this.ttsPaused = false;
    this.listeners = new Set();

    this._bindAudioEvents();
  }

  _bindAudioEvents() {
    const emit = (type) => this._emit({ type, state: this.getState() });
    this.audio.addEventListener('play', () => {
      this._ensureAudioContext();
      emit('play');
    });
    this.audio.addEventListener('pause', () => emit('pause'));
    this.audio.addEventListener('ended', () => {
      if (this.examLocked) this.hasPlayedOnceInExam = true;
      emit('ended');
    });
    this.audio.addEventListener('loadedmetadata', () => emit('loaded'));
    this.audio.addEventListener('timeupdate', () => {
      if (this.loopA !== null && this.loopB !== null && this.audio.currentTime >= this.loopB) {
        this.audio.currentTime = this.loopA;
      }
      emit('time');
    });
    this.audio.addEventListener('error', () => emit('error'));
  }

  _ensureAudioContext() {
    if (this.webAudioConnected) {
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.audioCtx = new AC();
      this.analyser = this.audioCtx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.78;
      this.sourceNode = this.audioCtx.createMediaElementSource(this.audio);
      this.sourceNode.connect(this.analyser);
      this.analyser.connect(this.audioCtx.destination);
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);
      this.webAudioConnected = true;
    } catch {
      // Graceful fallback to synthetic waveform visualization
      this.webAudioConnected = false;
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit(evt) {
    for (const fn of this.listeners) {
      try { fn(evt); } catch { /* noop */ }
    }
  }

  loadSource(src, { rate = 1.0, volume = 0.9, examLocked = false } = {}) {
    this.stopAll();
    this.loopA = null;
    this.loopB = null;
    this.examLocked = examLocked;
    this.hasPlayedOnceInExam = false;
    if (this.customObjectUrl) {
      URL.revokeObjectURL(this.customObjectUrl);
      this.customObjectUrl = null;
    }
    if (src) {
      this.audio.src = src;
      this.audio.playbackRate = rate;
      this.audio.volume = volume;
      this.audio.load();
    } else {
      this.audio.removeAttribute('src');
      this.audio.load();
    }
    this._emit({ type: 'source', state: this.getState() });
  }

  loadLocalFile(file) {
    if (!file) return;
    this.stopAll();
    if (this.customObjectUrl) URL.revokeObjectURL(this.customObjectUrl);
    this.customObjectUrl = URL.createObjectURL(file);
    this.audio.src = this.customObjectUrl;
    this.audio.load();
    this._emit({ type: 'source', state: this.getState(), customName: file.name });
  }

  setExamLock(locked) {
    this.examLocked = locked;
    if (!locked) this.hasPlayedOnceInExam = false;
    this._emit({ type: 'lock', state: this.getState() });
  }

  togglePlay() {
    if (!this.audio.src) return;
    if (this.audio.paused) {
      if (this.examLocked && this.hasPlayedOnceInExam) return;
      this.stopTts();
      this.audio.play().catch(() => {});
    } else {
      if (this.examLocked) return; // Real CD-IELTS does not allow pausing mid-audio
      this.audio.pause();
    }
  }

  seek(seconds) {
    if (this.examLocked || !this.audio.duration) return;
    this.audio.currentTime = Math.max(0, Math.min(this.audio.duration, seconds));
    this._emit({ type: 'time', state: this.getState() });
  }

  skip(delta) {
    if (this.examLocked || !this.audio.duration) return;
    this.seek(this.audio.currentTime + delta);
  }

  setRate(rate) {
    if (this.examLocked) return;
    this.audio.playbackRate = rate;
    this._emit({ type: 'rate', state: this.getState() });
  }

  setVolume(vol) {
    this.audio.volume = Math.max(0, Math.min(1, vol));
    this._emit({ type: 'volume', state: this.getState() });
  }

  toggleLoopPoint() {
    if (this.examLocked || !this.audio.duration) return;
    if (this.loopA === null) {
      this.loopA = this.audio.currentTime;
    } else if (this.loopB === null) {
      const cur = this.audio.currentTime;
      if (cur > this.loopA + 1) {
        this.loopB = cur;
        this.audio.currentTime = this.loopA;
      } else {
        this.loopA = null;
      }
    } else {
      this.loopA = null;
      this.loopB = null;
    }
    this._emit({ type: 'loop', state: this.getState() });
  }

  clearLoop() {
    this.loopA = null;
    this.loopB = null;
    this._emit({ type: 'loop', state: this.getState() });
  }

  // ---- Tapescript Speech Fallback (for activities without MP3) ----
  speakTapescript(lines = [], rate = 0.96) {
    if (!('speechSynthesis' in window) || !lines.length) return false;
    this.stopAll();
    const text = lines.map((l) => (l.speaker ? `${l.speaker}. ${l.text}` : l.text)).join(' ... ');
    const utter = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const gbVoice = voices.find((v) => /en-GB/i.test(v.lang)) || voices.find((v) => /^en/i.test(v.lang));
    if (gbVoice) utter.voice = gbVoice;
    utter.lang = 'en-GB';
    utter.rate = rate;
    utter.onstart = () => {
      this.ttsActive = true;
      this.ttsPaused = false;
      this._emit({ type: 'tts', state: this.getState() });
    };
    utter.onend = () => {
      this.ttsActive = false;
      this.ttsPaused = false;
      this._emit({ type: 'tts', state: this.getState() });
    };
    utter.onerror = () => {
      this.ttsActive = false;
      this.ttsPaused = false;
      this._emit({ type: 'tts', state: this.getState() });
    };
    window.speechSynthesis.speak(utter);
    return true;
  }

  toggleTtsPause() {
    if (!('speechSynthesis' in window) || !this.ttsActive) return;
    if (this.ttsPaused) {
      window.speechSynthesis.resume();
      this.ttsPaused = false;
    } else {
      window.speechSynthesis.pause();
      this.ttsPaused = true;
    }
    this._emit({ type: 'tts', state: this.getState() });
  }

  stopTts() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.ttsActive = false;
    this.ttsPaused = false;
  }

  stopAll() {
    try { this.audio.pause(); } catch { /* noop */ }
    this.stopTts();
  }

  getVisualizerBars(barCount = 28) {
    const isPlaying = (!this.audio.paused && !!this.audio.src) || (this.ttsActive && !this.ttsPaused);
    if (!isPlaying) {
      return Array.from({ length: barCount }, (_, i) => 0.1 + 0.06 * Math.sin(i * 0.6));
    }
    if (this.webAudioConnected && this.analyser && this.freqData && !this.ttsActive) {
      this.analyser.getByteFrequencyData(this.freqData);
      const sum = this.freqData.reduce((a, b) => a + b, 0);
      if (sum > 20) {
        const bars = [];
        for (let i = 0; i < barCount; i++) {
          const idx = Math.min(this.freqData.length - 1, Math.floor((i / barCount) * (this.freqData.length * 0.85)));
          bars.push(Math.max(0.12, this.freqData[idx] / 255));
        }
        return bars;
      }
    }
    // Smooth organic acoustic fallback wave
    const t = performance.now() / 160;
    return Array.from({ length: barCount }, (_, i) => {
      const centerWeight = 1 - Math.abs((i / (barCount - 1)) - 0.5) * 0.9;
      const wave = 0.35 + 0.35 * Math.sin(t + i * 0.55) + 0.25 * Math.cos(t * 1.4 - i * 0.85);
      return Math.max(0.14, Math.min(1, wave * centerWeight));
    });
  }

  getState() {
    return {
      hasSrc: Boolean(this.audio.src),
      playing: !this.audio.paused && Boolean(this.audio.src),
      currentTime: this.audio.currentTime || 0,
      duration: Number.isFinite(this.audio.duration) ? this.audio.duration : 0,
      rate: this.audio.playbackRate || 1,
      volume: this.audio.volume,
      loopA: this.loopA,
      loopB: this.loopB,
      examLocked: this.examLocked,
      hasPlayedOnceInExam: this.hasPlayedOnceInExam,
      ttsActive: this.ttsActive,
      ttsPaused: this.ttsPaused,
    };
  }
}

export function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const audioEngine = new StudioAudioEngine();
