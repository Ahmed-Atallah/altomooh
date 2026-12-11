/* Ambient sounds and the finish chime (Web Audio). */
"use strict";
/* ---------- audio ---------- */
const Snd = {
  ctx: null,
  master: null,
  cur: null,
  bufs: {},
  prev: 0,
  init() {
    if (!this.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return false;
      try {
        this.ctx = new C();
      } catch (e) {
        return false;
      }
      this.master = this.ctx.createGain();
      this.master.gain.value = S.settings.vol;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return true;
  },
  buf(kind) {
    if (this.bufs[kind]) return this.bufs[kind];
    const c = this.ctx,
      n = c.sampleRate * 6,
      b = c.createBuffer(1, n, c.sampleRate),
      d = b.getChannelData(0);
    let l = 0,
      b0 = 0,
      b1 = 0,
      b2 = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === "brown") {
        l = (l + 0.02 * w) / 1.02;
        d[i] = l * 3.5;
      } else if (kind === "pink") {
        b0 = 0.99765 * b0 + w * 0.099046;
        b1 = 0.963 * b1 + w * 0.2965164;
        b2 = 0.57 * b2 + w * 1.0526913;
        d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2;
      } else d[i] = w;
    }
    const f = 2000;
    for (let i = 0; i < f; i++) {
      const k = i / f;
      d[n - f + i] = d[n - f + i] * (1 - k) + d[i] * k;
    }
    return (this.bufs[kind] = b);
  },
  src(kind) {
    const s = this.ctx.createBufferSource();
    s.buffer = this.buf(kind);
    s.loop = true;
    s.loopStart = 0;
    s.loopEnd = 5.9;
    s.start(0, Math.random() * 5);
    return s;
  },
  play(kind) {
    this.stop(true);
    if (!kind || !this.init()) return;
    const c = this.ctx,
      bus = c.createGain(),
      nodes = [],
      timers = [];
    bus.gain.value = 0;
    bus.connect(this.master);
    const chain = (s, fs, g) => {
      let n = s;
      fs.forEach(([ty, f, q]) => {
        const x = c.createBiquadFilter();
        x.type = ty;
        x.frequency.value = f;
        if (q) x.Q.value = q;
        n.connect(x);
        n = x;
        nodes.push(x);
      });
      const gn = c.createGain();
      gn.gain.value = g;
      n.connect(gn);
      gn.connect(bus);
      nodes.push(s, gn);
      return gn;
    };
    const lfo = (f, depth, param) => {
      const o = c.createOscillator(),
        g = c.createGain();
      o.frequency.value = f;
      g.gain.value = depth;
      o.connect(g);
      g.connect(param);
      o.start();
      nodes.push(o, g);
    };
    const loop = (fn, min, max) => {
      let on = true;
      const go = () => {
        if (!on) return;
        fn();
        timers.push(setTimeout(go, min + Math.random() * (max - min)));
      };
      timers.push(setTimeout(go, 200));
      nodes.push({
        stop() {
          on = false;
        },
      });
    };
    const tick = (freq, q, amp, dur) => {
      const s = c.createBufferSource();
      s.buffer = this.buf("white");
      const f = c.createBiquadFilter(),
        g = c.createGain();
      f.type = "bandpass";
      f.frequency.value = freq;
      f.Q.value = q;
      const t0 = c.currentTime;
      g.gain.setValueAtTime(0, t0);
      g.gain.linearRampToValueAtTime(amp, t0 + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      s.connect(f);
      f.connect(g);
      g.connect(bus);
      s.start(t0, Math.random() * 5, dur + 0.05);
    };
    if (kind === "rain") {
      chain(
        this.src("white"),
        [
          ["highpass", 900],
          ["lowpass", 7500],
        ],
        0.22,
      );
      chain(this.src("pink"), [["lowpass", 1400]], 0.5);
      loop(() => tick(2500 + Math.random() * 3500, 2, 0.05 + Math.random() * 0.06, 0.03), 50, 170);
    } else if (kind === "waves") {
      const a = chain(this.src("brown"), [["lowpass", 700]], 0.2);
      lfo(0.09, 0.85, a.gain);
      const b = chain(
        this.src("white"),
        [
          ["bandpass", 1800, 0.6],
          ["lowpass", 4200],
        ],
        0.025,
      );
      lfo(0.09, 0.07, b.gain);
    } else if (kind === "noise") {
      chain(this.src("brown"), [["lowpass", 1100]], 1.1);
    } else if (kind === "fire") {
      chain(this.src("brown"), [["lowpass", 420]], 0.9);
      chain(this.src("pink"), [["bandpass", 900, 0.5]], 0.12);
      loop(
        () => {
          const big = Math.random() < 0.18;
          tick(
            big ? 1400 : 3000 + Math.random() * 4000,
            big ? 1 : 2.5,
            big ? 0.4 : 0.16 + Math.random() * 0.14,
            big ? 0.05 : 0.015,
          );
        },
        60,
        380,
      );
    }
    bus.gain.setTargetAtTime(1, c.currentTime, 0.6);
    this.cur = { kind, bus, nodes, timers };
  },
  stop(fast) {
    const k = this.cur;
    if (!k) return;
    this.cur = null;
    const c = this.ctx;
    k.bus.gain.cancelScheduledValues(c.currentTime);
    k.bus.gain.setTargetAtTime(0, c.currentTime, fast ? 0.08 : 0.35);
    k.timers.forEach(clearTimeout);
    setTimeout(
      () => {
        k.nodes.forEach((n) => {
          try {
            n.stop && n.stop();
          } catch (e) {}
          try {
            n.disconnect && n.disconnect();
          } catch (e) {}
        });
        try {
          k.bus.disconnect();
        } catch (e) {}
      },
      fast ? 300 : 1800,
    );
  },
  vol(v) {
    if (this.master) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  },
  chime() {
    if (!this.init()) return;
    const c = this.ctx,
      t0 = c.currentTime + 0.03,
      out = c.createGain();
    out.gain.value = 0.55;
    out.connect(c.destination);
    [
      [523.25, 0],
      [659.25, 0.16],
      [783.99, 0.32],
      [1046.5, 0.5],
    ].forEach(([f, d]) => {
      [
        [1, 1],
        [2.01, 0.28],
        [2.76, 0.12],
        [5.4, 0.04],
      ].forEach(([m, a]) => {
        const o = c.createOscillator(),
          g = c.createGain();
        o.type = "sine";
        o.frequency.value = f * m;
        g.gain.setValueAtTime(0, t0 + d);
        g.gain.linearRampToValueAtTime(0.22 * a, t0 + d + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + 3.4 / Math.pow(m, 0.45));
        o.connect(g);
        g.connect(out);
        o.start(t0 + d);
        o.stop(t0 + d + 3.6);
      });
    });
  },
};
