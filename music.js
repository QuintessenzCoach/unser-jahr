/* music.js — "Julias Jahr" v3: Musik-Engine (WebAudio, keine externen Dateien)
 *
 * window.MUSIC:
 *   play(id)        Stück für einen Ort, weicher Crossfade (ca. 1,2 s). Unbekannte id -> 'default'.
 *   setMuted(bool)  stumm / laut
 *   duck(f)         0..1, Musik weich absenken (Stinger/Flöte bleiben hörbar)
 *   stop()          Musik ausblenden
 *   flute()         Promise; kurze Solo-Flötenmelodie (ca. 6 s), Musik währenddessen abgesenkt
 *   stinger(name)   'heart' | 'chest' | 'digit' | 'night'
 *   setLight(0..1)  Höhle: blendet schrittweise warme Stimmen dazu
 *
 * Aufbau: alle Instrumente werden als kurze Samples in JS berechnet (additiv, FM, Karplus-Strong)
 * und als AudioBuffer abgespielt (pro Ton nur 2 Nodes). Flächen und Flöte sind Oszillatoren.
 * Alle Stücke sind in C-Dur / a-Moll notiert und werden per `tr` in die Zieltonart transponiert.
 */
(function () {
  'use strict';

  var TAU = Math.PI * 2;
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function mkRng(seed) {
    var s = (seed >>> 0) || 1;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ------------------------------------------------------------------ */
  /* Notation                                                            */
  /* ------------------------------------------------------------------ */
  var PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function pcOf(name) {
    var p = PC[name.charAt(0)];
    if (p === undefined) throw new Error('Notenname? ' + name);
    for (var i = 1; i < name.length; i++) { if (name.charAt(i) === '#') p++; else if (name.charAt(i) === 'b') p--; }
    return (p + 12) % 12;
  }
  function midiOf(tok) {
    var mt = /^([A-G][#b]?)(-?\d)$/.exec(tok);
    if (!mt) throw new Error('Note? ' + tok);
    return 12 * (parseInt(mt[2], 10) + 1) + PC[mt[1].charAt(0)] + (mt[1].charAt(1) === '#' ? 1 : mt[1].charAt(1) === 'b' ? -1 : 0);
  }
  // "E4:1.5 G4:.5 C5:2 | ..." -> pro Takt [{m, b, d}]; '-' ist Pause; ohne Dauer = 1 Schlag
  function parseLine(str) {
    return str.split('|').map(function (bar) {
      var b = 0, out = [];
      bar.trim().split(/\s+/).forEach(function (tok) {
        if (!tok) return;
        var p = tok.split(':'), d = p.length > 1 ? parseFloat(p[1]) : 1;
        if (p[0] !== '-') out.push({ m: midiOf(p[0]), b: b, d: d });
        b += d;
      });
      out.total = b;
      return out;
    });
  }
  var QUAL = {
    '': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 7, 10], 'maj7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10],
    '6': [0, 4, 7, 9], 'm6': [0, 3, 7, 9], '9': [0, 4, 7, 10, 2], 'm9': [0, 3, 7, 10, 2], 'maj9': [0, 4, 7, 11, 2],
    'add9': [0, 4, 7, 2], 'sus2': [0, 2, 7], 'sus4': [0, 5, 7], '7sus4': [0, 5, 7, 10], 'dim': [0, 3, 6], 'm7b5': [0, 3, 6, 10]
  };
  var chordCache = {};
  function parseChord(name) {
    if (chordCache[name]) return chordCache[name];
    var mt = /^([A-G][#b]?)([a-z0-9]*)(?:\/([A-G][#b]?))?$/.exec(name);
    if (!mt || !QUAL[mt[2]]) throw new Error('Akkord? ' + name);
    var root = pcOf(mt[1]);
    var c = { name: name, root: root, bass: mt[3] ? pcOf(mt[3]) : root, iv: QUAL[mt[2]], pcs: QUAL[mt[2]].map(function (i) { return (root + i) % 12; }) };
    c.third = (root + c.iv[1]) % 12; c.fifth = (root + c.iv[2]) % 12;
    return (chordCache[name] = c);
  }
  // "C | F G | Am:2 F:1" -> pro Takt [{b, d, ch}]
  function parseChords(str, beats) {
    return str.split('|').map(function (bar) {
      var toks = bar.trim().split(/\s+/), b = 0;
      return toks.map(function (tok) {
        var p = tok.split(':'), d = p.length > 1 ? parseFloat(p[1]) : beats / toks.length;
        var o = { b: b, d: d, ch: parseChord(p[0]) };
        b += d;
        return o;
      });
    });
  }
  // n aufsteigende Akkordtöne ab dem ersten Akkordton >= lo (ergibt automatisch enge Lagen und weiche Stimmführung)
  function voicing(ch, lo, n, noRoot) {
    var out = [], m = lo;
    while (out.length < n && m < lo + 48) {
      var pc = ((m % 12) + 12) % 12;
      if (ch.pcs.indexOf(pc) >= 0 && !(noRoot && pc === ch.root && ch.pcs.length > 3)) out.push(m);
      m++;
    }
    return out;
  }
  function pcAbove(pc, lo) { var m = lo; while (((m % 12) + 12) % 12 !== pc) m++; return m; }
  function bassM(ch, lo) { return pcAbove(ch.bass, lo === undefined ? 36 : lo); }
  // höchster Akkordton, der 3 bis 9 Halbtöne unter m liegt (Terz/Sext-Unterstimme)
  function harmBelow(ch, m) {
    for (var d = 3; d <= 9; d++) if (ch.pcs.indexOf((((m - d) % 12) + 12) % 12) >= 0) return m - d;
    return null;
  }
  var CSCALE = [0, 2, 4, 5, 7, 9, 11];
  function upperNeighbor(m) { var x = m + 1; while (CSCALE.indexOf(((x % 12) + 12) % 12) < 0) x++; return x; }

  /* ------------------------------------------------------------------ */
  /* Sample-Synthese (reines JS, liefert Float32Array + Grundfrequenz)   */
  /* ------------------------------------------------------------------ */
  function additive(sr, dur, parts) {
    var n = Math.floor(sr * dur), out = new Float32Array(n);
    for (var k = 0; k < parts.length; k++) {
      var p = parts[k];
      if (p.f >= sr * 0.45) continue;
      var w = TAU * p.f / sr, c = 2 * Math.cos(w), ph = p.ph || 0;
      var y1 = Math.sin(ph - w), y2 = Math.sin(ph - 2 * w), a = p.a, dk = Math.exp(-1 / (p.tau * sr));
      for (var i = 0; i < n; i++) {
        var y = c * y1 - y2; y2 = y1; y1 = y;
        out[i] += a * y; a *= dk;
        if (a < 2e-5) break;
      }
    }
    return out;
  }
  function shape(out, sr, atk, tail) {
    var n = out.length, a = Math.max(1, Math.floor(atk * sr)), tl = Math.max(1, Math.floor(tail * sr)), i;
    for (i = 0; i < a && i < n; i++) out[i] *= 0.5 - 0.5 * Math.cos(Math.PI * i / a);
    for (i = 0; i < tl && i < n; i++) out[n - 1 - i] *= 0.5 - 0.5 * Math.cos(Math.PI * i / tl);
    return out;
  }
  function normalize(out, peak) {
    var mx = 0, i;
    for (i = 0; i < out.length; i++) { var v = out[i] < 0 ? -out[i] : out[i]; if (v > mx) mx = v; }
    if (mx > 0) { var g = peak / mx; for (i = 0; i < out.length; i++) out[i] *= g; }
    return out;
  }
  function biquad(d, type, f, q, sr) {
    var w = TAU * f / sr, cs = Math.cos(w), al = Math.sin(w) / (2 * q), b0, b1, b2, a0 = 1 + al, a1 = -2 * cs, a2 = 1 - al;
    if (type === 'lp') { b0 = (1 - cs) / 2; b1 = 1 - cs; b2 = b0; }
    else if (type === 'hp') { b0 = (1 + cs) / 2; b1 = -(1 + cs); b2 = b0; }
    else { b0 = al; b1 = 0; b2 = -al; }
    b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0;
    var x1 = 0, x2 = 0, y1 = 0, y2 = 0;
    for (var i = 0; i < d.length; i++) {
      var x = d[i], y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
      x2 = x1; x1 = x; y2 = y1; y1 = y; d[i] = y;
    }
    return d;
  }
  function noise(n, rng) { var d = new Float32Array(n); for (var i = 0; i < n; i++) d[i] = rng() * 2 - 1; return d; }
  function addBurst(out, sr, rng, len, amp, type, f, q) {
    var n = Math.min(out.length, Math.floor(len * sr)), d = noise(n, rng);
    biquad(d, type, f, q, sr);
    for (var i = 0; i < n; i++) { var e = 1 - i / n; out[i] += d[i] * amp * e * e; }
  }
  function pitchK(m, ref, oct) { return Math.pow(2, -(m - ref) / oct); }

  var SYN = {
    // weiches Klavier: bis 16 leicht inharmonische Teiltöne, je zwei minimal verstimmte Saiten, Hammergeräusch
    piano: function (sr, m, rng) {
      var f = mtof(m), dur = clamp(3.4 - (m - 40) * 0.04, 1.3, 3.4);
      var tau = clamp(1.5 * pitchK(m, 60, 18), 0.32, 3.0), B = 0.00035 * Math.pow(2, (m - 60) / 14);
      var N = Math.min(16, Math.floor(0.42 * sr / f)), roll = clamp(1.3 + (m - 60) * 0.012, 1.05, 1.9), parts = [];
      for (var n = 1; n <= N; n++) {
        var fn = f * n * Math.sqrt(1 + B * n * n), a = Math.pow(n, -roll) * (0.35 + 0.65 * Math.abs(Math.sin(n * Math.PI / 7.3)));
        var tn = tau / (1 + 0.22 * (n - 1));
        parts.push({ f: fn * (1 - 0.00025), a: a * 0.6, tau: tn, ph: rng() * 0.3 });
        parts.push({ f: fn * (1 + 0.00035), a: a * 0.4, tau: tn * 1.7, ph: rng() * 0.3 });
      }
      var out = additive(sr, dur, parts);
      addBurst(out, sr, rng, 0.03, 0.05, 'lp', clamp(f * 3, 300, 3000), 0.7);
      return { d: normalize(shape(out, sr, 0.003, 0.06), 0.8), f0: f };
    },
    // Spieluhr: Zungenkamm (Grundton + kurzer hoher Biegemodus), sehr weich ausklingend
    mbox: function (sr, m, rng) {
      var f = mtof(m), k = clamp(pitchK(m, 76, 26), 0.5, 1.8);
      var out = additive(sr, clamp(2.4 * k, 1.2, 3), [
        { f: f, a: 1, tau: 0.75 * k }, { f: f * 2.003, a: 0.2, tau: 0.38 * k }, { f: f * 3.01, a: 0.07, tau: 0.22 * k },
        { f: f * 4.02, a: 0.03, tau: 0.15 * k }, { f: f * 6.27, a: 0.2, tau: 0.07 }, { f: f * 1.002, a: 0.25, tau: 1.1 * k }
      ]);
      addBurst(out, sr, rng, 0.006, 0.08, 'hp', 3500, 0.7);
      return { d: normalize(shape(out, sr, 0.0012, 0.08), 0.8), f0: f };
    },
    // Glöckchen / Celesta: Stabmoden 1 : 2.76 : 5.4 : 8.93
    bell: function (sr, m) {
      var f = mtof(m), k = clamp(pitchK(m, 79, 26), 0.5, 1.8);
      var out = additive(sr, clamp(2.2 * k, 1.1, 3), [
        { f: f, a: 1, tau: 0.6 * k }, { f: f * 2, a: 0.12, tau: 0.4 * k }, { f: f * 2.76, a: 0.28, tau: 0.22 * k },
        { f: f * 5.4, a: 0.16, tau: 0.09 * k }, { f: f * 8.93, a: 0.06, tau: 0.05 }, { f: f * 1.0015, a: 0.3, tau: 0.9 * k }
      ]);
      return { d: normalize(shape(out, sr, 0.001, 0.08), 0.8), f0: f };
    },
    kal: function (sr, m, rng) {
      var f = mtof(m), k = clamp(pitchK(m, 72, 26), 0.5, 1.8);
      var out = additive(sr, clamp(2.0 * k, 1, 2.8), [
        { f: f, a: 1, tau: 0.55 * k }, { f: f * 2, a: 0.22, tau: 0.25 * k }, { f: f * 3, a: 0.06, tau: 0.14 * k },
        { f: f * 5.8, a: 0.22, tau: 0.04 }, { f: f * 9.3, a: 0.07, tau: 0.02 }, { f: f * 1.003, a: 0.2, tau: 0.8 * k }
      ]);
      addBurst(out, sr, rng, 0.012, 0.16, 'lp', 900, 0.7);
      return { d: normalize(shape(out, sr, 0.002, 0.08), 0.8), f0: f };
    },
    // E-Piano (FM 1:1 mit abklingendem Index + kurzer Zinken-Oberton), zweite Stimme 2 Cent höher
    rhodes: function (sr, m) {
      var f = mtof(m), tau = clamp(2.0 * pitchK(m, 60, 24), 0.8, 2.8), dur = Math.min(3.4, tau * 2.1);
      var n = Math.floor(sr * dur), out = new Float32Array(n), w = TAU * f / sr, w2 = w * 1.0012, tine = f * 13 < sr * 0.42;
      var idx = clamp(1.5 * pitchK(m, 60, 30), 0.6, 2.2);
      for (var i = 0; i < n; i++) {
        var t = i / sr, I = idx * Math.exp(-t / 0.16) + 0.22 * Math.exp(-t / 1.4), e = Math.exp(-t / tau), p = w * i, p2 = w2 * i;
        var y = (Math.sin(p + I * Math.sin(p)) * 0.62 + Math.sin(p2 + I * 0.8 * Math.sin(p2)) * 0.38) * e;
        if (tine) y += 0.1 * Math.sin(13 * p) * Math.exp(-t / 0.035);
        out[i] = y;
      }
      return { d: normalize(shape(out, sr, 0.004, 0.1), 0.8), f0: f };
    },
    // gezupfte Nylonsaite: Karplus-Strong mit gewichtetem Mittelwertfilter
    pluck: function (sr, m, rng) {
      var f = mtof(m), s = clamp(0.5 - (m - 55) * 0.008, 0.2, 0.5), N = Math.max(2, Math.round(sr / f - s)), f0 = sr / (N + s);
      var dur = clamp(3.0 - (m - 40) * 0.03, 1.2, 3.0), n = Math.floor(sr * dur), out = new Float32Array(n);
      var T60 = clamp(3.0 * pitchK(m, 52, 20), 0.8, 3.6), g = Math.pow(10, -3 / (f0 * T60));
      var ex = noise(N, rng), i, lp = 0, a = clamp(0.25 + (m - 40) * 0.006, 0.25, 0.55), mean = 0;
      for (var pass = 0; pass < 2; pass++) for (i = 0; i < N; i++) { lp += a * (ex[i] - lp); ex[i] = lp; }
      var pick = Math.max(1, Math.floor(N * 0.17)), ex2 = new Float32Array(N);
      for (i = 0; i < N; i++) { ex2[i] = ex[i] - 0.7 * ex[(i + N - pick) % N]; mean += ex2[i]; }
      mean /= N;
      for (i = 0; i < N && i < n; i++) out[i] = ex2[i] - mean;
      for (i = N; i < n; i++) out[i] = g * ((1 - s) * out[i - N] + s * (i > N ? out[i - N - 1] : 0));
      biquad(out, 'lp', 5200, 0.6, sr);
      return { d: normalize(shape(out, sr, 0.0015, 0.08), 0.8), f0: f0 };
    },
    // weicher Kontrabass (gezupft)
    bass: function (sr, m, rng) {
      var f = mtof(m), parts = [], amps = [1, 0.5, 0.26, 0.12, 0.06, 0.03];
      for (var n = 1; n <= 6; n++) parts.push({ f: f * n * (1 + 0.0002 * n * n), a: amps[n - 1], tau: 0.95 / (1 + 0.45 * (n - 1)) });
      var out = additive(sr, 1.8, parts);
      addBurst(out, sr, rng, 0.02, 0.07, 'lp', 500, 0.7);
      return { d: normalize(shape(out, sr, 0.007, 0.1), 0.8), f0: f };
    },
    /* ---- Perkussion (eine Zone, m=60 entspricht Originaltempo) ---- */
    shaker: function (sr, m, rng) {
      var n = Math.floor(sr * 0.11), d = noise(n, rng);
      biquad(d, 'hp', 5200, 0.7, sr);
      for (var i = 0; i < n; i++) { var t = i / sr; d[i] *= Math.min(1, t / 0.012) * Math.exp(-t / 0.028); }
      return { d: normalize(shape(d, sr, 0.001, 0.01), 0.7), f0: mtof(60) };
    },
    brush: function (sr, m, rng) {
      var n = Math.floor(sr * 0.3), d = noise(n, rng);
      biquad(d, 'bp', 2600, 0.6, sr); biquad(d, 'hp', 900, 0.7, sr);
      for (var i = 0; i < n; i++) { var t = i / sr; d[i] *= Math.min(1, t / 0.03) * Math.exp(-t / 0.07); }
      return { d: normalize(shape(d, sr, 0.001, 0.03), 0.7), f0: mtof(60) };
    },
    hat: function (sr, m, rng) {
      var n = Math.floor(sr * 0.09), d = noise(n, rng);
      biquad(d, 'hp', 7000, 0.7, sr);
      for (var i = 0; i < n; i++) d[i] *= Math.exp(-(i / sr) / 0.018);
      return { d: normalize(shape(d, sr, 0.0008, 0.01), 0.7), f0: mtof(60) };
    },
    kick: function (sr) {
      var n = Math.floor(sr * 0.45), d = new Float32Array(n), ph = 0;
      for (var i = 0; i < n; i++) { var t = i / sr, f = 46 + 70 * Math.exp(-t / 0.035); ph += TAU * f / sr; d[i] = Math.sin(ph) * Math.exp(-t / 0.13); }
      return { d: normalize(shape(d, sr, 0.004, 0.05), 0.8), f0: mtof(60) };
    },
    rim: function (sr, m, rng) {
      var out = additive(sr, 0.12, [{ f: 1720, a: 1, tau: 0.011 }, { f: 432, a: 0.7, tau: 0.02 }, { f: 2890, a: 0.3, tau: 0.006 }]);
      addBurst(out, sr, rng, 0.004, 0.5, 'hp', 2000, 0.7);
      return { d: normalize(shape(out, sr, 0.0005, 0.01), 0.7), f0: mtof(60) };
    },
    // Schlittenglöckchen: mehrere kleine Schellen, die kurz nacheinander anschlagen
    sleigh: function (sr, m, rng) {
      var n = Math.floor(sr * 0.5), out = new Float32Array(n), fs = [2350, 3120, 3890, 4730, 5560, 6610, 7840];
      for (var k = 0; k < 9; k++) {
        var st = Math.floor((k === 0 ? 0 : rng() * 0.07) * sr), f = fs[Math.floor(rng() * fs.length)] * (0.97 + rng() * 0.06);
        var a = 0.4 + rng() * 0.6, w = TAU * f / sr, tau = 0.05 + rng() * 0.11;
        for (var i = st; i < n; i++) { var t = (i - st) / sr; out[i] += a * Math.sin(w * (i - st)) * Math.exp(-t / tau) * Math.min(1, t / 0.001); }
      }
      return { d: normalize(shape(out, sr, 0.0005, 0.03), 0.7), f0: mtof(60) };
    },
    tri: function (sr) {
      var out = additive(sr, 1.6, [{ f: 4180, a: 1, tau: 0.45 }, { f: 5350, a: 0.6, tau: 0.38 }, { f: 6910, a: 0.5, tau: 0.3 }, { f: 9240, a: 0.25, tau: 0.2 }, { f: 2090, a: 0.12, tau: 0.3 }]);
      return { d: normalize(shape(out, sr, 0.001, 0.1), 0.7), f0: mtof(60) };
    },
    cowbell: function (sr) {
      var out = additive(sr, 0.9, [{ f: 548, a: 1, tau: 0.22 }, { f: 822, a: 0.7, tau: 0.16 }, { f: 1370, a: 0.2, tau: 0.07 }, { f: 2210, a: 0.1, tau: 0.04 }]);
      return { d: normalize(shape(out, sr, 0.002, 0.08), 0.7), f0: mtof(60) };
    },
    drip: function (sr) {
      var n = Math.floor(sr * 0.25), d = new Float32Array(n), ph = 0;
      for (var i = 0; i < n; i++) { var t = i / sr, f = 1500 - 600 * Math.exp(-t / 0.018); ph += TAU * f / sr; d[i] = Math.sin(ph) * Math.exp(-t / 0.045); }
      return { d: normalize(shape(d, sr, 0.002, 0.03), 0.7), f0: mtof(60) };
    },
    /* ---- Schleifen ---- */
    // Kaminknistern: vereinzelte kurze Knackser, nahtlos geloopt
    crackle: function (sr, m, rng) {
      var dur = 7, n = Math.floor(sr * dur), d = new Float32Array(n), cnt = Math.floor(dur * 9);
      for (var k = 0; k < cnt; k++) {
        var st = Math.floor(rng() * (n - sr * 0.05)), a = Math.pow(rng(), 2.5) * 0.9 + 0.05, f = 900 + rng() * 3600, tau = 0.0015 + rng() * 0.004, w = TAU * f / sr;
        var len = Math.floor(tau * 8 * sr);
        for (var i = 0; i < len; i++) d[st + i] += a * Math.sin(w * i) * Math.exp(-(i / sr) / tau);
      }
      var bed = noise(n, rng), lp = 0;
      for (var j = 0; j < 2 * n; j++) { lp += 0.02 * (bed[j % n] - lp); if (j >= n) d[j - n] += lp * 0.25; }
      return { d: normalize(d, 0.7), f0: mtof(60), loop: true };
    },
    // Wind: tiefpassgefiltertes Rauschen mit langsamer, periodischer Bewegung (nahtlos)
    wind: function (sr, m, rng) {
      var dur = 9, n = Math.floor(sr * dur), src = noise(n, rng), d = new Float32Array(n), l1 = 0, l2 = 0;
      for (var j = 0; j < 2 * n; j++) {
        var i = j % n, ph = TAU * i / n, c = 0.02 + 0.014 * Math.sin(ph * 2 + 1) + 0.008 * Math.sin(ph * 5);
        l1 += c * (src[i] - l1); l2 += c * (l1 - l2);
        if (j >= n) d[i] = l2 * (0.6 + 0.3 * Math.sin(ph * 3) + 0.1 * Math.sin(ph * 7 + 2));
      }
      return { d: normalize(d, 0.7), f0: mtof(60), loop: true };
    },
    white: function (sr, m, rng) { return { d: noise(sr, rng), f0: mtof(60), loop: true }; }
  };
  // step: Zonenabstand in Halbtönen; rel: Ausklingzeit nach Tonende (0 = klingt frei aus)
  var INST = {
    piano: { step: 3, lo: 24, hi: 100, rel: 0.16 }, mbox: { step: 4, lo: 55, hi: 108, rel: 0 }, bell: { step: 4, lo: 55, hi: 108, rel: 0 },
    kal: { step: 4, lo: 48, hi: 100, rel: 0 }, rhodes: { step: 3, lo: 28, hi: 96, rel: 0.14 }, pluck: { step: 3, lo: 28, hi: 96, rel: 0.2 },
    bass: { step: 3, lo: 22, hi: 60, rel: 0.09 },
    shaker: { perc: 1 }, brush: { perc: 1 }, hat: { perc: 1 }, kick: { perc: 1 }, rim: { perc: 1 }, sleigh: { perc: 1 }, tri: { perc: 1 },
    cowbell: { perc: 1 }, drip: { perc: 1 }, crackle: { perc: 1 }, wind: { perc: 1 }, white: { perc: 1 }
  };
  // Flächenklänge aus Oszillatoren: [Wellenform, Verstimmung in Cent, Pegel]
  var SUS = {
    strings: { w: [['sawtooth', -7, 0.5], ['sawtooth', 6, 0.5]], atk: 0.4, rel: 0.35, lp: 1500, q: 0.5 },
    warm: { w: [['triangle', -4, 0.6], ['sine', 3, 0.5]], atk: 0.45, rel: 0.4, lp: 1100, q: 0.5 },
    reed: { w: [['sawtooth', -9, 0.4], ['square', 8, 0.22]], atk: 0.05, rel: 0.09, lp: 2100, q: 0.7 },
    horn: { w: [['sawtooth', 0, 0.45], ['triangle', 3, 0.5]], atk: 0.12, rel: 0.25, lp: 850, q: 0.6 },
    flute: { flute: 1, lp: 0 }
  };

  /* ------------------------------------------------------------------ */
  /* Engine: arbeitet mit jedem (auch Offline-) AudioContext             */
  /* ------------------------------------------------------------------ */
  var OUT_GAIN = 1.2;     // = 1 / 1,523 (gemessenes Makeup-Gain bei diesen Limiter-Einstellungen, siehe test/mus_offline.js "cal")
  var MUSIC_GAIN = 0.5;   // Musik liegt bewusst hinter den Soundeffekten des Spiels (deren Spitzen liegen bei ca. 0,06 bis 0,15)
  var SFX_GAIN = 0.58;    // Stinger und Flöte
  function Engine(ctx, opts) {
    opts = opts || {};
    this.ctx = ctx; this.offline = !!opts.offline; this.sr = ctx.sampleRate;
    this.zones = {}; this.zoneBytes = 0; this.epoch = 0;
    this.active = 0; this.started = 0; this.log = opts.log ? [] : null;
    this.light = 0; this.duckV = 1; this.fluteDuck = 1; this.player = null; this.seed = opts.seed || 0;
    var c = ctx;
    this.master = c.createGain();
    // Sicherheits-Limiter. Der DynamicsCompressor hebt den Pegel selbst an (eingebautes Makeup-Gain), OUT_GAIN gleicht das aus.
    this.lim = c.createDynamicsCompressor();
    this.lim.threshold.value = -8; this.lim.knee.value = 4; this.lim.ratio.value = 12; this.lim.attack.value = 0.003; this.lim.release.value = 0.2;
    this.out = c.createGain(); this.out.gain.value = OUT_GAIN;
    this.master.connect(this.lim); this.lim.connect(this.out); this.out.connect(c.destination);
    this.reverb = c.createConvolver(); this.reverb.buffer = this.makeIR(2.3);
    this.revOut = c.createGain(); this.revOut.gain.value = 0.9;
    this.reverb.connect(this.revOut); this.revOut.connect(this.master);
    this.musicBus = c.createGain(); this.musicSend = c.createGain();
    this.musicBus.gain.value = MUSIC_GAIN; this.musicSend.gain.value = MUSIC_GAIN;
    this.musicBus.connect(this.master); this.musicSend.connect(this.reverb);
    this.sfxBus = c.createGain(); this.sfxSend = c.createGain();
    this.sfxBus.gain.value = SFX_GAIN; this.sfxSend.gain.value = SFX_GAIN;
    this.sfxBus.connect(this.master); this.sfxSend.connect(this.reverb);
    this.sfxTracks = {};
    if (!this.offline && c.createAnalyser) { this.an = c.createAnalyser(); this.an.fftSize = 2048; this.out.connect(this.an); }
  }
  Engine.prototype.makeIR = function (dur) {
    var sr = this.sr, n = Math.floor(sr * dur), buf = this.ctx.createBuffer(2, n, sr), rng = mkRng(4711);
    for (var ch = 0; ch < 2; ch++) {
      var d = buf.getChannelData(ch), lp = 0, pre = Math.floor(0.012 * sr), i;
      for (i = pre; i < n; i++) {
        var t = (i - pre) / sr, a = 0.55 - 0.45 * Math.min(1, t / 1.2);      // Höhen klingen schneller ab
        lp += a * ((rng() * 2 - 1) - lp);
        d[i] = lp * Math.exp(-t / 0.42) * Math.min(1, t / 0.004) * (1 + 0.6 * Math.exp(-t / 0.05));
      }
      var e = 0; for (i = 0; i < n; i++) e += d[i] * d[i];
      var g = 1 / Math.sqrt(e); for (i = 0; i < n; i++) d[i] *= g * 0.9;
      var tl = Math.floor(0.1 * sr); for (i = 0; i < tl; i++) d[n - 1 - i] *= i / tl;
    }
    return buf;
  };
  Engine.prototype.zoneKey = function (inst, m) {
    var I = INST[inst];
    if (I.perc) return inst;
    return inst + ':' + Math.round(clamp(m, I.lo, I.hi) / I.step) * I.step;
  };
  Engine.prototype.zone = function (inst, m) {
    var key = this.zoneKey(inst, m), z = this.zones[key];
    if (!z) {
      var zm = INST[inst].perc ? 60 : parseInt(key.split(':')[1], 10);
      var r = SYN[inst](this.sr, zm, mkRng(zm * 131 + inst.length * 977 + inst.charCodeAt(0)));
      var buf = this.ctx.createBuffer(1, r.d.length, this.sr);
      buf.getChannelData(0).set(r.d);
      z = this.zones[key] = { buf: buf, f0: r.f0, loop: !!r.loop, bytes: r.d.length * 4 };
      this.zoneBytes += z.bytes;
    }
    z.used = this.epoch;
    return z;
  };
  Engine.prototype.evict = function () {
    if (this.zoneBytes < 26e6) return;
    for (var k in this.zones) if (this.zones[k].used < this.epoch - 1) { this.zoneBytes -= this.zones[k].bytes; delete this.zones[k]; }
  };
  // Spur: in -> [Tiefpass] -> gain -> [Panner] -> dry-Bus; gain -> send -> Hall
  Engine.prototype.makeTrack = function (cfg, dry, wet, echoIn) {
    var c = this.ctx, t = { cfg: cfg, inst: cfg.inst, sus: SUS[cfg.inst] || null, vol: cfg.vol, layer: 1, nodes: [] };
    t.gain = c.createGain(); t.gain.gain.value = cfg.vol;
    var lpf = cfg.lp || (t.sus && t.sus.lp);
    if (lpf) { t.in = c.createBiquadFilter(); t.in.type = 'lowpass'; t.in.frequency.value = lpf; t.in.Q.value = (t.sus && t.sus.q) || 0.5; t.in.connect(t.gain); t.nodes.push(t.in); }
    else t.in = t.gain;
    var last = t.gain;
    if (cfg.pan && c.createStereoPanner) { var p = c.createStereoPanner(); p.pan.value = cfg.pan; t.gain.connect(p); last = p; t.nodes.push(p); }
    last.connect(dry);
    if (cfg.rev) { t.send = c.createGain(); t.send.gain.value = cfg.rev; last.connect(t.send); t.send.connect(wet); t.nodes.push(t.send); }
    if (cfg.echo && echoIn) { var e = c.createGain(); e.gain.value = cfg.echo; last.connect(e); e.connect(echoIn); t.nodes.push(e); }
    if (cfg.trem) {
      var o = c.createOscillator(), og = c.createGain(); o.frequency.value = cfg.trem[0]; og.gain.value = cfg.trem[1] * cfg.vol;
      o.connect(og); og.connect(t.gain.gain); o.start(); t.lfo = o; t.nodes.push(og);
    }
    t.nodes.push(t.gain);
    return t;
  };
  Engine.prototype.killTrack = function (t) {
    try { if (t.lfo) t.lfo.stop(); } catch (e) {}
    try { if (t.loopSrc) t.loopSrc.stop(); } catch (e2) {}
    t.nodes.forEach(function (n) { try { n.disconnect(); } catch (e3) {} });
  };
  Engine.prototype.voiceEnd = function (src, g) {
    var self = this; this.active++; this.started++;
    src.onended = function () { self.active--; try { g.disconnect(); } catch (e) {} };
  };
  Engine.prototype.playNote = function (tr, m, t, dur, vel) {
    if (this.log) this.log.push({ inst: tr.inst, m: m, t: t, d: dur });
    if (tr.sus) return tr.sus.flute ? this.fluteNote(tr.in, m, t, dur, vel, tr.cfg.breath) : this.susNote(tr, m, t, dur, vel);
    var c = this.ctx, I = INST[tr.inst], z = this.zone(tr.inst, m), src = c.createBufferSource(), g = c.createGain();
    src.buffer = z.buf;
    src.playbackRate.value = I.perc ? Math.pow(2, (m - 60) / 12) : mtof(m) / z.f0;
    t = Math.max(t, c.currentTime);
    g.gain.setValueAtTime(vel, t);
    src.connect(g); g.connect(tr.in);
    this.voiceEnd(src, g);
    src.start(t);
    if (I.rel && dur > 0) {
      var end = t + Math.max(dur, 0.06);
      if (end < t + z.buf.duration / src.playbackRate.value - 0.05) { g.gain.setTargetAtTime(0, end, I.rel); src.stop(end + I.rel * 6); }
    }
  };
  Engine.prototype.susNote = function (tr, m, t, dur, vel) {
    var c = this.ctx, S = tr.sus, g = c.createGain(), f = mtof(m), atk = Math.min(S.atk, dur * 0.6), last = null;
    t = Math.max(t, c.currentTime);
    var end = t + dur + S.rel * 5;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + atk); g.gain.setTargetAtTime(0, t + dur, S.rel);
    for (var i = 0; i < S.w.length; i++) {
      var o = c.createOscillator(), w = S.w[i], og = c.createGain();
      o.type = w[0]; o.frequency.value = f; o.detune.value = w[1]; og.gain.value = w[2];
      o.connect(og); og.connect(g); o.start(t); o.stop(end); last = o;
    }
    g.connect(tr.in);
    this.voiceEnd(last, g);
  };
  // Flöte / Okarina: fast reiner Sinus + leise Obertöne, Vibrato setzt verzögert ein, Anblasgeräusch aus Bandpass-Rauschen
  Engine.prototype.fluteNote = function (dest, m, t, dur, vel, breath) {
    var c = this.ctx, f = mtof(m), g = c.createGain(), hs = [[1, 1], [2, 0.16], [3, 0.05]], last = null;
    t = Math.max(t, c.currentTime);
    var end = t + dur + 0.5, atk = Math.min(0.07, dur * 0.4);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vel, t + atk); g.gain.setTargetAtTime(vel * 0.82, t + atk, 0.25); g.gain.setTargetAtTime(0, t + dur, 0.07);
    var lfo = c.createOscillator(), lg = c.createGain();
    lfo.frequency.value = 5.1; lg.gain.setValueAtTime(0, t); lg.gain.setValueAtTime(0, t + Math.min(0.18, dur * 0.4)); lg.gain.linearRampToValueAtTime(11, t + Math.min(0.6, dur));
    lfo.connect(lg); lfo.start(t); lfo.stop(end);
    for (var i = 0; i < hs.length; i++) {
      var o = c.createOscillator(), og = c.createGain();
      o.type = 'sine'; o.frequency.value = f * hs[i][0]; og.gain.value = hs[i][1];
      o.detune.setValueAtTime(-30, t); o.detune.linearRampToValueAtTime(0, t + 0.055);
      lg.connect(o.detune); o.connect(og); og.connect(g); o.start(t); o.stop(end); last = o;
    }
    var ns = c.createBufferSource(), bp = c.createBiquadFilter(), ng = c.createGain(), b = breath === undefined ? 1 : breath;
    ns.buffer = this.zone('white', 60).buf; ns.loop = true;
    bp.type = 'bandpass'; bp.frequency.value = Math.min(f * 2.1, 7000); bp.Q.value = 1.1;
    ng.gain.setValueAtTime(0.5 * b, t); ng.gain.setTargetAtTime(0.11 * b, t + 0.02, 0.05);
    ns.connect(bp); bp.connect(ng); ng.connect(g); ns.start(t, (m * 0.137) % 0.8); ns.stop(end);
    g.connect(dest);
    var self = this; this.active++; this.started++;
    last.onended = function () { self.active--; try { g.disconnect(); ng.disconnect(); bp.disconnect(); lg.disconnect(); } catch (e) {} };
  };
  Engine.prototype.applyMusicGain = function (tau) {
    var v = this.duckV * this.fluteDuck * MUSIC_GAIN, t = this.ctx.currentTime;
    this.musicBus.gain.setTargetAtTime(v, t, tau || 0.12); this.musicSend.gain.setTargetAtTime(v, t, tau || 0.12);
  };
  Engine.prototype.setLight = function (v) { this.light = clamp(+v || 0, 0, 1); if (this.player) this.player.applyLight(1.2); };

  /* ------------------------------------------------------------------ */
  /* Sequenzer: erzeugt pro Takt Noten-Events (rein, ohne Audio)         */
  /* ------------------------------------------------------------------ */
  function Seq(piece, seed) {
    this.p = piece; this.seed = seed || 1; this.bars = [];
    var self = this;
    piece.form.forEach(function (name) {
      var s = piece.sections[name];
      if (!s) throw new Error(piece.id + ': Abschnitt ' + name + '?');
      if (!s._ch) {
        var base = s.like ? piece.sections[s.like] : s;
        s._ch = parseChords(s.ch || base.ch, piece.beats);
        s._lines = {};
        ['mel', 'mel2', 'mel3'].forEach(function (k) { var src = s[k] || base[k]; if (src) s._lines[k] = parseLine(src); });
      }
      for (var i = 0; i < s._ch.length; i++) self.bars.push({ sec: name, i: i, len: s._ch.length, s: s });
    });
    this.n = this.bars.length;
  }
  function BarCtx() {}
  BarCtx.prototype.note = function (tk, m, beat, dur, vel) { this.ev.push({ tk: tk, m: m, b: beat, d: dur, v: vel }); };
  BarCtx.prototype.hit = function (tk, beat, vel, pitch) { this.ev.push({ tk: tk, m: pitch || 60, b: beat, d: 0, v: vel, perc: 1 }); };
  BarCtx.prototype.line = function (name) { var l = this.s._lines[name || 'mel']; return (l && l[this.i]) || []; };
  BarCtx.prototype.chordAt = function (beat) {
    var cs = this.chords, r = cs[0];
    for (var k = 0; k < cs.length; k++) if (cs[k].b <= beat + 1e-6) r = cs[k];
    return r.ch;
  };
  // Melodiezeile dieses Takts spielen. o: {line, oct, vel, orn (Wahrscheinlichkeit Vorschlag), harm (Unterstimme auf Spur), leg (Dauerfaktor), min}
  BarCtx.prototype.mel = function (tk, o) {
    o = o || {};
    var ns = this.line(o.line), oct = (o.oct || 0) * 12, vel = o.vel === undefined ? 0.8 : o.vel, leg = o.leg || 1, self = this;
    ns.forEach(function (n) {
      var acc = (n.b === 0 ? 1.06 : (n.b % 1 === 0 ? 1 : 0.9));
      self.note(tk, n.m + oct, n.b, n.d * leg, vel * acc);
      if (o.orn && n.d >= 1 && n.b > 0 && self.rnd() < o.orn) self.note(tk, upperNeighbor(n.m) + oct, n.b - 0.25, 0.25, vel * 0.5);
      if (o.harm && n.d >= (o.min || 1)) { var h = harmBelow(self.chordAt(n.b), n.m); if (h !== null) self.note(o.harm, h + oct, n.b, n.d * leg, vel * 0.55); }
    });
    return ns;
  };
  Seq.prototype.bar = function (k) {
    var p = this.p, loop = Math.floor(k / this.n), bi = k % this.n, info = this.bars[bi], B = new BarCtx();
    B.ev = []; B.sec = info.sec; B.i = info.i; B.len = info.len; B.s = info.s; B.loop = loop; B.bar = bi; B.nbars = this.n; B.beats = p.beats;
    B.chords = info.s._ch[info.i]; B.rnd = mkRng(this.seed * 7919 + k * 104729 + 13);
    B.last = info.i === info.len - 1; B.odd = loop % 2 === 1;
    p.arr(B);
    return B.ev;
  };

  /* ---- gemeinsame Begleitmuster ---- */
  function padCh(B, tk, lo, n, vel, noRoot) {
    B.chords.forEach(function (c) { voicing(c.ch, lo, n, noRoot).forEach(function (m) { B.note(tk, m, c.b, c.d, vel); }); });
  }
  function bassOn(B, tk, list, vel, lo, durMax) {
    for (var i = 0; i < list.length; i++) {
      var it = list[i], bt = typeof it === 'number' ? it : it[0], kind = typeof it === 'number' ? 'r' : it[1], ch = B.chordAt(bt);
      var nx = i + 1 < list.length ? (typeof list[i + 1] === 'number' ? list[i + 1] : list[i + 1][0]) : B.beats;
      var m = kind === '5' ? pcAbove(ch.fifth, (lo || 36)) : bassM(ch, lo || 36);
      if (kind === '5' && m > bassM(ch, lo || 36) + 7) m -= 12;
      B.note(tk, m, bt, Math.min(nx - bt, durMax || 8), vel * (typeof it === 'number' ? 1 : (it[2] || 1)));
    }
  }
  function arp(B, tk, lo, n, pat, step, vel, dur) {
    for (var i = 0, bt = 0; bt < B.beats - 1e-6; i++, bt += step) {
      var idx = pat[i % pat.length];
      if (idx === null) continue;
      var v = voicing(B.chordAt(bt), lo, n), m = v[idx % v.length] + 12 * Math.floor(idx / v.length);
      B.note(tk, m, bt, dur || step * 2, vel * (bt % 1 === 0 ? 1 : 0.82));
    }
  }
  function strum(B, tk, lo, n, beat, dur, vel, up) {
    var v = voicing(B.chordAt(Math.max(0, beat)), lo, n);
    for (var i = 0; i < v.length; i++) B.note(tk, v[up ? v.length - 1 - i : i], beat + i * 0.035, dur, vel * (0.85 + 0.05 * i));
  }
  function hits(B, tk, list, vel) { for (var i = 0; i < list.length; i++) { var it = list[i]; if (typeof it === 'number') B.hit(tk, it, vel); else B.hit(tk, it[0], vel * it[1]); } }

  /* ------------------------------------------------------------------ */
  /* Die Stücke (alle in C-Dur / a-Moll notiert, `tr` transponiert)      */
  /* ------------------------------------------------------------------ */
  // Hauptthema ("Julias Thema"): Kopfmotiv 3-5-8 | 7-6-5 im Rhythmus punktierte Viertel, Achtel, Halbe
  var THEME_CH = 'C | G/B | Am | F G | C | Em | F G7 | C';
  var THEME = 'E4:1.5 G4:.5 C5:2 | B4:1.5 A4:.5 G4:2 | A4:1.5 C5:.5 E5 D5 | C5 A4 B4:2 | E4:1.5 G4:.5 C5:2 | B4:1.5 A4:.5 G4 E4 | A4 C5 D5:1.5 B4:.5 | C5:4';
  var THEME_CTR = 'C4:2 E4:2 | D4:2 D4:2 | C4:2 C4:2 | A3:2 D4:2 | C4:2 E4:2 | E4:2 B3:2 | C4:2 F4:2 | E4:4';
  var THEME_B_CH = 'Am | F | C/E | G | Am | F | Dm7 | G7';
  var THEME_B = 'C5 B4:.5 A4:.5 E5:2 | C5 A4:.5 C5:.5 F5:2 | E5 D5:.5 C5:.5 G5:2 | D5:1.5 E5:.5 D5:2 | C5 B4:.5 A4:.5 E5:2 | F5 E5:.5 D5:.5 C5:2 | D5 F5 A5 G5 | G5 F5 D5 B4';

  var PIECES = {};
  function def(p) { PIECES[p.id] = p; }

  def({
    id: 'title', name: 'Julias Thema', tr: 2, key: 'D-Dur', bpm: 84, beats: 4, vol: 0.9,
    form: ['intro', 'A', 'B', 'A2', 'out'],
    sections: {
      intro: { ch: 'C | G/B' },
      A: { ch: THEME_CH, mel: THEME, mel2: THEME_CTR },
      B: { ch: THEME_B_CH, mel: THEME_B },
      A2: { like: 'A' },
      out: { ch: 'Fmaj7 | G7sus4', mel: 'A4 C5 E5:2 | D5 C5 D5:2' }
    },
    tracks: {
      mbox: { inst: 'mbox', vol: 0.3, rev: 0.4, pan: 0.1 }, cel: { inst: 'bell', vol: 0.32, rev: 0.45, pan: -0.2 },
      harp: { inst: 'pluck', vol: 0.27, rev: 0.3, pan: -0.25, lp: 3200 }, str: { inst: 'strings', vol: 0.029, rev: 0.5 },
      vc: { inst: 'warm', vol: 0.084, rev: 0.4, pan: 0.2 }, bass: { inst: 'bass', vol: 0.25, rev: 0.08 },
      shk: { inst: 'shaker', vol: 0.11, rev: 0.2, pan: 0.3 }, tri: { inst: 'tri', vol: 0.11, rev: 0.5, pan: -0.3 }
    },
    arr: function (B) {
      var s = B.sec;
      if (s === 'intro') {
        arp(B, 'mbox', 72, 4, [0, 1, 2, 3, 2, 1, 2, 1], 0.5, 0.55, 1);
        if (B.i === 1) padCh(B, 'str', 55, 3, 0.5);
        return;
      }
      padCh(B, 'str', 55, 3, s === 'A' ? (B.i < 4 ? 0.45 : 0.7) : 0.85);
      if (s === 'A') {
        B.mel(B.odd ? 'cel' : 'mbox', { oct: 1, vel: 0.85, orn: B.odd ? 0.25 : 0 });
        arp(B, 'harp', 48, 4, [0, 2, 1, 2, 3, 2, 1, 2], 0.5, 0.5, 1.5);
        if (B.i >= 4) bassOn(B, 'bass', [0], 0.7, 36, 3.5);
      } else if (s === 'B') {
        B.mel('cel', { oct: 1, vel: 0.8 });
        arp(B, 'mbox', 67, 3, [0, 1, 2, 1], 0.5, 0.4, 1);
        bassOn(B, 'bass', [0, 2], 0.7, 36, 2);
        hits(B, 'shk', [[0.5, 0.6], [1.5, 1], [2.5, 0.6], [3.5, 1]], 0.8);
        if (B.i === 0) B.hit('tri', 0, 0.7);
      } else if (s === 'A2') {
        B.mel('mbox', { oct: 1, vel: 0.9, orn: 0.15 });
        B.mel('cel', { oct: 2, vel: 0.35 });
        B.mel('vc', { line: 'mel2', oct: 1, vel: 0.7 });
        arp(B, 'harp', 48, 4, [0, 2, 1, 2, 3, 2, 4, 2], 0.5, 0.55, 1.5);
        bassOn(B, 'bass', B.last ? [0] : [0, [2, '5', 0.8]], 0.75, 36, 3);
        hits(B, 'shk', [[0.5, 0.6], [1.5, 1], [2.5, 0.6], [3.5, 1]], 0.8);
        if (B.i === 0 || B.i === 4) B.hit('tri', 0, 0.7);
      } else {
        B.mel('mbox', { oct: 1, vel: 0.6 });
        arp(B, 'harp', 48, 4, [0, 1, 2, 3], 1, 0.4, 2);
        bassOn(B, 'bass', [0], 0.6, 36, 4);
      }
    }
  });

  def({
    id: 'wohnzimmer', name: 'Heiligabend-Morgen', tr: 5, key: 'F-Dur', bpm: 92, beats: 4, swing: 0.56, vol: 0.92,
    form: ['A', 'A2', 'B', 'A3'],
    sections: {
      A: {
        ch: 'C Am7 | Dm7 G7 | Em7 Am7 | Dm7 G7 | C Am7 | Dm7 G7 | F G7 | C',
        mel: 'G4 E4:.5 G4:.5 C5:1.5 A4:.5 | A4 F4:.5 A4:.5 G4:2 | G4 B4:.5 D5:.5 C5:1.5 E5:.5 | D5 C5:.5 A4:.5 B4:2 | G4 E4:.5 G4:.5 C5:1.5 A4:.5 | A4 F4:.5 A4:.5 D5:2 | C5 A4:.5 F4:.5 D5 B4 | C5:3 -:1'
      },
      A2: { like: 'A' }, A3: { like: 'A' },
      B: {
        ch: 'C | G/B | Am | F G | F | Em7 | Dm7 | G7',
        mel: 'E4:1.5 G4:.5 C5:2 | B4:1.5 A4:.5 G4:2 | A4:1.5 C5:.5 E5 D5 | C5 A4 B4:2 | A4 C5 F5:1.5 E5:.5 | D5 B4 G4:2 | F4 A4 D5:1.5 C5:.5 | B4:2 D5 G4'
      }
    },
    tracks: {
      pno: { inst: 'piano', vol: 0.23, rev: 0.22, lp: 4200 }, lh: { inst: 'piano', vol: 0.16, rev: 0.2, lp: 2600, pan: -0.15 },
      bass: { inst: 'bass', vol: 0.21, rev: 0.05 }, brush: { inst: 'brush', vol: 0.1, rev: 0.15, pan: 0.2 },
      cel: { inst: 'bell', vol: 0.2, rev: 0.5, pan: 0.25 }, tri: { inst: 'tri', vol: 0.1, rev: 0.5 }
    },
    arr: function (B) {
      var s = B.sec, full = s !== 'A' || B.loop > 0;
      // linke Hand: gebrochene Akkorde in Achteln (Grundton, dann enge Lage)
      B.chords.forEach(function (c) {
        var v = voicing(c.ch, 53, 3), r = bassM(c.ch, 41);
        if (s === 'B') { B.note('lh', r, c.b, c.d, 0.7); B.note('lh', v[1], c.b + 1, c.d - 1, 0.5); if (c.d > 2) { B.note('lh', v[2], c.b + 2, 2, 0.5); B.note('lh', v[1], c.b + 3, 1, 0.42); } return; }
        B.note('lh', r, c.b, 1.5, 0.75);
        if (c.d >= 2) { B.note('lh', v[0], c.b + 0.5, 1, 0.5); B.note('lh', v[2], c.b + 1, 1, 0.55); B.note('lh', v[1], c.b + 1.5, 0.5, 0.45); }
        if (c.d >= 4) { B.note('lh', r + 7 > 52 ? r : r + 7, c.b + 2, 1.5, 0.6); B.note('lh', v[0], c.b + 2.5, 1, 0.45); B.note('lh', v[2], c.b + 3, 1, 0.5); B.note('lh', v[1], c.b + 3.5, 0.5, 0.42); }
      });
      if (s === 'B') {
        B.mel('pno', { vel: 0.8, leg: 1.1 });
        if (B.i < 4) B.mel('cel', { oct: 2, vel: 0.5 });
        bassOn(B, 'bass', [0], 0.6, 29, 3.5);
        if (B.i === 0) B.hit('tri', 0, 0.8);
        return;
      }
      B.mel('pno', { vel: 0.85, orn: s === 'A3' ? 0.3 : (B.odd ? 0.15 : 0), harm: s !== 'A' ? 'pno' : null, min: 1.5 });
      if (full) {
        bassOn(B, 'bass', B.chords.length > 1 ? [0, 2] : [0, [2, '5', 0.8]], 0.7, 29, 1.8);
        hits(B, 'brush', [1, 3], 0.9);
        if (s === 'A3') hits(B, 'brush', [[2.5, 0.5]], 0.9);
      }
      // kleine Antwort im letzten Takt: aufsteigender Akkord in der Celesta
      if (B.last && s !== 'A') { var v2 = voicing(B.chordAt(0), 72, 3); B.note('cel', v2[0], 2, 1, 0.5); B.note('cel', v2[1], 2.5, 1, 0.5); B.note('cel', v2[2], 3, 2, 0.6); }
    }
  });

  def({
    id: 'hof', name: 'Winterhof', tr: -5, key: 'G-Dur', bpm: 108, beats: 4, vol: 0.9,
    form: ['A', 'A2', 'B', 'A3'],
    sections: {
      A: {
        ch: 'C | Am | F | G | C | Am | Dm G | C',
        mel: 'G4:.5 C5:.5 E5 D5:.5 C5:.5 G4 | A4:.5 C5:.5 E5 D5:.5 C5:.5 A4 | A4:.5 C5:.5 F5 E5:.5 D5:.5 C5 | D5 B4:.5 G4:.5 D5:2 | G4:.5 C5:.5 E5 G5:.5 E5:.5 C5 | A4:.5 C5:.5 E5 A5:.5 G5:.5 E5 | F5 D5 B4:.5 D5:.5 G5 | E5 G5:.5 E5:.5 C5:2'
      },
      A2: { like: 'A' }, A3: { like: 'A' },
      B: {
        ch: 'Am | Em | F | C | Dm | C/E | F | G',
        mel: 'E5:2 C5 A4 | B4:2 G4 E4 | A4 C5 F5 A5 | G5:2 E5:2 | F5:2 D5 A4 | E5:2 C5 G4 | A4:.5 C5:.5 F5 E5:.5 D5:.5 C5 | D5 B4 G4:.5 B4:.5 D5'
      }
    },
    tracks: {
      glock: { inst: 'bell', vol: 0.27, rev: 0.4, pan: 0.1 }, mbox: { inst: 'mbox', vol: 0.098, rev: 0.45, pan: -0.3 },
      pizz: { inst: 'pluck', vol: 0.27, rev: 0.28, pan: -0.15, lp: 3600 }, bass: { inst: 'bass', vol: 0.23, rev: 0.06 },
      str: { inst: 'strings', vol: 0.028, rev: 0.5 }, sleigh: { inst: 'sleigh', vol: 0.12, rev: 0.25, pan: 0.3 }, tri: { inst: 'tri', vol: 0.14, rev: 0.5, pan: -0.3 }
    },
    arr: function (B) {
      var s = B.sec, v;
      hits(B, 'sleigh', [[0, 1], [1, 0.55], [2, 0.85], [3, 0.55]], s === 'B' ? 0.6 : 0.9);
      if (B.i === 0) B.hit('tri', 0, 0.8);
      if (s === 'B') {
        B.mel('glock', { oct: 1, vel: 0.8 });
        padCh(B, 'str', 55, 3, 0.8);
        arp(B, 'pizz', 55, 3, [0, 1, 2, 1], 1, 0.6, 1);
        bassOn(B, 'bass', [0], 0.7, 38, 3);
        return;
      }
      B.mel('glock', { oct: 1, vel: 0.85, orn: (s === 'A3' || B.odd) ? 0.2 : 0 });
      if (s === 'A3') B.mel('mbox', { oct: 2, vel: 0.6 });
      bassOn(B, 'bass', B.chords.length > 1 ? [0, 2] : [0, [2, '5', 0.85]], 0.75, 38, 1.6);
      // leichte Nachschläge
      for (var bt = 0.5; bt < 4; bt += 1) { v = voicing(B.chordAt(bt), 55, 3); B.note('pizz', v[(bt - 0.5) % 2 ? 1 : 0], bt, 0.5, 0.55); B.note('pizz', v[(bt - 0.5) % 2 ? 2 : 1], bt, 0.5, 0.5); }
      if (s !== 'A') arp(B, 'mbox', 79, 3, [null, null, 0, null, null, null, 2, 1], 0.5, 0.5, 1);
    }
  });

  var BOOGIE = [0, 4, 7, 9, 10, 9, 7, 4];
  def({
    id: 'scheune', name: 'Scheunen-Boogie', tr: -2, key: 'B-Dur (Blues)', bpm: 120, beats: 4, swing: 0.64, vol: 0.72, chroma: [3, 10],
    form: ['c1', 'c2', 'c3'],
    sections: {
      c1: {
        ch: 'C | F | C | C7 | F | F7 | C | C | G7 | F7 | C | C G7',
        mel: '-:.5 E4:.5 G4:.5 A4:.5 C5 A4:.5 G4:.5 | -:.5 F4:.5 A4:.5 C5:.5 D5 C5:.5 A4:.5 | -:.5 E4:.5 G4:.5 A4:.5 C5 A4:.5 G4:.5 | C5:.5 Bb4:.5 G4:.5 E4:.5 G4:2 | -:.5 F4:.5 A4:.5 C5:.5 D5 C5:.5 A4:.5 | Eb5:.5 D5:.5 C5:.5 A4:.5 C5:2 | -:.5 E4:.5 G4:.5 A4:.5 C5 A4:.5 G4:.5 | C5:.5 A4:.5 G4:.5 E4:.5 G4:2 | -:.5 G4:.5 B4:.5 D5:.5 F5 D5:.5 B4:.5 | -:.5 F4:.5 A4:.5 C5:.5 Eb5 C5:.5 A4:.5 | E5:.5 C5:.5 A4:.5 G4:.5 Eb4:.5 E4:.5 C4 | -:1 G4:.5 B4:.5 D5 -:1'
      },
      c2: {
        like: 'c1',
        mel: 'G5 E5:.5 G5:.5 -:.5 E5:.5 C5 | A5 F5:.5 A5:.5 -:.5 F5:.5 C5 | G5 E5:.5 G5:.5 -:.5 E5:.5 C5 | Bb4:.5 C5:.5 E5:.5 G5:.5 Bb5:2 | A5 F5:.5 A5:.5 -:.5 F5:.5 C5 | A5:.5 F5:.5 Eb5:.5 C5:.5 A4:2 | G5 E5:.5 G5:.5 -:.5 E5:.5 C5 | E5:.5 D5:.5 C5:.5 A4:.5 G4:2 | D5 B4:.5 D5:.5 F5 D5 | C5 A4:.5 C5:.5 Eb5 C5 | E5:.5 G5:.5 E5:.5 C5:.5 A4:.5 G4:.5 E4 | G4 -:1 B4:.5 D5:.5 G5'
      },
      c3: {
        like: 'c1',
        mel: 'E4:1.5 G4:.5 C5:2 | C5:1.5 A4:.5 F4:2 | E4:1.5 G4:.5 C5:2 | Bb4:1.5 G4:.5 E4:2 | A4:1.5 C5:.5 F5:2 | Eb5:1.5 C5:.5 A4:2 | G4:1.5 C5:.5 E5:2 | D5:.5 C5:.5 A4:.5 G4:.5 E4:2 | -:.5 G4:.5 B4:.5 D5:.5 F5 D5:.5 B4:.5 | -:.5 F4:.5 A4:.5 C5:.5 Eb5 C5:.5 A4:.5 | E5:.5 C5:.5 A4:.5 G4:.5 Eb4:.5 E4:.5 C4 | C4 -:1 G4:.5 A4:.5 B4'
      }
    },
    tracks: {
      pno: { inst: 'piano', vol: 0.33, rev: 0.16, lp: 5000, pan: 0.12 }, lh: { inst: 'piano', vol: 0.21, rev: 0.12, lp: 2200, pan: -0.12 },
      bass: { inst: 'bass', vol: 0.18, rev: 0.05 }, brush: { inst: 'brush', vol: 0.1, rev: 0.12, pan: 0.25 },
      hat: { inst: 'hat', vol: 0.073, rev: 0.1, pan: 0.25 }, rim: { inst: 'rim', vol: 0.092, rev: 0.2, pan: -0.2 }, kick: { inst: 'kick', vol: 0.21, rev: 0.03 }
    },
    arr: function (B) {
      var s = B.sec, stop = s === 'c3' && B.i < 8, k, ch, r;
      // linke Hand: Boogie-Figur 1-3-5-6-b7-6-5-3 in Swing-Achteln; Kontrabass geht in Vierteln mit
      if (!stop) {
        for (k = 0; k < 8; k++) {
          ch = B.chordAt(k * 0.5); r = bassM(ch, 41);
          var iv = BOOGIE[k];
          B.note('lh', r + iv, k * 0.5, 0.5, k % 2 ? 0.5 : 0.75);
          if (k % 2 === 0) B.note('bass', r + iv - (r + iv > 50 ? 12 : 0), k * 0.5, 0.95, 0.75);
        }
      } else {
        ch = B.chordAt(0); r = bassM(ch, 41);
        B.note('lh', r, 0, 1, 0.75); B.note('lh', r + 7, 0, 1, 0.55); B.note('lh', r + 7, 2, 0.5, 0.5);
        B.note('bass', r, 0, 1.8, 0.75); B.note('bass', r - 5, 2, 1.5, 0.6);
      }
      B.mel('pno', { vel: 0.82, harm: s === 'c2' ? 'pno' : null, min: 1 });
      // rechte Hand: kurze Akkordtupfer auf der 4 in den Lücken (nur in ungeraden Durchläufen)
      if (s === 'c1' && B.odd && B.i % 2 === 1) { var v = voicing(B.chordAt(3), 64, 3); B.note('pno', v[0], 3, 0.4, 0.35); B.note('pno', v[1], 3, 0.4, 0.35); }
      hits(B, 'brush', [[0, 0.7], [1, 1], [2, 0.7], [3, 1]], 0.9);
      hits(B, 'hat', [[1.5, 0.8], [3.5, 0.8]], 0.9);
      hits(B, 'rim', [1, 3], stop ? 0.5 : 0.9);
      hits(B, 'kick', stop ? [0] : [0, [2, 0.7]], 0.8);
    }
  });

  def({
    id: 'nachbarn', name: 'Sonntags bei Nummer 6', tr: -3, key: 'A-Dur', bpm: 112, beats: 4, swing: 0.53, vol: 1.0,
    form: ['A', 'A2', 'B', 'A3'],
    sections: {
      A: {
        ch: 'C | C | F | C | Am | Dm | G7 | C',
        mel: 'E5 E5:.5 D5:.5 C5 G4 | C5:.5 D5:.5 E5 G5:2 | A5 A5:.5 G5:.5 F5 C5 | E5 D5:.5 C5:.5 E5:2 | C5 C5:.5 B4:.5 A4 E5 | F5 F5:.5 E5:.5 D5 A4 | B4:.5 D5:.5 G5 F5:.5 E5:.5 D5 | C5:3 -:1'
      },
      A2: { like: 'A' }, A3: { like: 'A' },
      B: {
        ch: 'F | C | G | C | F | C/E | Dm7 | G7',
        mel: 'C5:.5 F5:.5 A5 G5:.5 F5:.5 A5 | G5 E5 C5:2 | B4:.5 D5:.5 G5 A5:.5 G5:.5 D5 | E5 G5 E5:2 | C5:.5 F5:.5 A5 G5:.5 F5:.5 A5 | G5 E5 C5 E5 | D5 F5:.5 E5:.5 D5 C5 | B4 D5 G4:2'
      }
    },
    tracks: {
      gtr: { inst: 'pluck', vol: 0.24, rev: 0.2, pan: -0.25, lp: 4200 }, lead: { inst: 'pluck', vol: 0.45, rev: 0.26, pan: 0.2 },
      fl: { inst: 'flute', vol: 0.064, rev: 0.4, pan: 0.05, breath: 0.6 }, bass: { inst: 'bass', vol: 0.22, rev: 0.05 },
      shk: { inst: 'shaker', vol: 0.1, rev: 0.12, pan: 0.3 }, kick: { inst: 'kick', vol: 0.2, rev: 0.03 }, rim: { inst: 'rim', vol: 0.1, rev: 0.2, pan: -0.2 }
    },
    arr: function (B) {
      var s = B.sec, ch = B.chordAt(0), v = voicing(ch, 55, 4), r = bassM(ch, 48), f5 = pcAbove(ch.fifth, 43);
      B.mel('lead', { vel: 0.85, orn: (s === 'A3' || B.odd) ? 0.2 : 0, harm: s === 'A2' ? 'lead' : null, min: 2 });
      if (s === 'A3') B.mel('fl', { oct: 1, vel: 0.8, leg: 0.95 });
      if (s === 'B') {
        strum(B, 'gtr', 52, 4, 0, 1.4, 0.6); strum(B, 'gtr', 52, 4, 1.5, 0.9, 0.45, true); strum(B, 'gtr', 52, 4, 2.5, 0.5, 0.5); strum(B, 'gtr', 52, 4, 3.5, 0.5, 0.4, true);
      } else {
        // Zupfmuster: Daumen wechselt Grundton/Quinte, Finger füllen die Achtel
        B.note('gtr', r, 0, 1.5, 0.75); B.note('gtr', v[2], 0.5, 1, 0.45); B.note('gtr', v[1], 1, 1, 0.5); B.note('gtr', v[3], 1.5, 1, 0.45);
        B.note('gtr', f5, 2, 1.5, 0.65); B.note('gtr', v[2], 2.5, 1, 0.45); B.note('gtr', v[1], 3, 1, 0.5); B.note('gtr', v[2], 3.5, 0.5, 0.4);
      }
      if (s !== 'A' || B.loop > 0) {
        bassOn(B, 'bass', [0, [2, '5', 0.85]], 0.75, 36, 1.7);
        hits(B, 'shk', [[0, 0.6], [0.5, 0.4], [1, 1], [1.5, 0.4], [2, 0.6], [2.5, 0.4], [3, 1], [3.5, 0.5]], 0.8);
        hits(B, 'kick', [0, [2, 0.8]], 0.8);
        if (s !== 'A') hits(B, 'rim', [1, 3], 0.8);
      }
    }
  });

  def({
    id: 'invita', name: 'InVita', tr: 4, key: 'E-Dur', bpm: 72, beats: 4, vol: 0.95, echo: { beats: 0.75, fb: 0.32 },
    form: ['A', 'B', 'A2'],
    sections: {
      A: {
        ch: 'Cadd9 | Am7 | Fmaj7 | Gsus4 | Cadd9 | Am7 | Fmaj7 | Gsus4',
        mel: 'E5 G5 A5:2 | G5 E5 C5:2 | A4 C5 E5:1.5 D5:.5 | D5:2 G4:2 | E5 G5 C6:2 | A5 G5 E5:2 | A4 C5 E5 G5 | D5:3 -:1'
      },
      A2: { like: 'A' },
      B: {
        ch: 'Am7 | Em7 | Fmaj7 | Cadd9 | Am7 | Em7 | Fmaj7 | Gsus4',
        mel: 'C5:2 E5:2 | D5:2 B4:2 | C5 A4 E5:2 | D5 E5 G5:2 | C5:2 A5:2 | G5:2 E5 D5 | C5 A4 C5 E5 | D5:2 G5:2'
      }
    },
    tracks: {
      kal: { inst: 'kal', vol: 0.41, rev: 0.35, echo: 0.4, pan: 0.15 }, kal2: { inst: 'kal', vol: 0.16, rev: 0.3, echo: 0.25, pan: -0.3 },
      pad: { inst: 'warm', vol: 0.024, rev: 0.5 }, bass: { inst: 'bass', vol: 0.28, rev: 0.08, lp: 600 },
      bell: { inst: 'bell', vol: 0.14, rev: 0.6, pan: -0.1 }, shk: { inst: 'brush', vol: 0.087, rev: 0.4, pan: 0.3 }, tri: { inst: 'tri', vol: 0.078, rev: 0.6, pan: -0.3 }
    },
    arr: function (B) {
      var s = B.sec;
      padCh(B, 'pad', 52, 4, 0.7);
      bassOn(B, 'bass', [0], 0.7, 28, 3.5);
      B.mel('kal', { vel: 0.85 });
      arp(B, 'kal2', 60, 4, s === 'B' ? [0, null, 2, null, 1, null, 3, null] : [0, null, 2, null, 1, 2, null, 3], 0.5, 0.6, 1);
      hits(B, 'shk', [[1, 1], [3, 0.7]], 0.8);
      if (s === 'A2') B.mel('bell', { oct: 1, vel: 0.6 });
      if (B.i % 4 === 3) { var v = voicing(B.chordAt(0), 84, 3); B.note('bell', v[Math.floor(B.rnd() * 3)], 2.5, 2, 0.6); B.hit('tri', 0, 0.6); }
    }
  });

  def({
    id: 'buedesheim', name: 'Bei Hakima', tr: 0, key: 'C-Dur', bpm: 126, beats: 4, vol: 0.76,
    form: ['A', 'A2', 'B', 'A3'],
    sections: {
      A: {
        ch: 'Cmaj7 | Am7 | Dm7 | G7 | Em7 | Am7 | Dm7 | G7',
        mel: 'E5:1.5 G5:1.5 E5 | -:.5 C5:.5 E5:.5 G5:1.5 E5 | D5:1.5 F5:1.5 A5 | -:.5 G5:.5 F5:.5 D5:1.5 B4 | E5:1.5 G5:1.5 B5 | -:.5 A5:.5 G5:.5 E5:1.5 C5 | D5:1.5 F5:1.5 E5 | D5:2.5 -:1.5'
      },
      A2: {
        ch: 'Cmaj7 | Am7 | Dm7 | G7 | Em7 | Am7 | Dm7 G7 | Cmaj7',
        mel: 'E5:1.5 G5:1.5 E5 | -:.5 C5:.5 E5:.5 G5:1.5 E5 | D5:1.5 F5:1.5 A5 | -:.5 G5:.5 F5:.5 D5:1.5 B4 | E5:1.5 G5:1.5 B5 | -:.5 A5:.5 G5:.5 E5:1.5 C5 | D5:1.5 F5:.5 B4:1.5 D5:.5 | E5:3 -:1'
      },
      A3: { like: 'A2' },
      B: {
        ch: 'Fmaj7 | Fmaj7 | Em7 | Am7 | Dm7 | G7 | Cmaj7 | G7',
        mel: 'A5:1.5 F5:1.5 C5 | -:.5 A4:.5 C5:.5 E5:1.5 C5 | G5:1.5 E5:1.5 B4 | -:.5 A4:.5 C5:.5 E5:1.5 G5 | F5:1.5 D5:1.5 A4 | -:.5 G4:.5 B4:.5 D5:1.5 F5 | E5:1.5 G5:.5 C6:2 | B5:1.5 A5:.5 G5:2'
      }
    },
    tracks: {
      gtr: { inst: 'pluck', vol: 0.23, rev: 0.2, pan: -0.25, lp: 3800 }, rh: { inst: 'rhodes', vol: 0.3, rev: 0.28, pan: 0.15, lp: 5000 },
      fl: { inst: 'flute', vol: 0.047, rev: 0.4, breath: 0.6 }, bass: { inst: 'bass', vol: 0.21, rev: 0.05 },
      shk: { inst: 'shaker', vol: 0.11, rev: 0.12, pan: 0.3 }, rim: { inst: 'rim', vol: 0.1, rev: 0.2, pan: -0.25 }, kick: { inst: 'kick', vol: 0.19, rev: 0.03 }
    },
    arr: function (B) {
      var s = B.sec, even = B.i % 2 === 0;
      B.mel('rh', { vel: 0.85, leg: 0.95 });
      if (s === 'B' || s === 'A3') B.mel('fl', { oct: s === 'B' ? 0 : 1, vel: 0.8, leg: 0.9 });
      // Gitarre: synkopiertes Bossa-Muster über zwei Takte, Akkorde leicht gerollt
      (even ? [[0, 1.2], [1.5, 1], [3.5, 0.5]] : [[1.5, 1.2], [3, 0.8]]).forEach(function (x) { strum(B, 'gtr', 52, 4, x[0], x[1], 0.55); });
      // Bass: Grundton, Quinte, jeweils mit Achtel-Auftakt
      var ch = B.chordAt(0), r = bassM(ch, 33), f5 = pcAbove(ch.fifth, r) > r + 7 ? pcAbove(ch.fifth, r) - 12 : pcAbove(ch.fifth, r);
      B.note('bass', r, 0, 1.4, 0.8); B.note('bass', r, 1.5, 0.45, 0.5); B.note('bass', f5, 2, 1.4, 0.7); B.note('bass', f5, 3.5, 0.45, 0.5);
      hits(B, 'shk', [[0, 0.5], [0.5, 0.9], [1, 0.5], [1.5, 0.9], [2, 0.5], [2.5, 0.9], [3, 0.5], [3.5, 1]], 0.8);
      if (s !== 'A' || B.loop > 0) hits(B, 'rim', even ? [0, 1.5, 3] : [1, 2.5], 0.8);
      hits(B, 'kick', [[0, 1], [1.5, 0.6], [2, 0.9], [3.5, 0.6]], 0.8);
    }
  });

  def({
    id: 'berge', name: 'Bergluft', tr: 3, key: 'Es-Dur', bpm: 96, beats: 3, vol: 0.8, echo: { beats: 3, fb: 0.25 },
    form: ['intro', 'A', 'A2', 'B', 'A3'],
    sections: {
      intro: { ch: 'C | C | C | G', mel: 'C4:2 G4:1 | E4:3 | G4 E4 C4 | G3:3' },
      A: { ch: 'C | C | G7 | G7 | G7 | G7 | C | C', mel: 'G4 C5 E5 | G5:2 E5 | F5 D5 B4 | D5:2 G4 | G4 B4 D5 | F5:2 D5 | E5 G5 E5 | C5:2 -:1' },
      A2: { ch: 'C | C | F | F | G7 | G7 | C | C', mel: 'G4 C5 E5 | G5:2 E5 | F5 A5 F5 | C5:2 A4 | B4 D5 F5 | E5:.5 D5:.5 B4 G4 | C5 E5 G5 | C5:3' },
      A3: { like: 'A2' },
      B: { ch: 'Am | F | C | G | Am | F | G7 | C', mel: 'E5:2 C5 | A4:2 C5 | E5:2 G5 | D5:3 | E5:2 A5 | F5:2 C5 | D5 F5 B4 | C5:3' }
    },
    tracks: {
      acc: { inst: 'reed', vol: 0.25, rev: 0.3, pan: 0.12 }, horn: { inst: 'horn', vol: 0.3, rev: 0.55, echo: 0.5, pan: -0.1 },
      zith: { inst: 'pluck', vol: 0.33, rev: 0.25, pan: -0.25, lp: 4000 }, bass: { inst: 'bass', vol: 0.28, rev: 0.06 },
      pad: { inst: 'warm', vol: 0.05, rev: 0.5 }, cow: { inst: 'cowbell', vol: 0.094, rev: 0.7, pan: 0.5 }, tri: { inst: 'tri', vol: 0.14, rev: 0.5, pan: -0.3 },
      wind: { inst: 'wind', vol: 0.1, rev: 0.2, loop: true }
    },
    arr: function (B) {
      var s = B.sec, ch = B.chordAt(0), v = voicing(ch, 55, 3);
      if (s === 'intro') { B.mel('horn', { vel: 0.8, oct: 1 }); if (B.i >= 2) padCh(B, 'pad', 52, 3, 0.6); return; }
      if (B.i === 0) B.hit('tri', 0, 0.7);
      if (s === 'B') {
        B.mel('horn', { vel: 0.75, oct: 0 }); B.mel('acc', { vel: 0.5, oct: 0 });
        padCh(B, 'pad', 52, 3, 0.8);
        arp(B, 'zith', 55, 3, [0, 1, 2, 3, 2, 1], 0.5, 0.5, 1);
        bassOn(B, 'bass', [0], 0.7, 31, 2.6);
        if (B.i === 3 && B.rnd() < 0.7) B.hit('cow', 1.5, 0.7, 60 + (B.rnd() < 0.5 ? 0 : -2));
        return;
      }
      B.mel('acc', { vel: 0.85, leg: 0.92, orn: s === 'A3' ? 0.2 : 0, harm: s !== 'A' ? 'acc' : null, min: 1 });
      // Ländler-Begleitung: Bass auf 1 (Grundton/Quinte im Wechsel), Nachschläge auf 2 und 3
      bassOn(B, 'bass', [[0, B.i % 2 ? '5' : 'r']], 0.8, 31, 1.2);
      B.note('zith', v[0], 1, 0.6, 0.5); B.note('zith', v[1], 1, 0.6, 0.5); B.note('zith', v[2], 1, 0.6, 0.45);
      B.note('zith', v[0], 2, 0.6, 0.45); B.note('zith', v[1], 2, 0.6, 0.45); B.note('zith', v[2], 2, 0.6, 0.4);
      if (s === 'A3' && B.i === 7 && B.rnd() < 0.6) B.hit('cow', 1, 0.6);
    }
  });

  def({
    id: 'gipfel', name: 'Am Gipfelkreuz', tr: -4, key: 'As-Dur', bpm: 60, beats: 4, vol: 0.8,
    form: ['A', 'B'],
    sections: {
      A: { ch: 'Csus2 | Fmaj7/C | Csus2 | G/B | Am7 | Fmaj7 | C/G | Gsus4', mel: 'G4:3 C5 | E5:2 C5:2 | D5:3 G4 | B4:2 D5:2 | E5:3 C5 | A4:2 C5:2 | E5:2 G5:2 | D5:4' },
      B: { ch: 'C | C | G/B | G/B | Am | Am | F | G', mel: 'E4:3 G4 | C5:4 | B4:3 A4 | G4:4 | A4:3 C5 | E5:2 D5:2 | C5:2 A4:2 | B4:4' }
    },
    tracks: {
      pad: { inst: 'warm', vol: 0.045, rev: 0.5 }, str: { inst: 'strings', vol: 0.032, rev: 0.6 },
      fl: { inst: 'flute', vol: 0.077, rev: 0.6, breath: 0.8 }, mbox: { inst: 'mbox', vol: 0.32, rev: 0.6, pan: 0.2 },
      star: { inst: 'bell', vol: 0.13, rev: 0.7, pan: -0.3 }, bass: { inst: 'bass', vol: 0.3, rev: 0.1, lp: 500 },
      drum: { inst: 'kick', vol: 0.21, rev: 0.4 }, tri: { inst: 'tri', vol: 0.12, rev: 0.7, pan: 0.3 }, wind: { inst: 'wind', vol: 0.13, rev: 0.2, loop: true }
    },
    arr: function (B) {
      var s = B.sec;
      padCh(B, 'pad', 55, 3, 0.75);
      if (s === 'B' || B.odd) padCh(B, 'str', 64, 2, 0.7);
      bassOn(B, 'bass', [0], 0.7, 37, 3.8);
      if (B.i % 2 === 0) B.hit('drum', 0, 0.7, 55);
      if (B.i === 0) B.hit('tri', 0, 0.7);
      if (s === 'A') B.mel('fl', { oct: 1, vel: 0.8, leg: 0.97 });
      else { B.mel('mbox', { oct: 1, vel: 0.8 }); B.mel('fl', { oct: 1, vel: 0.55, leg: 0.97 }); }
      // "Sterne": vereinzelte hohe Akkordtöne
      var v = voicing(B.chordAt(0), 84, 4);
      if (B.rnd() < 0.6) B.note('star', v[Math.floor(B.rnd() * v.length)], 1.5, 2, 0.6);
      if (B.rnd() < 0.5) B.note('star', v[Math.floor(B.rnd() * v.length)], 3, 2, 0.5);
    }
  });

  def({
    id: 'hoehle', name: 'Die Höhle der Sorgen', tr: -2, key: 'g-Moll (äolisch)', bpm: 66, beats: 4, vol: 0.85,
    form: ['A', 'B'],
    sections: {
      A: {
        ch: 'Am | Am | Fmaj7 | Fmaj7 | Dm7 | Dm7 | Em7 | Em7',
        mel: 'A3:2 E4:2 | -:1 C4 E4:2 | A3:2 F4:2 | -:1 E4 C4:2 | A3:2 F4:2 | -:1 D4 A3:2 | B3:2 G4:2 | -:1 E4 B3:2',
        mel2: '-:2 E5:2 | C5:2 A4:2 | -:2 E5:2 | C5:2 A4:2 | -:2 F5:2 | D5:2 A4:2 | -:2 G5:2 | E5:2 B4:2'
      },
      B: {
        ch: 'Am | F | C | G/B | Am | F | G | Am',
        mel: 'A3:2 E4:2 | A3:2 F4:2 | G3:2 E4:2 | B3:2 D4:2 | A3:2 E4:2 | C4:2 F4:2 | D4:2 G4:2 | E4:4',
        mel2: 'E4:1.5 A4:.5 C5:2 | C5:1.5 A4:.5 F4:2 | E4:1.5 G4:.5 C5:2 | B4:1.5 A4:.5 G4:2 | A4:1.5 C5:.5 E5 D5 | C5 A4 C5:2 | B4:2 D5:2 | C5 B4 A4:2'
      }
    },
    // layer: ab welchem Lichtwert die Spur zu hören ist (über 0,2 Licht weich eingeblendet)
    tracks: {
      drone: { inst: 'warm', vol: 0.072, rev: 0.5, lp: 500 }, pno: { inst: 'piano', vol: 0.23, rev: 0.6, lp: 1500 },
      drip: { inst: 'drip', vol: 0.081, rev: 0.9, pan: 0.4 }, heart: { inst: 'kick', vol: 0.16, rev: 0.3 },
      harp: { inst: 'pluck', vol: 0.33, rev: 0.4, pan: -0.25, lp: 3000, layer: 0.15 },
      str: { inst: 'strings', vol: 0.034, rev: 0.5, layer: 0.4 },
      mbox: { inst: 'mbox', vol: 0.36, rev: 0.5, pan: 0.2, layer: 0.65 },
      fl: { inst: 'flute', vol: 0.046, rev: 0.5, layer: 0.8, breath: 0.7 }, bass: { inst: 'bass', vol: 0.23, rev: 0.1, layer: 0.8 }
    },
    arr: function (B) {
      var ch = B.chordAt(0), r = bassM(ch, 36);
      B.note('drone', r, 0, 4, 0.8); B.note('drone', pcAbove(ch.fifth, r), 0, 4, 0.5);
      B.mel('pno', { vel: 0.8, leg: 1.2 });
      hits(B, 'heart', [[0, 1], [0.6, 0.55]], 0.7);
      // Wassertropfen: Tonhöhe aus Akkordtönen, Position aus festem Raster
      var v = voicing(ch, 60, 3), grid = [1.5, 2.25, 3, 3.5];
      if (B.rnd() < 0.7) B.ev.push({ tk: 'drip', m: v[Math.floor(B.rnd() * 3)], b: grid[Math.floor(B.rnd() * 4)], d: 0, v: 0.5 + B.rnd() * 0.5, perc: 1, tuned: 1 });
      // Lichtschichten
      arp(B, 'harp', 57, 3, [0, 1, 2, 1], 1, 0.6, 2);
      padCh(B, 'str', 55, 3, 0.8);
      B.mel('mbox', { line: 'mel2', oct: 1, vel: 0.8 });
      B.mel('fl', { line: 'mel2', oct: 1, vel: 0.7, leg: 0.97 });
      bassOn(B, 'bass', [0, [2.5, 'r', 0.6]], 0.7, 33, 2.4);
    }
  });

  def({
    id: 'markt', name: 'Lichterbuden', tr: 5, key: 'F-Dur', bpm: 184, beats: 6, vol: 0.95,   // 6/8, Zählzeit = Achtel
    form: ['A', 'A2', 'B', 'A3', 'I'],
    sections: {
      A: {
        ch: 'C | C | F | C | Am | Dm | G7 | C',
        mel: 'E5:1.5 F5:.5 E5 C5:2 E5 | G5:3 E5:2 G5 | A5:1.5 G5:.5 F5 A5:2 F5 | G5:3 E5:3 | C5:1.5 D5:.5 C5 A4:2 C5 | F5:3 D5:2 F5 | F5:1.5 E5:.5 D5 B4:2 G4 | C5:5 -:1'
      },
      A2: { like: 'A' }, A3: { like: 'A' },
      B: {
        ch: 'F | C | G7 | C | F | C/E | Dm G7 | C',
        mel: 'C5 F5 A5 C6:2 A5 | G5 E5 C5 G5:3 | B4 D5 G5 F5:2 D5 | E5:3 C5:3 | A5:2 F5 C5:2 F5 | G5:2 E5 C5:2 E5 | F5:2 D5 B4:2 D5 | C5:5 -:1'
      },
      I: { ch: 'C | G/B | Am | F G', mel: 'E4:2 G4 C5:3 | B4:2 A4 G4:3 | A4:2 C5 E5:2 D5 | C5:2 A4 B4:3' }
    },
    tracks: {
      bell: { inst: 'bell', vol: 0.34, rev: 0.4, pan: 0.1 }, mbox: { inst: 'mbox', vol: 0.11, rev: 0.45, pan: -0.25 },
      org: { inst: 'reed', vol: 0.13, rev: 0.3, pan: -0.15 }, bass: { inst: 'bass', vol: 0.22, rev: 0.06 },
      str: { inst: 'strings', vol: 0.03, rev: 0.5 }, sleigh: { inst: 'sleigh', vol: 0.11, rev: 0.25, pan: 0.3 }, tri: { inst: 'tri', vol: 0.095, rev: 0.5, pan: -0.3 }
    },
    arr: function (B) {
      var s = B.sec;
      if (s === 'I') {
        B.mel('bell', { oct: 1, vel: 0.7 }); B.mel('mbox', { oct: 2, vel: 0.5 });
        padCh(B, 'str', 55, 3, 0.9); bassOn(B, 'bass', [0], 0.6, 29, 5);
        hits(B, 'sleigh', [[0, 0.6]], 0.8); if (B.i === 0) B.hit('tri', 0, 0.8);
        return;
      }
      B.mel('bell', { oct: 1, vel: 0.85, orn: s === 'A3' ? 0.2 : 0 });
      if (s === 'A3' || (s === 'A2' && B.odd)) B.mel('mbox', { oct: 0, vel: 0.7 });
      if (s === 'B') padCh(B, 'str', 55, 3, 0.8);
      // Drehorgel: Bass auf 1 und 4, kurze Akkorde auf den übrigen Achteln
      bassOn(B, 'bass', [0, [3, B.chords.length > 1 ? 'r' : '5', 0.85]], 0.8, 29, 1.6);
      [1, 2, 4, 5].forEach(function (bt) { voicing(B.chordAt(bt), 55, 3).forEach(function (m) { B.note('org', m, bt, 0.55, bt === 2 || bt === 5 ? 0.6 : 0.75); }); });
      hits(B, 'sleigh', [[0, 1], [3, 0.7]], 0.9);
      if (B.i === 0 || B.i === 4) B.hit('tri', 0, 0.7);
    }
  });

  def({
    id: 'neptunbad', name: 'Dampf und Kerzen', tr: -4, key: 'f-Moll', bpm: 68, beats: 4, swing: 0.6, vol: 0.76, chroma: [8, 3],
    form: ['A', 'B', 'A2'],
    sections: {
      A: {
        ch: 'Am9 | Dm9 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7 | Am9',
        mel: '-:1 E5 D5:.5 C5:.5 B4 | -:1 A4:.5 C5:.5 E5:1.5 D5:.5 | -:1 F5 E5:.5 D5:.5 B4 | -:.5 G4:.5 B4:.5 C5:.5 E5:2 | -:1 E5 C5:.5 A4:.5 E5 | -:1 D5 F5:.5 D5:.5 B4 | -:.5 G#4:.5 B4:.5 D5:.5 E5 D5:.5 B4:.5 | C5 A4:2 -:1'
      },
      A2: { like: 'A' },
      B: {
        ch: 'Am9 | Dm9 | Am9 | Dm9 | Fmaj7 | E7 | Am9 | E7',
        mel: 'A4:.5 C5:.5 D5:.5 Eb5:.5 E5:2 | -:1 F5 E5:.5 D5:.5 A4 | A4:.5 C5:.5 D5:.5 Eb5:.5 E5 G5 | -:1 F5:.5 E5:.5 D5:2 | -:1 A5 G5:.5 E5:.5 C5 | -:1 E5 D5:.5 B4:.5 G#4 | -:.5 A4:.5 C5:.5 E5:.5 B4:2 | -:2 E4:.5 G#4:.5 B4:.5 D5:.5'
      }
    },
    tracks: {
      rh: { inst: 'rhodes', vol: 0.12, rev: 0.3, lp: 2600, trem: [4.6, 0.22], pan: -0.15 }, lead: { inst: 'rhodes', vol: 0.27, rev: 0.42, lp: 5200, pan: 0.15 },
      fl: { inst: 'flute', vol: 0.093, rev: 0.55, breath: 1.4 }, bass: { inst: 'bass', vol: 0.29, rev: 0.05, lp: 900 },
      pad: { inst: 'warm', vol: 0.026, rev: 0.5 }, brush: { inst: 'brush', vol: 0.11, rev: 0.2, pan: 0.25 },
      rim: { inst: 'rim', vol: 0.1, rev: 0.35, pan: -0.2 }, kick: { inst: 'kick', vol: 0.22, rev: 0.05 }, shk: { inst: 'shaker', vol: 0.087, rev: 0.15, pan: 0.3 }
    },
    arr: function (B) {
      var s = B.sec, ch = B.chordAt(0), v = voicing(ch, 58, 4, true), r = bassM(ch, 36), f5 = pcAbove(ch.fifth, r);
      if (s === 'A2') { B.mel('fl', { vel: 0.85, leg: 0.95 }); B.mel('lead', { oct: 1, vel: 0.35 }); }
      else B.mel('lead', { vel: 0.85, leg: 1.05, orn: B.odd ? 0.15 : 0 });
      // Rhodes: Akkord auf 1 (leicht gerollt), synkopierter Nachschlag auf "3 und"
      v.forEach(function (m, i) { B.note('rh', m, i * 0.04, 2.4, 0.7); });
      B.note('rh', v[1], 2.5, 1.3, 0.45); B.note('rh', v[v.length - 1], 2.5, 1.3, 0.5);
      padCh(B, 'pad', 56, 3, 0.7);
      B.note('bass', r, 0, 2.3, 0.85); B.note('bass', f5 > r + 7 ? f5 - 12 : f5, 2.5, 0.9, 0.6); B.note('bass', r, 3.5, 0.45, 0.5);
      hits(B, 'kick', [[0, 1], [2.5, 0.6]], 0.8);
      hits(B, 'rim', [2], 0.8);
      hits(B, 'brush', [[1, 0.6], [3, 1]], 0.8);
      hits(B, 'shk', [[0.5, 1], [1.5, 0.7], [2.5, 1], [3.5, 0.7]], 0.8);
    }
  });

  def({
    id: 'hotel', name: 'Zimmer mit Aussicht', tr: 1, key: 'Des-Dur', bpm: 56, beats: 4, vol: 1.0,
    form: ['A'],
    sections: {
      A: {
        ch: 'Cmaj7 | Fmaj7 | Cmaj7 | Fmaj7 | Am7 | Fmaj7 | Dm7 | G7sus4 | Cmaj7 | Fmaj7 | Cmaj7 | G7sus4',
        mel: '-:2 E4:1.5 G4:.5 | C5:3 -:1 | -:2 B4:1.5 A4:.5 | G4:3 -:1 | -:2 A4:1.5 C5:.5 | E5:2 C5:2 | -:1 D5 A4:2 | -:2 C5 D5 | E5:3 -:1 | -:2 C5 A4 | G4:3 -:1 | -:4'
      }
    },
    tracks: {
      rh: { inst: 'rhodes', vol: 0.34, rev: 0.6, lp: 3200, pan: 0.1 }, rh2: { inst: 'rhodes', vol: 0.14, rev: 0.5, lp: 1800, pan: -0.2, trem: [3.2, 0.2] },
      pad: { inst: 'warm', vol: 0.024, rev: 0.5 }, bass: { inst: 'bass', vol: 0.26, rev: 0.1, lp: 500 },
      brush: { inst: 'brush', vol: 0.09, rev: 0.4, pan: 0.3 }, crackle: { inst: 'crackle', vol: 0.14, rev: 0.05, loop: true, lp: 6000 }
    },
    arr: function (B) {
      var ch = B.chordAt(0), v = voicing(ch, 55, 4);
      padCh(B, 'pad', 53, 3, 0.7);
      bassOn(B, 'bass', [0], 0.6, 33, 3.5);
      B.mel('rh', { vel: 0.75, leg: 1.3 });
      // leise Akkordtupfer, pro Durchlauf leicht anders verteilt
      if (B.i % 2 === 0 || B.rnd() < 0.4) { B.note('rh2', v[0], 0, 3, 0.6); B.note('rh2', v[2], 0.05, 3, 0.55); }
      if (B.rnd() < 0.35) B.note('rh2', v[3], 1, 2, 0.4);
      if (B.i % 4 === 3) B.hit('brush', 2, 0.8);
    }
  });

  def({
    id: 'finale', name: 'Julias Thema (Finale)', tr: 2, key: 'D-Dur', bpm: 84, beats: 4, vol: 0.9,
    form: ['intro', 'A', 'B', 'A2', 'coda'],
    sections: {
      intro: { ch: 'C | G7sus4' },
      A: { ch: THEME_CH, mel: THEME, mel2: THEME_CTR },
      B: { ch: THEME_B_CH, mel: THEME_B },
      A2: { like: 'A' },
      coda: { ch: 'F | G7sus4 | C | C', mel: 'A4 C5 F5:2 | E5 D5 C5 D5 | C5:4 | -:4' }
    },
    tracks: {
      pno: { inst: 'piano', vol: 0.19, rev: 0.25, lp: 4500 }, lh: { inst: 'piano', vol: 0.14, rev: 0.22, lp: 2800, pan: -0.15 },
      mbox: { inst: 'mbox', vol: 0.29, rev: 0.4, pan: 0.15 }, cel: { inst: 'bell', vol: 0.25, rev: 0.45, pan: -0.2 },
      str: { inst: 'strings', vol: 0.027, rev: 0.5 }, vc: { inst: 'warm', vol: 0.079, rev: 0.4, pan: 0.2 },
      fl: { inst: 'flute', vol: 0.048, rev: 0.45, breath: 0.6 }, bass: { inst: 'bass', vol: 0.27, rev: 0.07 },
      sleigh: { inst: 'sleigh', vol: 0.13, rev: 0.25, pan: 0.3 }, tri: { inst: 'tri', vol: 0.086, rev: 0.5, pan: -0.3 },
      shk: { inst: 'shaker', vol: 0.099, rev: 0.15, pan: 0.3 }, timp: { inst: 'kick', vol: 0.25, rev: 0.35 }
    },
    arr: function (B) {
      var s = B.sec, r;
      if (s === 'intro') {
        arp(B, 'lh', 48, 4, [0, 1, 2, 3, 4, 3, 2, 1], 0.5, 0.8, 1.5);
        arp(B, 'mbox', 72, 4, [null, null, 0, 1, 2, 3, 2, 1], 0.5, 0.6, 1);
        padCh(B, 'str', 55, 4, B.i ? 1 : 0.7); bassOn(B, 'bass', [0], 0.7, 36, 4);
        if (B.i === 0) { B.hit('timp', 0, 0.6, 55); B.hit('tri', 0, 0.7); }
        return;
      }
      if (s === 'coda') {
        padCh(B, 'str', 55, 4, 0.9); bassOn(B, 'bass', [0], 0.7, 36, 4);
        B.mel('mbox', { oct: 1, vel: 0.8 }); B.mel('pno', { vel: 0.6 });
        if (B.i < 3) arp(B, 'lh', 48, 4, [0, 1, 2, 3], 1, 0.5, 2);
        if (B.i === 2) { B.hit('timp', 0, 0.7, 55); B.hit('tri', 0, 0.8); [72, 76, 79, 84, 88].forEach(function (m, i) { B.note('cel', m, 1 + i * 0.5, 2, 0.6); }); }
        return;
      }
      padCh(B, 'str', 55, s === 'A' ? 3 : 4, s === 'A' ? 0.7 : 1);
      if (s === 'A') {
        B.mel('pno', { vel: 0.85, leg: 1.1, harm: B.i >= 4 ? 'pno' : null, min: 1.5 });
        B.chords.forEach(function (c) { r = bassM(c.ch, 36); B.note('lh', r, c.b, c.d, 0.7); var v = voicing(c.ch, 52, 3); for (var k = 1; k < c.d; k++) B.note('lh', v[(k - 1) % 3], c.b + k, 1, 0.45); });
        if (B.i >= 4) bassOn(B, 'bass', [0], 0.7, 36, 3.5);
      } else if (s === 'B') {
        B.mel('cel', { oct: 1, vel: 0.8 }); B.mel('mbox', { oct: 1, vel: 0.6 });
        arp(B, 'lh', 48, 4, [0, 2, 1, 2, 3, 2, 1, 2], 0.5, 0.6, 1.2);
        bassOn(B, 'bass', [0, 2], 0.75, 36, 2);
        hits(B, 'shk', [[0.5, 0.6], [1.5, 1], [2.5, 0.6], [3.5, 1]], 0.8);
        if (B.i === 0) { B.hit('tri', 0, 0.7); B.hit('timp', 0, 0.6, 55); }
      } else {
        B.mel('mbox', { oct: 1, vel: 0.9, orn: 0.15 }); B.mel('cel', { oct: 2, vel: 0.4 }); B.mel('fl', { oct: 1, vel: 0.8, leg: 0.95 });
        B.mel('pno', { vel: 0.6, harm: 'pno', min: 1 });
        B.mel('vc', { line: 'mel2', oct: 1, vel: 0.8 });
        arp(B, 'lh', 48, 5, [0, 2, 1, 3, 4, 3, 2, 1], 0.5, 0.6, 1.2);
        bassOn(B, 'bass', B.last ? [0] : [0, [2, '5', 0.8]], 0.8, 36, 3);
        hits(B, 'shk', [[0.5, 0.6], [1.5, 1], [2.5, 0.6], [3.5, 1]], 0.8);
        hits(B, 'sleigh', [[1, 0.8], [3, 1]], 0.8);
        if (B.i === 0 || B.i === 4) { B.hit('tri', 0, 0.8); B.hit('timp', 0, 0.7, 55); }
      }
    }
  });

  // Lichtermeer: das Hauptthema in voller Länge, einmal durch (30 Takte)
  def(Object.assign({}, PIECES.finale, { id: 'lichter', name: 'Lichtermeer', form: ['intro', 'A', 'B', 'A2', 'coda'] }));

  // Geburtstagslied (gemeinfreie Melodie), danach eine ruhige Schleife, bis die Kerzen aus sind
  def({
    id: 'geburtstag', name: 'Zum Geburtstag', tr: 2, key: 'D-Dur', bpm: 104, beats: 3, vol: 0.95,
    form: ['intro', 'lied', 'warte'],
    sections: {
      intro: { ch: 'C | G7', mel: '-:3 | -:2 G4:.75 G4:.25' },
      lied: { ch: 'C | G | G7 | C | C | F | C:2 G7:1 | C', mel: 'A4 G4 C5 | B4:2 G4:.75 G4:.25 | A4 G4 D5 | C5:2 G4:.75 G4:.25 | G5 E5 C5:.5 C5:.5 | B4 A4 F5:.75 F5:.25 | E5 C5 D5 | C5:3' },
      warte: { ch: 'C | Em | F | C | Am | Em | F | G7 | C | Em | F | C | Am | F | G7sus4 | G7' }
    },
    tracks: {
      pno: { inst: 'piano', vol: 0.21, rev: 0.25, lp: 4500 }, lh: { inst: 'piano', vol: 0.13, rev: 0.22, lp: 2800, pan: -0.15 },
      mbox: { inst: 'mbox', vol: 0.27, rev: 0.4, pan: 0.15 }, str: { inst: 'strings', vol: 0.026, rev: 0.5 },
      fl: { inst: 'flute', vol: 0.045, rev: 0.45, breath: 0.6 }, vc: { inst: 'warm', vol: 0.075, rev: 0.4, pan: 0.2 },
      bass: { inst: 'bass', vol: 0.26, rev: 0.07 }, shk: { inst: 'shaker', vol: 0.09, rev: 0.15, pan: 0.3 }, tri: { inst: 'tri', vol: 0.08, rev: 0.5 }
    },
    arr: function (B) {
      if (B.sec === 'warte') { arp(B, 'mbox', 67, 3, [0, 1, 2, 1, 2, 1], 0.5, 0.35, 1.2); padCh(B, 'str', 55, 3, 0.45); return; }
      B.mel('pno', { vel: 0.9, harm: 'pno', min: 1 });
      if (B.sec === 'intro') { arp(B, 'lh', 52, 3, [0, 1, 2, 1, 2, 1], 0.5, 0.6, 1); padCh(B, 'str', 55, 3, 0.6); return; }
      B.mel('fl', { oct: 1, vel: 0.75, leg: 0.95 }); if (B.i >= 4) { B.mel('mbox', { oct: 1, vel: 0.7 }); B.mel('vc', { vel: 0.6 }); }
      padCh(B, 'str', 55, 3, 0.9); bassOn(B, 'bass', [0], 0.8, 36, 2.5);
      B.chords.forEach(function (c) { var v = voicing(c.ch, 52, 3); for (var k = 1; k < 3; k++) if (k >= c.b && k < c.b + c.d) v.forEach(function (m) { B.note('lh', m, k, 0.6, 0.45); }); });
      hits(B, 'shk', [[1, 1], [2, 0.8]], 0.8); if (B.i === 0 || B.i === 4 || B.last) B.hit('tri', 0, 0.7);
    }
  });

  def({
    id: 'default', name: 'Spaziergang', tr: 3, key: 'Es-Dur', bpm: 88, beats: 4, vol: 0.9,
    form: ['A', 'A2'],
    sections: {
      A: { ch: 'C | Am7 | Fmaj7 | G | C | Am7 | Dm7 G7 | C', mel: 'E5:2 G5:2 | E5 D5 C5:2 | A4 C5 E5:2 | D5:3 -:1 | E5:2 G5:2 | A5 G5 E5:2 | F5 D5 B4 D5 | C5:3 -:1' },
      A2: { like: 'A', mel: 'G5:2 E5:2 | C5 D5 E5:2 | C5 A4 C5:2 | B4 D5 G5:2 | G5:2 E5:2 | C5 E5 A5:2 | F5 A5 G5 F5 | E5:3 -:1' }
    },
    tracks: {
      mbox: { inst: 'mbox', vol: 0.34, rev: 0.4, pan: 0.15 }, harp: { inst: 'pluck', vol: 0.3, rev: 0.28, pan: -0.2, lp: 3400 },
      pad: { inst: 'warm', vol: 0.03, rev: 0.5 }, bass: { inst: 'bass', vol: 0.3, rev: 0.06 }, shk: { inst: 'shaker', vol: 0.092, rev: 0.15, pan: 0.3 }
    },
    arr: function (B) {
      B.mel('mbox', { vel: 0.8, orn: B.odd ? 0.2 : 0 });
      padCh(B, 'pad', 52, 3, 0.7);
      arp(B, 'harp', 52, 4, [0, 2, 1, 3, 2, 3, 1, 2], 0.5, 0.55, 1.2);
      bassOn(B, 'bass', B.chords.length > 1 ? [0, 2] : [0], 0.7, 34, 3);
      if (B.sec === 'A2') hits(B, 'shk', [[1, 1], [1.5, 0.5], [3, 1], [3.5, 0.5]], 0.8);
    }
  });

  /* ------------------------------------------------------------------ */
  /* Player: eine laufende Instanz eines Stücks                          */
  /* ------------------------------------------------------------------ */
  function Player(eng, piece, t0, fadeIn) {
    var c = eng.ctx, self = this;
    this.e = eng; this.p = piece; this.seq = new Seq(piece, eng.seed || (1 + Math.floor(Math.random() * 1e6)));
    this.spb = 60 / piece.bpm; this.sw = piece.swing || 0.5;
    this.k = 0; this.barT = t0; this.t0 = t0; this.q = []; this.dead = false; this.hum = mkRng(99 + (eng.seed || 0));
    this.mix = c.createGain(); this.send = c.createGain();
    [this.mix.gain, this.send.gain].forEach(function (g) { g.value = 0; g.setValueAtTime(0, t0); g.linearRampToValueAtTime(eng.raw ? 1 : piece.vol, t0 + fadeIn); });
    this.mix.connect(eng.musicBus); this.send.connect(eng.musicSend);
    if (piece.echo) {
      this.echoIn = c.createGain(); this.delay = c.createDelay(2.5); this.delay.delayTime.value = piece.echo.beats * this.spb;
      this.fb = c.createGain(); this.fb.gain.value = piece.echo.fb;
      this.elp = c.createBiquadFilter(); this.elp.type = 'lowpass'; this.elp.frequency.value = 2400;
      this.echoIn.connect(this.delay); this.delay.connect(this.elp); this.elp.connect(this.fb); this.fb.connect(this.delay);
      this.elp.connect(this.mix); this.elp.connect(this.send);
    }
    this.tracks = {};
    Object.keys(piece.tracks).forEach(function (name) {
      var cfg = piece.tracks[name], t = self.tracks[name] = eng.makeTrack(cfg, self.mix, self.send, self.echoIn);
      if (cfg.layer !== undefined) { t.layer = self.layerGain(cfg.layer); t.gain.gain.value = cfg.vol * t.layer; }
      if (cfg.loop && (!eng.solo || eng.solo === name)) {
        var z = eng.zone(cfg.inst, 60), src = c.createBufferSource();
        src.buffer = z.buf; src.loop = true; src.connect(t.in); src.start(t0, (t0 * 0.37) % z.buf.duration); t.loopSrc = src;
      }
    });
  }
  Player.prototype.layerGain = function (th) { return clamp((this.e.light - th) / 0.2, 0, 1); };
  Player.prototype.applyLight = function (tau) {
    var now = this.e.ctx.currentTime;
    for (var name in this.tracks) {
      var t = this.tracks[name];
      if (t.cfg.layer === undefined) continue;
      t.layer = this.layerGain(t.cfg.layer);
      t.gain.gain.setTargetAtTime(t.cfg.vol * t.layer, now, tau / 3);
    }
  };
  Player.prototype.beatT = function (beat) {
    var w = Math.floor(beat), f = beat - w, s = this.sw;
    if (s !== 0.5) f = f < 0.5 ? f * 2 * s : s + (f - 0.5) * 2 * (1 - s);
    return (w + f) * this.spb;
  };
  Player.prototype.genBar = function () {
    var ev = this.seq.bar(this.k), tr = this.p.tr, q = this.q;
    for (var i = 0; i < ev.length; i++) {
      var e = ev[i], t = this.barT + this.beatT(e.b) + (this.hum() - 0.5) * (e.perc ? 0.006 : 0.012);
      var d = e.d > 0 ? this.beatT(e.b + e.d) - this.beatT(e.b) : 0;
      q.push({ t: t, tk: e.tk, m: (e.perc && !e.tuned) ? e.m : e.m + tr, d: d, v: e.v * (0.92 + 0.16 * this.hum()) });
    }
    q.sort(function (a, b) { return a.t - b.t; });
    this.k++; this.barT += this.p.beats * this.spb;
  };
  // plant alle Events bis `until` ein
  Player.prototype.schedule = function (until) {
    if (this.dead) return;
    var now = this.e.ctx.currentTime;
    if (!this.e.offline && this.barT < now - 0.5) {      // Timer war lange blockiert: neu aufsetzen statt nachholen
      this.q.length = 0; this.barT = now + 0.1;
    }
    while (this.barT < until + 0.05) this.genBar();
    var q = this.q, n = 0;
    while (n < q.length && q[n].t < until) {
      var e = q[n++], tr = this.tracks[e.tk];
      if (!tr) throw new Error(this.p.id + ': Spur ' + e.tk + '?');
      if (tr.layer <= 0.001 || (this.e.solo && this.e.solo !== e.tk)) continue;
      if (!this.e.offline && e.t < now - 0.08) continue;
      this.e.playNote(tr, e.m, e.t, e.d, e.v);
    }
    if (n) q.splice(0, n);
  };
  Player.prototype.fadeOut = function (tau) {
    if (this.dead) return;
    this.dead = true; this.q.length = 0;
    var now = this.e.ctx.currentTime, self = this;
    [this.mix.gain, this.send.gain].forEach(function (g) { g.cancelScheduledValues(now); g.setTargetAtTime(0, now, tau); });
    if (this.e.offline) return;
    setTimeout(function () {
      for (var name in self.tracks) self.e.killTrack(self.tracks[name]);
      [self.mix, self.send, self.echoIn, self.delay, self.fb, self.elp].forEach(function (n) { if (n) try { n.disconnect(); } catch (e) {} });
    }, (tau * 6 + 2.5) * 1000);
  };

  Engine.prototype.start = function (id, fade) {
    var piece = PIECES[id] || PIECES['default'], now = this.ctx.currentTime;
    this.epoch++;
    if (this.player) this.player.fadeOut(0.36);         // ca. 1,2 s bis praktisch unhörbar
    this.player = new Player(this, piece, now + 0.06, fade === undefined ? 1.2 : fade);
    this.evict();
    return this.player;
  };
  Engine.prototype.stopMusic = function () { if (this.player) { this.player.fadeOut(0.3); this.player = null; } };
  Engine.prototype.tick = function () { if (this.player) this.player.schedule(this.ctx.currentTime + 0.7); };
  // Zonen, die ein Stück im ersten Durchlauf braucht (für das Vorberechnen ohne Ruckler)
  Engine.prototype.needs = function (id) {
    var piece = PIECES[id] || PIECES['default'], seq = new Seq(piece, 1), set = {}, out = [], self = this;
    for (var k = 0; k < seq.n; k++) seq.bar(k).forEach(function (e) {
      var inst = piece.tracks[e.tk] && piece.tracks[e.tk].inst;
      if (!inst || !INST[inst]) return;
      var m = (e.perc && !e.tuned) ? 60 : e.m + piece.tr, key = self.zoneKey(inst, m);
      if (!set[key] && !self.zones[key]) { set[key] = 1; out.push([inst, m]); }
    });
    Object.keys(piece.tracks).forEach(function (n) { var c = piece.tracks[n]; if (c.loop && !self.zones[c.inst]) out.push([c.inst, 60]); if (c.inst === 'flute' && !self.zones.white) out.push(['white', 60]); });
    return out;
  };

  /* ---- Stinger und Flöte (eigene Spuren, vom Musik-Ducking unabhängig) ---- */
  var SFX_TRACKS = {
    bell: { inst: 'bell', vol: 0.3, rev: 0.5 }, mbox: { inst: 'mbox', vol: 0.3, rev: 0.5, pan: 0.15 }, harp: { inst: 'pluck', vol: 0.26, rev: 0.4, pan: -0.15 },
    pad: { inst: 'strings', vol: 0.085, rev: 0.6 }, warm: { inst: 'warm', vol: 0.18, rev: 0.6 }, tri: { inst: 'tri', vol: 0.06, rev: 0.6 },
    timp: { inst: 'kick', vol: 0.22, rev: 0.4 }, bass: { inst: 'bass', vol: 0.3, rev: 0.2 }, flute: { inst: 'flute', vol: 0.25, rev: 0.75, breath: 1.2 }
  };
  // Alle Stinger in D-Dur (Tonart des Hauptthemas). [Spur, Note, Zeit s, Dauer s, Lautstärke]
  var N = midiOf;
  var STINGERS = {
    // warm aufsteigend: D-Dur-Akkord mit Sexte und None, endet auf der Terz
    heart: { dur: 2.0, scale: [2, 4, 6, 7, 9, 11, 1], notes: [
      ['warm', N('D3'), 0, 1.5, 0.7], ['warm', N('A3'), 0, 1.5, 0.6], ['warm', N('F#4'), 0.1, 1.4, 0.5],
      ['harp', N('D4'), 0, 1.2, 0.6], ['harp', N('A4'), 0.1, 1.2, 0.6],
      ['mbox', N('A4'), 0.0, 1, 0.6], ['mbox', N('D5'), 0.12, 1, 0.65], ['mbox', N('F#5'), 0.24, 1, 0.7], ['mbox', N('A5'), 0.36, 1, 0.75],
      ['mbox', N('B5'), 0.48, 1, 0.8], ['bell', N('E6'), 0.62, 1.2, 0.7], ['bell', N('F#6'), 0.84, 1.4, 0.85], ['tri', 60, 0.84, 0, 0.5]] },
    // Spannung: tiefer Liegeton, Harfenlauf über A7sus4 wird schneller; Auflösung: D-Dur, kurz-lang
    chest: { dur: 3.0, scale: [2, 4, 6, 7, 9, 11, 1], notes: (function () {
      var o = [['warm', N('A2'), 0, 2.0, 0.8], ['warm', N('E3'), 0.2, 1.8, 0.6], ['pad', N('G3'), 0.5, 1.5, 0.6], ['pad', N('D4'), 0.9, 1.1, 0.7]];
      var run = ['A3', 'D4', 'E4', 'G4', 'A4', 'D5', 'E5', 'G5', 'A5', 'B5', 'C#6'], t = 0.1, step = 0.27;
      run.forEach(function (n, i) { o.push(['harp', N(n), t, 0.8, 0.45 + i * 0.04]); t += step; step *= 0.9; });
      [1.0, 1.25, 1.45, 1.62, 1.76, 1.88].forEach(function (tt, i) { o.push(['timp', 52, tt, 0, 0.25 + i * 0.09]); });
      ['D3', 'A3', 'D4', 'F#4', 'A4'].forEach(function (n) { o.push(['harp', N(n), 2.06, 1.5, 0.7]); });
      o.push(['bass', N('D2'), 2.06, 1.2, 0.8], ['timp', 55, 2.06, 0, 0.9], ['pad', N('F#4'), 2.06, 0.9, 0.9], ['pad', N('A4'), 2.06, 0.9, 0.9], ['pad', N('D4'), 2.06, 0.9, 0.8]);
      o.push(['bell', N('A5'), 2.06, 0.5, 0.7], ['mbox', N('F#5'), 2.06, 0.5, 0.7], ['bell', N('D6'), 2.3, 1.5, 0.9], ['mbox', N('A5'), 2.3, 1.5, 0.75], ['bell', N('F#6'), 2.3, 1.5, 0.5], ['tri', 60, 2.3, 0, 0.7]);
      return o; })() },
    // kurz und hell: Quinte, Oktave, Terz darüber
    digit: { dur: 0.9, scale: [2, 4, 6, 7, 9, 11, 1], notes: [
      ['bell', N('A5'), 0, 0.6, 0.7], ['bell', N('E6'), 0.09, 0.6, 0.75], ['bell', N('A6'), 0.18, 0.9, 0.85], ['mbox', N('C#6'), 0.18, 0.8, 0.5], ['mbox', N('A4'), 0, 0.8, 0.5]] },
    // Schimmer: absteigende Pentatonik-Kaskade über h-Moll-Fläche (Paralleltonart: der Tag kippt in die Nacht)
    night: { dur: 3.2, scale: [2, 4, 6, 7, 9, 11, 1], notes: (function () {
      var o = [['warm', N('B2'), 0, 2.6, 0.8], ['warm', N('F#3'), 0, 2.6, 0.6], ['pad', N('D4'), 0.1, 2.2, 0.7], ['pad', N('F#4'), 0.1, 2.2, 0.6], ['pad', N('C#5'), 0.3, 2.0, 0.45], ['tri', 60, 0, 0, 0.6]];
      ['D7', 'B6', 'A6', 'F#6', 'E6', 'D6', 'B5', 'A5', 'F#5', 'E5', 'D5', 'B4'].forEach(function (n, i) { o.push([i % 2 ? 'mbox' : 'bell', N(n), 0.05 + i * 0.085 + i * i * 0.004, 1.2, 0.75 - i * 0.03]); });
      ['B5', 'F#6', 'B6'].forEach(function (n, i) { o.push(['bell', N(n), 1.75 + i * 0.22, 1.5, 0.5 + i * 0.1]); });
      return o; })() }
  };
  // Flötenmelodie (eigene Tonfolge, D-dorisch, 9 Töne): Frage (Quinte hoch, Septime, zurück), Antwort, Oktavsprung als Schluss
  var FLUTE = { scale: [2, 4, 5, 7, 9, 11, 0], dur: 6.0, notes: [
    ['D5', 0.00, 0.33], ['A5', 0.36, 0.33], ['C6', 0.72, 0.66], ['B5', 1.44, 0.33], ['G5', 1.80, 0.33], ['A5', 2.16, 0.70],
    ['F5', 3.00, 0.33], ['E5', 3.36, 0.33], ['D6', 3.72, 1.55]] };

  Engine.prototype.sfxTrack = function (name) {
    return this.sfxTracks[name] || (this.sfxTracks[name] = this.makeTrack(SFX_TRACKS[name], this.sfxBus, this.sfxSend, null));
  };
  Engine.prototype.stinger = function (name, at, shift) {
    var S = STINGERS[name], self = this;
    if (!S) return 0;
    var t0 = (at === undefined ? this.ctx.currentTime : at) + 0.03, sh = shift | 0;
    // Fanfaren stehen in D-Dur: sh verschiebt sie in die Tonart des laufenden Stücks (Schlagwerk bleibt)
    S.notes.forEach(function (n) { self.playNote(self.sfxTrack(n[0]), (n[0] === 'tri' || n[0] === 'timp') ? n[1] : n[1] + sh, t0 + n[2], n[3], n[4]); });
    return S.dur;
  };
  Engine.prototype.flute = function (at) {
    var self = this, t0 = (at === undefined ? this.ctx.currentTime : at) + 0.25, tr = this.sfxTrack('flute');
    FLUTE.notes.forEach(function (n, i) { self.playNote(tr, midiOf(n[0]), t0 + n[1], n[2], i === FLUTE.notes.length - 1 ? 1 : 0.85); });
    return FLUTE.dur;
  };

  /* ------------------------------------------------------------------ */
  /* window.MUSIC                                                        */
  /* ------------------------------------------------------------------ */
  var AC = window.AudioContext || window.webkitAudioContext;
  var savedMute = false;
  try { savedMute = !!(JSON.parse(localStorage.getItem('julias-jahr-v3')) || {}).muted; } catch (e) {}   // Spielstand: Ton aus?
  var stingT = 0;
  var eng = null, ctx = null, wanted = null, current = null, muted = savedMute, duckV = 1, light = 0, timer = null, prepSeq = 0, hidden = false, fluteBusy = false;

  function running() { return ctx && ctx.state === 'running'; }
  function startTimer() { if (!timer) timer = setInterval(tick, 100); }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() { if (eng && running()) { try { eng.tick(); } catch (e) { console.error('MUSIC', e); } } }
  // Samples in kleinen Portionen berechnen, damit das Spiel nicht ruckelt
  function prepare(list, done) {
    var i = 0;
    (function step() {
      var t0 = Date.now();
      while (i < list.length && Date.now() - t0 < 10) { eng.zone(list[i][0], list[i][1]); i++; }
      if (i < list.length) setTimeout(step, 12); else done();
    })();
  }
  function begin() {
    if (!eng || !running() || muted) return;
    if (!wanted) { if (current) { eng.stopMusic(); current = null; } return; }
    var id = PIECES[wanted] ? wanted : 'default';
    if (id === current) return;
    var my = ++prepSeq, first = current === null;
    current = id;
    prepare(eng.needs(id), function () {
      if (my !== prepSeq || current !== id) return;
      eng.start(id, first ? 0.6 : 1.2);
      tick(); startTimer();
    });
  }
  function ensure() {
    if (!AC) return false;
    if (!ctx) {
      try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { try { ctx = new AC(); } catch (e2) { return false; } }
      eng = new Engine(ctx, {});
      eng.duckV = duckV; eng.light = light; eng.applyMusicGain(0.01);
      ctx.onstatechange = function () { if (running() && !hidden) { begin(); startTimer(); } };
      // Stinger-Klänge vorab berechnen (nach und nach)
      setTimeout(function () { if (eng) prepare([['bell', 81], ['bell', 88], ['bell', 93], ['mbox', 69], ['mbox', 76], ['mbox', 81], ['white', 60], ['tri', 60]], function () {}); }, 800);
    }
    return true;
  }
  function unlock() {
    if (muted || hidden) return;
    if (!ensure()) return;
    if (ctx.state !== 'running') {
      try { var p = ctx.resume(); if (p && p.then) p.then(function () { begin(); }, function () {}); } catch (e) {}
      try { var s = ctx.createBufferSource(); s.buffer = ctx.createBuffer(1, 1, ctx.sampleRate); s.connect(ctx.destination); s.start(0); } catch (e2) {}
    }
    begin();
  }
  ['pointerdown', 'touchend', 'mousedown', 'keydown', 'click'].forEach(function (ev) {
    document.addEventListener(ev, unlock, { capture: true, passive: true });
  });
  document.addEventListener('visibilitychange', function () {
    hidden = document.hidden;
    if (!ctx) return;
    if (hidden) { stopTimer(); try { ctx.suspend(); } catch (e) {} }
    else if (!muted) { try { ctx.resume().then(function () { begin(); startTimer(); tick(); }, function () {}); } catch (e2) {} }
  });

  var MUSIC = {
    ids: Object.keys(PIECES),
    get current() { return current; },
    play: function (id) {
      wanted = id == null ? null : String(id);
      if (ctx) begin();      // ohne AudioContext: gemerkt, startet bei der ersten Nutzergeste
    },
    /** Sekunden seit Beginn des Stücks `id`, null solange es nicht klingt (für Szenen, die zur Musik geschnitten sind) */
    pos: function (id) { return eng && running() && current === id && eng.player && eng.player.p.id === id ? ctx.currentTime - eng.player.t0 : null; },
    /** Einzelner Ton über der Musik: name = Spur aus SFX_TRACKS, m = MIDI */
    note: function (name, m, vel) { if (!eng || !running() || muted) return; try { eng.playNote(eng.sfxTrack(name), m, ctx.currentTime + 0.01, 1.2, vel || 0.6); } catch (e) {} },
    stop: function () { wanted = null; prepSeq++; if (eng) eng.stopMusic(); current = null; },
    setMuted: function (m) {
      m = !!m;
      if (m === muted) return;
      muted = m;
      if (!ctx) { if (!m) unlock(); return; }
      var now = ctx.currentTime;
      if (m) {
        eng.out.gain.cancelScheduledValues(now); eng.out.gain.setTargetAtTime(0, now, 0.04);
        setTimeout(function () { if (muted && ctx) { stopTimer(); try { ctx.suspend(); } catch (e) {} } }, 300);
      } else {
        eng.out.gain.cancelScheduledValues(now); eng.out.gain.setTargetAtTime(OUT_GAIN, now, 0.08);
        if (!hidden) { try { ctx.resume().then(function () { begin(); startTimer(); }, function () {}); } catch (e) {} }
      }
    },
    duck: function (f) {
      duckV = clamp(f === undefined ? 1 : +f, 0, 1);
      if (isNaN(duckV)) duckV = 1;
      if (eng) { eng.duckV = duckV; eng.applyMusicGain(0.15); }
    },
    setLight: function (v) { light = clamp(+v || 0, 0, 1); if (eng) eng.setLight(light); },
    stinger: function (name) {
      if (!STINGERS[name]) return;
      if (!eng || !running() || muted) return;
      try {
        var pc = current && PIECES[current], sh = pc ? (((pc.tr - 2 + 6) % 12 + 12) % 12 - 6) : 0;
        var dur = eng.stinger(name, undefined, sh) || 1.5;
        // Musik kurz zurücknehmen, damit die Fanfare frei steht
        if (!fluteBusy) { eng.fluteDuck = 0.45; eng.applyMusicGain(0.08); clearTimeout(stingT); stingT = setTimeout(function () { if (eng && !fluteBusy) { eng.fluteDuck = 1; eng.applyMusicGain(0.6); } }, dur * 1000); }
      } catch (e) { console.error('MUSIC', e); }
    },
    flute: function () {
      var dur = FLUTE.dur;
      return new Promise(function (resolve) {
        if (eng && running() && !muted && !fluteBusy) {
          try {
            fluteBusy = true;
            eng.fluteDuck = 0.1; eng.applyMusicGain(0.1);
            eng.flute();
            setTimeout(function () { fluteBusy = false; if (eng) { eng.fluteDuck = 1; eng.applyMusicGain(0.5); } }, (dur - 0.5) * 1000);
          } catch (e) { fluteBusy = false; console.error('MUSIC', e); }
        }
        setTimeout(resolve, dur * 1000);
      });
    },
    /* ---- für Tests und Diagnose ---- */
    _pieces: PIECES, _stingers: STINGERS, _flute: FLUTE, _Engine: Engine, _Seq: Seq, _INST: INST, _midiOf: midiOf,
    _state: function () { return { ctx: ctx ? ctx.state : 'none', current: current, wanted: wanted, muted: muted, duck: duckV, light: light, active: eng ? eng.active : 0, started: eng ? eng.started : 0, zones: eng ? Object.keys(eng.zones).length : 0, zoneMB: eng ? +(eng.zoneBytes / 1e6).toFixed(1) : 0 }; },
    _level: function () {
      if (!eng || !eng.an) return { rms: 0, peak: 0 };
      var d = new Float32Array(eng.an.fftSize), s = 0, pk = 0;
      eng.an.getFloatTimeDomainData(d);
      for (var i = 0; i < d.length; i++) { s += d[i] * d[i]; var a = Math.abs(d[i]); if (a > pk) pk = a; }
      return { rms: Math.sqrt(s / d.length), peak: pk };
    },
    // Offline-Rendering: what = Stück-id | 'stinger:name' | 'flute'. Liefert Pegel und (optional) die Samples.
    _render: function (what, secs, o) {
      o = o || {};
      var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext, sr = o.sr || 44100;
      var oc = new OAC(2, Math.floor(sr * secs), sr), e = new Engine(oc, { offline: true, seed: o.seed || 12345, log: true });
      if (o.light !== undefined) e.light = o.light;
      if (o.solo) e.solo = o.solo;
      if (o.raw) { e.raw = true; e.musicBus.gain.value = 1; e.musicSend.gain.value = 1; }   // ohne Stück- und Musik-Gain (zum Einmessen der Spuren)
      if (what === 'cal') {        // 440-Hz-Testton mit Amplitude 0,1 direkt in den Master: misst die Verstärkung der Summe
        var co = oc.createOscillator(), cg = oc.createGain(); co.frequency.value = 440; cg.gain.value = 0.1; co.connect(cg); cg.connect(e.master); co.start(0);
      } else if (what === 'flute') e.flute(0);
      else if (what.indexOf('stinger:') === 0) e.stinger(what.slice(8), 0);
      else {
        var pl = e.start(what, 0.05);
        if (o.from) { pl.k = o.from; }            // ab Takt `from` rendern
        pl.schedule(secs);
      }
      return oc.startRendering().then(function (buf) {
        var L = buf.getChannelData(0), R = buf.getChannelData(1), s = 0, pk = 0, win = Math.floor(sr), wins = [], ws = 0, dc = 0, hf = 0;
        for (var i = 0; i < L.length; i++) {
          var a = Math.max(Math.abs(L[i]), Math.abs(R[i])), p = (L[i] * L[i] + R[i] * R[i]) / 2;
          if (a > pk) pk = a;
          s += p; ws += p; dc += L[i];
          if (i) { var df = L[i] - L[i - 1]; hf += df * df; }
          if ((i + 1) % win === 0) { wins.push(+Math.sqrt(ws / win).toFixed(4)); ws = 0; }
        }
        var W = new Float32Array(L), sw = 0;                      // gehörnähere Messung: unter 200 Hz abgesenkt
        biquad(W, 'hp', 200, 0.7, sr); for (i = 0; i < W.length; i++) sw += W[i] * W[i];
        var res = { rmsW: Math.sqrt(sw / W.length), rms: Math.sqrt(s / L.length), peak: pk, dc: dc / L.length, bright: Math.sqrt(hf / Math.max(s, 1e-12)), perSec: wins, notes: e.log.length, voices: e.started, byInst: {} };
        e.log.forEach(function (n) { res.byInst[n.inst] = (res.byInst[n.inst] || 0) + 1; });
        if (o.samples) { res.L = L; res.R = R; res.sr = sr; }
        return res;
      });
    }
  };
  window.MUSIC = MUSIC;
})();
