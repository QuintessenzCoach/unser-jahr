/* x_momente.js: zwei große Momente.
   1. Das Lichtermeer: Herzbriefe steigen als Laternen auf, Julia malt eigene dazu, am Ende steht ihr Name am Himmel.
      Die Szene ist auf das Stück „lichter“ geschnitten (30 Takte, 84 bpm) und läuft nach dessen Uhr.
   2. Julias Geburtstag: alle singen, sie macht die Kerzen aus, dann erst geht die Kiste auf. */
export default function install(E) {
  const { THREE, G, mk, grp, camera } = E;
  const { PI, clamp01, mix, ramp, rampL, hash, act, actDog, dog, cast, sfx, swarm } = E.stage;
  const $ = id => document.getElementById(id), sleep = E.sleep, V = (x, y, z) => new THREE.Vector3(x, y, z);
  const music = (fn, ...a) => { try { return window.MUSIC && window.MUSIC[fn](...a); } catch (e) { return null; } };
  const smooth = k => k * k * (3 - 2 * k);

  const st = document.createElement('style');
  st.textContent = `
    #mmUi { position: fixed; inset: 0; z-index: 60; touch-action: none; user-select: none; -webkit-user-select: none; }
    #mmUi .cap { position: absolute; left: 0; right: 0; bottom: calc(var(--sab, 0px) + 12vh); margin: 0; padding: 0 26px; text-align: center; color: #fff6e4; font: 700 31px/1.12 Caveat, cursive; text-shadow: 0 2px 12px rgba(12,10,40,.95), 0 0 3px rgba(12,10,40,.9); opacity: 0; transition: opacity .5s; pointer-events: none; white-space: pre-line; }
    #mmUi .cap.on { opacity: 1; }
    #mmUi .cap.top { bottom: auto; top: calc(var(--sat, 0px) + 92px); }
    #mmUi .cap small { display: block; font: 600 15px/1.3 Fredoka, system-ui, sans-serif; color: #ffd98f; margin-bottom: 5px; }
    #mmUi .cap u { text-decoration: none; color: #ffd166; }
    #mmUi .veil { position: absolute; inset: 0; background: #07061a; opacity: 0; transition: opacity .5s; pointer-events: none; }
    #mmUi button { position: absolute; right: 14px; top: calc(var(--sat, 0px) + 14px); border: 0; border-radius: 999px; min-height: 44px; padding: 0 17px; background: rgba(255,255,255,.2); color: #fff; font: 600 15px Fredoka, system-ui, sans-serif; }`;
  document.head.appendChild(st);
  function makeUi() {
    const box = document.createElement('div'); box.id = 'mmUi';
    box.innerHTML = '<div class="veil"></div><div class="cap"></div><button>Überspringen ›</button>'; document.body.appendChild(box);
    const cap = box.querySelector('.cap'); let last = '';
    return {
      box, veil: box.querySelector('.veil'), skip: box.querySelector('button'),
      say(html, top) { if (html === last) return; last = html; cap.classList.remove('on'); clearTimeout(cap._t); if (!html) return; cap._t = setTimeout(() => { cap.innerHTML = html; cap.classList.toggle('top', !!top); cap.classList.add('on'); }, 300); }
    };
  }
  const hudOff = off => ['hud', 'inv', 'useHint'].forEach(id => { const n = $(id); if (n) n.classList.toggle('hidden', off || id === 'useHint'); });
  /** Szenenuhr: folgt der Musik, läuft ohne Ton allein weiter */
  function makeClock(piece) {
    let t = 0;
    return { get t() { return t; }, set t(v) { t = v; }, step(dt) { t += dt; const p = music('pos', piece); if (p != null && !E.Sound.muted) { const d = p - t; if (Math.abs(d) > 0.5) t = Math.max(t, p); else t += d * Math.min(1, dt * 2); } return t; } };
  }

  /* ================= 1. Das Lichtermeer ================= */
  const BAR = 4 * 60 / 84, T = { letters: 2 * BAR, paint: 10 * BAR, photos: 18 * BAR, gather: 22 * BAR, coda: 26 * BAR, end: 30 * BAR - 0.6 };
  const N = 460, SKY_Z = -46, NAME_Y = 27, HEART_Y = 45;

  /** Punkte, die Name und Herz bilden */
  function targets() {
    const W = 300, H = 90, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true });
    g.font = '700 84px Fredoka, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; [['J', 28], ['U', 88], ['L', 150], ['I', 196], ['A', 246]].forEach(([c, x]) => g.fillText(c, x, H / 2 + 4));
    const d = g.getImageData(0, 0, W, H).data, all = []; let x0 = W, x1 = 0;
    for (let y = 0; y < H; y += 5.5) for (let x = 0; x < W; x += 5.5) { const px = Math.round(x), py = Math.round(y); if (px < W && py < H && d[(py * W + px) * 4 + 3] > 140) { all.push([px, py]); x0 = Math.min(x0, px); x1 = Math.max(x1, px); } }
    const k = 27 / (x1 - x0), mid = (x0 + x1) / 2, name = all.map(([x, y]) => [(x - mid) * k, NAME_Y + (H / 2 - y) * k * 1.3]);
    const heart = []; for (let i = 0; i < 46; i++) { const a = i / 46 * PI * 2; heart.push([Math.pow(Math.sin(a), 3) * 16 * 0.44, HEART_Y + (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.44]); }
    return { name, heart };
  }
  function lanternGeo() {
    const g = new THREE.CylinderGeometry(0.42, 0.3, 0.95, 9, 3, false), p = g.attributes.position, col = new Float32Array(p.count * 3), a = new THREE.Color(0xfff0b8), b = new THREE.Color(0xff8a3c), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const k = clamp01((p.getY(i) + 0.48) / 0.95); c.copy(a).lerp(b, k * 0.85); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); return g;
  }

  let S = null, preview = false;   // preview: Vorschau für Jannis, rührt keinen Spielstand an
  async function buildLichter() {
    E.game.mode = 'title'; E.game.input = false;
    await E.loadWorld('hof');
    const R = E.game.root, land = E.introLand.build(R); land.beacon.visible = false; land.clouds.forEach(([g]) => { g.visible = false; });
    E.setSky('#0d1238', '#5a4a86'); E.setMood({ base: 'nacht', sunI: 0.42, hemiI: 0.55, exposure: 1.06 });
    E.ALLCHARS.forEach(c => { if (c.group.parent) c.group.parent.remove(c.group); });
    ['balu', 'bella', 'max'].forEach(k => { const d = E.dogs && E.dogs[k]; if (d && d.group.parent) d.group.parent.remove(d.group); });
    E.game.followers = []; E.game.inter = []; R.children.forEach(o => { if (o.isSprite) o.visible = false; });
    const { julia, jannis, lotti, lene } = E; cast(R, julia, jannis, lotti, lene); [julia, jannis, lotti, lene].forEach(c => c.setWinter(true));
    const balu = dog(R, 'balu'), bella = dog(R, 'bella'), theo = E.makeCat(false), chilli = E.makeCat(true); [[theo, -2.75, 4.9], [chilli, 2.75, 4.7]].forEach(([c, x, z]) => { c.g.position.set(x, 0, z); c.g.scale.setScalar(1.25); R.add(c.g); });
    const geo = lanternGeo(), mat = new THREE.MeshBasicMaterial({ vertexColors: true }), im = new THREE.InstancedMesh(geo, mat, N); im.frustumCulled = false; im.castShadow = false; R.add(im);
    const tg = targets(), slots = tg.heart.concat(tg.name), L = [], ids = (preview ? Object.keys(E.T('hearts', {})) : E.state.hearts || []).filter(id => E.T('hearts.' + id, null)), step = (T.paint - T.letters - 0.6) / Math.max(1, ids.length);
    // Herzbriefe: einer nach dem anderen dicht vor der Kamera; sie bilden später das Herz
    ids.forEach((id, i) => { const s = i % 2 ? 1 : -1; L.push({ t0: T.letters + i * step, p: [s * (0.3 + hash(i) * 0.9), 1.2, 3.4 + hash(i + 5) * 1.2], v: 1.5, s: 0.62, letter: E.T('hearts.' + id, {}).title, dz: -0.9 }); });
    const first = L.length;
    // stille Lichter aus dem Tal
    for (let i = 0; i < 170; i++) { const x = (hash(i + 20) - 0.5) * 74, z = -14 - hash(i + 60) * 72; L.push({ t0: T.letters + 5 + hash(i + 90) * (T.photos - T.letters - 6), p: [x, E.introLand.height(x, z) - 0.6, z], v: 0.75 + hash(i + 7) * 0.75, s: 0.75 + hash(i + 3) * 0.4, dz: 0 }); }
    // Fotos als große Papierbilder
    const photos = [['hunde1.jpg', -0.4], ['sommer.jpg', 0.42], ['vier3.jpg', -0.4], ['vier2.jpg', 0.42], ['vier4.jpg', 0]].map(([f, x], i) => {
      const g = grp(R); g.visible = false; const tx = E.photoTex(f), m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tx, color: 0xf2e6d8 })), fr = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ color: 0xffe0a6 })); fr.position.z = -0.01; g.add(fr, m);
      return { g, m, fr, tx, x, t0: T.photos + i * 2 * BAR / 2 * 0.78, last: i === 4 };
    });
    const held = [jannis, julia, lotti, lene].map(() => { const g = grp(R); g.add(new THREE.Mesh(geo, mat)); g.scale.setScalar(0.42); return g; });
    camera.far = 700; camera.updateProjectionMatrix();
    S = { R, land, im, L, slots, first, photos, held, balu, bella, theo, chilli, painted: 0, ids, step, clock: makeClock('lichter'), t: 0, o: new THREE.Object3D() };
    return S;
  }

  // Kamerafahrt: Zeit, Standort, Blickpunkt, Öffnung
  const CAM = [
    [0, [0.4, 1.7, 15.4], [0, 1.5, 4], 44], [T.letters - 0.6, [0.2, 1.8, 14.2], [0, 1.75, 4], 46],
    [T.letters + 5, [0, 2.4, 12.4], [0, 3.6, 3], 52], [T.paint - 3, [0, 7.5, 14], [0, 9.5, -8], 56],
    [T.paint + 1, [0, 9, 16], [0, 27, SKY_Z], 58], [T.gather - 1, [0, 9, 16], [0, 29, SKY_Z], 58],
    [T.gather + 3, [0, 7, 17], [0, 32, SKY_Z], 58], [T.coda, [0, 3.6, 14.6], [0, 27.5, SKY_Z], 62], [T.coda + 6, [0, 2.3, 13.2], [0, 22, SKY_Z], 66], [T.end + 3, [0, 2.2, 13.0], [0, 22, SKY_Z], 66]
  ];
  const cp = V(0, 0, 0), cl = V(0, 0, 0);
  function lichterFrame(dt, t) {
    const { im, L, o } = S; S.t = t;
    // Kamera
    let i = 0; while (i < CAM.length - 2 && t >= CAM[i + 1][0]) i++;
    const A = CAM[i], B = CAM[i + 1], k = smooth(rampL(t, A[0], B[0]));
    cp.set(mix(A[1][0], B[1][0], k) + Math.sin(t * 0.5) * 0.12, mix(A[1][1], B[1][1], k) + Math.sin(t * 0.7) * 0.06, mix(A[1][2], B[1][2], k)); cl.set(mix(A[2][0], B[2][0], k), mix(A[2][1], B[2][1], k), mix(A[2][2], B[2][2], k));
    const fov = mix(A[3], B[3], k); if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.position.copy(cp); camera.up.set(0, 1, 0); camera.lookAt(cl);
    // Familie: erst zur Kamera, dann mit dem Rücken zu uns in den Himmel
    const { julia, jannis, lotti, lene } = E, back = t > T.paint - 2, up = ramp(t, T.letters, T.letters + 1.5), n = Math.max(1, L.length ? S.ids.length : 1);
    const ry = back ? PI : 0, hd = back ? -0.42 : -0.34 * up, close = ramp(t, T.coda + 2, T.coda + 4.5);
    const arms = t < T.letters + 0.6 && !back;
    act(jannis, { x: back ? mix(0.95, 0.62, close) : 0.72, z: 4, ry: ry + (back ? 0.12 : -0.1), a0: arms ? [-1.25, 0.1] : back ? [0, mix(0, -0.75, close)] : [0, -0.1], head: [hd, 0, back ? close * 0.16 : 0], roll: 0 });
    act(julia, { x: back ? mix(-0.6, -0.42, close) : -0.72, z: 4, ry: ry - (back ? 0.12 : -0.1), a0: arms ? [-1.25, 0.1] : undefined, head: [hd, 0, back ? -close * 0.3 : 0] });
    act(lotti, { x: back ? -1.6 : -1.65, z: 4.35, ry: ry + (back ? -0.2 : 0.2), y: Math.abs(Math.sin(t * 5)) * 0.16 * (Math.sin(t * 0.7) > 0.4 ? 1 : 0), a0: arms ? [-1.25, 0.1] : [-2.5 * up, -0.3], a1: [-2.4 * up, 0.3], head: [hd, 0] });
    act(lene, { x: 1.68, z: 4.4, ry: ry + (back ? 0.2 : -0.2), a0: arms ? [-1.25, 0.1] : [-2.7 * up, -0.2], head: [hd - 0.05, 0] });
    actDog(S.balu, { x: -3.0, z: 3.7, ry: back ? PI - 0.3 : 0.35, sit: true, nod: -0.25 * up }, t, dt); actDog(S.bella, { x: 3.0, z: 3.6, ry: back ? PI + 0.3 : -0.35, sit: true, nod: -0.25 * up }, t, dt);
    [S.theo, S.chilli].forEach((c, j) => { c.g.rotation.y = back ? PI : 0; c.head.rotation.x = -0.3 * up; c.tail.rotation.y = Math.sin(t * 2 + j) * 0.5; });
    [jannis, julia, lotti, lene].forEach((c, j) => { const h = S.held[j], s = c.o.scale || 1, go = Math.max(0, t - T.letters - j * 0.25); h.visible = t < T.letters + 9; const p = c.group.position; h.position.set(p.x + (j === 0 ? -0.12 : j === 1 ? 0.12 : 0), 0.98 * s + go * go * 0.35 + (go > 0 ? go * 0.4 : 0), p.z + 0.62); });
    // Laternen
    const gather = t - T.gather;
    for (let q = 0; q < N; q++) {
      const l = L[q]; if (!l || t < l.t0) { o.scale.setScalar(0.0001); o.updateMatrix(); im.setMatrixAt(q, o.matrix); continue; }
      const a = t - l.t0, sl = S.slots[l.slot === undefined ? -1 : l.slot], vis = Math.min(1, a * 1.6);
      let x = l.p[0] + Math.sin(a * 0.5 + q) * 0.35 * Math.min(1, a * 0.3), y = l.p[1] + l.v * a, z = l.p[2] + (l.dz || 0) * a, s = l.s * vis;
      if (l.letter) { z = l.p[2] - Math.max(0, a - 2.2) * 2.6; y = l.p[1] + Math.min(a, 2.2) * 1.5 + Math.max(0, a - 2.2) * 2.1; s = mix(0.62, 0.95, clamp01((a - 2.2) / 6)) * vis; }
      if (sl && gather > 0) { const g = smooth(clamp01((gather - hash(q) * 1.6) / 3.4)); x = mix(x, sl[0], g) + Math.sin(g * PI) * Math.sin(q) * 5; y = mix(y, sl[1], g) + Math.sin(g * PI) * 3; z = mix(z, SKY_Z, g); s = mix(s, l.slot < 46 ? 0.95 : 0.66, g) * (1 + g * 0.1 * Math.sin(t * 3 + q)); x += g * Math.sin(t * 0.8 + q) * 0.06; y += g * Math.sin(t * 0.9 + q * 2) * 0.08; }
      
      o.position.set(x, y, z); o.rotation.set(Math.sin(t * 0.7 + q) * 0.09, q, Math.cos(t * 0.6 + q) * 0.09); o.scale.setScalar(s); o.updateMatrix(); im.setMatrixAt(q, o.matrix);
    }
    im.instanceMatrix.needsUpdate = true;
    // Fotos ziehen dicht vorbei, an der Kamera befestigt
    S.photos.forEach(p => {
      const d = p.last ? 5.2 : 4.6, a = (t - p.t0) / d; p.g.visible = a > 0 && a < 1 && !!(p.tx.image && p.tx.image.width); if (!p.g.visible) return;
      const asp = p.tx.image.width / p.tx.image.height, big = p.last ? 2.35 : 1.62, w = asp > 1 ? big : big * asp, h = asp > 1 ? big / asp : big; p.m.scale.set(w, h, 1); p.fr.scale.set(w + 0.12, h + 0.12, 1);
      p.g.position.set(p.x + Math.sin(t + p.x * 4) * 0.05, mix(-4.2, 4.6, a + Math.sin(a * PI * 2) * 0.09), -5.2).applyQuaternion(camera.quaternion).add(camera.position); p.g.quaternion.copy(camera.quaternion); p.g.rotateZ(Math.sin(t * 0.8 + p.x * 3) * 0.05 - p.x * 0.05);
    });
    const fp = S.land.fpos; for (let j = 0; j < fp.length; j += 3) { fp[j + 1] -= dt * 0.8; if (fp[j + 1] < -16) fp[j + 1] += 32; } S.land.flakes.geometry.attributes.position.needsUpdate = true; S.land.flakes.position.copy(camera.position);
  }
  /** Wer nimmt welchen Platz? Briefe ins Herz, gemalte und stille Lichter in den Namen; fehlende steigen frisch auf */
  function assign() {
    const { L, slots, first } = S, heartN = 46; let h = 0, n = heartN;
    for (let i = 0; i < first && h < heartN; i++) L[i].slot = Math.round(h++ * heartN / Math.max(1, first)) % heartN;
    const taken = new Set(L.map(l => l.slot).filter(x => x !== undefined)), free = []; for (let i = heartN; i < slots.length; i++) free.push(i); for (let i = 0; i < heartN; i++) if (!taken.has(i)) free.push(i);
    n = 0; const rest = []; for (let i = L.length - 1; i >= first; i--) rest.push(L[i]);
    rest.forEach(l => { if (n < free.length) l.slot = free[n++]; });
    while (n < free.length && L.length < N) { const i = L.length, x = (hash(i) - 0.5) * 44; L.push({ t0: T.gather - 1.5 + hash(i + 2) * 1.5, p: [x, 8 + hash(i + 4) * 6, -40 - hash(i + 9) * 10], v: 1, s: 0.8, slot: free[n++] }); }
    // und ein paar, die einfach weiterfliegen
    for (let i = 0; i < 90 && L.length < N; i++) { const q = L.length, x = (hash(q) - 0.5) * 70, z = -20 - hash(q + 3) * 60; L.push({ t0: T.gather + hash(q + 6) * 12, p: [x, E.introLand.height(x, z), z], v: 1.1 + hash(q + 8), s: 0.7, dz: 0 }); }
  }
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), PENTA = [62, 64, 66, 69, 71, 74, 76, 78, 81, 83, 86, 88];
  function paint(px, py) {
    if (!S || S.L.length >= N - 60) return false;
    ndc.set(px / innerWidth * 2 - 1, 1 - py / innerHeight * 2); camera.updateMatrixWorld(); ray.setFromCamera(ndc, camera);
    const d = 30 + Math.random() * 14, p = ray.ray.at(d, V(0, 0, 0)); S.painted++;
    S.L.push({ t0: S.t, p: [p.x, p.y, p.z], v: 0.16 + Math.random() * 0.14, s: 0.85 + Math.random() * 0.35, dz: 0 });
    music('note', S.painted % 3 ? 'mbox' : 'bell', PENTA[Math.floor((1 - py / innerHeight) * (PENTA.length - 0.01))], 0.55); return true;
  }

  async function lichterFilm() {
    await E.fadeOut();
    const far0 = camera.far; await buildLichter(); hudOff(true); $('title').classList.add('hidden');
    const ui = makeUi(); let skip = false, asg = false, down = false, lx = 0, ly = 0;
    ui.skip.onclick = ev => { ev.stopPropagation(); skip = true; };
    const can = () => S && S.t > T.paint - 0.5 && S.t < T.photos;
    const hit = (e, force) => { if (!can() || e.target === ui.skip) return; if (force || Math.hypot(e.clientX - lx, e.clientY - ly) > 30) { lx = e.clientX; ly = e.clientY; paint(lx, ly); } };
    ui.box.addEventListener('pointerdown', e => { down = true; hit(e, true); }); ui.box.addEventListener('pointermove', e => { if (down) hit(e); }); ['pointerup', 'pointercancel'].forEach(n => ui.box.addEventListener(n, () => { down = false; }));
    const text = t => {
      if (t < 0.8) return ['']; if (t < T.letters - 0.2) return ['Für jeden Herzbrief, den du gefunden hast, steigt heute Nacht ein Licht auf.'];
      if (t < T.paint - 0.6) { const i = Math.floor((t - T.letters) / S.step), l = S.L[i]; return i >= 0 && i < S.ids.length ? [`<small>♥ ${i + 1} von ${S.ids.length}</small>${E.esc(l.letter)}`] : ['']; }
      if (t < T.paint + 0.4) return ['']; if (t < T.photos - 4.2) return [S.painted < 6 ? 'Und jetzt du.\nMal mit dem Finger Lichter in den Himmel.' : S.painted < 30 ? 'Mehr. Der Himmel ist groß.' : 'So sieht das aus, wenn du irgendwo hinkommst.'];
      if (t < T.photos - 0.3) return ['Das Jahr war hart.']; if (t < T.gather - 2.6) return ['Aber schau, wer alles da ist.'];
      if (t < T.coda - 0.4) return [t > T.gather + 5.4 ? 'Unser hellstes Licht bist du.' : '']; if (t < T.end - 1) return [t > T.coda + 2.6 ? 'Ich liebe dich.\nDein Jannis' : '']; return [''];
    };
    lichterFrame(0.016, 0); music('duck', 1); music('stop'); music('play', 'lichter');
    // kurz warten, bis die Instrumente berechnet sind, damit Bild und Musik zusammen beginnen
    for (let i = 0; i < 40 && music('pos', 'lichter') == null && !E.Sound.muted; i++) await sleep(75);
    E.game.cine = dt => { const t = S.clock.step(Math.min(dt, 0.05)); if (!asg && t >= T.gather - 1.6) { asg = true; assign(); } lichterFrame(dt, t); ui.say(text(t)[0]); };
    await E.fadeIn();
    while (S.clock.t < T.end && !skip) await sleep(80);
    ui.say(''); await E.fadeOut();
    S = null; E.outtakeFilms.strike(); camera.far = far0; camera.updateProjectionMatrix(); ui.box.remove(); music('stop');
    if (!preview) { E.setFlag('lichter_gesehen'); E.saveState(true); }
    try { document.querySelector('#title') && await E.loadWorld('title'); } catch (e) { console.error(e); }
  }
  E.EXT.lichterFilm = async () => { const m = E.game.mode; await lichterFilm(); E.game.mode = 'title'; await E.fadeIn(); return m; };
  /** Aufruf an der Geschenkkiste: vor dem 27.12. gibt es statt der Kiste diesen Moment */
  E.EXT.lichter = async () => {
    E.saveState(true);   // das geknackte Schloss sofort sichern, die Szene dauert
    await E.dialog(['Jannis: Aber ganz ohne lasse ich dich heute nicht gehen.', 'Jannis: Mach die Augen zu und denk an zu Hause. Und dann schau nach oben.']);
    await lichterFilm(); await E.goPlace('markt');
    await E.dialog(['Lene: Mama weint.', 'Julia: Mama hat nur was im Auge.', 'Jannis: Ich auch. Muss am Markt liegen.']);
  };

  /* ================= 2. Julias Geburtstag ================= */
  const BEAT = 60 / 104, LINES = [['Zum Geburtstag viel Glück,', 5], ['zum Geburtstag viel Glück,', 11], ['zum Geburtstag, liebe Julia,', 17], ['zum Geburtstag viel Glück!', 23]], SONG_END = 30 * BEAT;
  let B = null;
  function buildFeier() {
    const R = E.game.root, C = E.CHAR, g = grp(R), { julia, jannis, lotti, lene } = E, KX = 0, KZ = 3.0;
    // Reihen von vorn nach hinten: [Figur, x, z, Stufe]
    const rows = [[julia, 0, 1.75, 0], [jannis, 1.12, 1.45, 0], [lotti, -1.0, 1.75, 0], [lene, 2.0, 1.95, 0], [C.Milla, -1.85, 1.8, 0], [C.Rania, -2.7, 1.75, 0], [C.Phil, 2.85, 1.7, 0],
      [C.Oma, -1.75, 0.55, 0.45], [C.Opa, -0.62, 0.5, 0.45], [C.Hakima, 0.6, 0.45, 0.45], [C.Daniel, 1.75, 0.5, 0.45], [C.Amina, 2.8, 0.6, 0.45], [C.Lasse, -2.8, 0.6, 0.45],
      [C.Ilka, -2.2, -0.75, 1.0], [C.Jan, -1.1, -0.8, 1.0], [C.David, 0.1, -0.8, 1.0], [C.Kimi, 1.2, -0.8, 1.0], [C.Ella, 2.25, -0.55, 1.0]].filter(r => r[0]);
    E.setSky('#10143c', '#6a4f90'); E.setMood({ base: 'nacht', hemiI: 0.66, sunI: 0.5, sunC: 0xffc9a0, skyC: 0xc9b4e0, gndC: 0xd8946c });
    const lamps = [-2.4, 2.4].map(x => E.stage.find(R, x, 2.4, 1.5, 4)).filter(Boolean); lamps.forEach(l => { l.visible = false; });
    const before = rows.map(([c]) => [c, c.group.parent, c.group.position.clone(), c.group.rotation.y]);
    cast(R, ...rows.map(r => r[0])); rows.forEach(([c]) => c.setWinter(true));
    // hintere Reihen ohne Schattenwurf, das halbiert dort die Zeichenlast
    const noCast = []; rows.forEach(([c, , , y]) => { if (y > 0) c.group.traverse(o => { if (o.isMesh && o.castShadow) { o.castShadow = false; noCast.push(o); } }); });
    [[0, 0.42, 0.45, 6.5], [0, -0.75, 1.0, 5.6]].forEach(([x, z, h, w]) => { mk(G.rboxS, 0xb98352, { x, y: h / 2, z, sx: w, sy: h, sz: 1.15 }, g); mk(G.rboxS, 0xffffff, { x, y: h - 0.02, z, sx: w + 0.08, sy: 0.07, sz: 1.2 }, g); });
    // Tisch und Torte
    const tb = grp(g, KX, 0, KZ); mk(G.cyl, 0xfffaf2, { y: 0.58, sx: 1.15, sy: 0.07, sz: 0.8 }, tb); mk(new THREE.CylinderGeometry(1.12, 1.2, 0.56, 32, 1, true), E.M(0xd8436b, { side: THREE.DoubleSide }), { y: 0.29, sz: 0.7 }, tb);
    const cake = grp(tb, 0, 0.62, 0); mk(G.cyl, 0xe9eef8, { y: 0.02, sx: 0.86, sy: 0.04, sz: 0.66 }, cake); [[0.72, 0.24, 0.16, 0xfff2e4], [0.5, 0.24, 0.4, 0xffc9d8]].forEach(([r, h, y, c]) => { mk(G.cyl, c, { y, sx: r, sy: h, sz: r * 0.8 }, cake); for (let i = 0; i < 18; i++) { const a = i / 18 * PI * 2; mk(G.sphereLo, 0xffffff, { x: Math.sin(a) * r, y: y + h / 2 - 0.01, z: Math.cos(a) * r * 0.8, s: 0.055, nocast: true }, cake); } });
    for (let i = 0; i < 9; i++) { const a = (i - 4) * 0.36; mk(G.sphere, 0xd9283f, { x: Math.sin(a) * 0.73, y: 0.2, z: Math.cos(a) * 0.59, s: 0.06, nocast: true }, cake); }
    const nt = E.canvasTex(256, 80, (c, w, h) => { c.clearRect(0, 0, w, h); c.font = '700 66px Caveat, cursive'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#b8345f'; c.fillText('Julia', w / 2, h / 2); });
    mk(G.plane, new THREE.MeshBasicMaterial({ map: nt, transparent: true }), { y: 0.4, z: 0.42, sx: 0.72, sy: 0.225, nocast: true }, cake);
    const candles = []; for (let i = 0; i < 7; i++) { const x = (i - 3) * 0.135, z = 0.12 - Math.abs(i - 3) * 0.035, col = [0xff8fb1, 0xffd166, 0x9fdcc4, 0xffffff, 0xc9b6f2, 0xffd166, 0xff8fb1][i]; mk(G.cyl, col, { x, y: 0.62, z, sx: 0.022, sy: 0.22, sz: 0.022, nocast: true }, cake); const f = grp(cake, x, 0.76, z); mk(G.sphereLo, new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.15, 0.35) }), { y: 0.05, sx: 0.034, sy: 0.075, sz: 0.034, nocast: true }, f); mk(G.sphereLo, new THREE.MeshBasicMaterial({ color: 0xfff6d0 }), { y: 0.03, z: 0.015, sx: 0.017, sy: 0.034, sz: 0.026, nocast: true }, f); candles.push({ f, on: true, out: 0 }); }
    const balu = dog(R, 'balu'), bella = dog(R, 'bella');
    // Feuerwerk: ein Netz für alle Funken
    const FN = 540, fm = new THREE.InstancedMesh(new THREE.SphereGeometry(0.15, 6, 5), new THREE.MeshBasicMaterial({ color: 0xffffff }), FN), o = new THREE.Object3D(), col = new THREE.Color(); fm.frustumCulled = false; fm.castShadow = false; g.add(fm);
    const PAL = [0xffd166, 0xff7fa8, 0x8fe0c4, 0xc3a8ff, 0xffffff], BURST = [[0.5, 0, 9.5, 1], [1.9, -3.0, 8.0, 0], [2.6, 2.9, 8.8, 0], [3.9, 0, 9.8, 1], [5.0, -2.4, 9.2, 0], [5.6, 2.4, 8.0, 0], [6.5, -1.0, 8.4, 0], [7.0, 1.6, 9.8, 0], [8.0, 0, 9.4, 1]], PER = FN / BURST.length;
    for (let i = 0; i < FN; i++) { const b = Math.floor(i / PER); fm.setColorAt(i, col.set(BURST[b][3] ? 0xff6f9f : PAL[(b + (i % 2)) % PAL.length]).multiplyScalar(1.5)); }
    const fire = t => {
      for (let i = 0; i < FN; i++) {
        const b = Math.floor(i / PER), [t0, x, y, heart] = BURST[b], a = t - t0, n = i % PER; let s = 0, px = x, py = y, pz = -9;
        if (a > -0.7 && a < 0 && n < 5) { py = mix(1, y, 1 - a * a / 0.49) - n * 0.22; s = 1 - n * 0.16; }
        else if (a >= 0 && a < 2.3) { const e = 1 - Math.exp(-a * 3.2); s = (1 - a / 2.3) * (0.7 + 0.5 * hash(i + Math.floor(t * 14))); if (heart) { const w = n / PER * PI * 2; px += Math.pow(Math.sin(w), 3) * 3.4 * e; py += (13 * Math.cos(w) - 5 * Math.cos(2 * w) - 2 * Math.cos(3 * w) - Math.cos(4 * w)) * 0.21 * e - a * a * 0.12; } else { const u = hash(i) * 2 - 1, w = hash(i + 9) * PI * 2, r = Math.sqrt(1 - u * u) * 3.1; px += Math.cos(w) * r * e; py += u * 3.1 * e - a * a * 0.35; pz += Math.sin(w) * r * e; } }
        o.position.set(px, py, pz); o.scale.setScalar(Math.max(0.0001, s)); o.updateMatrix(); fm.setMatrixAt(i, o.matrix);
      }
      fm.instanceMatrix.needsUpdate = true;
    };
    fire(-9); if (fm.instanceColor) fm.instanceColor.needsUpdate = true;
    B = { R, g, noCast, lamps, rows, before, cake, candles, balu, bella, fire, BURST, clock: makeClock('geburtstag'), blown: null, fired: -1, z: KZ };
    return B;
  }
  function feierFrame(dt, t) {
    const F = B.blown === null ? null : t - B.blown, party = F !== null && F > 1.7, ft = party ? F - 1.7 : -9, song = t < SONG_END, sway = Math.sin(t / BEAT * PI / 3);
    B.rows.forEach(([c, x, z, y], i) => {
      const j = c === E.julia, hop = party ? Math.abs(Math.sin(t * 6 + i * 1.3)) * 0.22 * (j ? 0.6 : 1) : 0, sing = song && !j && t > 2.6 ? Math.abs(Math.sin(t / BEAT * PI + i * 0.4)) : 0;
      const blow = j && F !== null && F < 0.5, clap = party && i % 2 === 0;
      act(c, { x: x + (song ? sway * 0.05 : 0), z, y: hop, noblob: y > 0, roll: song && !j ? sway * 0.06 : 0, ry: clamp01(Math.abs(x) / 4) * -Math.sign(x) * 0.5, lean: blow ? 0.2 : 0, a0: party ? (clap ? [-1.5, -0.35 + Math.sin(t * 17 + i) * 0.25] : [-2.8, -0.35]) : j ? [-0.75, 0.55] : undefined, a1: party ? (clap ? [-1.5, 0.35 - Math.sin(t * 17 + i) * 0.25] : [-2.8, 0.35]) : j ? [-0.75, -0.55] : undefined, head: [j && !party ? 0.1 : party ? -0.12 : -sing * 0.1, 0] });
      c.group.position.y = y;
    });
    actDog(B.balu, { x: -2.35, z: 3.35, ry: 0.35, sit: true, nod: party ? -0.3 : 0 }, t, dt); actDog(B.bella, { x: 2.35, z: 3.45, ry: -0.35, sit: true, nod: party ? -0.3 : 0 }, t, dt);
    B.candles.forEach((c, i) => { c.f.visible = c.on; if (c.on) { c.f.scale.set(1, 1 + Math.sin(t * 13 + i * 2) * 0.12 + Math.sin(t * 29 + i) * 0.07, 1); c.f.rotation.z = Math.sin(t * 7 + i) * 0.1; } });
    B.fire(ft); if (party) B.BURST.forEach(([t0], i) => { if (i > B.fired && ft >= t0) { B.fired = i; sfx.thud(); E.stage.noise(5200, 2200, 0.9, 0.12, 0.08, 'highpass'); if (i % 3 === 0) E.burst('mix', 34); } });
    // Kamera: am Chor entlang, auf die ganze Runde, zur Torte, dann hoch ins Feuerwerk
    const P = [[0, [-1.7, 1.75, 1.2], 2.7, -0.35, 0.05], [5 * BEAT, [-1.4, 1.8, 1.0], 3.0, -0.25, 0.05], [15 * BEAT, [1.4, 1.8, 1.0], 3.0, 0.25, 0.05], [20 * BEAT, [0, 1.65, 1.6], 4.4, 0, 0.1], [SONG_END - 1, [0, 2.35, 1.2], 6.2, 0, 0.05], [SONG_END + 1.6, [0, 1.5, 2.7], 2.3, 0, 0.09], [9999, [0, 1.5, 2.7], 2.3, 0, 0.09]];
    let i = 0; while (i < P.length - 2 && t >= P[i + 1][0]) i++; const k = smooth(rampL(t, P[i][0], P[i + 1][0])), a = P[i], b = P[i + 1]; let l = a[1].map((v, n) => mix(v, b[1][n], k)), w = mix(a[2], b[2], k), yaw = mix(a[3], b[3], k), pit = mix(a[4], b[4], k);
    if (F !== null) { const q = ramp(F, 1.0, 2.6); l = [0, mix(1.5, 4.0, q), mix(2.7, -0.5, q)]; w = mix(2.3, 6.8, q); pit = mix(0.09, -0.06, q); }
    const fov = 44, tan = Math.tan(fov * PI / 360), asp = innerWidth / innerHeight, d = Math.max(w / (2 * tan * asp), w * 0.8 / (2 * tan)); if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
    camera.position.set(l[0] + Math.sin(yaw) * d + Math.sin(t) * 0.03, Math.max(0.6, l[1] + Math.sin(pit) * d), l[2] + Math.cos(yaw) * Math.cos(pit) * d); camera.up.set(0, 1, 0); camera.lookAt(l[0], l[1], l[2]);
  }
  E.EXT.geburtstag = async () => {
    const R = E.game.root; E.game.input = false; if (!preview) E.saveState(true); await E.fadeOut(); hudOff(true);
    buildFeier(); const ui = makeUi(); let skip = false, hint = 0; ui.skip.onclick = ev => { ev.stopPropagation(); skip = true; };
    const pv = V(0, 0, 0), ready = () => B && B.clock.t > SONG_END + 0.6 && B.blown === null;
    const out = c => { if (!c.on) return; c.on = false; E.stage.noise(900, 300, 0.22, 0.22, 0, 'lowpass'); c.f.getWorldPosition(pv); E.stage.puff(pv.x, pv.y + 0.1, pv.z, 0.12, 3); if (B.candles.every(q => !q.on)) { B.blown = B.clock.t; music('stop'); ui.veil.style.opacity = 0.82; ui.say(''); setTimeout(() => { ui.veil.style.opacity = 0; music('play', 'finale'); music('stinger', 'chest'); }, 1500); } };
    const swipe = e => { if (!ready() || e.target === ui.skip) return; hint = B.clock.t; camera.updateMatrixWorld(); B.candles.forEach(c => { if (!c.on) return; c.f.getWorldPosition(pv).project(camera); if (Math.hypot((pv.x + 1) / 2 * innerWidth - e.clientX, (1 - pv.y) / 2 * innerHeight - e.clientY) < 30) out(c); }); };
    ui.box.addEventListener('pointerdown', swipe); ui.box.addEventListener('pointermove', swipe);
    music('stop'); music('play', 'geburtstag'); feierFrame(0.016, 0);
    for (let i = 0; i < 40 && music('pos', 'geburtstag') == null && !E.Sound.muted; i++) await sleep(75);
    let auto = 0;
    E.game.cine = dt => {
      const t = B.clock.step(Math.min(dt, 0.05)); feierFrame(dt, t); if (B.blown !== null) { const F = t - B.blown; ui.say(F > 2.4 && F < 5.6 ? 'Alles Gute zum Geburtstag, Julia!' : F > 6.2 && F < 11 ? 'Auf dich. Heute und jedes Jahr.' : ''); return; }
      let s = ''; if (t < SONG_END) { const b = t / BEAT; for (const [x, b0] of LINES) if (b >= b0 - 0.6 && b < b0 + 5.4) { s = x; } } else if (t > SONG_END + 0.6) s = 'Wünsch dir was.\nDann streich die Kerzen aus.';
      ui.say(s); if (t > SONG_END + 24 && t - hint > 12 && t > auto) { auto = t + 0.35; const c = B.candles.find(q => q.on); if (c) out(c); }   // wer nicht streicht, bleibt nicht hängen
    };
    await E.fadeIn();
    while (!skip && !(B.blown !== null && B.clock.t - B.blown > 11.4)) await sleep(80);
    await E.fadeOut();
    // Bühne räumen, Familie zurück an ihren Platz
    B.noCast.forEach(o => { o.castShadow = true; }); const { g, lamps, before, balu, bella } = B; lamps.forEach(l => { l.visible = true; }); E.setSky('#2c3568', '#b58cc8'); E.setMood('abend'); B = null; E.outtakeFilms.strike(); R.remove(g, balu.group, bella.group);
    before.forEach(([c, p, pos, ry]) => { if (c.group.parent) c.group.parent.remove(c.group); if (p) { E.placeChar(c, p, pos.x, pos.z, ry); } c.setWinter(true); });
    ui.box.remove(); if (preview) return; hudOff(false); E.setFlag('geburtstag_gefeiert'); E.saveState(true); music('play', 'markt'); await E.fadeIn();
  };

  /* ---------- Wiedersehen über den Startbildschirm ---------- */
  (E.EXT.onTitle = E.EXT.onTitle || []).push(() => {
    const m = $('tMenu'); if (!m || !E.flag('lichter_gesehen') || $('mLicht')) return;
    const b = document.createElement('button'); b.className = 'softbtn'; b.id = 'mLicht'; b.textContent = 'Lichtermeer'; b.style.marginTop = '10px'; m.appendChild(b);
    b.onclick = async () => { E.Sound.tap(); await lichterFilm(); await E.showTitle(); await E.fadeIn(); };
  });

  /* ---------- Vorschau: ?dev#lichtermeer und ?dev#geburtstag, startet beim ersten Tippen ---------- */
  const look = location.hash.slice(1), dev = /^(localhost|127\.)/.test(location.hostname) || new URLSearchParams(location.search).has('dev');
  if (dev && (look === 'lichtermeer' || look === 'geburtstag')) document.addEventListener('pointerup', async () => {
    await sleep(500); preview = true;
    try {
      if (look === 'lichtermeer') await lichterFilm();
      else { await E.fadeOut(); $('title').classList.add('hidden'); E.game.mode = 'title'; await E.loadWorld('markt'); await E.EXT.geburtstag(); }
    } finally { preview = false; }
    await E.showTitle(); await E.fadeIn();
  }, { once: true });

  E.momente = { buildLichter, lichterFrame, assign, paint, buildFeier, feierFrame, T, get S() { return S; }, get B() { return B; }, SONG_END };
}
