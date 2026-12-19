/* x_core.js: gemeinsame Helfer für alle Erweiterungsmodule (Truhe, Hunde, Tür, Raum, Laterne) */
export default function install(E) {
  const { THREE, G, mk, grp, M } = E;

  /* ---------------- Laterne ---------------- */
  E.lantern = (R, x, y, z, color = 0xffc98a, intensity = 1.2) => {
    const l = new THREE.PointLight(color, intensity * 6, 9, 1.6); l.position.set(x, y, z); R.add(l);
    mk(G.sphereLo, color, { x, y, z, s: 0.09, mat: { basic: true }, nocast: true }, R);
    try { E.halo && E.halo(R, x, y, z, 0.9, color, 0.5); } catch (e) {}
    return l;
  };

  /* ---------------- Innenraum ---------------- */
  E.room = (R, { w = 11.6, d = 11.6, floor = 0xe8c79c, wall = 0xfff1df, wallH = 3.5 } = {}) => {
    const f = mk(G.rboxS, floor, { y: 0.03, sx: w, sy: 0.12, sz: d, cast: false, recv: true }, R);
    const back = mk(G.rboxS, wall, { y: wallH / 2, z: -d / 2 + 0.05, sx: w, sy: wallH, sz: 0.25 }, R);
    const left = mk(G.rboxS, wall, { x: -w / 2 + 0.05, y: wallH / 2, sx: 0.25, sy: wallH, sz: d }, R);
    return { floor: f, back, left };
  };

  /* ---------------- Tür ---------------- */
  E.door = (R, x, z, o = {}) => {
    const w = o.w || 1.3, h = o.h || 2.3, low = h < 1.6;
    const g = grp(R, x, 0, z, o.ry || 0);
    const frame = 0x6b4a36;
    [-1, 1].forEach(s => mk(G.rboxS, frame, { x: s * (w / 2 + 0.1), y: h / 2 + 0.06, sx: 0.2, sy: h + 0.12, sz: 0.22 }, g));
    if (!low) mk(G.rboxS, frame, { y: h + 0.12, sx: w + 0.4, sy: 0.2, sz: 0.22 }, g);
    if (low) { for (let i = 0; i < 5; i++) mk(G.rboxS, o.color || 0xe9dccb, { x: -w / 2 + (i + 0.5) * w / 5, y: h / 2, sx: w / 5 - 0.06, sy: h, sz: 0.08 }, g); mk(G.box, frame, { y: h * 0.7, z: 0.05, sx: w, sy: 0.08, sz: 0.04 }, g); }
    else {
      mk(G.rboxS, o.color || 0x8a5a3a, { y: h / 2, z: 0.02, sx: w, sy: h - 0.06, sz: 0.1 }, g);
      [0.3, 0.72].forEach(k => mk(G.rboxS, 0xffffff, { y: h * k, z: 0.085, sx: w * 0.7, sy: h * 0.28, sz: 0.02, mat: { opacity: 0.13 }, nocast: true }, g));
      mk(G.sphereLo, 0xf3c25a, { x: w * 0.36, y: Math.min(1.1, h * 0.5), z: 0.13, s: 0.065 }, g);
    }
    if (o.label) {
      const s = new THREE.Mesh(G.plane, E.textSign(o.label, { color: '#7a5a44', border: '#ead9c4' }));
      s.scale.set(Math.max(1.2, w * 0.95), 0.46, 1); s.position.set(0, h + (low ? 0.75 : 0.55), 0.14); g.add(s);
      if (low) mk(G.cylLo, frame, { y: h + 0.25, sx: 0.04, sy: 0.6, sz: 0.04 }, g);
    }
    E.hot(o.id, g, {
      hy: h * 0.5, r: Math.max(0.85, w * 0.6), sy: h + 0.5, reach: 2.4, fallbackDesc: [],
      act: async () => {
        const why = o.when && o.when(); if (why) { E.Sound.buzz(); await E.dialog([why]); return; }
        (E.Sound.door ? E.Sound.door() : E.Sound.whoosh()); await E.goPlace(o.to, { from: E.state.place });
      }
    });
    return g;
  };

  /* ---------------- Schatztruhe ---------------- */
  E.chest = (R, x, z, o = {}) => {
    const key = 'chest_' + o.id;
    const g = grp(R, x, 0, z, o.ry || 0);
    const wood = 0x9a6234, woodL = 0xb87c46, gold = 0xf1c04f;
    mk(G.rbox, wood, { y: 0.34, sx: 1.05, sy: 0.62, sz: 0.72 }, g);
    [-0.36, 0.36].forEach(bx => mk(G.rboxS, gold, { x: bx, y: 0.34, sx: 0.1, sy: 0.66, sz: 0.76 }, g));
    mk(G.rboxS, 0x5a3a22, { y: 0.06, sx: 1.12, sy: 0.12, sz: 0.8 }, g);
    const lid = grp(g, 0, 0.64, -0.36);
    const lidGeo = new THREE.CylinderGeometry(0.37, 0.37, 1.07, 18, 1, false, 0, Math.PI);
    mk(lidGeo, woodL, { z: 0.36, rz: Math.PI / 2, ry: 0 }, lid).rotation.set(0, 0, Math.PI / 2);
    lid.children[0].rotation.set(-Math.PI / 2, 0, Math.PI / 2);
    [-0.36, 0.36].forEach(bx => { const b = mk(new THREE.CylinderGeometry(0.385, 0.385, 0.1, 18, 1, false, 0, Math.PI), gold, { x: bx, z: 0.36 }, lid); b.rotation.set(-Math.PI / 2, 0, Math.PI / 2); });
    mk(G.rboxS, 0x7a4c28, { y: 0.02, z: 0.36, sx: 1.09, sy: 0.08, sz: 0.76 }, lid);
    // Herz-Schloss
    const lock = grp(g, 0, 0.58, 0.385);
    mk(G.rboxS, gold, { sx: 0.24, sy: 0.26, sz: 0.06 }, lock);
    [-1, 1].forEach(s => mk(G.sphereLo, 0xe0648f, { x: s * 0.04, y: 0.03, z: 0.04, s: 0.05 }, lock));
    mk(G.coneLo, 0xe0648f, { y: -0.035, z: 0.04, sx: 0.075, sy: 0.1, sz: 0.04, rz: Math.PI }, lock);
    // Schimmer im Inneren + Lichtstrahl
    const glow = mk(G.plane, new THREE.MeshBasicMaterial({ color: 0xfff0b0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending }), { y: 0.66, rx: -Math.PI / 2, sx: 0.9, sy: 0.6, nocast: true }, g);
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    const beam = mk(new THREE.CylinderGeometry(0.75, 0.3, 3.2, 20, 1, true), beamMat, { y: 2.2, nocast: true }, g);
    const open = () => E.flag(key);
    if (open()) { lid.rotation.x = -1.15; lock.visible = false; }
    E.addCollider(x, z, 0.62);
    let bob = 0;
    E.onUpdate((dt, t) => { if (!open()) { bob = Math.sin(t * 2.2 + x) * 0.012; g.scale.set(1 + bob, 1 - bob, 1 + bob); } });
    const hid = /truhe|chest/.test(o.id) ? o.id : 'truhe_' + o.id;
    const hs = E.hot(hid, g, {
      hy: 0.5, r: 0.75, sy: 1.5, reach: 2.1, fallbackDesc: [], repeatDesc: false,
      act: async () => {
        if (open()) { if (o.heart && !E.state.hearts.includes(o.heart)) { await E.addHeart(o.heart); return; } await E.dialog([o.emptyText || 'Die Truhe ist leer. Was drin war, trägst du längst bei dir.']); return; }
        const why = o.locked && o.locked(); if (why) { E.Sound.buzz(); await E.tween(0.35, k => { g.rotation.z = Math.sin(k * Math.PI * 4) * 0.05 * (1 - k); }); await E.dialog([why]); return; }
        E.setFlag(key); g.scale.set(1, 1, 1);
        try { window.MUSIC && window.MUSIC.stinger && window.MUSIC.stinger('chest'); } catch (e) {}
        // Spannung: Rütteln, dann Deckel auf, Licht
        await E.tween(0.9, k => { g.rotation.z = Math.sin(k * Math.PI * 9) * 0.035; g.position.y = Math.abs(Math.sin(k * Math.PI * 4)) * 0.05; });
        g.rotation.z = 0; g.position.y = 0; lock.visible = false;
        E.Sound.pick();
        await E.tween(0.8, k => { const e = E.easeOutBack(k); lid.rotation.x = -1.15 * e; glow.material.opacity = k * 0.9; beamMat.opacity = k * 0.42; });
        E.burst('stars', 36);
        await E.sleep(650);
        if (o.item) E.addItem(o.item);
        if (o.heart) await E.addHeart(o.heart);
        if (o.onOpen) await o.onOpen();
        E.tween(1.4, k => { beamMat.opacity = 0.42 * (1 - k); glow.material.opacity = 0.9 - k * 0.6; });
      }
    });
    hs.group = g; hs.lid = lid;
    return hs;
  };

  /* ---------------- Hunde ---------------- */
  const DOGS = {
    balu: { s: 1.15, body: 0x2b282d, patch: 0xffffff, ear: 0x1f1c21, fluffy: true, big: true },
    bella: { s: 1.05, body: 0xf0dfc0, patch: 0xf7ecd8, ear: 0xe2c89c, fluffy: true, big: true },
    max: { s: 0.8, body: 0x242226, patch: 0x242226, ear: 0x19171a, fluffy: false }
  };
  E.makeDog = ({ kind = 'balu', scale } = {}) => {
    const d = DOGS[kind] || DOGS.balu, s = scale || d.s;
    const group = new THREE.Group(), b = grp(group); b.scale.setScalar(s);
    const torso = grp(b, 0, 0.62, 0);
    mk(G.sphere, d.body, { sx: 0.36, sy: 0.34, sz: 0.62 }, torso);
    mk(G.sphere, d.patch, { y: -0.06, z: 0.3, sx: 0.31, sy: 0.3, sz: 0.34 }, torso);           // Brust
    if (kind === 'balu') { mk(G.sphere, 0xffffff, { y: 0.02, z: -0.05, sx: 0.37, sy: 0.3, sz: 0.2 }, torso); }
    if (d.fluffy) [-1, 1].forEach(k => mk(G.sphere, d.body, { x: k * 0.2, y: -0.12, z: -0.3, s: 0.22 }, torso));
    const legs = [[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([lx, lz]) => {
      const p = grp(b, lx * 0.2, 0.42, lz * 0.36);
      mk(E.capsule(0.09, 0.26), lz > 0 || kind !== 'balu' ? d.body : d.body, { y: -0.2 }, p);
      mk(G.sphere, kind === 'balu' ? 0xffffff : d.patch, { y: -0.38, z: 0.03, sx: 0.11, sy: 0.07, sz: 0.14 }, p);
      return p;
    });
    const head = grp(b, 0, 0.98, 0.58);
    mk(G.sphere, d.body, { s: 0.3 }, head);
    mk(G.sphere, kind === 'max' ? 0x2e2b30 : d.patch, { y: -0.07, z: 0.24, sx: 0.17, sy: 0.14, sz: 0.2 }, head); // Schnauze
    if (kind === 'balu') mk(G.sphere, 0xffffff, { y: 0.1, z: 0.2, sx: 0.07, sy: 0.2, sz: 0.12 }, head);           // Blesse
    mk(G.sphereLo, 0x1a1418, { y: -0.03, z: 0.43, s: 0.055 }, head);
    [-1, 1].forEach(k => {
      mk(G.sphereLo, kind === 'bella' ? 0x3a2a22 : 0x120e10, { x: k * 0.12, y: 0.07, z: 0.25, s: 0.042 }, head);
      mk(G.sphereLo, 0xffffff, { x: k * 0.11, y: 0.085, z: 0.285, s: 0.014, mat: { basic: true } }, head);
    });
    const ears = [-1, 1].map(k => { const e = grp(head, k * 0.25, 0.1, -0.02); mk(G.sphere, d.ear, { y: -0.13, sx: 0.09, sy: 0.2, sz: 0.13 }, e); e.rotation.z = k * 0.25; return e; });
    const tongue = mk(G.sphere, 0xf08aa0, { y: -0.17, z: 0.33, sx: 0.05, sy: 0.02, sz: 0.08 }, head);
    const tail = grp(b, 0, 0.78, -0.58);
    mk(E.capsule(0.07, 0.3), d.body, { y: 0.16, z: -0.08, rx: -0.6 }, tail);
    mk(G.sphere, kind === 'balu' ? 0xffffff : d.patch, { y: 0.34, z: -0.2, s: 0.09 }, tail);
    if (kind === 'max') { const col = mk(new THREE.TorusGeometry(0.2, 0.035, 6, 16), 0xe0483f, { y: 0.82, z: 0.42, rx: Math.PI / 2.4 }, b); col.castShadow = false; }
    try { const sh = E.blobShadow && E.blobShadow(group, 0.55 * s, 0.22); if (sh) sh.position.y = 0.02; } catch (e) {}
    const st = { wagT: 0, sit: false, lie: false, pose: 0, lieK: 0, phase: Math.random() * 6, moving: false, target: null, speed: 3.2, res: null, follow: null, dist: 1.6, barkT: 0 };
    const api = {
      group, kind, radius: 0.5 * s,
      wag() { st.wagT = 1.6; },
      sit(on = true) { st.sit = !!on; if (on) st.lie = false; },
      lie(on = true) { st.lie = !!on; if (on) st.sit = false; },
      bark() { st.barkT = 0.35; const f = kind === 'max' ? 420 : kind === 'bella' ? 300 : 190; E.Sound.tone(f, .09, 'square', .07, 0, .7); E.Sound.tone(f * .9, .11, 'square', .06, .14, .7); },
      moveTo(x, z, speed) { st.sit = st.lie = false; st.target = { x, z }; st.speed = speed || 3.2; if (st.res) st.res(); return new Promise(r => { st.res = r; }); },
      follow(target, dist = 1.6) { st.follow = target || null; st.dist = dist; if (target) { st.sit = st.lie = false; } else { st.target = null; if (st.res) { st.res(); st.res = null; } } },
      update(dt, t) {
        const p = group.position;
        let tgt = st.target;
        if (st.follow) { const f = st.follow.position, dx = f.x - p.x, dz = f.z - p.z, dd = Math.hypot(dx, dz); tgt = dd > st.dist ? { x: f.x - dx / dd * st.dist * 0.8, z: f.z - dz / dd * st.dist * 0.8 } : null; }
        st.moving = false;
        if (tgt) {
          const dx = tgt.x - p.x, dz = tgt.z - p.z, dd = Math.hypot(dx, dz);
          if (dd < 0.12) { if (!st.follow) { st.target = null; if (st.res) { const r = st.res; st.res = null; r(); } } }
          else { const stp = Math.min(dd, st.speed * dt); p.x += dx / dd * stp; p.z += dz / dd * stp; st.moving = true; const yaw = Math.atan2(dx, dz); let da = yaw - group.rotation.y; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; group.rotation.y += da * Math.min(1, dt * 10); }
        }
        if (st.moving) st.phase += dt * 11;
        const sw = st.moving ? Math.sin(st.phase) * 0.6 : 0;
        const poseT = st.lie ? 1 : 0, sitT = st.sit ? 1 : 0;
        st.lieK += (poseT - st.lieK) * Math.min(1, dt * 6); st.pose += (sitT - st.pose) * Math.min(1, dt * 6);
        legs[0].rotation.x = sw - st.lieK * 1.4; legs[1].rotation.x = -sw - st.lieK * 1.4; legs[2].rotation.x = -sw + st.pose * 1.2 + st.lieK * 1.4; legs[3].rotation.x = sw + st.pose * 1.2 + st.lieK * 1.4;
        b.position.y = (st.moving ? Math.abs(Math.sin(st.phase)) * 0.05 : Math.sin(t * 2 + st.phase) * 0.008) * s - st.lieK * 0.3 * s;
        torso.rotation.x = -st.pose * 0.42; torso.position.y = 0.62 - st.pose * 0.1;
        head.position.y = 0.98 - st.lieK * 0.14 + st.pose * 0.06; head.rotation.x = st.lieK * 0.15 + (st.barkT > 0 ? -0.35 : 0) + Math.sin(t * 1.3 + st.phase) * 0.04; head.rotation.z = Math.sin(t * 0.7 + st.phase) * 0.06;
        if (st.barkT > 0) st.barkT -= dt;
        if (st.wagT > 0) st.wagT -= dt;
        const wagAmp = st.wagT > 0 ? 0.9 : st.moving ? 0.5 : 0.22;
        tail.rotation.z = Math.sin(t * (st.wagT > 0 ? 18 : 7) + st.phase) * wagAmp; tail.position.y = 0.78 - st.pose * 0.3 - st.lieK * 0.05;
        ears.forEach((e, i) => { e.rotation.x = Math.sin(t * 2 + i) * 0.05 + (st.moving ? Math.sin(st.phase * 2) * 0.15 : 0); });
        tongue.visible = st.moving || st.wagT > 0 || Math.sin(t * 0.5 + st.phase) > 0.3;
      }
    };
    return api;
  };
  E.dogs = { balu: E.makeDog({ kind: 'balu' }), bella: E.makeDog({ kind: 'bella' }), max: E.makeDog({ kind: 'max' }) };
  const por = (bg, fur, muzzle, ear) => `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="${bg}" opacity=".35"/><ellipse cx="13" cy="32" rx="8" ry="16" fill="${ear}"/><ellipse cx="51" cy="32" rx="8" ry="16" fill="${ear}"/><circle cx="32" cy="34" r="20" fill="${fur}"/><ellipse cx="32" cy="43" rx="11" ry="10" fill="${muzzle}"/><circle cx="24" cy="30" r="2.8" fill="#1a1418"/><circle cx="40" cy="30" r="2.8" fill="#1a1418"/><circle cx="25" cy="29" r="1" fill="#fff"/><circle cx="41" cy="29" r="1" fill="#fff"/><ellipse cx="32" cy="38" rx="4.2" ry="3.2" fill="#1a1418"/><path d="M27 45 Q32 51 37 45" stroke="#1a1418" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="49" rx="3" ry="2.5" fill="#f08aa0"/></svg>`;
  E.SPEAKERS.Balu = { color: '#8fa3c8', svg: por('#8fa3c8', '#2b282d', '#ffffff', '#1f1c21').replace('<circle cx="32" cy="34" r="20" fill="#2b282d"/>', '<circle cx="32" cy="34" r="20" fill="#2b282d"/><path d="M28 14 Q32 30 28 40 L36 40 Q32 30 36 14Z" fill="#fff"/>') };
  E.SPEAKERS.Bella = { color: '#e8c98a', svg: por('#e8c98a', '#f0dfc0', '#f8efdd', '#e2c89c') };
  E.SPEAKERS.Max = { color: '#9a9aa8', svg: por('#b9b9c6', '#242226', '#34313a', '#19171a') };

  try { window.MUSIC && window.MUSIC.setMuted(E.Sound.muted); } catch (e) {}
}
