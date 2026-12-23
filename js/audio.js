// 《寒潮末日模拟器 v30.0》纯静态 Web Audio 七层动态环境音效引擎（零外部依赖，无按钮点击音）
(function (root) {
  'use strict';
  const HC3 = (root.HC3 = root.HC3 || {});

  const PRESET_KEY = 'hc3_audio_preset';
  const VOLUME_KEY = 'hc3_audio_volume';
  const PRESET_GAIN = { mute: 0.0, standard: 0.68, immersive: 1.0 };
  const DEFAULT_VOLUME = 0.5;
  const LAYER_IDS = ['wind', 'hearth', 'sleet', 'heater', 'outdoor', 'radio', 'aurora'];

  let ctx = null;
  let masterGain = null;
  let compressor = null;
  let noiseBufs = null;
  let layers = {};
  let preset = 'standard';
  let volume = DEFAULT_VOLUME;
  let lastActivePreset = 'standard';
  let unlocked = false;
  let layerMuted = {
    wind: false, hearth: false, sleet: false,
    heater: false, outdoor: false, radio: false, aurora: false
  };
  let lastScene = null;
  let crackleTimer = null;
  let sleetTimer = null;
  let crunchTimer = null;
  let suspendTimer = null;

  try {
    const saved = root.localStorage && root.localStorage.getItem(PRESET_KEY);
    if (saved && Object.prototype.hasOwnProperty.call(PRESET_GAIN, saved)) {
      preset = saved;
      if (saved !== 'mute') lastActivePreset = saved;
    }
    const savedVol = root.localStorage && root.localStorage.getItem(VOLUME_KEY);
    if (savedVol !== null && savedVol !== undefined && savedVol !== '') {
      const v = Number(savedVol);
      if (Number.isFinite(v)) volume = Math.max(0, Math.min(1, v));
    }
  } catch (e) {}

  let warnUntil = 0;
  let endingBoostUntil = 0;
  function clamp(v, lo, hi) { if (!Number.isFinite(v)) return lo; return Math.max(lo, Math.min(hi, v)); }

  function createNoiseBuffers(ac) {
    const len = ac.sampleRate * 4;
    const white = ac.createBuffer(1, len, ac.sampleRate);
    const pink = ac.createBuffer(1, len, ac.sampleRate);
    const brown = ac.createBuffer(1, len, ac.sampleRate);

    const wd = white.getChannelData(0);
    const pd = pink.getChannelData(0);
    const bd = brown.getChannelData(0);

    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const r = Math.random() * 2 - 1;
      wd[i] = r;

      b0 = 0.99886 * b0 + r * 0.0555179;
      b1 = 0.99332 * b1 + r * 0.0750759;
      b2 = 0.96900 * b2 + r * 0.1538520;
      b3 = 0.86650 * b3 + r * 0.3104856;
      b4 = 0.55000 * b4 + r * 0.5329522;
      b5 = -0.7616 * b5 - r * 0.0168980;
      pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + r * 0.5362) * 0.045;
      b6 = r * 0.115926;

      lastOut = (lastOut + 0.02 * r) / 1.02;
      bd[i] = lastOut * 2.8;
    }
    return { white, pink, brown };
  }

  function makeLoopSource(ac, buffer) {
    const src = ac.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    src.start(0);
    return src;
  }

  function makeLayerGain(ac, target) {
    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, ac.currentTime);
    g.connect(target);
    return g;
  }

  function ensureGraph() {
    if (ctx && ctx.state === 'closed') { ctx = null; layers = {}; masterGain = null; compressor = null; }
    if (ctx) return true;
    const AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
    } catch (e) {
      return false;
    }

    compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -14;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.02;
    compressor.release.value = 0.25;
    compressor.connect(ctx.destination);

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    masterGain.connect(compressor);

    noiseBufs = createNoiseBuffers(ctx);

    // Layer 1: Blizzard Wind Bed (dual-band sweeping wind gusts)
    const windGain = makeLayerGain(ctx, masterGain);
    const windSrc = makeLoopSource(ctx, noiseBufs.brown);
    const windLow = ctx.createBiquadFilter();
    windLow.type = 'bandpass'; windLow.frequency.value = 220; windLow.Q.value = 1.1;
    const windHigh = ctx.createBiquadFilter();
    windHigh.type = 'bandpass'; windHigh.frequency.value = 540; windHigh.Q.value = 2.6;
    const windHighGain = ctx.createGain(); windHighGain.gain.value = 0.48;
    const lfoLow = ctx.createOscillator(); lfoLow.frequency.value = 0.06;
    const lfoLowAmt = ctx.createGain(); lfoLowAmt.gain.value = 85;
    lfoLow.connect(lfoLowAmt); lfoLowAmt.connect(windLow.frequency); lfoLow.start();
    const lfoHigh = ctx.createOscillator(); lfoHigh.frequency.value = 0.11;
    const lfoHighAmt = ctx.createGain(); lfoHighAmt.gain.value = 180;
    lfoHigh.connect(lfoHighAmt); lfoHighAmt.connect(windHigh.frequency); lfoHigh.start();
    windSrc.connect(windLow); windLow.connect(windGain);
    windSrc.connect(windHigh); windHigh.connect(windHighGain); windHighGain.connect(windGain);
    layers.wind = { gain: windGain, target: 0, low: windLow, high: windHigh };

    // Layer 2: Cozy Hearth / Fireplace Crackle
    const hearthGain = makeLayerGain(ctx, masterGain);
    const hearthSrc = makeLoopSource(ctx, noiseBufs.brown);
    const hearthLP = ctx.createBiquadFilter(); hearthLP.type = 'lowpass'; hearthLP.frequency.value = 155;
    const hearthBell = ctx.createBiquadFilter(); hearthBell.type = 'bandpass'; hearthBell.frequency.value = 96; hearthBell.Q.value = 2.0;
    hearthSrc.connect(hearthLP); hearthLP.connect(hearthGain);
    hearthSrc.connect(hearthBell); hearthBell.connect(hearthGain);
    layers.hearth = { gain: hearthGain, target: 0 };

    // Layer 3: Sleet / Ice Pellets on Glass
    const sleetGain = makeLayerGain(ctx, masterGain);
    layers.sleet = { gain: sleetGain, target: 0 };

    // Layer 4: Shelter Radiator / Kettle Hum
    const heaterGain = makeLayerGain(ctx, masterGain);
    const hOsc1 = ctx.createOscillator(); hOsc1.type = 'sine'; hOsc1.frequency.value = 58;
    const hOsc2 = ctx.createOscillator(); hOsc2.type = 'sine'; hOsc2.frequency.value = 116;
    const hOsc2G = ctx.createGain(); hOsc2G.gain.value = 0.22;
    const hSteamSrc = makeLoopSource(ctx, noiseBufs.pink);
    const hSteamLP = ctx.createBiquadFilter(); hSteamLP.type = 'lowpass'; hSteamLP.frequency.value = 220;
    const hSteamG = ctx.createGain(); hSteamG.gain.value = 0.35;
    hOsc1.connect(heaterGain); hOsc2.connect(hOsc2G); hOsc2G.connect(heaterGain);
    hSteamSrc.connect(hSteamLP); hSteamLP.connect(hSteamG); hSteamG.connect(heaterGain);
    hOsc1.start(); hOsc2.start();
    layers.heater = { gain: heaterGain, target: 0 };

    // Layer 5: Outdoor Snowstorm Exposure
    const outdoorGain = makeLayerGain(ctx, masterGain);
    const outSrc = makeLoopSource(ctx, noiseBufs.pink);
    const outHP = ctx.createBiquadFilter(); outHP.type = 'highpass'; outHP.frequency.value = 420;
    const outWhistle = ctx.createBiquadFilter(); outWhistle.type = 'bandpass'; outWhistle.frequency.value = 960; outWhistle.Q.value = 4.6;
    const outLfo = ctx.createOscillator(); outLfo.frequency.value = 0.17;
    const outLfoAmt = ctx.createGain(); outLfoAmt.gain.value = 240;
    outLfo.connect(outLfoAmt); outLfoAmt.connect(outWhistle.frequency); outLfo.start();
    outSrc.connect(outHP); outHP.connect(outdoorGain);
    outSrc.connect(outWhistle); outWhistle.connect(outdoorGain);
    layers.outdoor = { gain: outdoorGain, target: 0 };

    // Layer 6: Vintage Radio Static & Warm Tube Hum
    const radioGain = makeLayerGain(ctx, masterGain);
    const rSrc = makeLoopSource(ctx, noiseBufs.pink);
    const rBP = ctx.createBiquadFilter(); rBP.type = 'bandpass'; rBP.frequency.value = 1150; rBP.Q.value = 1.2;
    const rHum = ctx.createOscillator(); rHum.type = 'sine'; rHum.frequency.value = 100;
    const rHumG = ctx.createGain(); rHumG.gain.value = 0.08;
    const rFlutter = ctx.createOscillator(); rFlutter.frequency.value = 0.23;
    const rFlutterG = ctx.createGain(); rFlutterG.gain.value = 0.22;
    const rMod = ctx.createGain(); rMod.gain.value = 0.78;
    rFlutter.connect(rFlutterG); rFlutterG.connect(rMod.gain); rFlutter.start();
    rSrc.connect(rBP); rBP.connect(rMod); rMod.connect(radioGain);
    rHum.connect(rHumG); rHumG.connect(radioGain); rHum.start();
    layers.radio = { gain: radioGain, target: 0 };

    // Layer 7: Aurora / Deep-Space Harmonic Pad
    const auroraGain = makeLayerGain(ctx, masterGain);
    const aLP = ctx.createBiquadFilter(); aLP.type = 'lowpass'; aLP.frequency.value = 820;
    const aLfo = ctx.createOscillator(); aLfo.frequency.value = 0.04;
    const aLfoAmt = ctx.createGain(); aLfoAmt.gain.value = 340;
    aLfo.connect(aLfoAmt); aLfoAmt.connect(aLP.frequency); aLfo.start();
    [220.0, 329.63, 493.88].forEach((freq, idx) => {
      const o = ctx.createOscillator();
      o.type = idx === 0 ? 'sine' : 'triangle';
      o.frequency.value = freq;
      o.detune.value = (idx - 1) * 3.5;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.36 : 0.16;
      o.connect(g); g.connect(aLP); o.start();
    });
    aLP.connect(auroraGain);
    layers.aurora = { gain: auroraGain, target: 0 };

    startSchedulers();
    return true;
  }

  function scheduleCrackle() {
    if (crackleTimer) clearTimeout(crackleTimer);
    const delay = 190 + Math.random() * 430;
    crackleTimer = setTimeout(() => {
      if (ctx && ctx.state === 'running' && preset !== 'mute' && !layerMuted.hearth && layers.hearth && layers.hearth.target > 0.01) {
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = noiseBufs.white;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1100 + Math.random() * 2300;
        bp.Q.value = 3.2;
        const g = ctx.createGain();
        const peak = 0.12 + Math.random() * 0.24;
        const dur = 0.010 + Math.random() * 0.016;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(bp); bp.connect(g); g.connect(layers.hearth.gain);
        src.start(now, Math.random() * 2.5, dur + 0.01);

        if (Math.random() < 0.24) {
          const pop = ctx.createOscillator();
          pop.type = 'sine';
          pop.frequency.setValueAtTime(190 + Math.random() * 60, now);
          pop.frequency.exponentialRampToValueAtTime(65, now + 0.032);
          const pg = ctx.createGain();
          pg.gain.setValueAtTime(0.0001, now);
          pg.gain.linearRampToValueAtTime(0.09, now + 0.003);
          pg.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
          pop.connect(pg); pg.connect(layers.hearth.gain);
          pop.start(now); pop.stop(now + 0.04);
        }
      }
      scheduleCrackle();
    }, delay);
  }

  function scheduleSleet() {
    if (sleetTimer) clearTimeout(sleetTimer);
    const baseDelay = layers.sleet && layers.sleet.target > 0.05 ? 110 : 260;
    const delay = baseDelay + Math.random() * 440;
    sleetTimer = setTimeout(() => {
      if (ctx && ctx.state === 'running' && preset !== 'mute' && !layerMuted.sleet && layers.sleet && layers.sleet.target > 0.01) {
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = noiseBufs.white;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 2600 + Math.random() * 2600;
        bp.Q.value = 4.6;
        const g = ctx.createGain();
        const peak = 0.09 + Math.random() * 0.18;
        const dur = 0.012 + Math.random() * 0.018;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(peak, now + 0.002);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        src.connect(bp); bp.connect(g);
        if (ctx.createStereoPanner) {
          const pan = ctx.createStereoPanner();
          pan.pan.value = Math.random() * 1.4 - 0.7;
          g.connect(pan); pan.connect(layers.sleet.gain);
        } else {
          g.connect(layers.sleet.gain);
        }
        src.start(now, Math.random() * 3.0, dur + 0.01);
      }
      scheduleSleet();
    }, delay);
  }

  function scheduleCrunch() {
    if (crunchTimer) clearTimeout(crunchTimer);
    const delay = 2200 + Math.random() * 3600;
    crunchTimer = setTimeout(() => {
      if (ctx && ctx.state === 'running' && preset !== 'mute' && !layerMuted.outdoor && layers.outdoor && layers.outdoor.target > 0.05) {
        const now = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = noiseBufs.pink;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass'; bp.frequency.value = 680 + Math.random() * 420; bp.Q.value = 2.0;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.06, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
        src.connect(bp); bp.connect(g); g.connect(layers.outdoor.gain);
        src.start(now, Math.random() * 2.5, 0.065);
      }
      scheduleCrunch();
    }, delay);
  }

  function startSchedulers() {
    scheduleCrackle();
    scheduleSleet();
    scheduleCrunch();
  }

  function isRadioContext(S, activeDrawer) {
    if (!S) return false;
    if (activeDrawer === 'social') return true;
    if (!activeDrawer && S.currentEvent) {
      const text = (S.currentEvent.title || '') + (S.currentEvent.text || '');
      return /电台|老李|广播|短波|频道/.test(text);
    }
    return false;
  }

  function isAuroraContext(S) {
    if (!S) return false;
    if (S.phase === 'extreme' || S.causeId === 'deep_space') return true;
    if (S.currentEvent && S.currentEvent.causeId === 'deep_space') return true;
    if (S.gameOver && S.ending && (S.ending.id === 'truth_master' || S.ending.id === 'anomaly_ascend')) return true;
    return false;
  }

  function applyScene(S, activeDrawer) {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const mTarget = (PRESET_GAIN[preset] || 0) * volume;
    masterGain.gain.setTargetAtTime(Math.max(0.0001, mTarget), now, 0.35);

    if (preset === 'mute') {
      if (suspendTimer) clearTimeout(suspendTimer);
      suspendTimer = setTimeout(() => {
        if (ctx && preset === 'mute' && ctx.state === 'running') ctx.suspend().catch(() => {});
      }, 1800);
      return;
    }
    if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = null; }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const outTemp = S && Number.isFinite(S.outTemp) ? S.outTemp : 5;
    const roomTemp = S && Number.isFinite(S.roomTemp) ? S.roomTemp : 20;
    const phase = (S && S.phase) || 'prep';
    const isOutdoor = activeDrawer === 'extract' || Boolean(S && S.extract);
    const coldFactor = clamp((10 - outTemp) / 70, 0, 1);
    const phaseFloor = { prep: 0.14, early: 0.36, mid: 0.60, deep: 0.80, extreme: 1.0 }[phase] || 0.25;

    // 1. Blizzard Wind
    const windStrength = Math.max(coldFactor, phaseFloor);
    let windTarget = (0.08 + windStrength * 0.22) * (isOutdoor ? 0.62 : 1.0);
    if (layers.wind && now >= warnUntil) {
      layers.wind.low.frequency.setTargetAtTime(isOutdoor ? 320 : 210, now, 0.6);
      layers.wind.high.frequency.setTargetAtTime(isOutdoor ? 780 : 520, now, 0.6);
    }

    // 2. Hearth / Fireplace Crackle
    const warmth = clamp((roomTemp - 11) / 14, 0, 1);
    let hearthTarget = 0;
    if (!isOutdoor && roomTemp >= 10) {
      hearthTarget = warmth * 0.14 + (phase === 'prep' ? 0.03 : 0) + ((S && S.hygge >= 70) ? 0.03 : 0);
    }

    // 3. Sleet / Ice on Glass
    let sleetTarget = 0;
    if (!isOutdoor && (phase === 'mid' || phase === 'deep' || phase === 'extreme' || outTemp <= -15)) {
      const sMult = phase === 'extreme' ? 1.0 : phase === 'deep' ? 0.72 : 0.40;
      sleetTarget = 0.03 + sMult * 0.06;
    }

    // 4. Heating / Radiator Hum
    let heaterTarget = 0;
    if (!isOutdoor && S && S.battery > 0 && S.powerLvl !== 'OFF') {
      const pMult = { L1: 0.45, L2: 0.75, L3: 1.0 }[S.powerLvl] || 0.6;
      const drawerBoost = (activeDrawer === 'bunker' || activeDrawer === 'inv') ? 1.2 : 1.0;
      heaterTarget = 0.055 * pMult * drawerBoost;
    }

    // 5. Outdoor Exposure
    const outdoorTarget = isOutdoor ? (0.14 + coldFactor * 0.14) : 0;

    // 6. Radio Static
    const radioTarget = isRadioContext(S, activeDrawer) ? (activeDrawer === 'social' ? 0.075 : 0.095) : 0;

    // 7. Aurora / Deep-Space Harmonic Pad
    const auroraTarget = isAuroraContext(S) ? ((S && S.gameOver) ? 0.12 : 0.075) : 0;

    const targets = {
      wind: windTarget, hearth: hearthTarget, sleet: sleetTarget,
      heater: heaterTarget, outdoor: outdoorTarget, radio: radioTarget, aurora: auroraTarget
    };

    LAYER_IDS.forEach(id => {
      const layer = layers[id];
      if (!layer) return;
      const val = layerMuted[id] ? 0 : targets[id];
      if (id === 'aurora' && now < endingBoostUntil) return;
      layer.target = val;
      layer.gain.gain.setTargetAtTime(Math.max(0.0001, val), now, 0.45);
    });
  }

  function unlock() {
    if (preset === 'mute') return;
    if (!ensureGraph()) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => { unlocked = true; }).catch(() => {});
    } else if (ctx.state === 'running') {
      unlocked = true;
    }
    if (lastScene) applyScene(lastScene.S, lastScene.activeDrawer);
  }

  if (root && typeof root.addEventListener === 'function') {
    const onGesture = () => { if (!unlocked || (ctx && ctx.state === 'suspended' && preset !== 'mute')) unlock(); };
    root.addEventListener('pointerdown', onGesture, { passive: true });
    root.addEventListener('touchend', onGesture, { passive: true });
    root.addEventListener('click', onGesture, { passive: true });
    root.addEventListener('keydown', onGesture, { passive: true });
  }

  function setPreset(next) {
    if (!Object.prototype.hasOwnProperty.call(PRESET_GAIN, next)) return preset;
    preset = next;
    if (next !== 'mute') {
      lastActivePreset = next;
      ensureGraph();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }
    try { if (root.localStorage) root.localStorage.setItem(PRESET_KEY, preset); } catch (e) {}
    if (lastScene) applyScene(lastScene.S, lastScene.activeDrawer);
    return preset;
  }

  function toggle() {
    return setPreset(preset === 'mute' ? lastActivePreset : 'mute');
  }

  function cyclePreset() {
    const order = ['standard', 'immersive', 'mute'];
    const idx = order.indexOf(preset);
    return setPreset(order[(idx + 1) % order.length]);
  }

  function isEnabled() { return preset !== 'mute'; }
  function getPreset() { return preset; }

  function setVolume(next) {
    const v = clamp(Number(next), 0, 1);
    volume = v;
    try { if (root.localStorage) root.localStorage.setItem(VOLUME_KEY, String(v)); } catch (e) {}
    if (lastScene) applyScene(lastScene.S, lastScene.activeDrawer);
    return volume;
  }

  function getVolume() { return volume; }

  function setLayerMuted(id, muted) {
    if (!Object.prototype.hasOwnProperty.call(layerMuted, id)) return;
    layerMuted[id] = Boolean(muted);
    if (lastScene) applyScene(lastScene.S, lastScene.activeDrawer);
  }

  function getLayerStates() { return Object.assign({}, layerMuted); }

  function updateScene(S, activeDrawer) {
    lastScene = { S, activeDrawer };
    if (!ctx && preset === 'mute') return;
    if (!ctx && unlocked) ensureGraph();
    if (ctx) applyScene(S, activeDrawer);
  }

  // Gentle non-harsh ambient swell for endings (zero UI click/beep!)
  function playEnding() {
    if (preset === 'mute' || layerMuted.aurora || !ensureGraph() || !layers.aurora) return;
    if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = null; }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    endingBoostUntil = now + 2.5;
    layers.aurora.gain.gain.cancelScheduledValues(now);
    layers.aurora.gain.gain.setTargetAtTime(0.16, now, 0.9);
  }

  // Subtle low wind dip for critical danger instead of harsh sawtooth beep
  function playWarn() {
    if (preset === 'mute' || layerMuted.wind || !ensureGraph() || !layers.wind) return;
    if (suspendTimer) { clearTimeout(suspendTimer); suspendTimer = null; }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    const now = ctx.currentTime;
    warnUntil = now + 1.2;
    const isOut = lastScene && (lastScene.activeDrawer === 'extract' || Boolean(lastScene.S && lastScene.S.extract));
    layers.wind.low.frequency.setTargetAtTime(140, now, 0.18);
    layers.wind.low.frequency.setTargetAtTime(isOut ? 320 : 210, now + 0.55, 0.45);
  }

  HC3.Audio = {
    toggle,
    cyclePreset,
    setPreset,
    getPreset,
    setVolume,
    getVolume,
    isEnabled,
    setLayerMuted,
    getLayerStates,
    updateScene,
    unlock,
    // Legacy stubs silenced per user preference (no button click SFX)
    playClick: function () {},
    playWarm: function () {},
    playSlap: function () {},
    playWarn,
    playEnding
  };
})(typeof window !== 'undefined' ? window : globalThis);
