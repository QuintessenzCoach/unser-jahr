/* x_feel.js: Spielgefühl. Klang (Schritte, Stimmen, Umgebung, Fanfaren), Fundmoment, Spuren im Schnee,
   goldene Bienen als kleine Geheimnisse. Wird als letztes Modul geladen und fasst keine Rätsel an. */
export default function install(E) {
  const { THREE, Sound, julia } = E;
  const $ = id => document.getElementById(id);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const mus = () => window.MUSIC;

  /* =====================================================================
     1. Klang
     ===================================================================== */
  const A = { noise: null, rev: null, revIn: null, amb: null, ambNodes: [], ambTimers: [], place: null };
  function ctx() { return Sound.ctx && !Sound.muted ? Sound.ctx : null; }
  function setup() {
    const c = Sound.ctx; if (!c || A.noise) return !!A.noise;
    try {
      const n = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      A.noise = n;
      // kleiner Hallraum aus abklingendem Rauschen
      const len = Math.floor(c.sampleRate * 1.5), ir = c.createBuffer(2, len, c.sampleRate);
      for (let ch = 0; ch < 2; ch++) { const x = ir.getChannelData(ch); for (let i = 0; i < len; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
      A.rev = c.createConvolver(); A.rev.buffer = ir;
      A.revIn = c.createGain(); A.revIn.gain.value = 1;
      const wet = c.createGain(); wet.gain.value = 0.5;
      A.revIn.connect(A.rev); A.rev.connect(wet); wet.connect(Sound.master);
      A.amb = c.createGain(); A.amb.gain.value = 0; A.amb.connect(Sound.master);
    } catch (e) { console.error('feel audio', e); }
    return !!A.noise;
  }
  // Ton mit Hüllkurve. o: { f, f2 (Zielfrequenz), dur, type, vol, at, rev (Hallanteil), a (Anschlag) }
  function tone(o) {
    const c = ctx(); if (!c) return; setup();
    const t = c.currentTime + (o.at || 0), dur = o.dur || 0.12;
    const osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine'; osc.frequency.setValueAtTime(o.f, t);
    if (o.f2) osc.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, o.vol || 0.1), t + (o.a || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(Sound.master);
    if (o.rev && A.revIn) { const s = c.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(A.revIn); }
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  // Glöckchen: Grundton plus zwei unharmonische Teiltöne
  function bell(f, vol = 0.1, at = 0, dur = 0.9, rev = 0.5) {
    tone({ f, vol, at, dur, rev, type: 'sine', a: 0.004 });
    tone({ f: f * 2.76, vol: vol * 0.28, at, dur: dur * 0.45, rev, type: 'sine', a: 0.003 });
    tone({ f: f * 5.4, vol: vol * 0.1, at, dur: dur * 0.2, type: 'sine', a: 0.002 });
  }
  // Rauschen durch ein Filter. o: { dur, vol, type, f, f2, q, at, rev, a }
  function noise(o) {
    const c = ctx(); if (!c || !setup()) return;
    const t = c.currentTime + (o.at || 0), dur = o.dur || 0.1;
    const src = c.createBufferSource(); src.buffer = A.noise; src.loop = true;
    const fl = c.createBiquadFilter(); fl.type = o.type || 'bandpass'; fl.frequency.setValueAtTime(o.f || 1000, t); fl.Q.value = o.q || 0.8;
    if (o.f2) fl.frequency.exponentialRampToValueAtTime(o.f2, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(0.0002, o.vol || 0.05), t + (o.a || 0.006)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(Sound.master);
    if (o.rev && A.revIn) { const s = c.createGain(); s.gain.value = o.rev; g.connect(s); s.connect(A.revIn); }
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }
  const N = { D4: 293.66, 'F#4': 369.99, A4: 440, B4: 493.88, D5: 587.33, E5: 659.25, 'F#5': 739.99, A5: 880, B5: 987.77, D6: 1174.66, E6: 1318.5, 'F#6': 1479.98, A6: 1760 };
  const stinger = name => { try { const m = mus(); if (m && m._stingers && m._stingers[name] && m._state && m._state().ctx === 'running' && !Sound.muted) { m.stinger(name); return true; } } catch (e) {} return false; };

  /* Eigene kurze Fanfaren im Klang der Spielmusik (D-Dur). [Spur, Note, Zeit, Dauer, Lautstärke] */
  try {
    const m = mus(), n = m && m._midiOf, S = m && m._stingers;
    if (S && n) {
      // Fundstück: Auftakt aus Quinte und Oktave, dann offener Akkord mit Sexte
      S.item = { dur: 1.3, notes: [
        ['harp', n('A3'), 0, 0.9, 0.55], ['harp', n('D4'), 0.0, 0.9, 0.5],
        ['mbox', n('A4'), 0.0, 0.5, 0.6], ['mbox', n('D5'), 0.1, 0.5, 0.65], ['mbox', n('E5'), 0.2, 0.5, 0.7], ['mbox', n('A5'), 0.3, 0.9, 0.8],
        ['bell', n('F#6'), 0.42, 1.0, 0.6], ['bell', n('B5'), 0.42, 0.9, 0.45], ['harp', n('D3'), 0.42, 1.0, 0.6], ['tri', 60, 0.42, 0, 0.45]] };
      // Rätsel gelöst: Harfe hinauf, heller Schlussakkord
      S.solve = { dur: 1.5, notes: [
        ['harp', n('D4'), 0, 0.7, 0.5], ['harp', n('F#4'), 0.07, 0.7, 0.52], ['harp', n('A4'), 0.14, 0.7, 0.55], ['harp', n('D5'), 0.21, 0.7, 0.6], ['harp', n('F#5'), 0.28, 0.8, 0.65],
        ['bell', n('A5'), 0.38, 0.9, 0.6], ['bell', n('D6'), 0.5, 1.1, 0.75], ['mbox', n('F#5'), 0.5, 0.9, 0.5], ['pad', n('D4'), 0.38, 0.9, 0.7], ['pad', n('A4'), 0.38, 0.9, 0.6], ['bass', n('D2'), 0.38, 0.8, 0.6]] };
      // Geheimnis: funkelnde Figur, die sich nach oben schraubt und offen stehen bleibt
      S.secret = { dur: 1.4, notes: [
        ['bell', n('B5'), 0, 0.5, 0.55], ['mbox', n('F#5'), 0.09, 0.5, 0.5], ['bell', n('E6'), 0.18, 0.5, 0.6], ['mbox', n('B5'), 0.27, 0.5, 0.5],
        ['bell', n('A6'), 0.38, 1.2, 0.7], ['bell', n('D6'), 0.38, 1.0, 0.45], ['warm', n('D3'), 0.3, 0.9, 0.5], ['tri', 60, 0.38, 0, 0.5]] };
      // Ankunft an einem neuen Ort: zwei ruhige Harfenakkorde
      S.arrive = { dur: 1.8, notes: [
        ['harp', n('D3'), 0, 1.4, 0.5], ['harp', n('A3'), 0.04, 1.4, 0.45], ['harp', n('F#4'), 0.08, 1.4, 0.45], ['harp', n('A4'), 0.12, 1.4, 0.5],
        ['warm', n('D3'), 0, 1.5, 0.45], ['mbox', n('E5'), 0.5, 0.8, 0.4], ['mbox', n('F#5'), 0.72, 1.0, 0.5], ['bell', n('A5'), 0.95, 1.1, 0.4]] };
    }
  } catch (e) { console.error('feel stinger', e); }

  /* Stimmen: jede Figur hat ihre Tonlage. Tiere klingen wie Tiere. */
  const VOICE = {
    Julia: [470, 'triangle'], Jannis: [250, 'triangle'], Lotti: [640, 'triangle'], Lene: [760, 'triangle'],
    Balu: [130, 'dog'], Bella: [170, 'dog'], Max: [210, 'dog'], Theo: [620, 'cat'], Chilli: [700, 'cat']
  };
  const voiceOf = who => {
    if (VOICE[who]) return VOICE[who];
    let h = 0; for (let i = 0; i < who.length; i++) h = (h * 31 + who.charCodeAt(i)) >>> 0;
    const sp = E.SPEAKERS[who] || {};
    const kid = /^(Ella|Phil|Amina|Rania|Milla|Lasse)$/.test(who);
    const low = sp.beard || sp.mustache || /^(David|Daniel|Jan|Opa|Herr)/.test(who);
    return (VOICE[who] = [kid ? 620 + h % 140 : low ? 230 + h % 60 : 380 + h % 110, 'triangle']);
  };
  let blipN = 0;
  Sound.blip = function () {
    const who = this.voice; blipN++;
    if (!who) { if (blipN % 2 === 0) tone({ f: 1500 + rnd(-120, 120), dur: 0.018, vol: 0.012, type: 'sine', a: 0.002 }); return; }
    const [f, kind] = voiceOf(who);
    if (kind === 'dog') { if (blipN % 3 === 0) { tone({ f: f * rnd(0.9, 1.1), f2: f * 0.6, dur: 0.09, vol: 0.07, type: 'sawtooth', a: 0.006 }); noise({ f: 500, dur: 0.07, vol: 0.02, q: 0.6 }); } return; }
    if (kind === 'cat') { if (blipN % 3 === 0) tone({ f: f * rnd(0.95, 1.05), f2: f * 1.5, dur: 0.11, vol: 0.035, type: 'sine', a: 0.02 }); return; }
    const step = [0, 2, 4, 7, 9, 4, 2, 7][Math.floor(Math.random() * 8)];
    tone({ f: f * Math.pow(2, step / 12) * rnd(0.985, 1.015), dur: 0.05, vol: 0.042, type: kind, a: 0.004 });
  };
  Sound.tap = function () { tone({ f: 720, f2: 560, dur: 0.05, vol: 0.07, type: 'sine', a: 0.002 }); noise({ f: 2600, dur: 0.015, vol: 0.02, type: 'highpass' }); };
  Sound.pick = function () { bell(N.A5, 0.11, 0, 0.35, 0.3); bell(N.D6, 0.12, 0.07, 0.6, 0.4); };
  Sound.place = function () { tone({ f: 190, f2: 120, dur: 0.09, vol: 0.14, type: 'sine', a: 0.003 }); noise({ f: 1400, dur: 0.03, vol: 0.04 }); bell(N.D5, 0.05, 0.03, 0.3, 0.2); };
  Sound.flip = function () { noise({ f: 2400, f2: 900, dur: 0.07, vol: 0.05, q: 1.2 }); tone({ f: 420, f2: 560, dur: 0.05, vol: 0.05, type: 'triangle' }); };
  Sound.slide = function () { noise({ f: 1800, dur: 0.035, vol: 0.05, q: 2 }); tone({ f: 330, dur: 0.03, vol: 0.04, type: 'triangle' }); };
  Sound.buzz = function () { tone({ f: 185, f2: 150, dur: 0.13, vol: 0.11, type: 'triangle', a: 0.005 }); tone({ f: 139, f2: 110, dur: 0.2, vol: 0.11, type: 'triangle', at: 0.13, a: 0.005 }); };
  const oldSuccess = Sound.success.bind(Sound), oldFanfare = Sound.fanfare.bind(Sound);
  Sound.success = function () { if (!stinger('solve')) { [N.D5, N['F#5'], N.A5, N.D6].forEach((f, i) => bell(f, 0.1, i * 0.08, 0.5, 0.4)); } };
  Sound.fanfare = function () { if (!stinger('heart')) { [N.A4, N.D5, N['F#5'], N.A5, N.B5, N.E6, N['F#6']].forEach((f, i) => bell(f, 0.09, i * 0.11, 0.8, 0.5)); } };
  Sound.heart = function () { this.fanfare(); };
  Sound.digit = function () { if (!stinger('digit')) { [N.A5, N.E6, N.A6].forEach((f, i) => bell(f, 0.1, i * 0.09, 0.7, 0.5)); } };
  Sound.item = function () { if (!stinger('item')) { [N.A4, N.D5, N.E5, N.A5].forEach((f, i) => bell(f, 0.09, i * 0.09, 0.5, 0.4)); bell(N['F#6'], 0.08, 0.42, 0.9, 0.5); } };
  Sound.secret = function () { if (!stinger('secret')) { [N.B5, N['F#5'], N.E6, N.B5, N.A6].forEach((f, i) => bell(f, 0.09, i * 0.09, i === 4 ? 1.1 : 0.4, 0.5)); } };
  Sound.whoosh = function () { noise({ f: 300, f2: 2200, dur: 0.42, vol: 0.07, q: 0.9, a: 0.12 }); };
  Sound.irisOut = function () { noise({ f: 1800, f2: 260, dur: 0.5, vol: 0.045, q: 0.7, a: 0.05 }); };
  Sound.irisIn = function () { noise({ f: 260, f2: 1900, dur: 0.5, vol: 0.04, q: 0.7, a: 0.2 }); };
  Sound.door = function () { tone({ f: 150, f2: 95, dur: 0.14, vol: 0.12, type: 'sine', a: 0.004 }); noise({ f: 700, f2: 1500, dur: 0.22, vol: 0.035, q: 3, at: 0.02, a: 0.05 }); };
  Sound.buzzBee = function () { tone({ f: 215, f2: 245, dur: 0.35, vol: 0.03, type: 'sawtooth', a: 0.08 }); tone({ f: 222, f2: 236, dur: 0.35, vol: 0.02, type: 'square', a: 0.08 }); };

  /* Schritte: je nach Boden */
  const SURF = {
    hof: 'snow', markt: 'snow', nachbarn: 'snow', buedesheim: 'snow', otterberg: 'snow',
    wohnzimmer: 'wood', scheune: 'wood', omaopa: 'wood', invita: 'wood',
    hotel: 'soft', hotelzimmer: 'soft', fitness: 'soft', hoehle: 'stone', neptunbad: 'tile', berge: 'grass', gipfel: 'snow'
  };
  let stepSide = 1;
  julia.onStep = () => {
    if (E.game.mode !== 'level') return;
    stepSide = -stepSide; const k = stepSide > 0 ? 1 : 0.9;
    switch (SURF[E.state.place] || 'soft') {
      case 'snow': noise({ f: 1500 * k, f2: 700, dur: 0.11, vol: 0.05, q: 0.9, a: 0.012 }); noise({ f: 3800, dur: 0.05, vol: 0.016, type: 'highpass', at: 0.03 }); break;
      case 'wood': tone({ f: 120 * k, f2: 75, dur: 0.06, vol: 0.085, type: 'sine', a: 0.003 }); noise({ f: 2200, dur: 0.018, vol: 0.022, q: 1.5 }); break;
      case 'stone': noise({ f: 2600 * k, dur: 0.03, vol: 0.05, q: 2.2, rev: 0.9 }); tone({ f: 170, f2: 110, dur: 0.04, vol: 0.035, type: 'sine', rev: 0.6 }); break;
      case 'tile': noise({ f: 3200 * k, dur: 0.028, vol: 0.04, q: 2.5, rev: 0.7 }); break;
      case 'grass': noise({ f: 900 * k, f2: 500, dur: 0.09, vol: 0.04, type: 'lowpass', a: 0.015 }); break;
      default: noise({ f: 480 * k, dur: 0.06, vol: 0.045, type: 'lowpass', a: 0.01 });
    }
    footprint();
  };

  /* Umgebung: Wind, Vögel, Tropfen, Wasser, Feuer. Leise, damit die Musik vorn bleibt. */
  const AMB = {
    hof: ['wind'], markt: ['wind', 'chimes'], nachbarn: ['wind', 'fire'], buedesheim: ['wind'], otterberg: ['wind', 'fire'], gipfel: ['windHi'],
    berge: ['birds', 'water'], hoehle: ['drips', 'cave'], neptunbad: ['water', 'room'], wohnzimmer: ['clock'], omaopa: ['clock'], scheune: ['creak'], hotel: ['room'], fitness: ['room']
  };
  function stopAmb() {
    A.ambTimers.forEach(clearInterval); A.ambTimers = [];
    const c = Sound.ctx, old = A.ambNodes; A.ambNodes = [];
    if (c && A.amb) { A.amb.gain.cancelScheduledValues(c.currentTime); A.amb.gain.setTargetAtTime(0, c.currentTime, 0.15); }
    setTimeout(() => old.forEach(n => { try { n.stop(); } catch (e) {} try { n.disconnect(); } catch (e) {} }), 700);
  }
  function loopNoise(type, f, q, vol, lfoHz, lfoDepth) {
    const c = Sound.ctx; const src = c.createBufferSource(); src.buffer = A.noise; src.loop = true;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = c.createGain(); g.gain.value = vol;
    src.connect(fl); fl.connect(g); g.connect(A.amb);
    if (lfoHz) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = lfoHz; lg.gain.value = lfoDepth * f; l.connect(lg); lg.connect(fl.frequency); l.start(); A.ambNodes.push(l);
      const l2 = c.createOscillator(), lg2 = c.createGain(); l2.frequency.value = lfoHz * 0.63; lg2.gain.value = vol * 0.45; l2.connect(lg2); lg2.connect(g.gain); l2.start(); A.ambNodes.push(l2); }
    src.start(0, Math.random()); A.ambNodes.push(src);
  }
  const every = (ms, fn) => A.ambTimers.push(setInterval(() => { if (ctx() && !document.hidden && E.game.mode === 'level') { try { fn(); } catch (e) {} } }, ms));
  function startAmb(place) {
    if (A.place === place && A.ambNodes.length + A.ambTimers.length) return;
    stopAmb(); A.place = place;
    const list = AMB[place]; const c = Sound.ctx;
    if (!list || !c || !setup()) return;
    setTimeout(() => {
      if (A.place !== place || !Sound.ctx) return;
      A.amb.gain.cancelScheduledValues(c.currentTime); A.amb.gain.setTargetAtTime(1, c.currentTime, 0.8);
      for (const k of list) {
        if (k === 'wind') loopNoise('bandpass', 420, 0.7, 0.03, 0.11, 0.45);
        if (k === 'windHi') loopNoise('bandpass', 650, 0.9, 0.05, 0.16, 0.5);
        if (k === 'cave') loopNoise('lowpass', 160, 0.5, 0.05, 0.05, 0.3);
        if (k === 'room') loopNoise('lowpass', 240, 0.4, 0.014, 0, 0);
        if (k === 'water') loopNoise('bandpass', 1100, 0.5, 0.014, 0.23, 0.35);
        if (k === 'birds') every(2600, () => { if (Math.random() < 0.6) { const f = rnd(2400, 3600), n = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < n; i++) tone({ f: f * rnd(0.94, 1.06), f2: f * rnd(1.1, 1.35), dur: 0.07, vol: 0.016, at: i * 0.11, type: 'sine', a: 0.01, rev: 0.4 }); } });
        if (k === 'drips') every(1700, () => { if (Math.random() < 0.7) { const f = rnd(900, 1700); tone({ f, f2: f * 1.5, dur: 0.06, vol: 0.03, type: 'sine', a: 0.003, rev: 1.4 }); } });
        if (k === 'fire') every(260, () => { if (Math.random() < 0.55) noise({ f: rnd(1200, 4200), dur: rnd(0.008, 0.03), vol: rnd(0.006, 0.022), q: 2 }); });
        if (k === 'chimes') every(5200, () => { if (Math.random() < 0.5) { const f = [N.A5, 1046.5, 1396.91, N.D6][Math.floor(Math.random() * 4)]; bell(f, 0.012, 0, 1.4, 1.2); bell(f * 1.5, 0.008, 0.18, 1.2, 1.2); } });
        if (k === 'clock') every(1000, () => { tone({ f: 2100, dur: 0.012, vol: 0.006, type: 'square', a: 0.001 }); tone({ f: 1500, dur: 0.012, vol: 0.005, type: 'square', at: 0.5, a: 0.001 }); });
        if (k === 'creak') every(7000, () => { if (Math.random() < 0.45) tone({ f: rnd(150, 210), f2: rnd(95, 130), dur: 0.5, vol: 0.012, type: 'sawtooth', a: 0.15, rev: 0.6 }); });
      }
    }, 500);
  }
  E.EXT.onPlace.push((id) => { if (Sound.ctx) startAmb(id); else A.place = null; });
  // Ton wird erst mit der ersten Berührung wach: Umgebung dann nachholen
  const wake = () => { if (Sound.ctx && E.game.mode === 'level' && A.place !== E.state.place) startAmb(E.state.place); };
  ['pointerup', 'keyup'].forEach(ev => addEventListener(ev, () => setTimeout(wake, 60), { passive: true }));
  // Zurück am Startbildschirm oder im Abspann: Umgebung aus
  setInterval(() => { if (E.game.mode !== 'level' && (A.ambNodes.length || A.ambTimers.length)) { stopAmb(); A.place = null; } }, 1200);

  /* Klang für Türen und Ortswechsel */
  const goPlace0 = E.goPlace;
  E.EXT.onPlace.push((id) => { if (!E.state.seen['place_' + id]) setTimeout(() => stinger('arrive'), 450); });

  /* =====================================================================
     2. Fundmoment: Julia hält hoch, was sie gefunden hat
     ===================================================================== */
  const css = document.createElement('style'); css.id = 'feelCss';
  css.textContent = `
    #getFx { position: fixed; left: 0; top: 0; width: 0; height: 0; z-index: 9; pointer-events: none; }
    #getFx .rays { position: absolute; left: -80px; top: -80px; width: 160px; height: 160px; border-radius: 50%;
      background: repeating-conic-gradient(from 0deg, rgba(255,236,170,.95) 0 9deg, rgba(255,236,170,0) 9deg 30deg);
      -webkit-mask: radial-gradient(circle, #000 0 24%, rgba(0,0,0,.55) 40%, transparent 68%); mask: radial-gradient(circle, #000 0 24%, rgba(0,0,0,.55) 40%, transparent 68%);
      animation: feelSpin 5s linear infinite; }
    #getFx .ico { position: absolute; left: -31px; top: -31px; width: 62px; height: 62px; border-radius: 18px; background: #fffaf0; display: grid; place-items: center; padding: 6px;
      box-shadow: 0 0 0 3px #ffe08a, 0 0 26px 8px rgba(255,220,130,.85), 0 8px 18px rgba(90,50,20,.25); }
    #getFx .ico svg { width: 100%; height: 100%; display: block; }
    @keyframes feelSpin { to { transform: rotate(360deg); } }
    #banner small { position: relative; background: rgba(255,255,255,.96); box-shadow: 0 4px 14px rgba(80,40,90,.18); }
    #banner small::before, #banner small::after { content: ''; position: absolute; top: 50%; width: 54px; height: 2px; background: linear-gradient(90deg, rgba(255,255,255,0), #fff); }
    #banner small::before { right: calc(100% + 10px); } #banner small::after { left: calc(100% + 10px); transform: scaleX(-1); }
    #banner b { letter-spacing: .5px; }
    #banner b::after { content: '✦'; display: block; font-size: 15px; margin-top: 4px; opacity: .9; letter-spacing: 12px; text-indent: 12px; }
    #bHearts.pop { animation: feelPop .7s cubic-bezier(.3,1.6,.5,1); }
    @keyframes feelPop { 0% { transform: scale(1); } 35% { transform: scale(1.35); background: #ffe3ef; } 100% { transform: scale(1); } }
    #beeChip { position: fixed; right: calc(var(--sar, 0px) + 12px); top: calc(var(--sat, 0px) + 66px); z-index: 7; background: rgba(255,250,235,.95); color: #9a6a12; font-weight: 700; font-size: 14px; padding: 6px 12px 6px 9px; border-radius: 999px;
      box-shadow: 0 4px 12px rgba(120,80,10,.22), inset 0 0 0 2px #ffe08a; display: flex; align-items: center; gap: 6px; opacity: 0; transform: translateY(-8px); transition: opacity .35s, transform .35s; pointer-events: none; }
    #beeChip.show { opacity: 1; transform: none; }
    #beeChip svg { width: 22px; height: 22px; }`;
  document.head.appendChild(css);
  const head = new THREE.Vector3();
  function juliaScreen(dy = 3.55) {
    julia.group.getWorldPosition(head); head.y += dy * (julia.o && julia.o.scale || 1); head.project(E.camera);
    return { x: (head.x + 1) / 2 * innerWidth, y: (1 - head.y) / 2 * innerHeight };
  }
  let fxBusy = 0;
  function getFx(svg, flyTo) {
    if (E.game.mode !== 'level' || !julia.group.parent) return;
    const my = ++fxBusy;
    let el = $('getFx'); if (el) el.remove();
    el = document.createElement('div'); el.id = 'getFx';
    el.innerHTML = `<div class="rays"></div><div class="ico">${svg}</div>`;
    document.body.appendChild(el);
    julia.cheer(1.5);
    const t0 = performance.now(), D = 1500;
    const tick = () => {
      if (my !== fxBusy || !el.parentNode) return;
      const k = (performance.now() - t0) / D, p = juliaScreen();
      if (k >= 1) {
        const tgt = flyTo && flyTo(); const r = tgt && tgt.getBoundingClientRect();
        if (r) el.animate([{ transform: `translate(${p.x}px, ${p.y}px) scale(1)`, opacity: 1 }, { transform: `translate(${r.left + r.width / 2}px, ${r.top + r.height / 2}px) scale(.35)`, opacity: .2 }], { duration: 380, easing: 'cubic-bezier(.5,0,.8,.4)' }).onfinish = () => el.remove();
        else el.animate([{ transform: `translate(${p.x}px, ${p.y}px) scale(1)`, opacity: 1 }, { transform: `translate(${p.x}px, ${p.y - 30}px) scale(.6)`, opacity: 0 }], { duration: 300 }).onfinish = () => el.remove();
        el.querySelector('.rays').style.display = 'none';
        return;
      }
      const s = k < 0.14 ? 0.3 + 0.85 * (k / 0.14) : k < 0.22 ? 1.15 - 0.15 * ((k - 0.14) / 0.08) : 1;
      el.style.transform = `translate(${p.x}px, ${p.y - Math.sin(Math.min(1, k * 5) * Math.PI / 2) * 10}px) scale(${s})`;
      requestAnimationFrame(tick);
    };
    tick();
  }
  E.EXT.onItem.push((id, quiet) => {
    if (id === 'album' && !E.state.seen.place_wohnzimmer && !E.state.seen.place_hof) return;
    if (E.game.mode !== 'level') return;
    if (!quiet) Sound.item();
    getFx(E.ICONS[id] || E.ICONS.unknown, () => $('inv') && $('inv').querySelector(`[data-id="${id}"]`));
  });
  E.EXT.onDigit.push(() => { julia.cheer(1.4); julia.hop(); });
  const addHeart0 = E.addHeart;
  E.addHeart = async (id) => { const had = E.state.hearts.includes(id); if (!had) { julia.cheer(1.6); setTimeout(() => { const b = $('bHearts'); if (b) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop'); } }, 300); } return addHeart0(id); };

  /* =====================================================================
     3. Spuren im Schnee
     ===================================================================== */
  const printTex = E.canvasTex(64, 64, g => { const gr = g.createRadialGradient(32, 32, 4, 32, 32, 30); gr.addColorStop(0, 'rgba(84,98,156,.8)'); gr.addColorStop(.6, 'rgba(84,98,156,.5)'); gr.addColorStop(1, 'rgba(84,98,156,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(32, 32, 17, 29, 0, 0, Math.PI * 2); g.fill(); });
  let prints = [], printI = 0;
  E.EXT.onWorld.push((id, R) => {
    prints = []; printI = 0;
    if ((SURF[id] || '') !== 'snow' || E.game.mode !== 'level') return;
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(E.G.plane, new THREE.MeshBasicMaterial({ map: printTex, transparent: true, opacity: 0, depthWrite: false }));
      m.rotation.x = -Math.PI / 2; m.scale.set(0.27, 0.42, 1); m.visible = false; m.renderOrder = 2; m.userData.life = 0; R.add(m); prints.push(m);
    }
    E.onUpdate((dt) => { for (const m of prints) if (m.userData.life > 0) { m.userData.life -= dt; m.material.opacity = Math.min(1, m.userData.life / 3) * 0.75; if (m.userData.life <= 0) m.visible = false; } });
  });
  function footprint() {
    if (!prints.length || !julia.group.parent) return;
    const m = prints[printI++ % prints.length], p = julia.group.position, yaw = julia.yaw || 0;
    if (Math.abs(p.y) > 0.05) return;
    const sx = Math.cos(yaw) * 0.13 * stepSide, sz = -Math.sin(yaw) * 0.13 * stepSide;
    m.position.set(p.x + sx, 0.032, p.z + sz); m.rotation.z = yaw; m.visible = true; m.userData.life = 7;
  }

  /* =====================================================================
     4. Goldene Bienen: in jedem Ort hat sich eine versteckt
     ===================================================================== */
  const BEE_PLACES = ['wohnzimmer', 'hof', 'scheune', 'fitness', 'nachbarn', 'invita', 'buedesheim', 'berge', 'gipfel', 'hoehle', 'markt', 'otterberg', 'omaopa', 'neptunbad', 'hotel'];
  const BEE_SVG = '<svg viewBox="0 0 48 48"><ellipse cx="17" cy="15" rx="9" ry="6" fill="#fff" opacity=".9" transform="rotate(-25 17 15)"/><ellipse cx="31" cy="15" rx="9" ry="6" fill="#fff" opacity=".9" transform="rotate(25 31 15)"/><ellipse cx="24" cy="28" rx="13" ry="11" fill="#ffc93c"/><path d="M17 19.5 Q24 17 31 19.5 M13.5 25 Q24 22 34.5 25 M13 31.5 Q24 29 35 31.5" stroke="#5a3d1e" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="19.5" cy="26" r="1.8" fill="#2d2230"/><circle cx="28.5" cy="26" r="1.8" fill="#2d2230"/><path d="M21 31 Q24 33.5 27 31" stroke="#2d2230" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>';
  const beeCount = () => BEE_PLACES.filter(p => E.flag('gbee_' + p)).length;
  E.beeCount = beeCount; E.BEE_TOTAL = BEE_PLACES.length; E.beeMissing = () => BEE_PLACES.filter(p => !E.flag('gbee_' + p));
  E.mergeStory({
    scenes: {
      gbee_first: ['Eine goldene Biene! Sie brummt dir einmal um den Kopf und setzt sich dann zufrieden auf deine Schulter.', 'Jannis: Ach ja. Ein paar von meinen Mädels sind mir dieses Jahr ausgebüxt. In jedem Ort eine. Die goldenen sind die frechsten.', 'Jannis: Wenn du alle fünfzehn findest, gibt es eine Urkunde. Mit Siegel. Ich bin da sehr förmlich.'],
      gbee_all: ['Jannis: Alle fünfzehn. Ich wusste es. Wer bei uns zu Hause jede verlorene Socke findet, findet auch jede Biene.']
    }
  });
  function chip() {
    let c = $('beeChip'); if (!c) { c = document.createElement('div'); c.id = 'beeChip'; document.body.appendChild(c); }
    c.innerHTML = BEE_SVG + `<span>${beeCount()} von ${BEE_PLACES.length}</span>`; c.classList.add('show');
    clearTimeout(chip.t); chip.t = setTimeout(() => c.classList.remove('show'), 3600);
  }
  // Fester Platz je Ort (x, z). Fehlt einer, sucht sich die Biene selbst eine ruhige Ecke.
  const BEE_POS = {};
  function findSpot(id, cfg) {
    if (BEE_POS[id]) return BEE_POS[id];
    const b = cfg.bounds || { r: 8 }, st = cfg.start || [0, 0];
    let seed = 0; for (let i = 0; i < id.length; i++) seed = (seed * 33 + id.charCodeAt(i)) >>> 0;
    const rs = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    let best = null, bs = -1e9;
    for (let i = 0; i < 400; i++) {
      let x, z;
      if (b.rect) { x = b.rect[0] + 0.4 + rs() * (b.rect[1] - b.rect[0] - 0.8); z = b.rect[2] + 0.4 + rs() * (b.rect[3] - b.rect[2] - 0.8); }
      else { const a = rs() * Math.PI * 2, r = Math.sqrt(rs()) * (b.r - 0.6); x = (b.cx || 0) + Math.sin(a) * r; z = (b.cz || 0) + Math.cos(a) * r; }
      let ok = true, near = 1e9;
      for (const c of E.game.colliders) { const d = Math.hypot(x - c.x, z - c.z) - c.r; if (d < 0.75) { ok = false; break; } near = Math.min(near, d); }
      if (!ok) continue;
      let hd = 1e9; for (const it of E.game.inter) { const w = it.obj.getWorldPosition(new THREE.Vector3()); hd = Math.min(hd, Math.hypot(x - w.x, z - w.z)); }
      if (hd < 1.9) continue;
      const ds = Math.hypot(x - st[0], z - st[1]); if (ds < 3) continue;
      // gern weit weg vom Eingang, gern nah an etwas, hinter dem man sich verstecken kann, lieber vorn im Bild als hinter Wänden
      const sc = ds * 0.6 - Math.min(near, 3) * 0.8 + z * 0.12 + rs() * 0.6;
      if (sc > bs) { bs = sc; best = [x, z]; }
    }
    return best;
  }
  E.EXT.onWorld.push((id, R, cfg) => {
    if (!BEE_PLACES.includes(id) || E.game.mode !== 'level' || E.game.outtake) return;
    if (E.flag('gbee_' + id)) return;
    let pos = null; try { pos = findSpot(id, cfg); } catch (e) { console.error('bee', e); }
    if (!pos) return;
    const g = E.grp(R, pos[0], 0, pos[1], 0);
    const bee = E.makeBee(0.85); bee.position.y = 0.95; g.add(bee);
    const gold = new THREE.MeshBasicMaterial({ color: 0xffe27a });
    bee.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material.color.getHex() === 0xffcf3f) { m.material = E.M(0xffd84a, { emissive: 0xffb400, ei: 0.55 }); } });
    try { E.halo && E.halo(g, 0, 0.95, 0, 0.7, 0xffe08a, 0.5); } catch (e) {}
    let taken = false, t0 = Math.random() * 6, buzzT = 0;
    E.onUpdate((dt, t) => {
      if (bee.userData.update) bee.userData.update(dt, t);
      if (taken) return;
      bee.position.x = Math.sin(t * 0.9 + t0) * 0.35; bee.position.z = Math.cos(t * 0.7 + t0) * 0.3; bee.position.y = 0.95 + Math.sin(t * 1.7 + t0) * 0.12;
      bee.rotation.y = Math.atan2(Math.cos(t * 0.9 + t0) * 0.9 * 0.35, -Math.sin(t * 0.7 + t0) * 0.7 * 0.3);
      // wer nah dran ist, hört sie summen
      buzzT -= dt; const j = julia.group.position;
      if (buzzT <= 0 && Math.hypot(j.x - pos[0], j.z - pos[1]) < 3.2 && E.game.input) { Sound.buzzBee(); buzzT = 1.6 + Math.random(); }
    });
    E.hot('goldbiene', g, {
      hy: 0.95, r: 0.6, sy: 1.6, reach: 2.2, minor: true, spSize: 0.34, fallbackDesc: [],
      act: async () => {
        if (taken) return; taken = true;
        const first = beeCount() === 0;
        E.setFlag('gbee_' + id); Sound.secret(); E.burst('stars', 28);
        const it = E.game.hot.goldbiene && E.game.hot.goldbiene.it; if (it) E.disableInteract(it);
        const j = julia.group.position, sx = bee.position.x, sy = bee.position.y, sz = bee.position.z;
        await E.tween(1.1, k => { const a = k * Math.PI * 4, r = 0.7 * (1 - k); bee.position.set(E.lerp(sx, j.x - pos[0], k) + Math.sin(a) * r, E.lerp(sy, 1.7, k) + Math.sin(k * Math.PI) * 0.8, E.lerp(sz, j.z - pos[1], k) + Math.cos(a) * r); bee.scale.setScalar(1 - k * 0.55); });
        g.visible = false;
        getFx(BEE_SVG, null); chip();
        if (first) await E.playScene('gbee_first');
        else E.toast(`Goldene Biene gefunden: ${beeCount()} von ${BEE_PLACES.length}`, 3000);
        if (beeCount() === BEE_PLACES.length && !E.flag('gbee_urkunde')) {
          E.setFlag('gbee_urkunde');
          await E.playScene('gbee_all');
          await E.showCertificate({ title: 'Bienenkönigin von Fronderath', text: 'Julia hat alle fünfzehn goldenen Bienen wiedergefunden. Der Imker ist beeindruckt und ein bisschen verliebt. Also noch mehr als sonst.' });
        }
      }
    });
  });
  /* =====================================================================
     5. Startbildschirm: Morgendämmerung, Schriftzug, "Tippe, um zu beginnen"
     ===================================================================== */
  E.extendPlace('title', (R) => {
    E.setSky('#1d2462', '#ffb37a');
    E.setMood({ base: 'abend', stars: 0.8, orbSize: 0.06, orbC: 0xffe2a0, orbGlow: 1.2, bloom: 0.85, vig: 0.46 });
    try {
      const T3 = E.THREE || window.THREE, flat = (c, o = 1) => new T3.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, fog: false, depthWrite: o >= 1 });
      const far = E.grp(R, 0, 0, 0);
      // drei Bergketten in Dunst, nach hinten heller
      [[-46, 0x3b3f8a, 6, 15], [-60, 0x6a5aa0, 8.5, 13], [-76, 0xb787a8, 11, 11]].forEach(([z, c, h, n], li) => { for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * (9 + li * 2.5) + ((i * 37 + li * 11) % 7) - 3, hh = h * (0.6 + ((i * 53 + li * 17) % 10) / 14); const m = new T3.Mesh(E.G.coneLo, flat(c)); m.position.set(x, hh / 2 - 15, z); m.scale.set(hh * 0.95, hh, hh * 0.6); far.add(m); if (li === 0 && i % 2 === 0) { const s2 = new T3.Mesh(E.G.coneLo, flat(0xe9e4f4)); s2.position.set(x, hh - 15 - hh * 0.13, z + 0.3); s2.scale.set(hh * 0.26, hh * 0.27, hh * 0.17); far.add(s2); } } });
      // fernes Zuhause auf dem Hügel: Schweifgiebel mit warmem Fensterlicht
      const hill = new T3.Mesh(E.G.sphereLo, flat(0x3a3a82)); hill.position.set(9, -15.5, -40); hill.scale.set(13, 6.5, 6); far.add(hill);
      const hh = E.grp(far, 9, -9.3, -39.5); hh.scale.setScalar(1.5);
      [[0, 0.9, 2.2, 1.8], [0, 2.05, 1.5, 0.5], [0, 2.5, 0.9, 0.45]].forEach(([x, y, w, h]) => { const b = new T3.Mesh(E.G.box, flat(0x23265c)); b.position.set(x, y, 0); b.scale.set(w, h, 0.4); hh.add(b); });
      const top = new T3.Mesh(E.G.sphereLo, flat(0x23265c)); top.position.set(0, 2.72, 0); top.scale.set(0.45, 0.3, 0.2); hh.add(top);
      [[-0.6, 1.2], [0, 1.2], [0.6, 1.2], [-0.6, 0.5], [0.6, 0.5]].forEach(([x, y]) => { const w = new T3.Mesh(E.G.box, flat(0xffd27a)); w.position.set(x, y, 0.22); w.scale.set(0.24, 0.32, 0.02); hh.add(w); });
      // Lichtstrahlen vom Horizont
      const rays = E.grp(far, -7, -12, -70);
      for (let i = 0; i < 9; i++) { const r = new T3.Mesh(E.G.plane, new T3.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.07 + (i % 3) * 0.02, depthWrite: false, fog: false, blending: T3.AdditiveBlending, side: T3.DoubleSide })); r.scale.set(3 + (i % 3) * 2, 80, 1); r.rotation.z = (i - 4) * 0.2; r.position.y = 0; rays.add(r); }
      E.onUpdate((dt, t) => { const cam = E.camera; if (cam) far.rotation.y = Math.atan2(cam.position.x, cam.position.z); rays.rotation.z = Math.sin(t * 0.12) * 0.05; rays.children.forEach((r, i) => { r.material.opacity = 0.06 + 0.04 * Math.sin(t * 0.5 + i); }); });
    } catch (e) { console.error('title fern', e); }
    try {
      [[-4.2, -0.4], [4.3, -1.2], [0.2, -4.4]].forEach(([x, z]) => { E.lantern(R, x, 1.25, z, 0xffc98a, 0.7); E.mk(E.G.cylLo, 0x5a4636, { x, y: 0.62, z, sx: 0.05, sy: 1.25, sz: 0.05 }, R); });
      E.snowmanAt(R, -3.6, -2.0, 0.5, 0.9);
      const dogs = [['balu', -2.6, 1.9, 0.7], ['bella', 2.3, 2.3, -0.5]];
      dogs.forEach(([k, x, z, ry]) => { const d = E.dogs && E.dogs[k]; if (!d) return; R.add(d.group); d.group.position.set(x, 0, z); d.group.rotation.y = ry; try { d.follow && d.follow(null); d.sit && d.sit(true); } catch (e) {} E.onUpdate((dt, t) => { try { d.update(dt, t); } catch (e) {} }); });
      let wt = 2; E.onUpdate((dt) => { wt -= dt; if (wt < 0) { wt = 4 + Math.random() * 3; const d = E.dogs && E.dogs[Math.random() < 0.5 ? 'balu' : 'bella']; try { d && d.wag && d.wag(); } catch (e) {} } });
      // Die Kater Theo und Chilli sitzen vorn im Schnee
      if (E.makeCat) {
        const theo = E.makeCat(false), chilli = E.makeCat(true);
        theo.g.position.set(-1.5, 0.08, 2.0); theo.g.rotation.set(-0.55, 0.3, 0); theo.g.scale.setScalar(1.3); R.add(theo.g);
        chilli.g.position.set(0.35, 0.1, 2.3); chilli.g.rotation.set(-0.35, 0.9, 0); chilli.g.scale.setScalar(1.3); R.add(chilli.g);
        E.onUpdate((dt, t) => { theo.tail.rotation.y = Math.sin(t * 1.3) * 0.35; chilli.tail.rotation.y = Math.sin(t * 2.1 + 1) * 0.5; theo.head.rotation.z = Math.sin(t * 0.6) * 0.08; chilli.head.rotation.y = Math.sin(t * 0.8) * 0.2; });
      }
      E.particles(R, 60, 9, { h: 9, size: 0.26, tex: E.sparkleTex, colors: [0xfff0b8, 0xffffff], speed: 0.25, drift: 0.5 });
    } catch (e) { console.error('title deko', e); }
  });

  const lcss = document.createElement('style'); lcss.id = 'feelLegendCss';
  lcss.textContent = `
    #tLogo.legend { font-family: "Cochin", "Palatino", "Palatino Linotype", "Baskerville", Georgia, serif; }
    #tLogo.legend .crest { width: clamp(64px, 18vw, 92px); margin-bottom: 2px; }
    #tLogo.legend .over { display: flex; white-space: nowrap; align-items: center; gap: 12px; color: #ffe9a8; font-weight: 700; font-size: clamp(15px, 4.6vw, 24px); letter-spacing: .34em; text-transform: uppercase; text-shadow: 0 2px 0 #1b1640, 0 0 14px rgba(20,10,60,.9); padding-left: .34em; }
    #tLogo.legend .over span { width: clamp(18px, 7vw, 44px); height: 2px; background: linear-gradient(90deg, transparent, #ffe9a8); }
    #tLogo.legend .over span:last-child { transform: scaleX(-1); }
    #tLogo.legend .big { position: relative; font-weight: 700; font-size: clamp(88px, 26.5vw, 160px); line-height: .92; letter-spacing: .02em; text-transform: uppercase; margin-top: 2px; }
    #tLogo.legend .big i { font-style: normal; display: block; }
    #tLogo.legend .big .bk { position: absolute; inset: 0; color: #1b1640; -webkit-text-stroke: 12px #1b1640; text-shadow: 0 8px 0 #0f0b2a, 0 16px 30px rgba(5,0,40,.7); }
    #tLogo.legend .big .ft { position: relative; background: linear-gradient(180deg, #fffbe0 6%, #ffe08a 34%, #d99a2b 52%, #fff0b0 58%, #e9b64a 78%, #8a5a14 100%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-stroke: 1.5px rgba(255,246,200,.75); }
    #tLogo.legend .big .ft::after { content: ''; position: absolute; inset: 0; background: linear-gradient(105deg, transparent 42%, rgba(255,255,255,.85) 50%, transparent 58%); background-size: 260% 100%; -webkit-background-clip: text; background-clip: text; mix-blend-mode: screen; animation: legShine 5.5s ease-in-out infinite; pointer-events: none; }
    @keyframes legShine { 0%, 55% { background-position: 130% 0; } 85%, 100% { background-position: -60% 0; } }
    #tLogo.legend .key { position: absolute; left: 50%; top: -34%; height: 190%; transform: translateX(-50%) rotate(180deg); z-index: -1; filter: drop-shadow(0 6px 10px rgba(5,0,40,.6)); opacity: .96; }
    #tLogo.legend .sub { margin-top: 8px; color: #fff3cf; font-style: italic; font-size: clamp(15px, 4.4vw, 22px); letter-spacing: .06em; text-shadow: 0 2px 0 #1b1640, 0 0 12px rgba(20,10,60,.9); }
    #tLogo.legend .rib { font-family: inherit; letter-spacing: .2em; background: linear-gradient(180deg, #a8323a, #6e1c2a); box-shadow: 0 4px 0 #3d0f1a, inset 0 0 0 1.5px rgba(255,220,150,.7); color: #ffe9a8; }
    #tPress span { font-family: "Cochin", "Palatino", Georgia, serif; letter-spacing: .14em; text-transform: uppercase; font-size: 15px; background: rgba(15,11,42,.55); box-shadow: inset 0 0 0 1.5px rgba(255,220,150,.6); color: #ffe9a8; }
  `;
  document.head.appendChild(lcss);
  const tcss = document.createElement('style'); tcss.id = 'feelTitleCss';
  tcss.textContent = `
    #title #tTitle, #title #tSub { display: none !important; }
    #title { padding-top: calc(var(--sat) + 5.5vh); }
    #tLogo { display: flex; flex-direction: column; align-items: center; animation: tLogoIn 1.1s cubic-bezier(.2,1.3,.4,1) both; }
    @keyframes tLogoIn { from { opacity: 0; transform: translateY(-24px) scale(.9); } to { opacity: 1; transform: none; } }
    #tLogo .crest { width: clamp(84px, 24vw, 120px); height: auto; margin-bottom: -8px; filter: drop-shadow(0 6px 14px rgba(20,10,60,.45)); animation: floaty 5s ease-in-out infinite; }
    #tLogo .word { position: relative; font-weight: 700; font-size: clamp(50px, 15.2vw, 96px); line-height: .98; letter-spacing: .5px; white-space: nowrap; }
    #tLogo .word i { font-style: normal; display: block; }
    #tLogo .word .bk { position: absolute; inset: 0; color: #5b2452; -webkit-text-stroke: 12px #5b2452; text-shadow: 0 7px 0 #3b1640, 0 14px 26px rgba(15,5,50,.55); }
    #tLogo .word .md { position: absolute; inset: 0; color: #fff; -webkit-text-stroke: 5px #fff; }
    #tLogo .word .ft { position: relative; background: linear-gradient(180deg, #fff6d8 8%, #ffd77a 46%, #f59bb9 54%, #e0648f 96%); -webkit-background-clip: text; background-clip: text; color: transparent; -webkit-text-fill-color: transparent; }
    #tLogo .rib { position: relative; margin-top: 14px; padding: 7px 26px 8px; background: linear-gradient(180deg, #f582ad, #d9507f); color: #fff; font-weight: 600; font-size: clamp(13px, 3.7vw, 17px); letter-spacing: 1.6px; text-transform: uppercase; text-shadow: 0 1px 0 rgba(120,30,70,.5);
      clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 50%, 100% 100%, 0 100%, 12px 50%); filter: drop-shadow(0 5px 8px rgba(20,10,60,.4)); }
    #tPress { position: fixed; inset: 0; z-index: 26; pointer-events: auto; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding-bottom: calc(var(--sab) + 13vh); }
    #tPress span { background: rgba(59,22,64,.62); padding: 10px 24px; border-radius: 999px; box-shadow: inset 0 0 0 2px rgba(255,255,255,.35); color: #fff; font-weight: 600; font-size: clamp(18px, 5.2vw, 24px); letter-spacing: .6px; text-shadow: 0 2px 0 rgba(60,20,80,.55), 0 0 18px rgba(255,220,160,.8); animation: tBlink 1.7s ease-in-out infinite; }
    @keyframes tBlink { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.97); } }
    #title.gate .btns { display: none; }
    #title .btns { animation: tBtnsIn .5s cubic-bezier(.2,1.2,.4,1) both; }
    @keyframes tBtnsIn { from { opacity: 0; transform: translateY(26px); } to { opacity: 1; transform: none; } }
    #tCredit { margin-top: 4px; color: #5b2452; font-size: 13px; font-weight: 600; max-width: 300px; line-height: 1.3; text-shadow: 0 1px 0 rgba(255,255,255,.8); }
    #tMenu .softbtn { background: rgba(255,255,255,.93); }`;
  document.head.appendChild(tcss);
  const CREST = '<svg class="crest" viewBox="0 0 120 96"><g fill="none" stroke-linecap="round"><path d="M22 66 C8 54 8 36 20 26 M22 66 C10 62 2 50 6 38" stroke="#bfe6c9" stroke-width="5"/><path d="M98 66 C112 54 112 36 100 26 M98 66 C110 62 118 50 114 38" stroke="#bfe6c9" stroke-width="5"/></g><path d="M60 86 C22 62 20 30 40 24 C50 21 57 27 60 34 C63 27 70 21 80 24 C100 30 98 62 60 86Z" fill="#5b2452"/><path d="M60 78 C30 58 28 34 42 30 C50 28 56 33 60 41 C64 33 70 28 78 30 C92 34 90 58 60 78Z" fill="#f06d9c"/><path d="M47 35 C41 36 38 42 39 48" stroke="#ffc4d9" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="60" cy="52" r="6" fill="#5b2452"/><path d="M57 54 h6 l2 13 h-10z" fill="#5b2452"/><path d="M60 2 l3.4 7.6 8.2 .9 -6.1 5.6 1.7 8.1 -7.2-4.1 -7.2 4.1 1.7-8.1 -6.1-5.6 8.2-.9z" fill="#ffd77a" stroke="#5b2452" stroke-width="2.5" stroke-linejoin="round"/></svg>';
  let gateDone = false;
  (E.EXT.onTitle = E.EXT.onTitle || []).push(() => {
    const title = $('title'), headEl = title && title.querySelector('.head'); if (!headEl) return;
    const name = E.T('title', 'Julias Jahr');
    let logo = $('tLogo'); if (!logo) { logo = document.createElement('div'); logo.id = 'tLogo'; headEl.appendChild(logo); }
    const w = E.esc(name);
    const KEY = '<svg class="key" viewBox="0 0 60 300" aria-hidden="true"><defs><linearGradient id="kg" x1="0" x2="1"><stop offset="0" stop-color="#8a6a1e"/><stop offset=".45" stop-color="#ffe9a0"/><stop offset="1" stop-color="#b8892c"/></linearGradient></defs><path d="M30 4 C12 -6 -4 14 8 30 L30 54 L52 30 C64 14 48 -6 30 4Z M30 20 a7 7 0 1 0 .01 0Z" fill="url(#kg)" stroke="#3a2a10" stroke-width="3" fill-rule="evenodd"/><rect x="25" y="52" width="10" height="210" rx="4" fill="url(#kg)" stroke="#3a2a10" stroke-width="3"/><path d="M35 214 h16 v12 h-9 v8 h9 v12 h-16Z" fill="url(#kg)" stroke="#3a2a10" stroke-width="3"/><path d="M30 262 l9 14 -9 20 -9 -20Z" fill="url(#kg)" stroke="#3a2a10" stroke-width="3"/></svg>';
    logo.className = 'legend';
    logo.innerHTML = `${CREST}<div class="over"><span></span>Die Legende von<span></span></div><div class="big">${KEY}<i class="bk" aria-hidden="true">Julia</i><i class="ft">Julia</i></div><div class="sub">Ein Jahr &middot; Ein Herz &middot; Ein Abenteuer</div><div class="rib">Ein Weihnachtsabenteuer</div>`;
    const btns = title.querySelector('.btns');
    if (btns && !$('tCredit')) { const c = document.createElement('div'); c.id = 'tCredit'; c.textContent = 'Für Julia. Gebaut von Jannis mit ganz viel Liebe und ein bisschen zu wenig Schlaf.'; btns.appendChild(c); }
    else if (btns && $('tCredit')) btns.appendChild($('tCredit'));
    const old = $('tPress'); if (old) old.remove();
    if (gateDone) { title.classList.remove('gate'); return; }
    title.classList.add('gate');
    const g = document.createElement('div'); g.id = 'tPress'; g.innerHTML = '<span>Tippe, um zu beginnen</span>';
    document.body.appendChild(g);
    const open = () => { if (gateDone) return; gateDone = true; try { Sound.init(); Sound.pick(); } catch (e) {} g.remove(); title.classList.remove('gate'); };
    g.addEventListener('pointerup', open); g.addEventListener('click', open);
    // verschwindet der Startbildschirm auf anderem Weg (Test, Direktstart), räumt sich die Fläche selbst weg
    const iv = setInterval(() => { if (!g.parentNode) { clearInterval(iv); return; } if (title.classList.contains('hidden') || E.game.mode !== 'title') { g.remove(); title.classList.remove('gate'); gateDone = true; clearInterval(iv); } }, 300);
  });

  E.EXT.debug['bienen'] = async () => { E.state.flags.auto_frei = true; BEE_PLACES.slice(1).forEach(p => { E.state.flags['gbee_' + p] = true; }); await E.goPlace('wohnzimmer'); };
}
