/* x_outtakes.js: Pannenfilme. Jede Szene ist eine reine Funktion der Filmzeit t, deshalb lassen sich
   Zeitlupe, Wiederholung und Standbilder ohne Zusatzaufwand abspielen. */
export default function install(E) {
  const { THREE, G, mk, grp, camera } = E;
  const PI = Math.PI, $ = id => document.getElementById(id);
  const clamp01 = x => x < 0 ? 0 : x > 1 ? 1 : x;
  const mix = (a, b, k) => a + (b - a) * k;
  const rampL = (t, a, b) => clamp01((t - a) / (b - a));
  const ramp = (t, a, b) => { const k = rampL(t, a, b); return k * k * (3 - 2 * k); };
  const within = (t, a, b) => t >= a && t < b;
  const wob = (t, t0, f, d) => t < t0 ? 0 : Math.sin((t - t0) * f) * Math.exp(-(t - t0) * d);   // ausklingendes Wackeln
  const hash = n => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const arc = (t, a, b, h) => within(t, a, b) ? Math.sin(rampL(t, a, b) * PI) * h : 0;

  /** Stückweise Bahn [[t, x, z], …]: Ort, Blickrichtung und ob gerade gelaufen wird */
  function path(t, pts, ry) {
    let i = 0; while (i < pts.length - 2 && t >= pts[i + 1][0]) i++;
    const a = pts[i], b = pts[i + 1] || a, k = b === a ? 0 : rampL(t, a[0], b[0]);
    const dx = b[1] - a[1], dz = b[2] - a[2], go = k > 0 && k < 1 && Math.hypot(dx, dz) > 0.05;
    let dir = Math.atan2(dx, dz);
    if (!go && ry !== undefined) dir = ry;
    return { x: mix(a[1], b[1], k), z: mix(a[2], b[2], k), ry: dir, walk: go };
  }
  /** Wurf mit Aufprallen, geschlossen berechnet */
  function toss(t, t0, p, v, o = {}) {
    const g = o.g || 9.5, floor = o.floor || 0, rest = o.rest === undefined ? 0.5 : o.rest, max = o.n === undefined ? 5 : o.n;
    let s = Math.max(0, t - t0), x = p[0], y = p[1], z = p[2], [vx, vy, vz] = v, n = 0;
    for (;;) {
      const th = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * g * Math.max(0, y - floor)))) / g;
      if (s <= th) return { x: x + vx * s, y: y + vy * s - g * s * s / 2, z: z + vz * s, n, rest: false };
      x += vx * th; z += vz * th; s -= th; vy = (g * th - vy) * rest; y = floor; vx *= 0.7; vz *= 0.7; n++;
      if (n > max || vy < 0.4) return { x, y, z, n, rest: true };
    }
  }

  /* ---------- Ton ---------- */
  const Snd = E.Sound; let nBuf = null, slowSnd = false;
  const ton = (f, d, type, v, delay = 0, slide = 0) => { try { const k = slowSnd ? 0.5 : 1; Snd.tone(f * k, d / k, type, v, delay / k, slide); } catch (e) {} };
  function noise(f, f2, dur, vol, delay = 0, type = 'bandpass', q = 0.8) {
    try {
      const c = Snd.ctx; if (!c || Snd.muted || !Snd.master) return;
      if (!nBuf) { nBuf = c.createBuffer(1, c.sampleRate, c.sampleRate); const d = nBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      const k = slowSnd ? 0.45 : 1; dur /= k; f *= k; f2 *= k;
      const t = c.currentTime + delay / k, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
      s.buffer = nBuf; s.loop = true; fl.type = type; fl.Q.value = q;
      fl.frequency.setValueAtTime(f, t); fl.frequency.exponentialRampToValueAtTime(Math.max(30, f2), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(fl); fl.connect(g); g.connect(Snd.master); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
    } catch (e) {}
  }
  const sfx = {
    squeak: () => { ton(1250, 0.09, 'triangle', 0.16, 0, 1.7); ton(1900, 0.1, 'triangle', 0.13, 0.1, 0.6); },
    crash: () => { noise(2600, 300, 0.7, 0.55, 0, 'lowpass'); noise(5200, 2400, 0.4, 0.16, 0.03, 'highpass'); ton(90, 0.35, 'sine', 0.5, 0, 0.5); },
    thud: () => { ton(120, 0.22, 'sine', 0.55, 0, 0.45); noise(420, 120, 0.18, 0.3, 0, 'lowpass'); },
    boing: () => { ton(170, 0.4, 'triangle', 0.26, 0, 2.6); ton(420, 0.3, 'triangle', 0.13, 0.28, 0.6); },
    pop: () => { ton(520, 0.07, 'sine', 0.3, 0, 2.2); },
    plop: () => { ton(700, 0.1, 'sine', 0.3, 0, 0.35); },
    splat: () => { noise(900, 160, 0.32, 0.5, 0, 'lowpass'); ton(210, 0.16, 'sine', 0.3, 0, 0.4); },
    chomp: () => { noise(1900, 700, 0.07, 0.42); noise(1500, 500, 0.08, 0.34, 0.1); },
    whoosh: () => noise(300, 2400, 0.45, 0.2),
    fall: () => ton(1500, 1.0, 'sine', 0.12, 0, 0.22),
    rise: () => ton(320, 0.8, 'sine', 0.13, 0, 4.5),
    creak: () => { ton(140, 0.6, 'sawtooth', 0.045, 0, 1.6); ton(180, 0.5, 'sawtooth', 0.04, 0.45, 0.7); },
    scratch: () => { noise(700, 4200, 0.12, 0.34, 0, 'bandpass', 3); noise(3800, 500, 0.2, 0.34, 0.1, 'bandpass', 3); },
    clack: () => { noise(3000, 1500, 0.05, 0.6); ton(900, 0.04, 'square', 0.12); },
    zap: () => { ton(90, 0.5, 'sawtooth', 0.2, 0, 1.4); noise(4200, 1800, 0.45, 0.32, 0, 'highpass'); },
    spark: () => { noise(5200, 3000, 0.07, 0.24, 0, 'highpass'); ton(110, 0.09, 'sawtooth', 0.1); },
    rain: () => noise(3400, 2600, 0.9, 0.12, 0, 'highpass'),
    hick: () => { ton(420, 0.09, 'triangle', 0.3, 0, 2.4); },
    paper: () => { noise(3600, 2200, 0.5, 0.16, 0, 'highpass'); noise(1800, 900, 0.5, 0.12); },
    knock: () => [0, 0.22, 0.44].forEach(d => { ton(170, 0.08, 'sine', 0.42, d, 0.6); noise(700, 300, 0.05, 0.2, d); }),
    drum: () => { ton(200, 0.1, 'sine', 0.4, 0, 0.5); ton(150, 0.12, 'sine', 0.45, 0.16, 0.5); noise(6500, 5000, 0.5, 0.2, 0.34, 'highpass'); },
    burp: () => { ton(120, 0.42, 'sawtooth', 0.16, 0, 0.62); ton(95, 0.42, 'square', 0.07, 0.02, 0.7); },
    ding: () => { ton(1568, 0.7, 'sine', 0.16); ton(2349, 0.6, 'sine', 0.07, 0.02); },
    klonk: () => { ton(620, 0.35, 'triangle', 0.3, 0, 0.92); ton(930, 0.5, 'sine', 0.16, 0, 0.98); },
    fiep: (d = 1) => { ton(1480, d, 'square', 0.05, 0, 1.12); ton(1511, d, 'triangle', 0.17, 0, 1.2); ton(2960, d * 0.8, 'sine', 0.05, 0.05, 0.9); },
    rumble: () => { noise(160, 60, 1.2, 0.6, 0, 'lowpass'); ton(48, 1.1, 'sine', 0.4, 0, 0.8); }
  };

  /* ---------- Bühne: Figuren, Hunde, Requisiten ---------- */
  let S = null;
  const used = new Set();
  function resetChibi(c) {
    c.inner.position.set(0, 0, 0); c.inner.rotation.set(0, 0, 0); c.inner.scale.setScalar(c.o.scale || 1);
    c.group.position.y = 0; c.group.visible = true; c.eyes.forEach(e => { e.scale.x = 1; });
    c.hairGroup.visible = true; c.moving = false; c.lookAtPos = null; c.lookManual = false;
  }
  function cast(R, ...cs) { cs.forEach(c => { E.placeChar(c, R, 0, 0, 0); c.lookManual = true; c.setSuit(false); used.add(c); }); }
  /** Pose setzen (nach Chibi.update): o = {x,z,y,ry,walk,lean,roll,squash,a0,a1,l0,l1,head,eyes,wide} */
  function act(c, o) {
    c.group.position.set(o.x || 0, 0, o.z || 0); c.yaw = c.group.rotation.y = o.ry || 0; c.moving = !!o.walk; c.lookAtPos = null;
    const s = c.o.scale || 1, q = o.squash || 0;
    c.inner.position.set(o.ox || 0, o.y || 0, o.oz || 0); c.inner.rotation.set(o.lean || 0, o.twist || 0, o.roll || 0); c.inner.scale.set(s * (1 + q * 0.5), s * (1 - q), s * (1 + q * 0.5));
    if (o.a0) { c.arms[0].rotation.x = o.a0[0]; c.arms[0].rotation.z = o.a0[1]; }
    if (o.a1) { c.arms[1].rotation.x = o.a1[0]; c.arms[1].rotation.z = o.a1[1]; }
    if (o.l0 !== undefined) c.legs[0].rotation.x = o.l0; if (o.l1 !== undefined) c.legs[1].rotation.x = o.l1;
    if (o.head) { c.head.rotation.x += o.head[0]; c.head.rotation.y += o.head[1] || 0; c.head.rotation.z += o.head[2] || 0; }
    const w = o.wide || 0; c.eyes.forEach(e => { e.scale.x = 1 + w * 0.4; e.scale.y = o.eyes !== undefined ? o.eyes : e.scale.y * (1 + w * 0.55); });
    if (S && S.talk === c) { const k = Math.sin(S.clock * 21) * 0.5 + 0.5; c.head.rotation.x -= k * 0.07; c.head.position.y = 1.25 + k * 0.025; } else c.head.position.y = 1.25;
    c.blob.visible = (o.y || 0) < 0.25 && !o.noblob;
  }
  function dog(R, kind) {
    const d = E.makeDog({ kind }); R.add(d.group); const b = d.group.children[0], [torso, l0, l1, l2, l3, head] = b.children;
    return { d, b, head, torso, legs: [l0, l1, l2, l3], group: d.group };
  }
  /** Hund: {x,z,y,ry,walk,run,sit,lie,pitch,roll,nod,turn,tilt} */
  function actDog(D, o, t, dt) {
    D.d.sit(!!o.sit); if (o.lie) D.d.lie(true);
    D.d.update(dt, t);
    D.group.position.set(o.x || 0, o.y || 0, o.z || 0); D.group.rotation.set(0, o.ry || 0, 0);
    D.b.rotation.set(o.pitch || 0, 0, o.roll || 0);
    if (o.walk || o.run) { const f = o.run ? 21 : 12, a = o.run ? 1.0 : 0.6; D.legs.forEach((l, i) => { l.rotation.x = Math.sin(t * f + (o.run ? (i < 2 ? 0 : 2.4) : (i === 0 || i === 3 ? 0 : PI))) * a; }); D.b.position.y += Math.abs(Math.sin(t * f * 0.5)) * (o.run ? 0.16 : 0.05); }
    D.head.rotation.x += o.nod || 0; D.head.rotation.y = o.turn || 0; D.head.rotation.z += o.tilt || 0;
  }
  /** Gegenstand der Kulisse suchen (nächstes Objekt an x/z mit passender Höhe) */
  function find(R, x, z, minH = 0.4, maxH = 99, ymin = -9) {
    const bx = new THREE.Box3(), c = new THREE.Vector3(), s = new THREE.Vector3(); let best = null, bd = 1.0;
    R.updateMatrixWorld(true);
    R.children.forEach(o => { if (!o.isGroup || !o.children.length) return; bx.setFromObject(o); bx.getCenter(c); bx.getSize(s); if (s.y < minH || s.y > maxH || c.y < ymin || s.x > 7) return; const d = Math.hypot(c.x - x, c.z - z); if (d < bd) { bd = d; best = o; } });
    return best;
  }
  const hide = (R, ...pts) => pts.forEach(p => { const o = find(R, ...p); if (o) o.visible = false; });
  /** Objekt um einen Fußpunkt kippbar machen */
  function pivot(R, obj, x, y, z) { const p = grp(R, x, y, z); if (obj) p.attach(obj); return p; }
  const _ax = new THREE.Vector3();
  const tip = (p, dx, dz, a) => { const l = Math.hypot(dx, dz) || 1; p.quaternion.setFromAxisAngle(_ax.set(dz / l, 0, -dx / l), a); };
  /** Viele gleiche Kleinteile: fn(i, t) liefert {x,y,z,rx,ry,rz,s} oder null */
  function swarm(R, n, geo, mat, fn) {
    const m = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(); m.frustumCulled = false; m.castShadow = true; R.add(m);
    S.swarms.push(t => { let any = false; for (let i = 0; i < n; i++) { const p = fn(i, t); if (p) { any = true; o.position.set(p.x, p.y, p.z); o.rotation.set(p.rx || 0, p.ry || 0, p.rz || 0); o.scale.setScalar(p.s === undefined ? 1 : p.s); } else o.scale.setScalar(0.0001); o.updateMatrix(); m.setMatrixAt(i, o.matrix); } m.visible = any; m.instanceMatrix.needsUpdate = true; });
    return m;
  }
  /** Zeichen über einer Figur: !, ?, ♪ … */
  function sign(R, text, color = '#fff', size = 0.9) {
    const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
    let f = 92; g.font = `700 ${f}px Fredoka, sans-serif`; while (g.measureText(text).width > 236 && f > 20) { f -= 4; g.font = `700 ${f}px Fredoka, sans-serif`; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = 16; g.strokeStyle = '#2b2440'; g.strokeText(text, 128, 66); g.fillStyle = color; g.fillText(text, 128, 66);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false })); s.renderOrder = 50; s.visible = false; R.add(s);
    return (t, a, b, x, y, z) => { s.visible = within(t, a, b); if (!s.visible) return; const k = Math.min(1, (t - a) * 7), e = 1 + Math.sin(k * PI) * 0.35; s.position.set(x, y + (1 - k) * -0.2, z); s.scale.set(size * 2 * k * e, size * k * e, 1); };
  }
  const puff = (x, y, z, s = 0.6, n = 8) => { try { E.gfx.puff && E.gfx.puff(x, y, z, s, n); } catch (e) {} };

  /** Kamera: sieht auf Punkt l mit Bildbreite w (Einheiten), yaw/pitch; Werte mit 2 am Ende sind das Ziel der Fahrt */
  function shoot(sh, t, a, b, clock) {
    const k = sh.lin ? rampL(t, a, sh.until || b) : ramp(t, a, sh.until || b), asp = innerWidth / innerHeight, fov = sh.fov || 48;
    const L = typeof sh.l === 'function' ? sh.l(t) : sh.l, L2 = sh.l2 || L, w = mix(sh.w, sh.w2 === undefined ? sh.w : sh.w2, k);
    const yaw = mix(sh.yaw || 0, sh.yaw2 === undefined ? (sh.yaw || 0) : sh.yaw2, k), pit = mix(sh.pitch === undefined ? 0.28 : sh.pitch, sh.pitch2 === undefined ? (sh.pitch === undefined ? 0.28 : sh.pitch) : sh.pitch2, k);
    const tan = Math.tan(fov * PI / 360), d = Math.max(w / (2 * tan * asp), w * 0.72 / (2 * tan));
    const x = mix(L[0], L2[0], k), y = mix(L[1], L2[1], k), z = mix(L[2], L2[2], k);
    if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
    const h = 0.012 * w;   // Handkamera
    camera.position.set(x + Math.sin(yaw) * Math.cos(pit) * d + Math.sin(clock * 1.3) * h, y + Math.sin(pit) * d + Math.sin(clock * 1.7 + 1) * h, z + Math.cos(yaw) * Math.cos(pit) * d);
    let s = 0; (S.film.shakes || []).forEach(([st, amp]) => { if (t >= st && t < st + 0.7) s += amp * Math.exp(-(t - st) * 5); });
    camera.up.set(Math.sin(clock * 0.8) * 0.012 + (sh.roll || 0) + Math.sin(clock * 47) * s * 0.12, 1, 0).normalize();
    camera.lookAt(x + Math.sin(clock * 61) * s, y + Math.cos(clock * 53) * s, z);
  }

  E.stage = { PI, clamp01, mix, rampL, ramp, within, wob, hash, arc, path, toss, sfx, noise, ton, act, actDog, dog, cast, find, hide, pivot, tip, swarm, sign, puff, get S() { return S; } };

  /* ---------- Regiestuhl: Kater Theo führt Regie ---------- */
  const DY = 60;
  function buildRegie(R) {
    const g = grp(R, 0, DY, 0); g.visible = false;
    mk(new THREE.CylinderGeometry(4.6, 4.6, 0.1, 40), 0x7a2f4a, { y: -0.05, nocast: true, recv: true }, g);
    for (let i = 0; i < 17; i++) { const a = PI + (i - 8) * 0.17; mk(G.cyl, i % 2 ? 0x8c2f4f : 0xa23a5c, { x: Math.sin(a) * 4.3, y: 3.2, z: Math.cos(a) * 4.3, sx: 0.46, sy: 8, sz: 0.3, nocast: true }, g); }
    const ch = grp(g, 0, 0, 0);
    [[-1, 1], [1, 1]].forEach(([k]) => { mk(G.cylLo, 0xb98352, { x: k * 0.62, y: 0.62, sx: 0.05, sy: 1.5, sz: 0.05, rx: 0.62 }, ch); mk(G.cylLo, 0xb98352, { x: k * 0.62, y: 0.62, sx: 0.05, sy: 1.5, sz: 0.05, rx: -0.62 }, ch); mk(G.rboxS, 0xb98352, { x: k * 0.62, y: 1.62, sx: 0.12, sy: 0.07, sz: 1.0 }, ch); mk(G.cylLo, 0xb98352, { x: k * 0.62, y: 1.7, z: -0.45, sx: 0.045, sy: 1.5, sz: 0.045 }, ch); });
    mk(G.rboxS, 0x2f3650, { y: 1.18, sx: 1.24, sy: 0.08, sz: 0.95 }, ch); mk(G.rboxS, 0x2f3650, { y: 2.15, z: -0.46, sx: 1.34, sy: 0.55, sz: 0.06 }, ch);
    const theo = E.makeCat(false); theo.g.scale.setScalar(1.9); theo.g.position.set(0, 1.2, -0.02); g.add(theo.g);
    const beret = grp(theo.head, -0.03, 0.15, 0); beret.rotation.z = 0.22; mk(G.sphere, 0xc0304a, { sx: 0.17, sy: 0.055, sz: 0.17 }, beret); mk(G.sphereLo, 0xc0304a, { y: 0.06, s: 0.022 }, beret);
    const meg = grp(g, 0.98, 1.95, 0.5); mk(new THREE.CylinderGeometry(0.08, 0.26, 0.55, 20, 1, true), E.M(0xf4c04f, { side: THREE.DoubleSide }), { rx: PI / 2 }, meg); mk(G.cylLo, 0x2f3650, { y: -0.2, z: -0.1, sx: 0.04, sy: 0.22, sz: 0.04 }, meg); meg.rotation.y = 0.25;
    const chilli = E.makeCat(true); chilli.g.scale.setScalar(1.35); chilli.g.position.set(-0.98, 0.5, 0.15); chilli.g.rotation.y = 0.3; mk(G.rboxS, 0xa8703f, { x: -0.98, y: 0.25, z: 0.15, sx: 0.75, sy: 0.5, sz: 0.9 }, g); g.add(chilli.g);
    const paw = grp(theo.head); [-1, 1].forEach(k => mk(G.sphere, 0xf6c48a, { x: k * 0.075, sx: 0.06, sy: 0.085, sz: 0.05, rz: k * 0.35, nocast: true }, paw)); paw.visible = false;
    const props = {};
    props.stroh = grp(g); for (let i = 0; i < 34; i++) mk(G.box, 0xe8c25a, { x: (hash(i) - 0.5) * 1.3, y: 1.28 + hash(i + 50) * 0.5, z: (hash(i + 90) - 0.5) * 0.9, sx: 0.02, sy: 0.02, sz: 0.42, ry: hash(i + 7) * 6, rx: hash(i + 9) - 0.5, nocast: true }, props.stroh);
    props.blatt = mk(G.box, 0xffffff, { x: 0.02, y: 2.12, z: 0.62, sx: 0.5, sy: 0.012, sz: 0.68, rx: 0.3, rz: 0.12 }, g);
    props.sahne = grp(theo.head); [[0, -0.03, 0.17, 0.075], [0.08, 0.02, 0.15, 0.05], [-0.09, -0.06, 0.13, 0.055]].forEach(([x, y, z, s]) => mk(G.sphere, 0xfff6ec, { x, y, z, s, nocast: true }, props.sahne));
    props.schild = grp(g, 0, 1.52, 0.32); mk(G.rboxS, 0xfff6e4, { sx: 1.0, sy: 0.6, sz: 0.04 }, props.schild);
    const tx = E.canvasTex(256, 150, (c, w, h) => { c.fillStyle = '#fff6e4'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a3b47'; c.textAlign = 'center'; c.font = '700 40px Fredoka, sans-serif'; c.fillText('Bin beim', w / 2, 62); c.fillText('Napf.', w / 2, 108); });
    mk(G.plane, new THREE.MeshBasicMaterial({ map: tx }), { z: 0.025, sx: 0.94, sy: 0.54, nocast: true }, props.schild);
    const drops = []; for (let i = 0; i < 14; i++) drops.push(mk(G.sphereLo, 0x9ad0ee, { s: 0.035, nocast: true }, g));
    const flake = []; for (let i = 0; i < 16; i++) flake.push(mk(G.sphereLo, 0xffffff, { sx: 0.09, sy: 0.02, sz: 0.045, nocast: true }, g));
    return (gag, t) => {
      g.visible = gag !== null; if (gag === null) return;
      Object.values(props).forEach(p => { p.visible = false; }); drops.concat(flake).forEach(d => { d.visible = false; }); paw.visible = false;
      theo.g.visible = true; theo.g.rotation.set(0, 0, 0); theo.g.position.set(0, 1.2, -0.02); beret.visible = true;
      theo.head.rotation.set(Math.sin(t * 1.2) * 0.05, Math.sin(t * 0.9) * 0.1, 0); theo.tail.rotation.y = Math.sin(t * 3) * 0.5; chilli.tail.rotation.y = Math.sin(t * 2.2) * 0.4; chilli.head.rotation.y = Math.sin(t * 0.8) * 0.4;
      theo.eyes.forEach(e => { e.scale.y = 0.028; });
      if (gag === 'nick') theo.head.rotation.x = Math.sin(rampL(t, 0.8, 1.6) * PI * 4) * 0.22;
      if (gag === 'pfote') { const k = ramp(t, 0.6, 1.1); paw.visible = true; paw.position.set(0, mix(-0.3, 0.01, k), 0.17); theo.head.rotation.x = 0.16 * k; theo.head.rotation.y = Math.sin(t * 5) * 0.12 * k; }
      if (gag === 'stroh') { props.stroh.visible = true; const y = (1 - rampL(t, 0.5, 0.9)) * 4; props.stroh.position.y = y; const h = rampL(t, 0.9, 1.0); theo.g.scale.set(1.9 * (1 + arc(t, 0.88, 1.15, 0.2)), 1.9 * (1 - arc(t, 0.88, 1.15, 0.3)), 1.9); theo.head.rotation.z = Math.sin(t * 26) * 0.12 * h * (1 - rampL(t, 1.5, 1.9)); } else theo.g.scale.setScalar(1.9);
      if (gag === 'papier') { props.blatt.visible = true; const k = rampL(t, 0.3, 1.4); props.blatt.position.set(Math.sin(k * 9) * 0.5 * (1 - k) + 0.02, mix(4.4, 2.12, k), 0.62); }
      if (gag === 'nass') { drops.forEach((d, i) => { const p = (t * 1.6 + hash(i)) % 1; d.visible = true; d.position.set((hash(i + 3) - 0.5) * 1.1, 2.1 - p * 1.9, 0.2 + hash(i + 8) * 0.7); }); theo.eyes.forEach(e => { e.scale.y = 0.008; }); const sh = within(t, 1.3, 2.1) ? Math.sin(t * 60) * 0.18 : 0; theo.g.rotation.z = sh * 0.5; theo.head.rotation.z = -sh; }
      if (gag === 'sahne') { props.sahne.visible = true; theo.head.rotation.z = Math.sin(t * 6) * 0.16; theo.head.rotation.x = 0.12; }
      if (gag === 'weg') { theo.g.visible = false; props.schild.visible = true; }
      if (gag === 'stern') { theo.eyes.forEach(e => { e.scale.y = 0.04; }); theo.head.rotation.x = -0.35 * ramp(t, 0.5, 1); }
      if (gag === 'federn' || gag === 'weg') flake.forEach((d, i) => { const p = (t * 0.22 + hash(i)) % 1; d.visible = gag === 'weg'; d.position.set((hash(i + 3) - 0.5) * 2.6 + Math.sin(t * 2 + i) * 0.2, 3.6 - p * 3.6, 0.4 + (hash(i + 8) - 0.5) * 1.6); d.rotation.set(Math.sin(t * 2 + i), i, Math.cos(t * 2 + i) * 0.6); });
    };
  }

  /* ---------- Oberfläche ---------- */
  if (!$('ofCss')) {
    const st = document.createElement('style'); st.id = 'ofCss';
    st.textContent = `
      #otUi .frame { position: absolute; left: 12px; right: 12px; top: calc(7vh + 10px); bottom: calc(7vh + 10px); }
      #otUi .frame i { position: absolute; width: 20px; height: 20px; border: 2px solid rgba(255,255,255,.75); }
      #otUi .frame i:nth-child(1) { left: 0; top: 0; border-right: 0; border-bottom: 0; } #otUi .frame i:nth-child(2) { right: 0; top: 0; border-left: 0; border-bottom: 0; }
      #otUi .frame i:nth-child(3) { left: 0; bottom: 0; border-right: 0; border-top: 0; } #otUi .frame i:nth-child(4) { right: 0; bottom: 0; border-left: 0; border-top: 0; }
      #otUi .rec { left: 24px; top: calc(7vh + 22px); }
      #otUi .tc { position: absolute; left: 24px; top: calc(7vh + 42px); color: #fff; font: 600 13px ui-monospace, Menlo, monospace; text-shadow: 0 1px 4px rgba(0,0,0,.7); }
      #otUi .slow { position: absolute; right: 24px; bottom: calc(7vh + 22px); color: #ffe08a; font-weight: 700; font-size: 17px; letter-spacing: 1px; text-shadow: 0 1px 5px rgba(0,0,0,.75); display: none; }
      #otUi.replay .slow { display: block; } #otUi.replay .rec, #otUi.replay .tc { visibility: hidden; }
      #otUi .cap { position: absolute; left: 50%; bottom: calc(7vh + 54px); transform: translateX(-50%); width: max-content; max-width: min(84vw, 480px); text-align: center; color: #fff; font-size: 19px; line-height: 1.28; font-weight: 600; padding: 9px 15px 10px; border-radius: 14px; background: rgba(36,29,51,.82); opacity: 0; transition: opacity .12s; }
      #otUi .cap.on { opacity: 1; } #otUi .cap b { display: block; font-size: 14px; margin-bottom: 1px; }
      #otUi .cap.narr { font-weight: 500; font-style: italic; }
      #otUi .bt { position: absolute; top: calc(7vh + 16px); right: 20px; display: flex; gap: 8px; pointer-events: auto; }
      #otUi .bt button { min-height: 44px; border: 0; border-radius: 999px; background: rgba(255,255,255,.86); color: #4a3b47; font: 600 15px Fredoka, system-ui, sans-serif; padding: 0 16px; }
      #otUi .veil { position: absolute; inset: 0; background: #0e0b1c; opacity: 0; }
      #otUi .flash { position: absolute; inset: 0; background: #fff; opacity: 0; }
      #otUi .card { position: absolute; inset: 0; aspect-ratio: auto; perspective: none; cursor: default; width: auto; height: auto; max-width: none; max-height: none; margin: 0; border: 0; border-radius: 0; box-shadow: none; box-sizing: border-box; animation: none; display: none; align-items: center; justify-content: center; background: #241d33; color: #fff3d6; font: 700 30px/1.25 Fredoka, system-ui, sans-serif; text-align: center; padding: 30px; white-space: pre-line; }
      #otUi .card.on { display: flex; }
      #otUi .stamp { position: absolute; left: 50%; top: 42%; color: #ff5168; border: 6px solid #ff5168; border-radius: 14px; padding: 6px 22px; font-weight: 700; font-size: 44px; background: rgba(255,246,236,.94); transform: translate(-50%, -50%) rotate(-9deg) scale(2.4); opacity: 0; transition: transform .16s cubic-bezier(.3,1.5,.6,1), opacity .08s; }
      #otUi .stamp.on { transform: translate(-50%, -50%) rotate(-9deg) scale(1); opacity: 1; }
      @media (max-height: 520px) { #otUi .cap { font-size: 16px; bottom: calc(7vh + 14px); max-width: 60vw; } }`;
    document.head.appendChild(st);
  }

  /* ---------- Filmlauf ---------- */
  const FILMS = E.FILMS = E.FILMS || {};
  const sleep = E.sleep, music = (fn, ...a) => { try { window.MUSIC && window.MUSIC[fn] && window.MUSIC[fn](...a); } catch (e) {} };
  const whoCol = n => (E.SPEAKERS[n] && E.SPEAKERS[n].color) || { 'Wölkchen': '#a9a4dc', Nachbar: '#e0b070' }[n] || '#ffd98a';
  const light = c => { const k = new THREE.Color(c); k.lerp(new THREE.Color(0xffffff), 0.45); return '#' + k.getHexString(); };
  function readLine(s) { const m = /^([A-ZÄÖÜ][A-Za-zäöüß ]{1,13}):\s*([\s\S]+)$/.exec(s); return m ? { who: m[1], text: m[2] } : { who: null, text: s }; }
  const lineDur = s => 1.0 + s.length * 0.052;

  /** Film im geladenen Ort aufbauen */
  function build(place, ui) {
    const film = FILMS[place], R = E.game.root;
    E.ALLCHARS.forEach(c => { if (c.group.parent) c.group.parent.remove(c.group); });
    ['balu', 'bella', 'max'].forEach(k => { const d = E.dogs && E.dogs[k]; if (d && d.group.parent) d.group.parent.remove(d.group); });
    E.game.followers = []; E.game.inter = []; R.children.forEach(o => { if (o.isSprite) o.visible = false; });
    S = { film, R, ui, t: 0, clock: 0, talk: null, swarms: [], regie: null, regieT: 0, replay: null, play: false, lastT: -1, capN: -1, blipT: 0, cams: film.cams };
    const run = film.build(R, S); S.regieF = buildRegie(R); S.regieF(null, 0);
    S.apply = dt => {
      const t = S.t, u = S.ui;
      if (S.regie) { S.regieT += dt; S.regieF(S.regie, S.regieT); const w = 2.9 - 0.45 * rampL(S.regieT, 0, 2.6); shootRaw([-0.12, DY + 1.45, 0], w, 0.12, 0.06); return; }
      S.regieF(null, 0);
      run(t, dt || 0.0001);
      S.swarms.forEach(f => f(t));
      const cs = S.replay ? [[S.replay.a, S.replay.cam]] : film.cams; let i = 0; while (i < cs.length - 1 && t >= cs[i + 1][0]) i++;
      shoot(cs[i][1], t, cs[i][0], S.replay ? S.replay.b : (cs[i + 1] ? cs[i + 1][0] : film.takes[film.takes.length - 1][1]), S.clock);
      if (u) {
        u.veil.style.opacity = film.dark ? film.dark(t) : 0; u.flash.style.opacity = film.flash ? film.flash(t) : 0;
        const c = !S.replay && (film.cards || []).find(c => within(t, c[0], c[1])); u.card.classList.toggle('on', !!c); if (c && u.card.textContent !== c[2]) u.card.textContent = c[2];
        let n = -1; if (!S.replay) film.say.forEach(([a, s, d], k) => { if (t >= a && t < a + (d || lineDur(s))) n = k; });
        if (n !== S.capN) {
          S.capN = n;
          if (n < 0) { u.cap.classList.remove('on'); S.talk = null; } else {
            const { who, text } = readLine(film.say[n][1]); u.cap.classList.toggle('narr', !who); u.cap.innerHTML = (who ? `<b style="color:${light(whoCol(who))}">${E.esc(who)}</b>` : '') + E.esc(text); u.cap.classList.add('on');
            S.talk = (who && E.CHAR[who]) || null; S.who = who; S.talkEnd = film.say[n][0] + text.length * 0.045; S.capText = who ? who + ': ' + text : text;
          }
        }
        if (n >= 0 && t > S.talkEnd) S.talk = null;
      }
    };
    return S;
  }
  function shootRaw(l, w, yaw, pitch) { const f = S.film; S.film = {}; shoot({ l, w, yaw, pitch }, 0, 0, 1, S.clock); S.film = f; }
  function speedAt(t) { const s = (S.film.slow || []).find(([a, b]) => within(t, a, b)); return s ? s[2] : 1; }
  /** Kamera-Haken: Filmzeit vorrücken, Töne auslösen, Bild stellen */
  function tick(dt) {
    if (!S) return;
    const real = dt / (E.game.timeScale || 1); S.clock += real;
    if (S.play) {
      const rate = S.replay ? S.replay.rate : speedAt(S.t); E.game.timeScale = rate; slowSnd = rate < 0.75;
      const t0 = S.t; S.t = Math.min(S.end, S.t + real * rate);
      (S.film.fx || []).forEach(([a, f]) => { if (a >= t0 && a < S.t) { try { typeof f === 'string' ? f.split(' ').forEach(n => sfx[n] && sfx[n]()) : f(); } catch (e) {} } });
      if (S.capN >= 0 && S.who !== undefined && S.t < S.talkEnd && !S.replay) { S.blipT -= real; if (S.blipT <= 0) { S.blipT = 0.075; try { Snd.voice = S.who || null; Snd.blip(); } catch (e) {} } }
      if (S.ui) { const f = Math.floor(S.t * 25); S.ui.tc.textContent = `00:${String(Math.floor(S.t)).padStart(2, '0')}:${String(f % 25).padStart(2, '0')}`; }
      if (S.t >= S.end) { S.play = false; const r = S.done; S.done = null; if (r) r(); }
    }
    S.apply(dt);
  }
  const roll = (a, b, replay = null) => new Promise(r => { S.t = a; S.end = b; S.capN = -2; S.replay = replay; S.done = r; S.play = true; });

  function strike() {   // Bühne abbauen
    if (S) { S.play = false; try { S.film.end && S.film.end(); S.film.end = null; } catch (e) {} } S = null; E.game.timeScale = 1; E.game.cine = null; slowSnd = false;
    used.forEach(resetChibi); used.clear(); camera.up.set(0, 1, 0); dispatchEvent(new Event('resize')); music('duck', 1);
  }

  /** Spielt die Pannenfilme ab. list: Einträge aus OUT {place, title, klappe} */
  async function playFilms(list, all, placeLabel) {
    const box = document.createElement('div'); box.id = 'otUi';
    box.innerHTML = `<div class="veil"></div><div class="flash"></div><div class="bar t"></div><div class="bar b"></div><div class="frame"><i></i><i></i><i></i><i></i></div>
      <div class="rec">OUTTAKE</div><div class="tc">00:00:00</div><div class="slow">◀◀ Zeitlupe</div><div class="cap"></div><div class="card"></div><div class="stamp">Schnitt!</div>
      <div class="bt"><button id="otNext">${list.length > 1 ? 'Weiter ›' : 'Überspringen ›'}</button>${list.length > 1 ? '<button id="otEnd" aria-label="Outtakes beenden">✕</button>' : ''}</div>`;
    const q = s => box.querySelector(s), ui = { veil: q('.veil'), flash: q('.flash'), cap: q('.cap'), card: q('.card'), tc: q('.tc'), stamp: q('.stamp') };
    let skip = null, quit = false;
    const skipP = () => new Promise(r => { skip = r; });
    q('#otNext').onclick = () => { try { Snd.init(); } catch (e) {} skip && skip('skip'); };
    if (q('#otEnd')) q('#otEnd').onclick = () => { quit = true; skip && skip('skip'); };
    const clap = async (x, take) => {
      const c = document.createElement('div'); c.id = 'otClap';
      c.innerHTML = `<div class="stripes"></div><div class="body"><small>Julias Jahr · Outtake</small><b>${E.esc(x.title)}</b><div class="meta"><span>${E.esc(placeLabel(x.place))}</span><span>Klappe ${x.klappe}, die ${take}.</span></div></div>`;
      box.appendChild(c); await sleep(take === 1 ? 750 : 420); sfx.clack(); await sleep(take === 1 ? 800 : 450); c.style.opacity = 0; c.style.transform = 'translate(-50%, -80%) rotate(-3deg)'; setTimeout(() => c.remove(), 380);
    };
    for (let n = 0; n < list.length && !quit; n++) {
      const x = list[n], film = FILMS[x.place]; if (!film) continue;
      await E.fadeOut(); strike(); E.game.mode = 'title';
      try { await E.loadWorld(x.place, {}); build(x.place, ui); } catch (e) { console.error('outtake', x.place, e); continue; }
      ['hud', 'inv', 'useHint'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
      const me = S, stop = skipP(); let live = true; const on = () => live && S === me;
      S.t = film.takes[0][0]; E.game.cine = tick; tick(0.016);
      if (!box.parentNode) document.body.appendChild(box);
      box.classList.remove('replay'); ui.stamp.classList.remove('on'); ui.cap.classList.remove('on');
      q('.rec').textContent = `OUTTAKE ${E.outtakes.OUT.indexOf(x) + 1} VON ${E.outtakes.OUT.length}`;
      music('play', film.music || 'scheune'); music('duck', 0.55);
      const show = (async () => {
        await E.fadeIn();
        for (let k = 0; k < film.takes.length; k++) {
          if (!on()) return; const [a, b] = film.takes[k];
          S.t = a; S.replay = null; music('duck', 0.55); await clap(x, k + 1); if (!on()) return;
          await roll(a, b); if (!on()) return;
          if (k < film.takes.length - 1) { sfx.scratch(); ui.stamp.classList.add('on'); await sleep(750); ui.stamp.classList.remove('on'); }
        }
        if (film.replay && on()) {
          box.classList.add('replay'); ui.cap.classList.remove('on'); music('duck', 0.15); sfx.whoosh();
          await roll(film.replay.a, film.replay.b, film.replay); if (!on()) return;
          box.classList.remove('replay'); music('duck', 0.55);
        }
        S.replay = null; E.game.timeScale = 1; slowSnd = false; ui.veil.style.opacity = 0; ui.flash.style.opacity = 0;
        S.regie = film.regie[0]; S.regieT = 0; ui.cap.classList.remove('narr'); ui.cap.innerHTML = `<b style="color:${light(whoCol('Theo'))}">${film.regie[2] || 'Theo, Regie'}</b>` + E.esc(film.regie[1]); ui.cap.classList.add('on');
        try { Snd.voice = 'Theo'; Snd.blip(); Snd.blip(); Snd.blip(); } catch (e) {}
        await sleep(2500); if (!on()) return;
        ui.stamp.classList.add('on'); sfx.drum(); await sleep(1150);
      })().catch(e => console.error('outtake', e));
      await Promise.race([show, stop]); live = false; me.play = false;
    }
    if (all && !quit) {
      ui.cap.classList.remove('on'); ui.stamp.classList.remove('on');
      ui.card.textContent = 'Bei den Dreharbeiten kam niemand zu Schaden.\n\nAußer vier Möhren.'; ui.card.classList.add('on'); q('.bt').style.display = 'none'; sfx.drum(); await sleep(3400);
    }
    await E.fadeOut(); strike(); box.remove();
  }
  E.outtakeFilms = { FILMS, build, playFilms, strike, tick, get S() { return S; } };
}
