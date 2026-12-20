// Fireworks on a canvas. launch(x) sends one up; bang() makes the sound, which phones only allow after a tap.
window.Fireworks = (canvas) => {
  const g = canvas.getContext("2d"), COLOURS = ["#dcea55", "#ffffff", "#ff8a5c", "#7db8ff", "#ffd166"];
  const rnd = (a, b) => a + Math.random() * (b - a);
  let W, H, k, rockets = [], sparks = [], raf = 0, last = 0, timer = 0, audio;
  const size = () => { k = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * k; canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); };
  function burst(x, y) {
    const c = COLOURS[Math.floor(rnd(0, COLOURS.length))], c2 = COLOURS[Math.floor(rnd(0, COLOURS.length))], R = rnd(190, 320) * Math.min(1, W / 600 + 0.35);
    for (let i = 0; i < 80; i++) {
      const a = rnd(0, Math.PI * 2), v = R * (i % 4 ? rnd(0.82, 1) : rnd(0.2, 0.6));
      sparks.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0, max: rnd(1.1, 1.9), c: i % 4 ? c : c2 });
    }
  }
  function frame(now) {
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016); last = now;
    g.globalCompositeOperation = "destination-out"; g.fillStyle = `rgba(0,0,0,${1 - Math.exp(-dt * 9)})`; g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = "lighter"; g.lineCap = "round";
    rockets = rockets.filter((r) => {
      const y = r.y; r.t += dt; r.y = H - (H - r.top) * (1 - (1 - Math.min(1, r.t / r.dur)) ** 2);
      g.strokeStyle = "#ffe9b0"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x, r.y); g.stroke();
      if (r.t < r.dur) return true;
      burst(r.x, r.y); if (r.loud) bang(); return false;
    });
    sparks = sparks.filter((s) => {
      const x = s.x, y = s.y, drag = Math.exp(-dt * 1.9); s.life += dt; s.vx *= drag; s.vy = s.vy * drag + 70 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const f = 1 - s.life / s.max; if (f <= 0) return false;
      g.globalAlpha = Math.min(1, f * 1.6) * (f < 0.4 ? rnd(0.3, 1) : 1); g.strokeStyle = s.c; g.lineWidth = 1 + 2 * f; g.beginPath(); g.moveTo(x, y); g.lineTo(s.x, s.y); g.stroke(); g.globalAlpha = 1; return true;
    });
    raf = requestAnimationFrame(frame);
  }
  const launch = (x = rnd(0.12, 0.88) * W, top = rnd(0.1, 0.42) * H, loud) => rockets.push({ x, y: H, top, t: 0, dur: rnd(0.55, 0.85), loud });
  function wake() { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {} }
  function bang() {
    if (!audio || audio.state !== "running") return;
    const t = audio.currentTime, n = audio.sampleRate * 1.6, b = audio.createBuffer(1, n, audio.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) { const s = i / audio.sampleRate; d[i] = (Math.random() * 2 - 1) * (Math.exp(-s * 9) + (s > 0.25 && Math.random() < 0.012 ? 2.2 * Math.exp(-(s - 0.25) * 3) : 0)); }
    const src = audio.createBufferSource(), low = audio.createBiquadFilter(), vol = audio.createGain(), o = audio.createOscillator(), og = audio.createGain();
    src.buffer = b; low.type = "lowpass"; low.frequency.setValueAtTime(5000, t); low.frequency.exponentialRampToValueAtTime(1400, t + 1.2); vol.gain.value = 0.35;
    src.connect(low).connect(vol).connect(audio.destination); src.start(t);
    o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.35); og.gain.setValueAtTime(0.6, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.5);
    o.connect(og).connect(audio.destination); o.start(t); o.stop(t + 0.55);
  }
  return {
    start() {
      size(); addEventListener("resize", size); last = performance.now(); raf = requestAnimationFrame(frame);
      for (let i = 0; i < 5; i++) setTimeout(() => raf && launch(W * (0.15 + 0.175 * i)), i * 170);
      let n = 0; timer = setInterval(() => { launch(); if (Math.random() < 0.5) launch(); if (++n > 22) clearInterval(timer); }, 650);
    },
    stop() { clearInterval(timer); cancelAnimationFrame(raf); raf = 0; rockets = []; sparks = []; removeEventListener("resize", size); g.clearRect(0, 0, W, H); },
    salute() { [0.12, 0.5, 0.88].forEach((f) => launch(W * f, H * rnd(0.08, 0.2), true)); },
    tap(x, y) { wake(); launch(x, Math.max(60, y), true); }
  };
};
