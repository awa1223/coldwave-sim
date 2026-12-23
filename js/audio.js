// 《寒潮末日模拟器 v6.0》纯静态 Web Audio 极寒风雪与多巴胺音效引擎（零外部音频依赖）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  let ctx = null;
  let windNode = null;
  let windGain = null;
  let enabled = false;

  function ensureCtx() {
    if (!ctx && typeof window !== 'undefined') {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) ctx = new AC();
    }
    if (ctx && ctx.state === 'suspended') {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function startWind() {
    const c = ensureCtx();
    if (!c || windNode) return;
    try {
      const bufSize = c.sampleRate * 2;
      const buf = c.createBuffer(1, bufSize, c.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (last + 0.02 * white) / 1.02;
        last = data[i];
        data[i] *= 2.4;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 340;
      filter.Q.value = 1.6;

      const gain = c.createGain();
      gain.gain.value = 0.05;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
      windNode = src;
      windGain = gain;
    } catch (e) {}
  }

  function stopWind() {
    try {
      if (windNode) { windNode.stop(); windNode.disconnect(); }
      if (windGain) windGain.disconnect();
    } catch (e) {}
    windNode = null;
    windGain = null;
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) {
      startWind();
      playTone(520, 0.09, 'sine', 0.06);
    } else {
      stopWind();
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function playTone(freq, dur, type, vol) {
    if (!enabled) return;
    const c = ensureCtx();
    if (!c) return;
    try {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type || 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol || 0.05, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + (dur || 0.12));
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start();
      osc.stop(c.currentTime + (dur || 0.12));
    } catch (e) {}
  }

  function playClick() { playTone(440, 0.06, 'triangle', 0.04); }
  function playWarm() { playTone(523.25, 0.14, 'sine', 0.05); setTimeout(() => playTone(659.25, 0.18, 'sine', 0.05), 70); }
  function playSlap() { playTone(587.33, 0.10, 'triangle', 0.07); setTimeout(() => playTone(880, 0.16, 'triangle', 0.07), 65); }
  function playWarn() { playTone(220, 0.18, 'sawtooth', 0.04); }
  function playEnding() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      setTimeout(() => playTone(f, 0.28, 'sine', 0.05), idx * 110);
    });
  }

  HC3.Audio = { toggle, isEnabled, playClick, playWarm, playSlap, playWarn, playEnding };
})(typeof window !== 'undefined' ? window : globalThis);
