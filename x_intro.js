/* x_intro.js: Kamerafahrt aus den Bergen hinunter zum Hof, direkt nach dem Prolog */
export default function install(E) {
  const { THREE, camera, julia } = E;
  const PI = Math.PI;
  const sstep = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

  // Flugbahn (Hof liegt im Ursprung, Berge im Norden)
  const PATH = [[-30, 50, -188], [-15, 41, -138], [10, 28, -86], [27, 16, -42], [29, 12.5, -6], [18, 15, 14]];
  function endPos() {
    const a = innerWidth / innerHeight, d = (a < 0.8 ? 18 * 1.28 : 18 * 1.12), yaw = 0.32, pitch = 0.82;
    return [Math.sin(yaw) * Math.cos(pitch) * d, Math.sin(pitch) * d + 0.9, Math.cos(yaw) * Math.cos(pitch) * d - 1.2];
  }
  // Abstand eines Punktes zur Talsohle (Flugbahn am Boden)
  function valleyDist(x, z) {
    let best = 1e9;
    const pts = PATH.concat([[0, 0, 0]]);
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i][0], az = pts[i][2], bx = pts[i + 1][0], bz = pts[i + 1][2];
      const dx = bx - ax, dz = bz - az, t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
      best = Math.min(best, Math.hypot(x - ax - dx * t, z - az - dz * t));
    }
    return best;
  }
  function height(x, z) {
    const dH = Math.hypot(x, z);
    const ridge = 1 - Math.abs(Math.sin(x * 0.043 + 1.7 * Math.sin(z * 0.027) + 0.6));
    const ridge2 = 1 - Math.abs(Math.sin(z * 0.051 + 1.3 * Math.sin(x * 0.033) + 2.1));
    const fine = Math.sin(x * 0.19 + z * 0.07) * Math.cos(z * 0.17 - x * 0.05);
    let m = 0.42 + 0.5 * ridge * ridge + 0.32 * ridge2 * ridge2 + 0.07 * fine;
    const north = sstep(-10, -120, z);                         // nach Norden werden die Berge hoch
    const amp = 6 + 66 * north + 46 * sstep(75, 175, dH);
    const floor = 15 * sstep(-55, -185, z);                    // das Tal steigt nach Norden an
    const vd = valleyDist(x, z);
    const wide = 9 + 9 * sstep(-150, -20, z);                  // Tal wird zum Hof hin breiter
    const mask = sstep(wide * 0.55, wide * 3.6, vd) * sstep(13, 46, dH);
    const roll = (Math.sin(x * 0.11) * Math.cos(z * 0.09) + 1) * 0.55 * sstep(12, 30, dH); // sanfte Schneewellen im Tal
    return -0.42 + roll + floor + amp * m * mask;
  }

  function buildLandscape(R) {
    const g = new THREE.Group(); R.add(g);
    // Gelände
    const S = 420, N = 150, geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-PI / 2); geo.translate(0, 0, -60);
    const pos = geo.attributes.position, col = new Float32Array(pos.count * 3);
    for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)));
    geo.computeVertexNormals();
    const nor = geo.attributes.normal, c = new THREE.Color(), snow = new THREE.Color(0xfbf7f4), shade = new THREE.Color(0xcfd6ee), rock = new THREE.Color(0x8b86a6), haze = new THREE.Color(0xf3ddd6);
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i), ny = nor.getY(i), x = pos.getX(i), z = pos.getZ(i);
      c.copy(snow).lerp(shade, sstep(0.95, 0.7, ny) * 0.8);
      c.lerp(rock, sstep(0.72, 0.5, ny) * sstep(8, 20, y));
      c.lerp(haze, sstep(120, 260, Math.hypot(x, z)) * 0.55);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
    ground.receiveShadow = false; ground.castShadow = false; g.add(ground);

    // Tannenwald (zwei Instanz-Netze: Grün und Schneehaube)
    const spots = []; let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let n = 0; n < 5200 && spots.length < 640; n++) {
      const x = (rnd() * 2 - 1) * 120, z = -190 + rnd() * 235, dH = Math.hypot(x, z), vd = valleyDist(x, z), y = height(x, z);
      if (dH < 15 || vd < 5 || y > 30 || (vd > 34 && rnd() > 0.25)) continue;
      if (Math.sin(x * 0.21) * Math.cos(z * 0.17) < -0.1 && rnd() > 0.2) continue;   // Lichtungen
      spots.push([x, y, z, 0.8 + rnd() * 1.1]);
    }
    const cone = new THREE.ConeGeometry(1, 2.6, 7), cap = new THREE.ConeGeometry(0.62, 1.25, 7);
    const firs = new THREE.InstancedMesh(cone, new THREE.MeshLambertMaterial({ color: 0x3f8a66, flatShading: true }), spots.length);
    const caps = new THREE.InstancedMesh(cap, new THREE.MeshLambertMaterial({ color: 0xffffff, flatShading: true }), spots.length);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    spots.forEach(([x, y, z, s], i) => {
      m4.compose(v.set(x, y + 1.25 * s, z), q, sc.set(s * 0.85, s, s * 0.85)); firs.setMatrixAt(i, m4);
      m4.compose(v.set(x, y + 2.0 * s, z), q, sc.set(s * 0.85, s, s * 0.85)); caps.setMatrixAt(i, m4);
    });
    firs.frustumCulled = caps.frustumCulled = false; g.add(firs, caps);

    // gefrorener Bergsee im Tal
    const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshLambertMaterial({ color: 0xbfe3f2 }));
    lake.rotation.x = -PI / 2; lake.scale.set(13, 8, 1); lake.position.set(8, height(8, -58) + 0.55, -58); g.add(lake);

    // Wolkenbänke zwischen den Gipfeln
    const cmat = new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, emissive: 0xfff1ea, emissiveIntensity: 0.35 });
    const sph = new THREE.SphereGeometry(1, 12, 9), clouds = [];
    [[-52, 50, -150, 9], [-2, 37, -146, 7], [6, 48, -104, 8], [-38, 30, -96, 6], [40, 26, -72, 7], [-10, 19, -52, 5], [52, 20, -30, 6], [-46, 17, -22, 6]].forEach(([x, y, z, s], i) => {
      const cg = new THREE.Group(); cg.position.set(x, y, z);
      [[0, 0, 0, 1], [1.1, -0.15, 0.2, 0.75], [-1.15, -0.1, -0.1, 0.8], [0.35, 0.35, -0.3, 0.7], [2.0, -0.3, 0, 0.5], [-2.0, -0.28, 0.2, 0.52]].forEach(([a, b, d, k]) => { const m = new THREE.Mesh(sph, cmat); m.position.set(a * s, b * s, d * s); m.scale.set(s * k, s * k * 0.62, s * k * 0.8); cg.add(m); });
      g.add(cg); clouds.push([cg, x, 0.25 + (i % 3) * 0.12]);
    });

    // Schneeflocken rund um die Kamera
    const FN = 420, fpos = new Float32Array(FN * 3);
    for (let i = 0; i < FN; i++) { fpos[i * 3] = (rnd() * 2 - 1) * 26; fpos[i * 3 + 1] = (rnd() * 2 - 1) * 16; fpos[i * 3 + 2] = (rnd() * 2 - 1) * 26; }
    const fgeo = new THREE.BufferGeometry(); fgeo.setAttribute('position', new THREE.BufferAttribute(fpos, 3));
    const flakes = new THREE.Points(fgeo, new THREE.PointsMaterial({ map: E.dotTex, color: 0xffffff, size: 0.22, transparent: true, opacity: 0.85, depthWrite: false, sizeAttenuation: true }));
    flakes.frustumCulled = false; g.add(flakes);

    // warmes Licht am Hof, damit er aus der Ferne leuchtet
    const beacon = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color: 0xffd9a0, transparent: true, opacity: 0.0, depthWrite: false }));
    beacon.position.set(0, 2.5, 0); beacon.scale.setScalar(26); g.add(beacon);
    return { g, clouds, flakes, fpos, beacon };
  }

  function caption(text) {
    const el = document.getElementById('introCap'); if (!el) return;
    el.style.opacity = 0;
    setTimeout(() => { el.textContent = text; el.style.opacity = text ? 1 : 0; }, text ? 350 : 0);
  }

  async function introFlight() {
    const DUR = 19;
    await E.fadeOut();
    const prevMode = E.game.mode; E.game.mode = 'title'; E.game.input = false;
    await E.loadWorld('hof');
    ['hud', 'inv', 'useHint'].forEach(id => { const n = document.getElementById(id); if (n) n.classList.add('hidden'); });
    julia.group.visible = false;
    const L = buildLandscape(E.game.root);
    const far0 = camera.far; camera.far = 700; camera.updateProjectionMatrix();
    const pts = PATH.concat([endPos()]).map(p => new THREE.Vector3(p[0], p[1], p[2]));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
    const hofT = new THREE.Vector3(0, 0.9, -1.2), look = new THREE.Vector3(), ahead = new THREE.Vector3();
    const T0 = 7.5;   // die Fahrt beginnt nach der Karte mitten im Tal
    let t = T0, done = false, skip = false, capI = -1, mapOn = true;
    const CAPS = [[T0 + 0.4, '… und von Köln auf den Hof.'], [12.6, 'Fronderath, am Morgen von Heiligabend'], [17.6, '']];

    if (!document.getElementById('introCss')) {
      const st = document.createElement('style'); st.id = 'introCss';
      st.textContent = `#introUi{position:fixed;inset:0;z-index:40;pointer-events:none;font-family:Fredoka,system-ui,sans-serif}
        #introUi .bar{position:absolute;left:0;right:0;height:9vh;background:#2b2440;transition:transform .9s ease}
        #introUi .bar.t{top:0;transform:translateY(-100%)}#introUi .bar.b{bottom:0;transform:translateY(100%)}
        #introUi.on .bar{transform:none}
        #introCap{position:absolute;left:0;right:0;bottom:calc(9vh + 26px);text-align:center;color:#fff;font-size:22px;font-weight:600;letter-spacing:.3px;text-shadow:0 2px 10px rgba(43,36,64,.95),0 0 3px #2b2440,0 0 16px rgba(43,36,64,.6);opacity:0;transition:opacity .35s;padding:0 24px}
        #introSkip{position:absolute;right:12px;top:calc(9vh + 12px);pointer-events:auto;border:0;background:rgba(255,255,255,.78);color:#5a4a6a;font:600 15px Fredoka,system-ui,sans-serif;padding:13px 18px;border-radius:999px}`;
      document.head.appendChild(st);
    }
    const ui = document.createElement('div'); ui.id = 'introUi';
    ui.innerHTML = '<div class="bar t"></div><div class="bar b"></div><div id="introCap"></div><button id="introSkip">Überspringen ›</button>';
    document.body.appendChild(ui);
    ui.querySelector('#introSkip').onclick = () => { skip = true; };

    E.game.cine = (dt) => {
      if (mapOn) return;
      if (!done) t += Math.min(dt, 0.05);
      const u = Math.min(1, t / DUR), e = u * u * (3 - 2 * u) * 0.35 + u * 0.65;   // fast gleichmäßig, weich an den Enden
      curve.getPoint(e, camera.position);
      curve.getPoint(Math.min(1, e + 0.13), ahead); ahead.y -= 1.0 * (1 - e);
      const k = sstep(0.3, 0.86, e);
      look.copy(ahead).lerp(hofT, k);
      camera.position.y += Math.sin(t * 0.9) * 0.18 * (1 - k);
      camera.up.set(Math.sin(t * 0.5 + 1) * 0.045 * (1 - k) + (1 - k) * 0.05 * Math.sin(e * 9), 1, 0).normalize();   // leichtes Kippen in den Kurven
      camera.lookAt(look);
      L.clouds.forEach(([cg, x0, sp]) => { cg.position.x = x0 + t * sp; });
      const fp = L.fpos; for (let i = 0; i < fp.length; i += 3) { fp[i + 1] -= dt * (1.4 + (i % 7) * 0.12); fp[i] += dt * 0.5; if (fp[i + 1] < -16) fp[i + 1] += 32; if (fp[i] > 26) fp[i] -= 52; }
      L.flakes.geometry.attributes.position.needsUpdate = true; L.flakes.position.copy(camera.position);
      L.beacon.material.opacity = 0.34 * sstep(0.25, 0.5, e) * (1 - sstep(0.72, 0.95, e));
      while (capI + 1 < CAPS.length && t >= CAPS[capI + 1][0]) { capI++; caption(CAPS[capI][1]); }
      if (u >= 1) done = true;
    };
    try { window.MUSIC && window.MUSIC.play('title'); } catch (e) {}
    ui.classList.add('on');
    // --- Teil 1: Landkarte. Ein Licht aus Hamburg (sie), eins aus Aachen (er), Treffpunkt Köln ---
    {
      const X = lon => ((lon - 5.5) * 30).toFixed(1), Y = lat => ((55.2 - lat) * 46).toFixed(1);
      const DE = [[8.6, 54.9], [9.9, 54.8], [11.0, 54.4], [12.5, 54.4], [14.2, 53.9], [14.4, 52.5], [14.7, 51.5], [15.0, 51.0], [13.8, 50.7], [12.3, 50.3], [13.8, 48.8], [13.0, 47.5], [11.0, 47.4], [10.2, 47.3], [8.6, 47.7], [7.6, 47.6], [8.2, 49.0], [6.4, 49.5], [6.1, 50.1], [6.0, 51.0], [6.1, 51.9], [7.0, 52.3], [7.1, 53.3], [8.2, 53.6], [8.9, 53.9]];
      const HH = [10.0, 53.55], AC = [6.08, 50.78], K = [6.96, 50.94], F = [7.5, 50.55];
      const P = c => X(c[0]) + ' ' + Y(c[1]);
      const map = document.createElement('div'); map.id = 'introMap';
      map.innerHTML = `<svg viewBox="-20 -10 330 390" preserveAspectRatio="xMidYMid meet">
        <path d="M${DE.map(P).join(' L')}Z" fill="#3b3a78" stroke="#8f8ad0" stroke-width="2.5" stroke-linejoin="round"/>
        <path id="imH" pathLength="1" d="M${P(HH)} Q${X(9.6)} ${Y(51.6)} ${P(K)}" fill="none" stroke="#ff8fb5" stroke-width="4" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>
        <path id="imA" pathLength="1" d="M${P(AC)} Q${X(6.5)} ${Y(51.25)} ${P(K)}" fill="none" stroke="#8fc0ff" stroke-width="4" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>
        <path id="imF" pathLength="1" d="M${P(K)} Q${X(7.5)} ${Y(51.0)} ${P(F)}" fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" stroke-dasharray="1" stroke-dashoffset="1"/>
        <g class="city" id="imcH"><circle cx="${X(HH[0])}" cy="${Y(HH[1])}" r="6" fill="#ff8fb5"/><text x="${+X(HH[0]) + 11}" y="${+Y(HH[1]) + 5}">Hamburg</text></g>
        <g class="city" id="imcA"><circle cx="${X(AC[0])}" cy="${Y(AC[1])}" r="6" fill="#8fc0ff"/><text x="${+X(AC[0]) - 4}" y="${+Y(AC[1]) + 24}">Aachen</text></g>
        <g class="city" id="imcK"><circle cx="${X(K[0])}" cy="${Y(K[1])}" r="6" fill="#fff"/><text x="${+X(K[0]) + 12}" y="${+Y(K[1]) - 8}">Köln</text><text id="imHeart" x="${X(K[0])}" y="${+Y(K[1]) - 14}" text-anchor="middle">♥</text></g>
        <g class="city" id="imcF"><path d="M${+X(F[0]) - 8} ${+Y(F[1]) + 6} v-9 l8 -8 l8 8 v9Z" fill="#ffe08a"/><text x="${+X(F[0]) + 13}" y="${+Y(F[1]) + 6}">Fronderath</text></g>
      </svg>`;
      if (!document.getElementById('introMapCss')) { const st = document.createElement('style'); st.id = 'introMapCss'; st.textContent = `#introMap{position:absolute;inset:0;background:radial-gradient(circle at 50% 40%,#2f2b66,#17142f);display:flex;align-items:center;justify-content:center;transition:opacity .9s}
        #introMap svg{width:min(92vw,60vh);height:auto;overflow:visible;transition:transform 2.6s ease-in-out;transform-origin:26% 55%}
        #introMap path[id]{transition:stroke-dashoffset 2.6s ease-in-out;filter:drop-shadow(0 0 5px currentColor)}
        #introMap .city{opacity:0;transition:opacity .6s}#introMap .city.on{opacity:1}
        #introMap text{fill:#fff;font:600 17px Fredoka,system-ui,sans-serif;paint-order:stroke;stroke:#17142f;stroke-width:4px}
        #imHeart{fill:#ff6f9f!important;font-size:30px!important;opacity:0;transition:opacity .5s,transform .5s;transform-box:fill-box;transform-origin:center;transform:scale(.3)}
        #imHeart.on{opacity:1;transform:scale(1);animation:imBeat 1s ease-in-out infinite .5s}@keyframes imBeat{50%{transform:scale(1.25)}}
        #introMap.zoom svg{transform:scale(2.4)}#imcA text,#imcH text{transition:opacity .6s}#introMap.zoom #imcA text,#introMap.zoom #imcH text{opacity:0}`; document.head.appendChild(st); }
      ui.insertBefore(map, ui.firstChild); ui.style.zIndex = 60;   // über der Kreisblende, die noch geschlossen ist
      const q = id => map.querySelector('#' + id), on = id => q(id).classList.add('on'), draw = id => { q(id).style.strokeDashoffset = 0; };
      const wait = async sec => { const t1 = performance.now() + sec * 1000; while (performance.now() < t1 && !skip) await E.sleep(60); };
      const steps = [
        [0.5, () => { on('imcH'); caption('Hamburg. Hier fängt ihre Geschichte an.'); }],
        [2.3, () => { on('imcA'); caption('Aachen. Hier fängt seine an.'); }],
        [2.3, () => { on('imcK'); draw('imH'); draw('imA'); caption('Zwei Wege, ein Ziel: Köln.'); }],
        [2.9, () => { on('imHeart'); try { E.Sound.heart ? E.Sound.heart() : E.Sound.success(); } catch (e) {} caption('Ein Wisch nach rechts.'); }],
        [2.2, () => { on('imcF'); draw('imF'); map.classList.add('zoom'); caption('Und von Köln aus gemeinsam weiter …'); }],
        [3.0, () => {}]
      ];
      for (const [sec, fn] of steps) { await wait(sec); if (skip) break; fn(); }
      caption(''); mapOn = false;
      E.game.cine(0);
      if (!skip) { await E.fadeIn(); map.style.opacity = 0; setTimeout(() => { map.remove(); ui.style.zIndex = ''; }, 950); } else { map.remove(); ui.style.zIndex = ''; }
    }
    while (!done && !skip) await E.sleep(80);
    if (!skip) await E.sleep(900);
    ui.classList.remove('on'); caption('');
    await E.fadeOut();
    E.game.cine = null; camera.up.set(0, 1, 0); camera.far = far0; camera.updateProjectionMatrix();
    julia.group.visible = true; ui.remove(); E.game.mode = prevMode;
  }

  E.EXT.onNewGame.push(introFlight);
  E.introFlight = introFlight; E.introLand = { build: buildLandscape, height };
  if (location.hash === '#flug') setTimeout(async () => { const t = document.getElementById('title'); if (t) t.classList.add('hidden'); await introFlight(); await E.goPlace(E.EXT.startPlace || 'hof'); }, 1500);
}
