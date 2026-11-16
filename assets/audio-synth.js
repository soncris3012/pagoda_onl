// Web Audio Synthesizer for Pagoda Bells & Wooden Fish (Mõ Điện Tử)
(function() {
  let ctx = null;
  let masterGain = null;
  let autoTimer = null;
  let autoBPM = 60;
  let isAutoRunning = false;

  function initAudio() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    return ctx;
  }

  // 1. Tiếng Mõ Gỗ Ấm Áp (Wooden Fish Synth)
  function playMok(customFreq = 720) {
    const ac = initAudio();
    const t = ac.currentTime;

    // Body resonance
    const osc = ac.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(customFreq, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.04);

    // Bandpass filter to shape the hollow wooden block timbre
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(750, t);
    bp.Q.setValueAtTime(3.5, t);

    // Click attack for the wooden mallet hit
    const click = ac.createOscillator();
    click.type = 'square';
    click.frequency.setValueAtTime(1400, t);
    click.frequency.exponentialRampToValueAtTime(100, t + 0.015);

    const clickGain = ac.createGain();
    clickGain.gain.setValueAtTime(0.2, t);
    clickGain.gain.exponentialRampToValueAtTime(0.001, t + 0.02);
    click.connect(clickGain);
    clickGain.connect(masterGain);

    // Main envelope
    const g = ac.createGain();
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);

    osc.connect(bp);
    bp.connect(g);
    g.connect(masterGain);

    osc.start(t);
    osc.stop(t + 0.14);
    click.start(t);
    click.stop(t + 0.03);
  }

  // 2. Đại Hồng Chung (Deep Temple Bell)
  function playBell(isBig = false) {
    const ac = initAudio();
    const t = ac.currentTime;
    const k = isBig ? 1.8 : 1.0;
    const baseFreq = isBig ? 216 : 432;

    const harmonics = [
      [baseFreq, 0.45, 6.0 * k],
      [baseFreq * 2.76, 0.22, 4.0 * k],
      [baseFreq * 5.4, 0.10, 2.8 * k],
      [baseFreq * 8.9, 0.04, 1.8 * k]
    ];

    harmonics.forEach(([freq, gainVal, dur]) => {
      const o = ac.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(freq, t);

      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(gainVal * k, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      o.connect(g);
      g.connect(masterGain);

      o.start(t);
      o.stop(t + dur + 0.1);
    });
  }

  // 3. Chuông Khánh / Chuông Xoay (High Pitch Ting)
  function playKhánh() {
    const ac = initAudio();
    const t = ac.currentTime;

    const o = ac.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(1760, t); // A6

    const g = ac.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.3, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 3.0);

    o.connect(g);
    g.connect(masterGain);

    o.start(t);
    o.stop(t + 3.1);
  }

  // 4. Auto Mõ Loop
  function startAutoMok(bpm, onHit) {
    initAudio();
    stopAutoMok();
    autoBPM = bpm || 60;
    isAutoRunning = true;
    const intervalMs = (60 / autoBPM) * 1000;

    // Immediately play first
    playMok();
    if (onHit) onHit();

    autoTimer = setInterval(() => {
      playMok();
      if (onHit) onHit();
    }, intervalMs);
  }

  function stopAutoMok() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
    isAutoRunning = false;
  }

  function setMasterVolume(v) {
    if (masterGain && ctx) {
      masterGain.gain.setValueAtTime(Math.max(0, Math.min(1, v)), ctx.currentTime);
    }
  }

  window.PagodaAudio = {
    init: initAudio,
    playMok,
    playBell,
    playKhánh,
    startAutoMok,
    stopAutoMok,
    setMasterVolume,
    isAutoMok: () => isAutoRunning,
    getBPM: () => autoBPM
  };
})();
