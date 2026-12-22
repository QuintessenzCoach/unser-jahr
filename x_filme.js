/* x_filme.js: Drehbücher der acht Pannenfilme (Bühne und Kamera siehe x_outtakes.js).
   takes: Klappen [von, bis] · cams: Schnitte · say: Untertitel · fx: Töne · replay: Wiederholung · regie: Kater Theo */
export default function install(E) {
  const { THREE, G, mk, grp, julia, jannis, lotti, lene } = E, C = E.CHAR, FILMS = E.FILMS;
  const { PI, mix, rampL, ramp, within, wob, hash, arc, path, toss, sfx, act, actDog, dog, cast, find, hide, pivot, tip, swarm, sign, puff, clamp01 } = E.stage;
  const at = (x, z, tx, tz) => ({ x, z, ry: Math.atan2(tx - x, tz - z) });
  const box = (sx, sy, sz) => new THREE.BoxGeometry(sx, sy, sz);
  const steps = (t, a, b, f) => within(t, a, b) ? Math.sin(t * f) : 0;

  /* 1 ---------------- Wohnzimmer: Der Quietschball ---------------- */
  FILMS.wohnzimmer = {
    music: 'wohnzimmer', takes: [[0, 9.4], [10, 24.2]], replay: { a: 15.7, b: 17.35, rate: 0.3, cam: { l: [-2.2, 1.3, -1.4], w: 4.2, w2: 3.2, yaw: 0.55, yaw2: 0.1, pitch: 0.12 } },
    regie: ['nick', 'Miau. Gekauft. Nächste Szene.'], shakes: [[13.6, 0.08], [15.2, 0.1], [16.75, 0.34]],
    build(R) {
      hide(R, [-2.8, -3.1, 2], [1.6, -2.2, 0.8, 1.2]);
      const tree = pivot(R, find(R, -4.0, -3.8, 3), -4.0, 0, -3.8), bella = dog(R, 'bella'), balu = dog(R, 'balu');
      cast(R, julia, jannis);
      const ball = mk(G.sphere, 0xe8485a, { s: 0.15 }, R), stripe = mk(G.torus, 0xffe08a, { s: 0.14 }, ball); stripe.scale.set(1, 1, 1.4);
      const star = grp(R); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; mk(G.coneLo, 0xffd45a, { x: Math.sin(a) * 0.16, y: Math.cos(a) * 0.16, sx: 0.1, sy: 0.24, sz: 0.06, rz: -a }, star); } mk(G.sphere, 0xffd45a, { sx: 0.13, sy: 0.13, sz: 0.07 }, star);
      const qs = [2.2, 2.9, 3.7, 5.0, 5.25, 5.5, 5.7, 5.88, 6.04, 6.18, 6.32, 6.46, 6.6, 22.6, 23.0, 23.25], cols = [0xe8485a, 0x4f9ad8, 0xffd45a, 0x7cc86a];
      cols.forEach((c, k) => swarm(R, 9, G.sphereLo, E.M(c), (i, t) => { if (t < 16.75 || t > 24.3) return null; const n = i * 4 + k, a = hash(n) * PI * 2, v = 1.6 + hash(n + 40) * 3.2; const p = toss(t, 16.75, [-2.3 + hash(n + 3) - 0.5, 0.7, -1.8], [Math.cos(a) * v, 2.5 + hash(n + 9) * 3.4, Math.abs(Math.sin(a)) * v], { floor: 0.11, rest: 0.6 }); return { ...p, x: Math.max(-5.4, p.x), s: 0.11 }; }));
      const bang = sign(R, '!', '#ffe08a', 1.1), hm = sign(R, '?', '#fff', 0.9);
      return (t, dt) => {
        const two = t >= 9.7, u = two ? t - 10 : t;
        // Bella
        const bp = two ? path(t, [[10, 1.35, 1.7]], -1.95) : path(t, [[0.2, 4.4, 3.2], [1.8, 1.35, 1.7]], -1.95);
        const sq = Math.max(0, ...qs.map(q => within(t, q, q + 0.16) ? Math.sin((t - q) / 0.16 * PI) : 0)), away = ramp(t, 4.0, 4.4) * (1 - ramp(t, 6.7, 7.1));
        actDog(bella, { ...bp, sit: !bp.walk, turn: away * 0.9 + (two ? ramp(t, 15.6, 16) * -0.9 : 0), nod: -sq * 0.16, tilt: ramp(t, 7.2, 7.6) * (two ? 0 : 0.4) + ramp(t, 20, 20.4) * 0.4 }, t, dt);
        // Ball: im Maul, dann fallen gelassen Richtung Baum, am Ende wieder im Maul
        const inMouth = !two || t < 11.4 || t > 21.6;
        if (inMouth) { bella.head.updateWorldMatrix(true, false); ball.position.set(0, -0.13, 0.47); bella.head.localToWorld(ball.position); }
        else { const p = toss(t, 11.4, [0.95, 1.0, 1.55], [-0.95, 1.6, -0.85], { floor: 0.15, rest: 0.78, n: 9 }); ball.position.set(Math.max(p.x, -3.2), p.y, Math.max(p.z, -2.2)); }
        ball.scale.set(0.15 * (1 + sq * 0.5), 0.15 * (1 - sq * 0.55), 0.15 * (1 + sq * 0.5)); ball.rotation.set(t * (inMouth ? 0 : 6), 0, t * (inMouth ? 0 : 4));
        // Balu: Anlauf, sammelt Julia ein, ab in den Baum
        const fly = rampL(t, 13.6, 14.2), rp = path(t, [[12.4, 5.6, 2.6], [13.6, 0.5, 1.15], [15.2, -3.0, -2.3]], 0.5), on = two && t > 12.3;
        balu.group.visible = on; const imp = arc(t, 15.2, 15.5, 1);
        actDog(balu, { ...rp, run: rp.walk, sit: t > 17.6, pitch: imp * 0.5, turn: t > 18 ? Math.sin(t * 2) * 0.3 : 0 }, t, dt);
        // Julia: steht, wird aufgeladen, reitet
        const ride = two && t > 14.2, up = two && within(t, 13.6, 14.2);
        if (ride) { const s = Math.sin(rp.ry), c = Math.cos(rp.ry); act(julia, { x: rp.x - s * 0.1, z: rp.z - c * 0.1, y: 0.42 + (t < 15.2 ? Math.abs(Math.sin(t * 10)) * 0.14 : 0), ry: rp.ry, l0: -1.25, l1: -1.25, lean: imp * 0.4, a0: t < 15.4 ? [0, -2.4] : undefined, a1: t < 15.4 ? [0, 2.4] : undefined, wide: t < 17.6 ? 1 : 0, noblob: true }); }
        else if (up) act(julia, { x: mix(0, 0.5, fly) - fly * 0.3, z: mix(1.0, 1.15, fly) - fly * 0.4, y: Math.sin(fly * PI) * 1.5 + fly * 0.42, ry: mix(0.9, -2.4, fly), a0: [0, -2.3], a1: [0, 2.3], l0: -1.2 * fly, l1: -1.2 * fly, wide: 1 });
        else act(julia, { x: 0, z: 1.0, ry: 0.95, a1: (two ? within(t, 10.2, 11.5) : within(t, 2.4, 6.7)) ? [-1.25, 0.1] : undefined, lean: (two ? 0.08 : ramp(t, 2.2, 2.6) * 0.16 * (1 - ramp(t, 6.7, 7.1))), head: [t > 7 && !two ? -0.05 : 0.12, t > 7 && !two ? -0.7 : 0, 0] });
        // Baum kippt
        const f = ramp(t, 15.6, 16.2) * 0.16 + Math.pow(rampL(t, 16.2, 16.75), 2.2) * 1.23 + wob(t, 16.75, 22, 5) * 0.07 + wob(t, 15.2, 30, 7) * 0.09;
        tip(tree, 2.5, 2.35, two ? f : 0);
        // Jannis, ahnungslos
        const down = two && t > 16.72;
        if (two) act(jannis, down ? { x: -1.55, z: -1.35, lean: -PI / 2, y: 0.3, ry: 0.8, l0: steps(t, 17.6, 18.3, 16) * 0.3 - 0.1, l1: -steps(t, 17.6, 18.3, 16) * 0.3 - 0.1, noblob: true } : { x: -1.9, z: -1.6, ry: 0.35, a1: [-1.5, -0.35], head: [0, t > 16.3 ? -0.9 : 0, 0], wide: t > 16.3 ? 1 : 0 });
        else act(jannis, { x: -2.0, z: 0.7, ry: 1.2, a1: within(t, 3.2, 5.4) ? [-1.3 + Math.sin(t * 9) * 0.25, 0.1] : undefined });
        // Stern landet auf Balu
        if (two && t > 16.75) { if (t < 17.55) { const k = rampL(t, 16.75, 17.55); star.position.set(mix(-1.6, balu.group.position.x + 0.3, k), 0.8 + Math.sin(k * PI) * 2.1 + k * 0.95, mix(-1.6, balu.group.position.z + 0.35, k)); star.rotation.set(0, 0, k * 9); } else { balu.head.updateWorldMatrix(true, false); star.position.set(0, 0.42, -0.02); balu.head.localToWorld(star.position); star.rotation.set(0, 0, 0.2); } star.visible = true; } else star.visible = false;
        bang(t, 16.25, 16.75, -1.9, 2.95, -1.6); hm(t, 7.0, 8.4, 1.3, 2.0, 1.7);
      };
    },
    cams: [[0, { l: [0.6, 1.0, 1.1], w: 5.2, w2: 4.2, yaw: 0.1, pitch: 0.24 }], [2.1, { l: [0.75, 1.15, 1.4], w: 2.3, w2: 2.0, yaw: 0.05, pitch: 0.08 }], [3.2, { l: [-1.9, 1.75, 0.7], w: 1.9, yaw: 0.55, pitch: 0.05 }], [4.9, { l: [0.85, 1.12, 1.45], w: 1.7, w2: 0.95, yaw: 0.1, pitch: 0.05, lin: 1 }], [6.8, { l: [0.65, 1.2, 1.3], w: 3.3, w2: 3.0, yaw: 0.05, pitch: 0.14 }],
      [10, { l: [0.6, 1.0, 1.3], w: 3.4, yaw: 0.05, pitch: 0.16 }], [12.35, { l: [2.6, 0.9, 1.9], l2: [0.6, 1.3, 1.2], w: 4.2, yaw: 0.35, pitch: 0.1, until: 13.5 }], [14.0, { l: [-0.4, 1.4, 0.3], l2: [-2.6, 1.5, -1.6], w: 4.6, yaw: 0.5, pitch: 0.18, until: 15.2 }], [15.55, { l: [-2.3, 1.9, -2.0], w: 5.0, w2: 4.6, yaw: 0.25, pitch: 0.12 }], [17.6, { l: [-1.5, 0.7, -1.0], w: 3.0, w2: 2.6, yaw: 0.55, pitch: 0.42 }], [19.9, { l: [-3.0, 1.6, -2.2], w: 2.8, w2: 2.5, yaw: 0.35, pitch: 0.12 }], [22.3, { l: [0.95, 1.1, 1.55], w: 1.9, w2: 1.4, yaw: -0.75, pitch: 0.06 }]],
    say: [[0.3, 'Bella legt Julia den Ball vor die Füße. Mehr steht nicht im Drehbuch.', 1.8], [2.2, 'Bella: Quietsch.', 1], [3.25, 'Jannis: Bella. Ablegen. Aaablegen.', 1.6], [4.95, 'Bella: Quietsch. Quietsch. Quietschquietschquietsch.', 1.8], [6.9, 'Julia: Ich glaube, sie hat ihren Text vergessen.', 2.3], [10.2, 'Julia: Und jetzt … ablegen.', 1.2], [11.5, 'Julia: Jaaa! Brave Bella!', 1.0], [12.6, 'Balu: WUFF!', 0.9], [13.7, 'Julia: Balu, neiiiin!', 1.4], [15.55, 'Jannis: Ich finde, das war doch schon ganz …', 1.15], [17.75, 'Jannis: „Ablegen“ war anders gemeint.', 2.1], [20.0, 'Julia: Sie hat ihn abgelegt. Das zählt.', 2.2], [22.5, 'Bella: Quietsch.', 1.4]],
    fx: [[2.2, 'squeak'], [2.9, 'squeak'], [3.7, 'squeak'], ...[5.0, 5.25, 5.5, 5.7, 5.88, 6.04, 6.18, 6.32, 6.46, 6.6].map(t => [t, 'squeak']), [11.55, 'boing'], [12.5, () => E.dogs.balu.bark()], [13.6, () => { sfx.boing(); sfx.scratch(); window.MUSIC && window.MUSIC.duck(0.12); puff(0.4, 0.3, 1.1, 0.8, 10); }], [15.2, () => { sfx.thud(); puff(-3.1, 0.5, -2.4, 0.8, 8); }], [15.6, 'creak'], [16.2, 'fall'], [16.75, () => { sfx.crash(); for (let i = 0; i < 6; i++) puff(-3.4 + i * 0.45, 0.3, -3 + i * 0.4, 1.0, 6); }], [17.55, 'ding'], [22.6, 'squeak'], [23.0, 'squeak'], [23.25, 'squeak']]
  };

  /* 2 ---------------- Hof: Die Möhrennase ---------------- */
  FILMS.hof = {
    music: 'hof', takes: [[0, 9.6], [10, 24.6]], replay: { a: 14.1, b: 15.3, rate: 0.22, cam: { l: [0.2, 1.6, 0.8], w: 4.4, w2: 3.6, yaw: -0.45, yaw2: 0.25, pitch: 0.06 } },
    regie: ['pfote', 'Ich kann da nicht hinsehen.'], shakes: [[14.72, 0.3], [16.3, 0.05]], dark: t => within(t, 23.35, 30) ? 1 : 0,
    build(R) {
      hide(R, [-6.4, 1.0, 1.5]);
      const S = 1.25, white = 0xffffff, X = 0, Z = 0.6;
      const base = grp(R), head = grp(R), hat = grp(R), nose = grp(R);
      const lump = mk(G.sphere, E.M(0xffffff, { snow: true }), { s: 0.6 * S }, base);
      [0.42, 0.62, 0.82].forEach(y => mk(G.sphereLo, 0x3d3442, { y: (y - 0.55) * S, z: 0.58 * S - Math.abs(y - 0.62) * 0.2, s: 0.05 * S, nocast: true }, base));
      const twigs = [-1, 1].map(k => { const g = grp(base, k * 0.5 * S, 0.45 * S, 0); mk(G.cylLo, 0x8a5a3a, { x: k * 0.28, y: 0.12, sx: 0.03, sy: 0.75, sz: 0.03, rz: -k * 1.1 }, g); return g; });
      mk(G.sphere, E.M(0xffffff, { snow: true }), { s: 0.42 * S }, head); [-1, 1].forEach(k => mk(G.sphereLo, 0x2d2230, { x: k * 0.14 * S, y: 0.15 * S, z: 0.37 * S, s: 0.05 * S, nocast: true }, head));
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.3; mk(G.sphereLo, 0x3d3442, { x: Math.sin(a) * 0.24 * S, y: (-0.11 - Math.cos(a * 2) * 0.05) * S, z: 0.375 * S, s: 0.025 * S, nocast: true }, head); }
      const scarf = mk(new THREE.TorusGeometry(0.33 * S, 0.08 * S, 8, 20), 0xe8607f, { rx: PI / 2 }, base); scarf.position.y = 0.52 * S;
      mk(G.cyl, 0x3d3442, { sx: 0.38 * S, sy: 0.05, sz: 0.38 * S }, hat); mk(G.cyl, 0x3d3442, { y: 0.22 * S, sx: 0.25 * S, sy: 0.4 * S, sz: 0.25 * S }, hat); mk(G.cyl, 0xe8607f, { y: 0.08 * S, sx: 0.26 * S, sy: 0.08 * S, sz: 0.26 * S, nocast: true }, hat);
      mk(G.cone, 0xf39a4a, { z: 0.24, sx: 0.085, sy: 0.5, sz: 0.085, rx: PI / 2 }, nose); mk(G.coneLo, 0x5aa84a, { z: -0.04, sx: 0.05, sy: 0.12, sz: 0.05, rx: -PI / 2, nocast: true }, nose);
      const balu = dog(R, 'balu'), bella = dog(R, 'bella'); cast(R, julia, jannis, lotti, lene); [julia, jannis, lotti, lene].forEach(c => c.setWinter(true));
      swarm(R, 70, G.sphereLo, E.M(0xffffff, { snow: true }), (i, t) => { if (t < 14.72 || t > 23.4) return null; const a = hash(i) * PI * 2, v = 1.2 + hash(i + 40) * 4.2; const p = toss(t, 14.72, [X, 0.9 + hash(i + 5) * 0.8, Z], [Math.cos(a) * v, 2 + hash(i + 9) * 5, Math.sin(a) * v], { floor: 0.04, rest: 0.15 }); return { ...p, s: 0.06 + hash(i + 77) * 0.13 }; });
      swarm(R, 14, G.box, E.M(0xf39a4a), (i, t) => { const t0 = 4.85 + (i % 3) * 0.3; if (t < t0 || t > 9.7) return null; const p = toss(t, t0, [1.0, 1.0, 1.0], [(hash(i) - 0.5) * 2, 1 + hash(i + 4) * 1.6, 0.3 + hash(i + 8)], { floor: 0.03, rest: 0.3 }); return { ...p, s: 0.05, rx: i, ry: i * 2 }; });
      const bang = sign(R, '!', '#ffe08a', 1.1), bub = sign(R, '…', '#fff', 1);
      return (t, dt) => {
        const two = t >= 9.8, hit = two && t > 14.72; if (jannis.winterHat.visible === hit) jannis.setWinter(!hit); const h0 = [X, 1.35 * S + 0.05, Z + 0.02];
        // Schneemann ganz / geplatzt
        const jx = -0.75, jz = 1.05;
        if (!hit) { base.position.set(X, 0.55 * S, Z); base.rotation.set(0, 0, 0); base.scale.setScalar(1); head.visible = true; head.position.set(...h0); head.rotation.set(0, 0, two ? 0 : wob(t, 4.6, 26, 4) * 0.12); hat.position.set(X, h0[1] + 0.36 * S, Z - 0.02); hat.rotation.set(-0.08, 0, 0.06); twigs.forEach(g => { g.visible = true; }); }
        else {
          const k = ramp(t, 14.72, 15.05); base.position.set(mix(X, jx, k), 0.55 * S + arc(t, 14.72, 15.05, 0.5) + 0.08 * k, mix(Z, jz, k)); base.scale.setScalar(1 + 0.16 * k - wob(t, 15.05, 26, 5) * 0.12); base.rotation.y = 0.42 * k; twigs.forEach(g => { g.visible = false; });
          const p = toss(t, 14.72, [X, 1.8, Z], [2.4, 6.0, 1.3], { floor: 0.5, rest: 0.3 }); head.position.set(p.x, p.y, p.z); head.rotation.set(-0.2, 0.5, -Math.min(t - 14.72, 1.7) * 4);
          const hk = rampL(t, 14.72, 16.3); hat.position.set(mix(X, jx, hk), hk < 1 ? 2.2 + Math.sin(hk * PI) * 3.6 + hk * 0.35 : 2.62, mix(Z, jz - 0.1, hk)); hat.rotation.set(hk < 1 ? hk * 12.6 : -0.12, 0, hk < 1 ? hk * 6.3 : 0.14); if (hk >= 1) hat.position.y -= wob(t, 16.3, 24, 6) * 0.12;
        }
        // Balu
        let b;
        if (!two) { b = path(t, [[2.9, 5.4, 3.2], [4.2, 1.45, 1.25]], -2.0); const st = ramp(t, 4.25, 4.55) * (1 - ramp(t, 4.75, 5.0)); actDog(balu, { ...b, pitch: -0.5 * st, y: 0.12 * st, sit: t > 5.6, nod: t > 4.8 && t < 5.6 ? Math.abs(Math.sin((t - 4.8) * 10)) * -0.22 : 0, turn: t > 5.6 ? 0.9 : 0 }, t, dt); }
        else if (t < 14.1) { b = { x: 2.3, z: 1.9, ry: -1.95 }; actDog(balu, { ...b, ry: -1.0, sit: true, nod: t > 12.4 ? -0.1 : 0, tilt: ramp(t, 12.4, 13) * 0.35 }, t, dt); }
        else if (t < 15.6) { const k = rampL(t, 14.1, 15.0); b = { x: mix(2.3, -0.1, k), z: mix(1.9, 0.2, k), ry: -2.2, y: Math.sin(k * PI) * 1.25 }; actDog(balu, { ...b, run: k < 1, pitch: k < 1 ? mix(-0.6, 0.4, k) : 0 }, t, dt); }
        else { b = path(t, [[15.6, -0.1, 0.2], [18.4, -0.1, 0.2], [19.3, 1.0, 1.1]], -1.57); const lean = ramp(t, 20.6, 22.9); actDog(balu, { ...b, x: b.x - lean * 0.18, sit: false, nod: -0.1 - lean * 0.12, pitch: -0.16 * lean, turn: 0 }, t, dt); balu.d.wag(); }
        actDog(bella, { x: 3.4, z: 0.2, ry: -1.1, sit: true, turn: Math.sin(t) * 0.2 }, t, dt);
        // Möhre
        let onFace = false; nose.visible = true; nose.scale.setScalar(1); const face = [X, h0[1] + 0.04, Z + 0.4 * S];
        if (!two) { if (t < 4.6) { nose.position.set(...face); nose.rotation.set(0, 0, 0); } else { balu.head.updateWorldMatrix(true, false); nose.position.set(0, -0.12, 0.45); balu.head.localToWorld(nose.position); nose.rotation.set(0, balu.group.rotation.y + PI / 2, 0); nose.scale.setScalar(1 - rampL(t, 4.8, 5.6)); nose.visible = t < 5.55; } }
        else if (t < 11.6) { jannis.arms[1].updateWorldMatrix(true, false); const v = new THREE.Vector3(0, -0.5, 0.05); jannis.arms[1].localToWorld(v); const k = ramp(t, 11.1, 11.6); nose.position.set(mix(v.x, face[0], k), mix(v.y, face[1], k), mix(v.z, face[2], k)); nose.rotation.set(0, 0, 0); }
        else if (!hit) { nose.position.set(...face); nose.rotation.set(0, 0, 0); }
        else { const nk = rampL(t, 14.72, 17.1); if (nk < 1) { nose.position.set(mix(X, jx + 0.02, nk), 1.8 + Math.sin(nk * PI) * 4.4 + nk * 0.1, mix(Z + 0.4, jz + 0.62, nk)); nose.rotation.set(nk * 18.85, 0, nk * 2 * (1 - nk)); } else onFace = true; }
        // Menschen
        const jp = path(t, [[0.3, -1.6, -3.9], [2.6, -1.5, 1.1]], 1.75);
        if (!two) { act(julia, { ...jp, a0: within(t, 2.8, 4.6) ? [0, -2.3] : undefined, a1: within(t, 2.8, 4.6) ? [0, 2.3] : t > 4.7 && t < 7 ? [-1.9, -0.6] : undefined, wide: t > 4.6 && t < 7 ? 1 : 0 }); act(jannis, { x: -2.65, z: 1.7, ry: 1.15, a0: within(t, 5.7, 7.3) ? [-2.6 + Math.sin(t * 14) * 0.2, -0.4] : undefined, a1: within(t, 5.7, 7.3) ? [-2.6 - Math.sin(t * 14) * 0.2, 0.4] : undefined }); }
        else {
          act(julia, { x: -2.5, z: 0.3, ry: 1.2, a1: t > 15 && t < 18 ? [-1.9, -0.6] : undefined, wide: hit && t < 18 ? 1 : 0, y: hit ? arc(t, 14.8, 15.2, 0.4) : 0 });
          if (!hit) act(jannis, { x: -1.2, z: 1.0, ry: t > 11.9 ? 1.1 : 1.45, a1: t < 11.7 ? [-1.95, 0.0] : within(t, 12, 13) ? [-1.4 + Math.sin(t * 8) * 0.3, 0.1] : undefined, wide: t > 14.3 ? 1 : 0, a0: t > 14.3 ? [0, -2.2] : undefined });
          else act(jannis, { x: jx, z: jz, ry: 0.45, y: 0.12, a0: [0, -1.45 + wob(t, 16.3, 20, 4) * 0.3], a1: [0, 1.45 - wob(t, 16.3, 20, 4) * 0.3], l0: 0, l1: 0, eyes: t < 15.9 ? 0.12 : undefined, wide: t > 20.8 ? 1 : 0, head: [0, t > 19.4 ? 0.42 : 0, t > 21.2 ? Math.sin(t * 13) * 0.08 : 0], noblob: true });
        }
        const lp = path(t, [[17.0, -4.2, 3.6], [18.0, -2.05, 2.1]], 1.9); act(lotti, two && t > 17 ? { ...lp, a1: within(t, 18, 20) ? [-1.4, 0.1] : undefined } : { x: -4.2, z: 3.6, ry: 2 });
        act(lene, { x: -3.2, z: 3.1, ry: 2.2, y: two && t > 15 ? Math.abs(Math.sin(t * 7)) * 0.16 * (t < 18 ? 1 : 0) : 0, a0: hit && t < 18 ? [0, -2.5] : undefined, a1: hit && t < 18 ? [0, 2.5] : undefined });
        if (onFace) { jannis.head.updateWorldMatrix(true, false); nose.position.set(0, 0.37, 0.46); jannis.head.localToWorld(nose.position); nose.rotation.set(-0.05 + wob(t, 17.1, 30, 6) * 0.3, jannis.group.rotation.y + jannis.head.rotation.y, 0, 'YXZ'); nose.scale.setScalar(1.25); }
        bang(t, 14.35, 14.72, -0.75, 3.0, 1.35); bub(t, 21.3, 22.6, 0.75, 2.3, 1.1);
      };
    },
    cams: [[0, { l: [-0.6, 1.3, 0.2], w: 6.0, w2: 4.6, yaw: 0.05, pitch: 0.2 }], [2.75, { l: [-0.8, 1.5, 0.9], w: 3.0, yaw: 0.1, pitch: 0.08 }], [4.1, { l: [0.65, 1.35, 1.0], w: 2.6, w2: 2.2, yaw: 0.15, pitch: 0.06 }], [5.65, { l: [-2.1, 1.6, 1.4], w: 2.7, yaw: 0.25, pitch: 0.08 }], [7.5, { l: [1.4, 1.1, 1.3], w: 1.9, w2: 1.4, yaw: 0.35, pitch: 0.06 }],
      [10, { l: [-0.55, 1.7, 0.9], w: 2.7, yaw: 0.0, pitch: 0.06 }], [11.9, { l: [0.8, 1.3, 1.3], w: 4.4, yaw: 0.05, pitch: 0.12 }], [12.7, { l: [1.95, 1.2, 2.15], w: 1.9, w2: 0.8, yaw: -0.85, pitch: 0.04, lin: 1 }], [14.05, { l: [0.4, 1.4, 1.0], w: 5.0, w2: 4.6, yaw: 0.05, pitch: 0.1 }], [15.9, { l: [-0.75, 1.75, 1.1], w: 3.0, w2: 2.6, yaw: 0.12, pitch: 0.06 }], [18.2, { l: [-1.2, 1.3, 1.5], w: 3.2, yaw: 0.05, pitch: 0.1 }], [20.5, { l: [-0.1, 1.65, 1.2], w: 2.8, w2: 2.1, yaw: 0.0, pitch: 0.04 }]],
    slow: [[14.3, 14.75, 0.45], [16.35, 17.1, 0.75]],
    say: [[0.3, 'Der Schneemann steht, das Licht stimmt, Julia kommt aus dem Tor.', 2.3], [2.8, 'Julia: Oh, ist der schön gewor…', 1.6], [5.75, 'Jannis: Balu! Das war die dritte Möhre heute!', 1.7], [7.7, 'Balu: Rülps.', 1.5], [10.2, 'Jannis: So. Möhre Nummer vier.', 1.5], [11.95, 'Jannis: Und du: Sitz. Bleib.', 1.2], [14.3, 'Jannis: Balu?', 0.4], [18.2, 'Lotti: Papa, du guckst jetzt wie Opa, wenn er seine Brille sucht.', 2.6], [21.1, 'Jannis: Nein. Balu. Nein.', 1.7], [23.4, 'Möhre Nummer vier war übrigens lecker.', 1.2]],
    fx: [[4.6, 'pop'], [4.85, 'chomp'], [5.15, 'chomp'], [5.42, 'chomp'], [7.75, 'burp'], [11.6, 'pop'], [12.7, () => window.MUSIC && window.MUSIC.duck(0.15)], [14.1, () => { sfx.whoosh(); E.dogs.balu.bark(); }], [14.72, () => { sfx.crash(); for (let i = 0; i < 9; i++) puff(-0.8 + i * 0.2, 0.4 + (i % 3) * 0.6, 0.8, 1.3, 7); }], [15.4, 'fall'], [16.3, 'thud'], [16.35, 'fall'], [17.1, 'plop'], [23.35, 'chomp'], [23.62, 'chomp'], [23.9, 'chomp']]
  };

  /* 3 ---------------- Scheune: Der Tigerfeet-Abgang ---------------- */
  FILMS.scheune = {
    music: 'scheune', takes: [[0, 10.6], [11, 25.4]], replay: { a: 5.5, b: 7.1, rate: 0.3, cam: { l: [3.6, 1.2, 0.3], w: 4.6, w2: 3.4, yaw: -0.6, yaw2: -0.1, pitch: 0.08 } },
    regie: ['stroh', 'Wer hat das Heu bezahlt?'], shakes: [[6.3, 0.3], [14.35, 0.16]],
    build(R) {
      hide(R, [5.3, -0.1, 0.4, 1.4], [4.2, 3.3, 1]);
      const orb = find(R, 0.5, 0.5, 0.3, 1.5, 2.5), op = pivot(R, orb, 0.5, 4.0, 0.5); R.children.forEach(o => { if (o.isMesh && Math.abs(o.position.x - 0.5) < 0.01 && Math.abs(o.position.z - 0.5) < 0.01 && o.position.y > 4.3) o.visible = false; });
      { const tx = E.canvasTex(256, 128, (c, w, h) => { for (let y = 0; y < 12; y++) for (let x = 0; x < 24; x++) { const v = hash(x + y * 31); c.fillStyle = v > 0.86 ? '#ffffff' : v > 0.72 ? '#ffd0e4' : v > 0.58 ? '#bfe6ff' : `hsl(228, 24%, ${46 + v * 40}%)`; c.fillRect(x * w / 24, y * h / 12, w / 24 - 1.4, h / 12 - 1.4); } }); const b = mk(new THREE.SphereGeometry(0.352, 32, 20), new THREE.MeshLambertMaterial({ map: tx, emissive: 0x2a2a3a }), { x: 0, y: 0, z: 0 }, op); orb && op.worldToLocal(b.position.copy(new THREE.Box3().setFromObject(orb).getCenter(new THREE.Vector3()))); }
      const rope = mk(G.cylLo, 0x6a5a4a, { x: 0.5, y: 4.9, z: 0.5, sx: 0.02, sy: 1.2, sz: 0.02, nocast: true }, R);
      cast(R, julia, jannis, lotti, lene);
      const B = [[4.6, 0.35, -0.7], [4.6, 0.35, 0.55], [4.55, 1.05, -0.1], [5.4, 0.35, -0.1], [5.35, 1.05, 0.7]].map(p => { const g = grp(R); mk(G.rbox, 0xe2bb55, { sx: 1.15, sy: 0.7, sz: 0.8 }, g); [-0.28, 0.28].forEach(x => mk(G.box, 0xb08a3a, { x, sx: 0.04, sy: 0.72, sz: 0.82, nocast: true }, g)); g.userData.p = p; return g; });
      swarm(R, 90, box(0.03, 0.03, 0.34), E.M(0xe8c25a), (i, t) => { if (t < 6.3 || t > 10.8) return null; const a = hash(i) * PI * 2, v = 0.6 + hash(i + 40) * 3; const p = toss(t, 6.3, [4.6, 0.9, 0], [Math.cos(a) * v, 2 + hash(i + 9) * 5, Math.sin(a) * v + 0.8], { g: 5, floor: 0.03, rest: 0.05 }); return { ...p, rx: p.rest ? 0 : t * 5 + i, ry: i * 1.7 + (p.rest ? 0 : t * 3) }; });
      const flash = E.M(0xfff3c8), stars = [0, 1, 2, 3].map(() => mk(G.oct, flash, { s: 0.09, nocast: true }, R)), note = sign(R, '♪', '#ffe08a', 1), note2 = sign(R, '♫', '#ffb1cf', 1), q = sign(R, '?', '#fff', 1);
      const dance = (t, ph) => { const b = Math.sin(t * 8.4 + ph); return { y: Math.abs(b) * 0.13, roll: b * 0.1, a0: [b * 0.9, -0.5], a1: [-b * 0.9, 0.5], l0: b * 0.45, l1: -b * 0.45 }; };
      return (t, dt) => {
        const two = t >= 10.8;
        // Strohballen
        B.forEach((g, i) => { const p = g.userData.p; if (!two && t > 6.3) { const v = [[-1.3, 3.5, 1.6], [-0.9, 2.8, 2.2], [0.2, 6.2, 1.1], [0.4, 2.2, -0.2], [0.3, 4.6, 1.5]][i], k = toss(t, 6.3, p, v, { floor: 0.36, rest: 0.25 }); g.position.set(k.x, k.y, k.z); const w = Math.min(t - 6.3, 1.1); g.rotation.set(w * v[2] * 1.3, w * 0.7 * (i - 2), i === 3 ? 0 : w * v[0]); } else { g.position.set(...p); g.rotation.set(0, i === 2 ? 0.2 : 0, 0); } });
        // Discokugel
        const HX = 0.0, HZ = 0.75; rope.visible = !(two && t > 13.9);
        const jw = path(t, [[14.9, HX, HZ], [15.9, -1.3, 1.7], [17.0, 0.6, 2.3], [18.0, 1.9, 1.3], [18.9, 2.3, 0.75]], 1.6), blind = two && t > 14.35, hug = two && t > 19.0;
        const danceH = hug ? Math.sin(t * 5.2) : 0, turn = hug ? PI / 2 + Math.sin((t - 19) * 0.9) * 0.75 : 0, jx = hug ? 2.3 : jw.x, jz = hug ? 0.75 : jw.z;
        // Julia
        if (!two) {
          const sp = ramp(t, 2.7, 3.9) * PI * 4;
          act(julia, t < 4.1 ? { x: 1.15, z: 0.7, ry: -1.2 + sp, ...dance(t, 0) } : { x: 1.15, z: 0.7, ry: t < 6.6 ? mix(-1.2, 1.5, ramp(t, 4.2, 4.7)) : 1.5, a0: within(t, 6.3, 7) ? [-1.9, 0.6] : undefined, a1: within(t, 6.3, 7) ? [-1.9, -0.6] : undefined, wide: within(t, 5, 7) ? 1 : 0, lean: ramp(t, 7.0, 7.4) * 0.12 });
        } else act(julia, t < 14.0 ? { x: 1.2, z: 0.8, ry: -1.1, ...dance(t, 0) } : { x: 0.75, z: -0.95, ry: t > 21.3 ? 0.3 : Math.atan2(jx - 0.75, jz + 0.95), a0: within(t, 15.4, 18.6) ? [-1.5 + Math.sin(t * 11) * 0.5, -0.9 + Math.sin(t * 7) * 0.8] : t > 20 ? [-0.9, 0.75] : undefined, a1: within(t, 15.4, 18.6) ? [-1.5 - Math.sin(t * 9) * 0.5, 0.9] : t > 20 ? [-0.9, -0.75] : undefined, wide: within(t, 14, 16) ? 1 : 0, head: [0, 0, t > 21.5 ? 0.16 : 0] });
        // Jannis
        if (!two) {
          if (t < 4.0) act(jannis, { x: -0.25, z: 0.7, ry: 1.2, ...dance(t, PI) });
          else if (t < 6.3) { const k = rampL(t, 4.0, 6.3), e = k * k; act(jannis, { x: mix(-0.25, 4.3, e) + Math.sin(k * 9) * 0.3 * (1 - k), z: 0.7 + Math.sin(k * 8) * 1.1 * (1 - k) - 0.6 * e, ry: 1.2 + e * 38, roll: Math.sin(t * 16) * 0.16 * k, y: Math.abs(Math.sin(t * 13)) * 0.08, a0: [0, -1.5], a1: [0, 1.5], l0: Math.sin(t * 17) * 0.5, l1: -Math.sin(t * 17) * 0.5, wide: 1 }); }
          else { const k = ramp(t, 6.3, 6.75), kick = within(t, 6.75, 8.0) || t > 9.9 ? Math.sin(t * 15) * 0.6 : Math.sin(t * 2) * 0.12; act(jannis, { x: 4.55, z: 0.25, ry: 0.4, lean: k * PI * 0.97, y: Math.sin(k * PI) * 1.6 + k * 1.28, l0: kick, l1: -kick, a0: [0, -1.4], a1: [0, 1.4], noblob: true }); }
        } else if (!blind) act(jannis, { x: HX, z: HZ, ry: 1.0, ...dance(t, PI) });
        else if (t < 14.9) act(jannis, { x: HX, z: HZ, ry: 0.5, squash: arc(t, 14.35, 14.6, 0.3), a0: [0, -1.2 - wob(t, 14.35, 30, 4) * 0.8], a1: [0, 1.2 + wob(t, 14.35, 30, 4) * 0.8], roll: wob(t, 14.4, 22, 3) * 0.12 });
        else if (!hug) act(jannis, { ...jw, walk: true, a0: [-1.5 + Math.sin(t * 6) * 0.25, -0.15], a1: [-1.5 - Math.sin(t * 6) * 0.25, 0.15], roll: Math.sin(t * 5) * 0.12 });
        else act(jannis, { x: jx, z: jz, ry: turn, a0: [-1.45, 0.25], a1: [-1.45, -0.25], roll: danceH * 0.13, y: Math.abs(danceH) * 0.07, l0: danceH * 0.3, l1: -danceH * 0.3 });
        // der umarmte Ballen tanzt mit
        if (hug) { const g = B[0]; g.position.set(jx + Math.sin(turn) * 0.9, 0.95 + Math.abs(danceH) * 0.07, jz + Math.cos(turn) * 0.9); g.rotation.set(0, turn - PI / 2, PI / 2 + danceH * 0.1); } else if (two) { B[0].position.set(3.2, 0.58, 0.75); B[0].rotation.set(0, 0, PI / 2); }
        // Kugel: baumelt, fällt, sitzt als Helm
        if (!two || t < 13.9) { op.position.set(0.5, 4.0, 0.5); op.scale.setScalar(1); op.rotation.set(two ? Math.sin(t * 9) * 0.1 * ramp(t, 12.4, 13.5) : 0, t * 0.6, 0); if (two && t > 13.4) op.position.y -= 0.18; }
        else if (!blind) { const k = rampL(t, 13.9, 14.35); op.position.set(mix(0.5, HX, k), mix(3.8, 2.0, k * k), mix(0.5, HZ, k)); op.scale.setScalar(mix(1, 2.2, k)); }
        else { jannis.head.updateWorldMatrix(true, false); op.position.set(0, 0.5, 0); jannis.head.localToWorld(op.position); op.scale.setScalar(2.2); op.rotation.set(0, jannis.group.rotation.y + wob(t, 14.35, 18, 3) * 0.8, wob(t, 14.35, 22, 3) * 0.2); }
        jannis.hairGroup.visible = !blind;
        // Kinder
        const kid = (c, x, z, ph) => act(c, two ? (t < 14 ? { x, z, ry: 1.8, ...dance(t * 1.0, ph) } : { x, z, ry: Math.atan2(jx - x, jz - z), y: Math.abs(Math.sin(t * 7 + ph)) * (t > 22.3 ? 0.35 : 0.05), a0: t > 22.3 ? [0, -2.5] : undefined, a1: t > 22.3 ? [0, 2.5] : undefined }) : { x, z, ry: t > 5 ? 1.4 : 1.9, y: t > 6.4 && t < 7.6 ? Math.abs(Math.sin(t * 9)) * 0.2 : 0 });
        kid(lotti, -2.3, 1.9, 0.6); kid(lene, two ? (t > 14 ? 4.1 : 2.9) : -1.6, two && t > 14 ? 1.7 : 2.5, 1.8);
        stars.forEach((s, i) => { const on = (!two && t > 6.9 && t < 9.8); s.visible = on; const a = t * 4 + i * PI / 2; s.position.set(4.55 + Math.cos(a) * 0.5, 1.75 + Math.sin(t * 6 + i) * 0.05, 0.25 + Math.sin(a) * 0.5); });
        note(t, 0.6, 4, -0.5, 2.9 + Math.sin(t * 4) * 0.1, 0.7); note2(t, hug ? 19.6 : 11.4, hug ? 25 : 13.6, hug ? 2.6 : 1.3, 3.1 + Math.sin(t * 5) * 0.1, 0.7); q(t, 14.7, 15.8, HX, 3.2, HZ);
      };
    },
    cams: [[0, { l: [0.45, 1.3, 0.7], w: 4.6, w2: 3.6, yaw: -0.15, yaw2: 0.12, pitch: 0.18, lin: 1 }], [4.0, { l: [0.4, 1.3, 0.6], l2: [3.5, 1.2, 0.2], w: 4.4, yaw: 0, pitch: 0.16, until: 6.2 }], [6.95, { l: [1.15, 1.8, 0.8], w: 1.8, yaw: 0.55, pitch: 0.04 }], [8.2, { l: [4.5, 1.0, 0.3], w: 3.2, w2: 2.4, yaw: -0.1, pitch: 0.12 }],
      [11, { l: [0.4, 1.3, 1.2], w: 5.4, w2: 5.0, yaw: 0.05, pitch: 0.16 }], [12.7, { l: [0.5, 3.9, 0.5], w: 2.0, w2: 1.6, yaw: 0.2, pitch: -0.22 }], [13.75, { l: [0.3, 1.9, 0.7], w: 4.2, yaw: 0.05, pitch: 0.08 }], [14.8, { l: [0, 1.6, 0.9], w: 2.6, yaw: 0.1, pitch: 0.06, until: 15.6 }], [15.6, { l: [0.2, 1.3, 1.9], l2: [2.2, 1.3, 1.3], w: 4.6, yaw: 0, pitch: 0.2, until: 18.6 }], [18.75, { l: [2.7, 1.5, 0.8], w: 3.0, w2: 2.8, yaw: 0.0, pitch: 0.06 }], [21.6, { l: [0.9, 1.6, -0.9], w: 2.2, w2: 1.9, yaw: 0.1, pitch: 0.04 }], [23.4, { l: [2.6, 1.4, 1.2], w: 3.4, w2: 4.2, yaw: 0, pitch: 0.12 }]],
    say: [[0.4, 'Jannis: Und fünf, sechs, sieben, acht!', 1.8], [2.7, 'Jannis dreht Julia ein. Julia dreht sich aus. Jannis dreht sich weiter.', 3.2], [7.05, 'Julia: Alles gut da hinten?', 1.1], [8.3, 'Jannis: Das war Absicht. Das ist der Tigerfeet-Abgang.', 2.2], [11.3, 'Jannis: Diesmal bleibe ich in der Mitte. Da kann nichts passieren.', 2.6], [14.85, 'Jannis: Wer hat das Licht ausgemacht?', 1.7], [16.7, 'Julia: Links! Nein, das andere Links!', 1.9], [19.3, 'Jannis: Ah, da bist du ja. Du piekst heute aber.', 2.3], [21.8, 'Julia: Ich lasse die zwei mal allein.', 1.5], [23.5, 'Lene: Nochmal! Papa soll nochmal!', 1.8]],
    fx: [[4.6, 'rise'], [5.9, () => window.MUSIC && window.MUSIC.duck(0.1)], [6.3, () => { sfx.crash(); for (let i = 0; i < 6; i++) puff(4 + i * 0.25, 0.4 + i * 0.12, 0.3, 1, 6); }], [6.75, 'boing'], [12.7, 'creak'], [13.4, () => { sfx.pop(); window.MUSIC && window.MUSIC.duck(0.1); }], [13.9, 'fall'], [14.35, 'klonk'], [14.6, 'klonk'], [19.0, () => { sfx.thud(); window.MUSIC && window.MUSIC.duck(0.7); }]]
  };

  /* 4 ---------------- Büdesheim: Anwaltsgeheimnis ---------------- */
  FILMS.buedesheim = {
    music: 'buedesheim', takes: [[0, 9.4], [10, 25.6]], replay: { a: 14.55, b: 15.9, rate: 0.26, cam: { l: [-0.4, 1.7, -0.6], w: 4.4, w2: 3.6, yaw: 0.5, yaw2: 0.0, pitch: 0.1 } },
    regie: ['papier', 'Seite zwölf fehlt.'], shakes: [[15.6, 0.12], [20.75, 0.32]],
    build(R) {
      const { Hakima: H, Daniel: D, Amina: A, Rania: N } = C; cast(R, H, D, A, N); [D, A, N].forEach(c => c.setWinter(true)); H.setWinter(false); hide(R, [0.4, -3.2, 0.6, 1.2]);
      const HX = -1.2, HZ = -1.9, DX = 0.3, DZ = -0.4, paper = E.M(0xfffdf6), pages = E.canvasTex(128, 180, (c, w, h) => { c.fillStyle = '#fffdf6'; c.fillRect(0, 0, w, h); c.fillStyle = '#8d8a9a'; for (let i = 0; i < 11; i++) c.fillRect(14, 18 + i * 14, 60 + (i * 37) % 42, 4); });
      const N1 = 13, tower = []; for (let i = 0; i < N1; i++) { const g = grp(R); mk(G.box, i % 3 === 1 ? 0xf3e7cf : 0xfffdf6, { sx: 0.62, sy: 0.15, sz: 0.46 }, g); mk(G.box, [0xe8607f, 0x5b8fd6, 0x7ccdb0][i % 3], { x: 0.18, sx: 0.05, sy: 0.155, sz: 0.465, nocast: true }, g); tower.push(g); }
      const sheet = new THREE.PlaneGeometry(0.34, 0.47), sm = new THREE.MeshLambertMaterial({ map: pages, side: THREE.DoubleSide });
      swarm(R, 110, sheet, sm, (i, t) => { const t0 = 14.62 + hash(i) * 0.5; if (t < t0 || t > 25.8) return null; const a = hash(i + 1) * PI * 2, v = 0.4 + hash(i + 2) * 1.9, s = t - t0, h0 = 1.4 + hash(i + 3) * 1.9, up = 1.5 + hash(i + 4) * 1.6, fall = 1.15 + hash(i + 5) * 0.8; let y = h0 + up * (1 - Math.exp(-s * 2)) - fall * s; const fl = 0.02 + hash(i + 6) * 0.05, td = y < fl; y = Math.max(fl, y); const land = (h0 + up) / fall, ss = Math.min(s, land), k = 1 - Math.exp(-ss * 1.3);
        return { x: DX + Math.cos(a) * v * k + (td ? 0 : Math.sin(t * 3 + i) * 0.12), y, z: DZ + 0.2 + Math.sin(a) * v * k * 0.8, rx: td ? -PI / 2 + (hash(i + 7) - 0.5) * 0.2 : -PI / 2 + Math.sin(t * 4 + i) * 0.9, ry: td ? 0 : Math.cos(t * 3.4 + i) * 0.6, rz: hash(i + 8) * 6 + (td ? 0 : t) }; });
      const last = mk(sheet, sm, {}, R), stick = mk(sheet, sm, {}, R); last.castShadow = true;
      const snow = E.M(0xffffff, { snow: true }), slab = grp(R); mk(G.rbox, snow, { sx: 3.4, sy: 0.5, sz: 1.5 }, slab); [[-1.2, 0.2], [0.3, 0.3], [1.1, 0.12]].forEach(([x, y]) => mk(G.sphere, snow, { x, y, sx: 0.8, sy: 0.35, sz: 0.7 }, slab));
      const mound = grp(R, HX + 0.2, 0, HZ + 0.1); [[0, 0.3, 0, 1.15, 0.95], [-0.9, 0.1, 0.2, 0.7, 0.5], [0.95, 0.1, 0.3, 0.8, 0.55], [0.1, 0.1, 0.8, 0.9, 0.5]].forEach(([x, y, z, s, h]) => mk(G.sphere, snow, { x, y, z, sx: s, sy: h, sz: s * 0.85 }, mound));
      swarm(R, 60, G.sphereLo, snow, (i, t) => { if (t < 20.75 || t > 25.8) return null; const a = hash(i) * PI * 2, v = 1 + hash(i + 40) * 3.5; return { ...toss(t, 20.75, [HX, 0.8, HZ + 0.2], [Math.cos(a) * v, 1.5 + hash(i + 9) * 3.5, Math.abs(Math.sin(a)) * v], { floor: 0.04, rest: 0.1 }), s: 0.05 + hash(i + 7) * 0.12 }; });
      const bang = sign(R, '!', '#ffe08a', 1.1), dots = sign(R, '…', '#fff', 1);
      return (t, dt) => {
        const two = t >= 9.8, sn = two && t > 14.55, sway = Math.sin(t * 3.1) * (0.5 + ramp(t, 13, 14.5) * 1.2);
        // Hakima
        if (!two) { const think = ramp(t, 3.6, 3.9) * (1 - ramp(t, 5.0, 5.2)); act(H, { x: HX, z: HZ + 1.2, ry: mix(0.25, 0, ramp(t, 5, 5.3)), a0: t < 2.9 ? [-0.9, 0.7] : t > 5.2 && t < 6.6 ? [0, -2.2] : undefined, a1: t < 2.9 ? [-0.9, -0.7] : think > 0.1 ? [-2.3, -0.5] : t > 5.2 && t < 6.6 ? [0, 2.2] : undefined, head: [t < 2.9 ? -0.16 : 0, 0, think * 0.25], wide: t > 5.0 && t < 6.6 ? 1 : 0, y: arc(t, 5.2, 5.6, 0.35) }); }
        else if (t < 20.75) act(H, { x: HX, z: HZ, ry: t < 15 ? 0.75 : t < 19.6 ? 0.45 : 0.1, a0: t > 17.4 && t < 19.4 ? undefined : [-0.9, 0.7], a1: t > 17.4 && t < 19.4 ? [-2.7, 0.2] : [-0.9, -0.7], head: [t > 20 ? -0.4 * ramp(t, 20, 20.4) : 0, 0, 0], wide: t > 20.1 ? 1 : 0 });
        else act(H, { x: HX, z: HZ, ry: 0.1, y: -0.34, a0: [0, -0.4], a1: [0, 0.4], eyes: t < 21.6 ? 0.1 : undefined, head: [0, t > 21.6 && t < 22.4 ? Math.sin(t * 9) * 0.4 : 0, 0], noblob: true });
        // Daniel mit dem Turm
        const dp = two ? path(t, [[10.2, 2.3, -3.2], [12.9, DX, DZ]], 0) : null;
        if (!two) act(D, { x: 1.0, z: HZ + 1.5, ry: -1.1, head: [0, 0, t > 5.4 ? 0.14 : 0] });
        else if (!sn) act(D, { ...dp, ry: dp.walk ? dp.ry : 0.35, a0: [-1.35, 0.05], a1: [-1.35, -0.05], roll: sway * 0.05, lean: -0.06, x: dp.x + sway * 0.06 });
        else { const k = ramp(t, 14.8, 15.6); act(D, { x: DX, z: DZ, ry: 0.35, lean: -k * PI / 2 * 0.98, y: 0.26 * k + arc(t, 14.8, 15.6, 0.3), a0: [0, -1.5 - Math.sin(t * 12) * 0.4 * (1 - k)], a1: t > 23 ? [0, 2.75] : [0, 1.5], l0: t < 16.3 ? Math.sin(t * 16) * 0.4 : 0, l1: t < 16.3 ? -Math.sin(t * 16) * 0.4 : 0, wide: 1, noblob: true }); }
        // Aktenturm
        tower.forEach((g, i) => { g.visible = two; if (!two) return; const f = i / N1;
          if (!sn) { const a = D.group.rotation.y, fx = Math.sin(a) * 0.52, fz = Math.cos(a) * 0.52; g.position.set(D.group.position.x + fx + sway * f * f * 0.42, 1.12 + i * 0.152 + (dp.walk ? Math.abs(Math.sin(t * 11.5)) * 0.03 * f : 0), D.group.position.z + fz + Math.sin(t * 2.3) * f * f * 0.16); g.rotation.set(0, a + (hash(i) - 0.5) * 0.4, -sway * f * 0.12); }
          else { const v = [(hash(i) - 0.35) * 3.4, 1.2 + f * 2.6, (hash(i + 5) - 0.25) * 2.4], p = toss(t, 14.62 + (1 - f) * 0.22, [DX + 0.18 + f * f * 0.5, 1.12 + i * 0.152, DZ + 0.49], v, { floor: 0.09 + (i % 4) * 0.14, rest: 0.18, n: 2 }); const w = Math.min(Math.max(0, t - 14.7), 0.95); g.position.set(p.x, p.y, p.z); g.rotation.set(p.rest ? 0 : w * v[2] * 3, hash(i) * 3 + w, p.rest ? 0.06 * (i % 3) : -w * v[0] * 3); } });
        // Amina niest
        const ap = { x: -2.9, z: 0.7, ry: 1.2 }, ha = ramp(t, 13.0, 14.3), sz = within(t, 14.5, 14.9);
        act(A, two ? { ...ap, head: [sz ? 0.5 : -0.45 * ha * (t < 14.5 ? 1 : 0), 0, 0], eyes: t > 13.4 && t < 15 ? 0.1 : undefined, a0: t > 13.2 && t < 15 ? [-1.9, 0.6] : undefined, lean: sz ? 0.35 : -0.14 * ha * (t < 14.5 ? 1 : 0), y: sz ? arc(t, 14.5, 14.8, 0.2) : 0, wide: t > 15 ? 1 : 0 } : ap);
        act(N, { x: -3.5, z: 1.5, ry: 1.4, y: two && t > 15.2 && t < 18 ? Math.abs(Math.sin(t * 7)) * 0.16 : 0, a0: two && t > 15.2 && t < 18 ? [0, -2.5] : undefined, a1: two && t > 15.2 && t < 18 ? [0, 2.5] : undefined });
        // ein Blatt segelt auf Hakimas Kopf
        last.visible = two && t > 15; if (last.visible) { const k = rampL(t, 15.4, 17.3); if (t < 20.75) { last.position.set(HX + Math.sin(k * 11) * 0.7 * (1 - k), mix(4.6, 2.36, k), HZ + 0.12); last.rotation.set(-PI / 2 + Math.sin(k * 11) * 0.4 * (1 - k) + 0.12, Math.cos(k * 11) * 0.5 * (1 - k), 0.4); } else { const p = toss(t, 20.75, [HX, 2.3, HZ], [1.5, 2.5, 2.6], { floor: 0.7, g: 3, rest: 0 }); last.position.set(p.x, p.y, p.z); } }
        stick.visible = sn && t > 16.4; stick.position.set(DX + 0.1, 0.62, DZ - 1.45); stick.rotation.set(-PI / 2 + 0.25, 0, 0.3);
        // Dachlawine
        const s1 = ramp(t, 19.6, 20.35), s2 = rampL(t, 20.35, 20.75); slab.visible = two && t > 19.0 && t < 20.78; slab.position.set(HX, mix(4.55, 3.2, s1) - s2 * s2 * 2.6, mix(-3.9, -2.4, s1) + s2 * 0.45); slab.rotation.set(0.62 - s2 * 0.4, 0, Math.sin(t * 40) * 0.01);
        mound.visible = two && t > 20.75; mound.scale.setScalar(ramp(t, 20.7, 20.95)); 
        bang(t, 20.15, 20.75, HX, 3.0, HZ); dots(t, 3.0, 5.0, HX + 0.1, 2.9, HZ + 1.2);
      };
    },
    cams: [[0, { l: [-1.0, 1.6, -0.6], w: 3.6, w2: 2.0, yaw: 0.12, pitch: 0.08 }], [5.1, { l: [-1.2, 1.7, -0.6], w: 1.7, yaw: 0.05, pitch: 0.03 }], [6.7, { l: [-0.2, 1.5, -0.5], w: 3.6, yaw: 0.05, pitch: 0.1 }],
      [10, { l: [1.5, 1.8, -2.2], l2: [0.0, 1.8, -0.7], w: 3.4, w2: 3.8, yaw: 0.1, pitch: 0.08, until: 12.9 }], [13.0, { l: [-2.75, 1.05, 0.75], w: 1.7, w2: 1.15, yaw: 0.4, pitch: 0.04 }], [14.45, { l: [-0.6, 1.7, -0.3], w: 5.2, yaw: 0.0, pitch: 0.12 }], [17.0, { l: [-1.15, 1.7, -1.7], w: 2.6, w2: 2.2, yaw: 0.15, pitch: 0.06 }], [19.5, { l: [-1.2, 3.0, -2.6], w: 4.6, yaw: 0.2, pitch: 0.05 }], [21.3, { l: [-1.0, 1.0, -1.6], w: 3.2, w2: 2.6, yaw: 0.05, pitch: 0.12 }], [23.0, { l: [0.1, 0.8, -0.8], w: 3.8, w2: 3.4, yaw: 0.05, pitch: 0.32 }]],
    say: [[0.4, 'Hakima: Dazu sage ich nichts ohne meinen Anwalt.', 2.4], [3.6, 'Hakima: Moment.', 1.2], [5.15, 'Hakima: Ich BIN der Anwalt!', 1.4], [6.8, 'Hakima: Kann ich das nochmal machen?', 1.9], [10.3, 'Daniel: Achtung, der Text. Zwölf Seiten hat sie gesagt. Mit Fußnoten.', 2.6], [13.1, 'Amina: Ha … haa … haaaa …', 1.3], [14.5, 'Amina: TSCHIII!', 0.9], [17.4, 'Hakima: Einspruch. Das waren nur die Anlagen.', 2.1], [23.1, 'Daniel: Stattgegeben.', 1.8]],
    fx: [[5.15, 'boing'], [11, 'creak'], [12.6, 'creak'], [13.0, () => window.MUSIC && window.MUSIC.duck(0.15)], [14.5, () => { E.stage.noise(2600, 900, 0.3, 0.5); E.stage.ton(900, 0.2, 'triangle', 0.2, 0, 0.4); }], [14.7, 'paper'], [15.0, 'paper'], [15.6, 'thud'], [15.7, 'paper'], [17.3, 'plop'], [19.6, 'rumble'], [20.35, 'fall'], [20.75, () => { sfx.crash(); for (let i = 0; i < 8; i++) puff(-2.4 + i * 0.35, 0.5, -1.5, 1.3, 7); }], [21.8, 'plop'], [23.1, 'knock']]
  };

  /* 5 ---------------- Höhle: Die Sorgenwolke hat einen Hänger ---------------- */
  FILMS.hoehle = {
    music: 'hoehle', takes: [[0, 10.4], [11, 27.4]], replay: { a: 17.3, b: 18.3, rate: 0.22, cam: { l: [3.9, 1.8, -2.6], w: 3.8, w2: 3.2, yaw: 0.35, yaw2: 0.05, pitch: 0.06 } },
    regie: ['nass', 'Es hieß: Innendreh.'], shakes: [[17.45, 0.3], [13.4, 0.05], [14.4, 0.06], [15.3, 0.08]], flash: t => within(t, 17.42, 17.8) ? (1 - rampL(t, 17.42, 17.8)) * (Math.sin(t * 70) > -0.2 ? 0.85 : 0.2) : 0,
    build(R) {
      cast(R, jannis, lene); R.children.forEach(o => { if (!o.isGroup) return; const c = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); if (c.z > 1.2 && c.x > -2) o.visible = false; });
      E.setMood({ base: 'nacht', hemiI: 0.72, sunI: 0.5, exposure: 1.0, skyC: 0xc9cdf8, gndC: 0xb9a9dc, vig: 0.25 }); const JX = 3.1, JZ = -2.3, LX = 4.35, LZ = -1.5;
      const cl = grp(R), gm = new THREE.MeshToonMaterial({ color: 0xa09cd0, emissive: 0x3a3668 }), blush = new THREE.MeshToonMaterial({ color: 0xf2a6c4, emissive: 0x6a3448 }), dk = E.M(0x2d2840);
      [[0, 0, 0, 0.5], [0.46, -0.06, 0, 0.38], [-0.46, -0.07, 0.02, 0.36], [0.17, 0.26, -0.02, 0.36], [-0.2, 0.22, -0.05, 0.33], [0.1, -0.16, 0.1, 0.34]].forEach(([x, y, z, r]) => mk(G.sphere, gm, { x, y, z, sx: r, sy: r * 0.9, sz: r * 0.85 }, cl));
      const eye = [-1, 1].map(k => mk(G.sphere, dk, { x: k * 0.16, y: 0.04, z: 0.46, sx: 0.055, sy: 0.075, sz: 0.03, nocast: true }, cl)), brow = [-1, 1].map(k => mk(G.box, dk, { x: k * 0.17, y: 0.18, z: 0.45, sx: 0.13, sy: 0.026, sz: 0.02, nocast: true }, cl)), mouth = mk(G.sphere, dk, { y: -0.11, z: 0.47, sx: 0.05, sy: 0.03, sz: 0.02, nocast: true }, cl); [-1, 1].forEach(k => mk(G.sphere, blush, { x: k * 0.3, y: -0.06, z: 0.4, sx: 0.07, sy: 0.045, sz: 0.02, nocast: true }, cl));
      const zap = grp(R), zm = new THREE.MeshBasicMaterial({ color: 0xfff6b0 }); [[0, 0, 0.5], [0.16, -0.42, -0.6], [-0.02, -0.86, 0.5]].forEach(([x, y, r]) => mk(G.box, zm, { x, y, sx: 0.1, sy: 0.58, sz: 0.06, rz: r, nocast: true }, zap));
      const soot = E.M(0x5c5466), orig = []; jannis.group.traverse(m => { if (m.isMesh && m !== jannis.blob && !m.material.transparent && !jannis.eyes.some(e => e === m.parent)) orig.push([m, m.material]); }); let black = false; const setBlack = on => { if (on === black) return; black = on; orig.forEach(([m, mt]) => { m.material = on ? soot : mt; }); };
      const spikes = grp(jannis.head, 0, 0.85, 0); for (let i = 0; i < 13; i++) { const a = i / 13 * PI * 2; mk(G.coneLo, 0x5c5466, { x: Math.sin(a) * 0.36, y: 0.12 + (i % 2) * 0.1, z: Math.cos(a) * 0.34, sx: 0.12, sy: 0.55, sz: 0.12, rz: -Math.sin(a) * 0.9, rx: Math.cos(a) * 0.9 }, spikes); } mk(G.coneLo, 0x5c5466, { y: 0.3, sx: 0.16, sy: 0.6, sz: 0.16 }, spikes); spikes.visible = false;
      const whites = jannis.eyes.map(e => mk(G.sphere, 0xffffff, { z: -0.012, sx: 0.14, sy: 0.16, sz: 0.03, nocast: true }, e)); whites.forEach(w => { w.visible = false; });
      this.end = () => { setBlack(false); spikes.removeFromParent(); whites.forEach(w => w.removeFromParent()); };
      const script = mk(G.box, 0xfffdf6, { sx: 0.42, sy: 0.55, sz: 0.02 }, R), HI = [13.4, 14.4, 15.3, 17.4];
      swarm(R, 80, box(0.022, 0.24, 0.022), new THREE.MeshBasicMaterial({ color: 0xa9dcf5 }), (i, t) => { const h = HI.slice(0, 3).find(h => within(t, h, h + 1.0)); if (h === undefined) return null; const s = t - h - hash(i) * 0.45; if (s < 0 || s > 0.5) return null; return { x: JX + (hash(i + 1) - 0.5) * 1.3, y: 3.0 - s * 6.4, z: JZ + (hash(i + 2) - 0.5) * 0.9 }; });
      swarm(R, 26, G.sphereLo, new THREE.MeshBasicMaterial({ color: 0xa9dcf5 }), (i, t) => { const t0 = 16.0 + hash(i) * 0.4; if (t < 13.6 || t > 17.4) return null; const p = ((t * 1.7 + hash(i)) % 1); return { x: JX + (hash(i + 1) - 0.5) * 0.9, y: 1.9 - p * 1.8, z: JZ + 0.3 + (hash(i + 3)) * 0.3, s: 0.035 }; });
      const q = sign(R, '?', '#fff', 1), hk = sign(R, 'HICKS!', '#ffe08a', 1.2), ht = sign(R, '♥', '#ff8fb5', 1);
      return (t, dt) => {
        const two = t >= 10.8;
        // Wolke
        let x = 3.9, y, z = -2.9, s = 1.25, hug = 0; const bob = Math.sin(t * 1.8) * 0.07;
        const hic = Math.max(0, ...HI.map(h => within(t, h, h + 0.35) ? Math.sin((t - h) / 0.35 * PI) : 0));
        if (!two) { y = mix(5.2, 2.75, ramp(t, 0.2, 2.2)) + bob; }
        else {
          y = 2.75 + bob + hic * 0.45 + ramp(t, 12.6, 13.2) * 0.35 * (1 - ramp(t, 18.4, 18.9)); if (t > 11) x = mix(3.9, JX + 0.25, ramp(t, 12.6, 13.2)); s = 1.25 + ramp(t, 16.0, 17.35) * 0.85 * (t < 17.45 ? 1 : 0) + hic * 0.25;
          if (t > 17.45) s = 1.25 + wob(t, 17.45, 20, 4) * 0.25;
          hug = ramp(t, 18.9, 19.7); if (t > 18.4) { x = mix(JX + 0.25, LX + 0.1, hug); y = mix(y, 1.05 + bob * 0.4, hug); z = mix(-2.9, LZ - 0.8, hug); }
          const up = ramp(t, 23.0, 26.8); if (t > 23) { y += up * 2.7; x += Math.sin((t - 23) * 1.7) * 0.5 * up; }
        }
        cl.position.set(x, y, z); cl.scale.set(s * (1 + hic * 0.12), s * (1 - hic * 0.12), s); cl.rotation.set(-0.02, hug * 0.15, Math.sin(t * 1.3) * 0.05 + hic * 0.12);
        gm.color.setHex(0xa09cd0).lerp(E.stage.S._p = E.stage.S._p || new THREE.Color(0xffc2dc), hug * 0.9); gm.emissive.setHex(0x3a3668).lerp(E.stage.S._e = E.stage.S._e || new THREE.Color(0x7a4058), hug); if (two && t < 17.45) gm.color.lerp(E.stage.S._d = E.stage.S._d || new THREE.Color(0x4a4676), ramp(t, 16.0, 17.3) * 0.8);
        const angry = !two ? (t < 3.2 || within(t, 7.9, 8.6) ? 1 : 0) : (t < 13.2 || within(t, 15.9, 17.4) ? 1 : 0); brow.forEach((b, i) => { const k = i ? 1 : -1; b.rotation.z = k * (angry ? 0.55 : -0.42); b.position.y = angry ? 0.17 : 0.21; });
        const S2 = E.stage.S, talk = S2 && S2.who === 'Wölkchen' && S2.capN >= 0 && t < S2.talkEnd ? 0.4 + Math.abs(Math.sin(t * 13)) : 0; mouth.scale.set(0.05 + talk * 0.03 + hic * 0.05, 0.03 + talk * 0.06 + hic * 0.09, 0.02);
        const shift = !two && within(t, 3.4, 5.0) ? Math.sin((t - 3.4) * 3.4) * 0.03 : 0, shut = hug > 0.8 && t < 21 ? 0.02 : hic > 0.3 ? 0.02 : 0.075; eye.forEach((e, i) => { e.scale.y = shut; e.position.x = (i ? 1 : -1) * 0.16 + shift; });
        // Blitz
        zap.visible = two && within(t, 17.42, 17.72) && Math.sin(t * 60) > -0.4; zap.position.set(JX + 0.12, 3.05, JZ + 0.75); zap.scale.setScalar(1.3);
        const charred = two && t > 17.5; setBlack(charred); spikes.visible = charred; whites.forEach(w => { w.visible = charred; });
        // Jannis
        if (!two) act(jannis, { x: JX, z: JZ, ry: 0.35, a0: t > 4.7 && t < 7.6 ? [-1.3, 0.4] : undefined, a1: t > 4.7 && t < 7.6 ? [-1.3, -0.4] : undefined, head: [t > 4.7 && t < 5.4 ? 0.2 : -0.12, 0.2, 0] });
        else if (!charred) act(jannis, { x: JX, z: JZ, ry: 0.35, head: [t > 13.4 ? 0.2 : -0.15, 0, 0], eyes: t > 13.5 && t < 16 ? 0.12 : undefined, roll: 0, a0: t > 16.4 ? [-2.3, 0.3] : undefined, a1: t > 16.4 ? [-2.3, -0.3] : undefined, wide: t > 16 ? 1 : 0 });
        else { const z2 = within(t, 17.45, 18.1); act(jannis, { x: JX, z: JZ, ry: t > 24 ? 0.7 : 0.35, a0: z2 ? [0, -1.5 + Math.sin(t * 70) * 0.2] : undefined, a1: z2 ? [0, 1.5 - Math.sin(t * 70) * 0.2] : t > 24.4 ? [-2.4 + Math.sin(t * 9) * 0.3, 0.3] : undefined, roll: z2 ? Math.sin(t * 80) * 0.05 : 0, wide: 0.4, head: [t > 24 ? -0.35 : 0, t > 24 ? 0.3 : 0, 0] }); }
        script.visible = !two && within(t, 4.7, 7.6); script.position.set(JX + 0.2, 1.28, JZ + 0.62); script.rotation.set(-0.5, 0.35, 0);
        // Lene
        const cu = two && t > 19.2, rise = t > 23 ? ramp(t, 23.2, 26.8) * 2.7 : 0; act(lene, { x: cu && t > 23 ? x - 0.05 : LX, z: LZ, ry: cu ? (t > 23.3 ? 0.35 : PI * 0.92) : -2.4 + (two ? 0 : 0), y: rise + (rise > 0.05 ? 0.02 : 0), a0: cu ? [-2.6, 0.25] : t > 18.0 && two ? [-1.6, 0.2] : undefined, a1: cu ? [-2.6, -0.25] : t > 18.0 && two ? [-1.6, -0.2] : undefined, l0: rise > 0.1 ? Math.sin(t * 6) * 0.5 : undefined, l1: rise > 0.1 ? -Math.sin(t * 6) * 0.5 : undefined, wide: rise > 0.1 ? 0.6 : 0, head: [cu && rise < 0.1 ? 0 : -0.1, 0, cu ? 0.12 : 0] });
        q(t, 3.5, 5.0, x + 0.2, y + 1.0, z); HI.forEach(h => { if (within(t, h, h + 0.7)) hk(t, h, h + 0.7, x, y + 1.05 * s * 0.8, z + 0.3); }); if (!HI.some(h => within(t, h, h + 0.7))) hk(t, -1, -1, 0, 0, 0); ht(t, 19.9, 22.6, LX + 0.4, 2.6 + Math.sin(t * 3) * 0.08, LZ);
      };
    },
    cams: [[0, { l: [3.7, 2.0, -2.5], w: 4.0, w2: 3.0, yaw: 0.15, pitch: 0.1 }], [3.3, { l: [3.9, 2.8, -2.9], w: 2.2, w2: 1.9, yaw: 0.05, pitch: 0 }], [4.9, { l: [3.4, 2.0, -2.4], w: 3.0, yaw: 0.2, pitch: 0.06 }], [7.7, { l: [3.8, 2.4, -2.7], w: 2.8, w2: 2.4, yaw: 0.0, pitch: 0.04 }],
      [11, { l: [3.8, 2.3, -2.6], w: 3.2, w2: 2.8, yaw: 0.05, pitch: 0.05 }], [13.3, { l: [3.3, 2.1, -2.5], w: 2.9, yaw: 0.2, pitch: 0.06 }], [15.9, { l: [3.35, 2.3, -2.6], w: 3.6, w2: 3.0, yaw: 0.1, pitch: 0.02 }], [18.15, { l: [3.1, 1.8, -2.2], w: 1.7, yaw: 0.3, pitch: 0.02 }], [18.95, { l: [4.2, 1.25, -1.7], w: 2.6, w2: 2.1, yaw: 0.35, pitch: 0.06 }], [22.9, { l: [3.9, 1.6, -2.0], l2: [4.0, 2.7, -2.0], w: 3.4, w2: 3.8, yaw: 0.1, pitch: 0.02 }]],
    say: [[0.6, 'Wölkchen: Ich bin die Sorge, dass alles … äh …', 2.6], [3.6, 'Wölkchen: Text?', 1.2], [5.1, 'Jannis: „Dass alles zu viel wird.“', 2.2], [7.8, 'Wölkchen: Ach ja. Genau das. Buh.', 2.0], [11.2, 'Wölkchen: Ich bin die Sorge, dass ALLES ZU VIEL W…', 2.1], [13.4, 'Wölkchen: Hicks.', 0.9], [14.4, 'Wölkchen: Hicks. Verzeihung.', 0.9], [15.4, 'Jannis: Einfach mal die Luft anhalten.', 1.5], [18.2, 'Jannis: Nicht SO.', 0.75], [19.2, 'Lene: Die ist gar nicht gruselig. Die ist flauschig.', 2.0], [21.4, 'Wölkchen: Ich kündige.', 1.5], [23.5, 'Lene: Huiiiiii!', 1.2], [24.8, 'Jannis: Äh. Lene? Schnitt? SCHNITT!', 2.4]],
    fx: [[3.4, () => window.MUSIC && window.MUSIC.duck(0.15)], [13.4, 'hick rain'], [14.4, 'hick rain'], [15.3, 'hick rain'], [16.0, 'rise'], [17.4, () => { sfx.hick(); sfx.zap(); sfx.crash(); for (let i = 0; i < 6; i++) puff(3.1, 0.4 + i * 0.35, -2.1, 0.9, 6); }], [18.2, 'spark'], [19.7, 'squeak'], [23.0, 'rise']]
  };

  /* 6 ---------------- Otterberg: Die Rede des Bürgermeisters ---------------- */
  FILMS.otterberg = {
    music: 'nachbarn', takes: [[0, 12.8], [13, 28.0]], replay: { a: 18.2, b: 19.25, rate: 0.26, cam: { l: [1.8, 4.6, -1.4], l2: [2.0, 6.6, -1.8], w: 4.6, w2: 5.2, yaw: 0.2, pitch: -0.12 } },
    regie: ['stern', 'Im Drehbuch stand „kurze Rede“.'], shakes: [[15.7, 0.05], [18.35, 0.12], [22.9, 0.2]], cards: [[6.9, 8.4, 'Drei Stunden später']],
    dark: t => within(t, 18.75, 28.1) ? 0.62 * (1 - 0.8 * ramp(t, 22.9, 23.1)) + (t < 18.9 ? 0.1 : 0) : 0,
    build(R) {
      const { Jan: J, Ilka: I, Lasse: L, Milla: M } = C; cast(R, J, I, L, M, julia, jannis); [J, I, L, M, julia, jannis].forEach(c => c.setWinter(c !== I && c !== J));
      hide(R, [1.6, 2.2, 0.8], [1.6, -1.3, 1.5], [-3.6, 0.6, 0.5, 2], [-5.2, -1.4, 0.5, 2]); const JX = 0.1, JZ = 0.3, TX = 2.6, TZ = -2.2;
      const crate = grp(R, JX, 0, JZ); mk(G.rboxS, 0xa8703f, { y: 0.25, sx: 1.0, sy: 0.5, sz: 0.8 }, crate); [-0.3, 0, 0.3].forEach(x => mk(G.box, 0x8a5a30, { x, y: 0.25, z: 0.41, sx: 0.04, sy: 0.46, sz: 0.02, nocast: true }, crate));
      const buz = grp(R, JX + 1.15, 0, JZ + 0.35); mk(G.cyl, 0xe6e2ee, { y: 0.5, sx: 0.3, sy: 1.0, sz: 0.3 }, buz); const knob = mk(G.sphere, 0xe8303f, { y: 1.0, sx: 0.26, sy: 0.18, sz: 0.26 }, buz);
      const roll = mk(G.box, 0xfff6de, { nocast: true }, R), curl = mk(G.cyl, 0xf0dfb8, { sx: 0.09, sy: 0.6, sz: 0.09, rz: PI / 2 }, R), hand = mk(G.cyl, 0xf0dfb8, { sx: 0.06, sy: 0.6, sz: 0.06, rz: PI / 2 }, R);
      const lit = [0xffd45a, 0xff6a7a, 0x7ad0ff, 0x8ae08a].map(c => [new THREE.MeshBasicMaterial({ color: c }), new THREE.Color(c)]), bulbs = [];
      for (let i = 0; i < 64; i++) { const h = i / 64, a = i * 2.4, r = 1.8 * Math.pow(1 - h, 1.05) + 0.05; bulbs.push([mk(G.sphereLo, lit[i % 4][0], { x: TX + Math.sin(a) * r, y: 1.05 + h * 4.55, z: TZ + Math.cos(a) * r, s: 0.085, nocast: true }, R), h]); }
      const star = grp(R), sm = new THREE.MeshBasicMaterial({ color: 0xffe27a }); for (let i = 0; i < 5; i++) { const a = i / 5 * PI * 2; mk(G.coneLo, sm, { x: Math.sin(a) * 0.24, y: Math.cos(a) * 0.24, sx: 0.15, sy: 0.38, sz: 0.09, rz: -a }, star); } mk(G.sphere, sm, { sx: 0.2, sy: 0.2, sz: 0.1 }, star);
      const caps = new Map(); [J, I, L, M, julia, jannis].forEach(c => { const g = grp(R); mk(G.sphere, E.M(0xffffff, { snow: true }), { sx: 0.42, sy: 0.24, sz: 0.42 }, g); mk(G.sphere, E.M(0xffffff, { snow: true }), { x: 0.06, y: 0.16, sx: 0.28, sy: 0.18, sz: 0.28 }, g); caps.set(c, g); });
      const drift = [[-2.15, 1.45], [-1.4, 2.05], [-0.62, 2.45], [1.0, 2.3], [1.95, 1.75], [JX, JZ + 0.75]].map(([x, z]) => mk(G.sphere, E.M(0xffffff, { snow: true }), { x, z, y: 0, sx: 0.62, sy: 0.5, sz: 0.5 }, R));
      swarm(R, 46, G.sphereLo, new THREE.MeshBasicMaterial({ color: 0xffd070 }), (i, t) => { const t0 = 17.3 + (i % 5) * 0.24; if (t < t0 || t > t0 + 1.2) return null; const a = hash(i) * PI * 2, v = 1 + hash(i + 4) * 2.6; return { ...toss(t, t0, [TX + (hash(i + 1) - 0.5) * 1.6, 1.6 + (i % 5) * 0.9, TZ + 1.2], [Math.cos(a) * v, 1 + hash(i + 2) * 2, 0.6 + hash(i + 3) * 2], { floor: 0.03, rest: 0.3 }), s: 0.045 * (1 - rampL(t, t0 + 0.5, t0 + 1.2)) }; });
      const trail = swarm(R, 40, G.sphereLo, new THREE.MeshBasicMaterial({ color: 0xffe6a0 }), (i, t) => { const t0 = 18.35 + i * 0.035; if (t < t0 || t > t0 + 0.9) return null; const k = i * 0.035; return { x: TX + Math.sin(k * 5) * 0.25 + (hash(i) - 0.5) * 0.3, y: 5.7 + k * 5 + k * k * 7 - (t - t0) * 0.8, z: TZ + (hash(i + 3) - 0.5) * 0.3, s: 0.11 * (1 - (t - t0) / 0.9) }; });
      const bang = sign(R, '!', '#ffe08a', 1.2);
      return (t, dt) => {
        const two = t >= 12.9, late = !two && t > 7.6, sn = late ? 1 : 0;
        const zz = within(t, 8.4, 12.8) ? 1 : 0, on = two && t > 15.7 && t < 18.75;
        // Jan
        const push = two ? ramp(t, 15.3, 15.6) * (1 - ramp(t, 16.0, 16.3)) : 0, starOn = two && t > 22.9;
        act(J, { x: JX, z: JZ, y: 0.5, ry: two ? mix(0.1, 0.9, push) : 0.05, a0: !two && t < 6.9 ? [-1.25, 0.25] : late ? [-1.2, 0.25] : on && t > 16.4 && t < 17.3 ? [0, -2.5] : starOn ? [0, -0.9] : undefined, a1: two ? (push > 0.05 ? [-1.5 * push, 0.3] : t < 15.2 ? [-2.7, 0.2] : on && t > 16.4 && t < 17.3 ? [0, 2.5] : starOn ? [0, 0.9] : undefined) : t < 6.9 ? [-1.25 + Math.sin(t * 2.4) * 0.35 * ramp(t, 3, 4), -0.25] : [-1.2, -0.25], lean: push * 0.4, head: [two && t > 21.6 && t < 22.9 ? -0.35 : 0, 0, 0], squash: arc(t, 22.9, 23.15, 0.28), eyes: starOn && t < 23.6 ? 0.1 : undefined, wide: within(t, 17.4, 19) || t > 23.6 ? 1 : 0, noblob: true });
        // Schriftrolle rollt sich ab
        const un = !two ? ramp(t, 5.2, 6.7) : 0, len = 0.5 + un * 3.1; [roll, curl, hand].forEach(o => { o.visible = !two; });
        hand.position.set(JX, 1.72, JZ + 0.62); const down = Math.min(1.7, len), out = Math.max(0, len - 1.7);
        if (out < 0.05) { roll.scale.set(0.52, down, 0.012); roll.position.set(JX, 1.72 - down / 2, JZ + 0.63); roll.rotation.set(0, 0, 0); curl.position.set(JX, 1.72 - down, JZ + 0.66); }
        else { const L2 = Math.hypot(1.7, out + 0.05), a = Math.atan2(out + 0.05, 1.7); roll.scale.set(0.52, L2, 0.012); roll.position.set(JX, 0.87, JZ + 0.63 + (out + 0.05) / 2); roll.rotation.set(-a, 0, 0); curl.position.set(JX, 0.1, JZ + 0.63 + out + 0.05); curl.rotation.set(0, 0, PI / 2); }
        // Publikum
        const P = [[I, -2.15, 1.75], [M, -1.45, 2.4], [L, -0.7, 2.8], [julia, 1.7, 2.35], [jannis, 2.6, 1.7]], cheer = two && within(t, 15.85, 17.3), scared = two && within(t, 17.4, 18.7);
        P.forEach(([c, x, z], i) => { const ry = Math.atan2((on || scared ? TX : JX) - x, (on || scared ? TZ : JZ) - z), sleepy = zz && (c === jannis || c === L); act(c, { x, z, ry, y: cheer ? Math.abs(Math.sin(t * 7 + i)) * 0.28 : 0, a0: cheer ? [0, -2.6] : zz && c === julia ? [-0.9, 0.7] : c === M && within(t, 19.6, 21.4) ? [-2.6, -0.2] : undefined, a1: cheer ? [0, 2.6] : zz && c === julia ? [-0.9, -0.7] : undefined, roll: sleepy ? 0.16 * (c === L ? -1 : 1) + Math.sin(t * 1.6) * 0.03 : 0, eyes: sleepy || (zz && c === M) ? 0.1 : undefined, wide: scared || (two && t > 22.9 && t < 25) ? 1 : 0, head: [sleepy ? 0.3 : two && t > 21.4 && t < 22.9 ? -0.35 : 0, 0, sleepy ? 0.25 : 0], squash: 0 }); });
        // Schneehauben nach drei Stunden
        caps.forEach((g, c) => { g.visible = !!sn; if (sn) { c.head.updateWorldMatrix(true, false); g.position.set(0, c.winterHat.visible ? 1.3 : 1.12, -0.05); c.head.localToWorld(g.position); g.scale.setScalar((c.o.scale || 1) * (1 + rampL(t, 8.4, 12.8) * 0.35)); } }); drift.forEach(d => { d.visible = !!sn; });
        // Licht am Baum: läuft hoch, flackert, aus
        const fl = within(t, 17.3, 18.75) ? (Math.sin(t * 57) + Math.sin(t * 91) > 0.1 ? 1 : 0.12) : 1, run = rampL(t, 15.75, 16.7);
        bulbs.forEach(([b, h]) => { const l = on && h <= run; b.scale.setScalar(l ? 0.1 * fl + 0.03 : 0.05); }); lit.forEach(([m, c]) => m.color.copy(c).multiplyScalar(on ? 0.35 + fl * 0.75 : 0.22));
        // Stern: Rakete, dann Landung auf Jan
        const vib = within(t, 17.4, 18.35) ? Math.sin(t * 90) * 0.05 : 0; star.visible = true; sm.color.setHex(starOn || (on && run > 0.98) ? 0xffe27a : 0xc7b06a);
        if (!two || t < 18.35) { star.position.set(TX + vib, 5.95, TZ); star.rotation.set(0, 0, vib * 2); star.scale.setScalar(1); }
        else if (t < 19.6) { const k = t - 18.35; star.position.set(TX + Math.sin(k * 5) * 0.25, 5.95 + k * 5 + k * k * 7, TZ); star.rotation.set(0, k * 14, 0); }
        else if (t < 22.3) star.visible = false;
        else if (!starOn) { const k = rampL(t, 22.3, 22.9); star.position.set(mix(1.0, JX, k), mix(8, 3.0, k), JZ + 0.05); star.rotation.set(0, 0, k * 8); }
        else { J.head.updateWorldMatrix(true, false); star.position.set(0.02, 1.32, 0.08); J.head.localToWorld(star.position); star.rotation.set(0, 0, 0.16 + wob(t, 22.9, 26, 4) * 0.4); star.scale.setScalar(1.15); }
        const pov = [[4.0, 5.05], [8.4, 10.5], [19.5, 21.9], [24.9, 26.4]].some(([a, b]) => within(t, a, b)); J.group.visible = !pov; crate.visible = !pov; if (pov) { [roll, curl, hand, star].forEach(o => { o.visible = false; }); caps.get(J).visible = false; }   // Gegenschuss: die Kamera steht dort, wo Jan steht
        knob.position.y = 1.0 - (within(t, 15.55, 15.95) ? 0.09 : 0); buz.visible = two && !pov;
        bang(t, 17.45, 18.3, JX, 3.75, JZ);
      };
    },
    cams: [[0, { l: [0.1, 1.9, 0.4], w: 3.0, w2: 2.4, yaw: 0.12, pitch: 0.06 }], [4.0, { l: [-2.0, 1.6, 1.85], w: 2.4, w2: 2.1, fov: 62, yaw: 2.2, pitch: 0.05 }], [5.05, { l: [0.1, 1.3, 1.0], w: 3.6, w2: 4.0, yaw: 0.35, pitch: 0.2 }], [8.4, { l: [-0.35, 1.5, 2.35], w: 3.9, w2: 3.5, fov: 75, yaw: PI + 0.03, pitch: 0.06 }], [10.5, { l: [0.1, 1.9, 0.4], w: 2.8, w2: 2.3, yaw: 0.05, pitch: 0.06 }],
      [13, { l: [0.5, 1.7, 0.5], w: 3.2, yaw: 0.1, pitch: 0.08 }], [15.65, { l: [1.4, 2.6, -0.6], l2: [1.6, 3.4, -1.0], w: 5.8, yaw: 0.05, pitch: 0.12 }], [17.35, { l: [2.3, 4.4, -1.8], w: 3.6, w2: 3.2, yaw: 0.15, pitch: -0.12 }], [18.35, { l: [2.3, 5.6, -1.8], l2: [2.3, 8.6, -1.8], w: 4.6, yaw: 0.15, pitch: -0.15 }], [19.5, { l: [-1.1, 1.35, 2.6], w: 2.4, fov: 65, yaw: 2.75, pitch: 0.06 }], [21.9, { l: [0.2, 2.6, 0.5], w: 3.4, w2: 3.0, yaw: 0.05, pitch: 0.04 }], [24.9, { l: [-0.75, 1.35, 2.8], w: 1.8, fov: 62, yaw: 2.85, pitch: 0.04 }], [26.4, { l: [0.1, 2.3, 0.5], w: 2.4, w2: 1.9, yaw: 0, pitch: 0.02 }]],
    say: [[0.4, 'Jan: Liebe Familie, liebe Gäste, liebe Otterbergerinnen und Otterberger …', 3.4], [4.05, 'Ilka: Jan. Wir sind zu acht.', 1.0], [5.15, 'Jan: … zunächst kurz zur Haushaltslage.', 1.7], [8.6, 'Milla: Ist jetzt Ostern?', 1.7], [10.7, 'Jan: … und damit komme ich zu Punkt zwei.', 2.0], [13.3, 'Jan: Ja, ja. Dann eben kurz. Der Baum ist eröffnet!', 2.2], [16.0, 'Alle: Oooooh!', 1.3], [17.45, 'Jan: Das … gehört so.', 0.9], [19.7, 'Milla: Papa? Wo ist der Stern?', 1.8], [23.3, 'Jan: Au.', 1.2], [25.0, 'Lasse: Jetzt leuchtet Papa.', 1.4], [26.5, 'Jan: Ich habe dazu noch ein paar Worte vorbereitet.', 1.5]],
    fx: [[5.2, 'whoosh'], [6.9, 'ding'], [15.58, 'clack'], [15.75, () => { sfx.ding(); sfx.rise(); }], [16.1, 'ding'], ...[17.3, 17.5, 17.62, 17.8, 18.0, 18.15].map(t => [t, 'spark']), [17.35, () => window.MUSIC && window.MUSIC.duck(0.1)], [18.35, () => { sfx.zap(); sfx.whoosh(); sfx.rise(); }], [18.75, 'thud'], [21.7, 'fall'], [22.9, () => { sfx.klonk(); sfx.thud(); }], [23.0, 'ding']]
  };

  /* 7 ---------------- Oma und Opa: Opas Brille ---------------- */
  FILMS.omaopa = {
    music: 'wohnzimmer', takes: [[0, 10.2], [11, 27.0]], replay: { a: 14.95, b: 16.75, rate: 0.3, cam: { l: [0.6, 1.9, 2.4], l2: [0.2, 2.1, 2.3], w: 4.4, w2: 3.2, yaw: -0.3, yaw2: 0.1, pitch: 0.04 } },
    regie: ['sahne', 'Ich habe nichts gegessen.'], shakes: [[15.0, 0.16], [16.6, 0.2]], slow: [[15.35, 16.3, 0.5]],
    build(R) {
      const { Oma: M, Opa: O } = C; cast(R, M, O); const balu = dog(R, 'balu'); hide(R, [0.6, 1.5, 0.9, 1.6]);
      const X = 0.9, Z = 2.3, table = grp(R, X, 0, Z); mk(G.cyl, 0xfffaf2, { y: 0.92, sx: 0.78, sy: 0.07, sz: 0.62 }, table); mk(new THREE.CylinderGeometry(0.8, 0.86, 0.34, 28, 1, true), E.M(0xe0586e, { side: THREE.DoubleSide }), { y: 0.78, sz: 0.8 }, table); [[-0.4, -0.25], [0.4, -0.25], [-0.4, 0.25], [0.4, 0.25]].forEach(([x, z]) => mk(G.cylLo, 0xd8d2dc, { x, y: 0.45, z, sx: 0.035, sy: 0.9, sz: 0.035 }, table));
      const cake = grp(R); mk(G.cyl, 0xfff2e0, { y: 0.14, sx: 0.36, sy: 0.28, sz: 0.36 }, cake); mk(G.cyl, 0xc98a52, { y: 0.14, sx: 0.365, sy: 0.07, sz: 0.365, nocast: true }, cake); mk(G.cyl, 0xffffff, { y: 0.29, sx: 0.37, sy: 0.05, sz: 0.37 }, cake); for (let i = 0; i < 8; i++) { const a = i / 8 * PI * 2; mk(G.sphere, 0xffffff, { x: Math.cos(a) * 0.27, y: 0.34, z: Math.sin(a) * 0.27, s: 0.07 }, cake); mk(G.sphereLo, 0xe0303f, { x: Math.cos(a) * 0.27, y: 0.41, z: Math.sin(a) * 0.27, s: 0.045, nocast: true }, cake); }
      const plate = mk(G.disc, 0xdfe6f2, { sx: 0.46, sy: 0.025, sz: 0.46 }, R), cups = [0, 1].map(i => { const g = grp(R); mk(G.cyl, i ? 0x7ad0c0 : 0xf4c04f, { y: 0.07, sx: 0.09, sy: 0.14, sz: 0.09 }, g); return g; });
      const cream = grp(O.head); [[0, 0.98, 0.05, 0.36], [0.3, 0.8, 0.22, 0.2], [-0.3, 0.78, 0.2, 0.21], [0, 0.72, 0.42, 0.17], [0.18, 0.5, 0.5, 0.15], [-0.2, 0.46, 0.5, 0.155], [0.02, 0.56, 0.52, 0.1], [0.4, 0.42, 0.3, 0.1], [-0.38, 0.3, 0.36, 0.09]].forEach(([x, y, z, s]) => mk(G.sphere, 0xfffaf0, { x, y, z, sx: s, sy: s * 0.72, sz: s, nocast: true }, cream)); [[0.1, 1.2, 0.18], [-0.2, 1.12, 0.1], [0.26, 0.96, 0.3]].forEach(([x, y, z]) => mk(G.sphereLo, 0xe0303f, { x, y, z, s: 0.075, nocast: true }, cream));
      this.end = () => cream.removeFromParent();
      swarm(R, 60, G.sphereLo, E.M(0xfffaf0), (i, t) => { if (t < 16.6 || t > 27.2) return null; const a = hash(i) * PI * 2, v = 0.8 + hash(i + 4) * 2.4; return { ...toss(t, 16.6, [-0.35, 2.4, 2.3], [Math.cos(a) * v, 0.6 + hash(i + 2) * 2.6, Math.sin(a) * v], { floor: 0.03, rest: 0 }), s: 0.03 + hash(i + 6) * 0.06 }; });
      const OX = -0.35, MX = 2.25, q = sign(R, '?', '#fff', 1), bang = sign(R, '!', '#ffe08a', 1.1), ht = sign(R, '♥', '#ff8fb5', 1);
      return (t, dt) => {
        const two = t >= 10.8;
        // Opa
        if (!two) { const pat = within(t, 2.6, 5.2), feel = ramp(t, 7.4, 7.9) * (1 - ramp(t, 9.4, 9.8)); act(O, { x: OX, z: Z, ry: mix(0.35, 0.9, ramp(t, 5.4, 5.8) * (1 - ramp(t, 7.2, 7.5))), a0: pat ? [-0.7 + Math.sin(t * 13) * 0.35, 0.5] : feel > 0.05 ? [-2.35 * feel, 0.42] : undefined, a1: pat ? [-0.7 - Math.sin(t * 13) * 0.35, -0.5] : feel > 0.05 ? [-2.35 * feel, -0.42] : undefined, head: [pat ? 0.3 : 0, pat ? Math.sin(t * 5) * 0.5 : 0, 0], wide: feel > 0.5 ? 0.8 : 0 }); }
        else {
          const low = ramp(t, 12.6, 13.3) * (1 - ramp(t, 14.85, 15.05)), gx = mix(OX, -0.2, ramp(t, 11.9, 12.7)) + (t > 15.05 ? mix(0, OX + 0.2, ramp(t, 15.1, 15.7)) : 0), dz = Z + 0.1;
          act(O, { x: gx, z: dz, ry: low > 0.02 ? 1.45 : t > 15.05 ? 0.25 : 1.2, lean: low * 1.3, y: -low * 0.02 + arc(t, 14.85, 15.1, 0.25), a0: low > 0.2 ? [-1.2 + Math.sin(t * 7) * 0.4, 0] : undefined, a1: low > 0.2 ? [-1.2 - Math.sin(t * 7) * 0.4, 0] : within(t, 15.1, 16.2) ? [-2.6, -0.2] : undefined, l0: low > 0.2 ? -low * 0.4 : undefined, l1: low > 0.2 ? -low * 1.0 : undefined, head: [within(t, 15.5, 16.6) ? -0.42 : 0, 0, t > 23.6 ? Math.sin(t * 3) * 0.1 : 0], squash: arc(t, 16.6, 16.95, 0.35), wide: within(t, 15.3, 16.6) ? 1 : 0, eyes: t > 16.6 ? 0.1 : undefined });
        }
        cream.visible = two && t > 16.62; cream.scale.setScalar(ramp(t, 16.58, 16.75));
        // Oma
        const dip = two && within(t, 18.0, 21.0); const go = two ? ramp(t, 17.2, 18.1) : 0, mx = mix(MX, 1.0, go);
        act(M, { x: mx, z: Z + 0.15 + Math.sin(go * PI / 2) * 0.75, ry: -PI / 2 + mix(0.45, -0.35, go), walk: two && within(t, 17.2, 18.1), a1: !two ? (within(t, 5.9, 7.2) ? [-1.45, 0.1] : undefined) : within(t, 13.4, 14.9) ? [-1.5, 0.1 + Math.sin(t * 9) * 0.2] : dip ? (t < 19.0 ? [-2.1, 0.1] : [-2.45, -0.55]) : undefined, head: [within(t, 15.4, 16.6) && two ? -0.42 : 0, 0, t > 19.2 && t < 21.2 && two ? 0.18 : 0], wide: two && within(t, 14.95, 17.2) ? 1 : 0, eyes: two && within(t, 19.2, 20) ? 0.1 : undefined });
        // Tisch springt, Kuchen fliegt
        const j = two ? arc(t, 14.95, 15.45, 0.42) : 0, tl = two ? wob(t, 14.95, 16, 3.4) * 0.22 : 0; table.position.y = j; table.rotation.z = -tl;
        const T0 = [X, 0.99, Z];
        if (!two || t < 14.97) { cake.position.set(T0[0], T0[1] + 0.02, T0[2]); cake.rotation.set(0, 0, 0); cake.visible = true; plate.position.set(T0[0], T0[1] - 0.01, T0[2]); plate.rotation.set(0, 0, 0); cups.forEach((c, i) => { c.position.set(X + (i ? 0.5 : -0.52), 0.96, Z + 0.28); c.rotation.set(0, 0, 0); }); }
        else {
          const k = rampL(t, 14.97, 16.6); cake.visible = t < 16.64; cake.position.set(mix(X, OX, k), mix(1.0, 2.75, k) + Math.sin(k * PI) * 2.0, mix(Z, Z + 0.12, k)); cake.rotation.set(0, 0, k * PI * 3);
          const p = toss(t, 14.97, T0, [1.6, 5.4, 1.2], { floor: 0.03, rest: 0.4 }); plate.position.set(p.x, p.y, p.z); const w = Math.min(t - 14.97, 1.7); plate.rotation.set(p.rest ? 0 : w * 7, 0, p.rest ? 0 : w * 4);
          cups.forEach((c, i) => { const v = toss(t, 14.97, [X + (i ? 0.5 : -0.52), 0.96, Z + 0.28], [i ? 1.1 : -0.7, 4.4 + i * 0.7, 1.1], { floor: 0.09, rest: 0.45 }); c.position.set(v.x, v.y, v.z); const w2 = Math.min(t - 14.97, 1.5); c.rotation.set(v.rest ? PI / 2 : w2 * 8, 0, w2 * 3); });
        }
        // Balu leckt
        const bp = path(t, [[22.6, -4.6, 4.2], [23.9, -1.45, 2.75]], 1.75); balu.group.visible = two && t > 22.4; actDog(balu, { ...bp, run: bp.walk, pitch: -0.5 * ramp(t, 23.9, 24.3), y: 0.2 * ramp(t, 23.9, 24.3), nod: t > 24.2 ? Math.sin(t * 12) * 0.25 : 0 }, t, dt); if (t > 24) balu.d.wag();
        q(t, 3.0, 5.2, OX, 3.05, Z); bang(t, 15.9, 16.6, OX, 3.35, Z); ht(t, 24.6, 27, -0.9, 2.95 + Math.sin(t * 3) * 0.08, Z);
      };
    },
    cams: [[0, { l: [0.2, 1.7, 2.3], w: 3.4, w2: 2.6, yaw: 0.05, pitch: 0.08 }], [2.6, { l: [-0.3, 1.8, 2.3], w: 2.2, yaw: 0.1, pitch: 0.05 }], [5.6, { l: [0.95, 1.6, 2.3], w: 4.0, w2: 3.6, yaw: 0, pitch: 0.08 }], [7.3, { l: [-0.3, 1.85, 2.3], w: 2.0, w2: 1.5, yaw: 0.12, pitch: 0.02 }],
      [11, { l: [0.9, 1.5, 2.3], w: 4.4, w2: 4.0, yaw: 0, pitch: 0.12 }], [13.35, { l: [1.4, 1.5, 2.4], w: 3.0, yaw: 0.25, pitch: 0.08 }], [14.8, { l: [0.7, 2.0, 2.3], w: 4.6, yaw: 0, pitch: 0.04 }], [15.45, { l: [0.3, 2.9, 2.3], l2: [-0.1, 2.5, 2.3], w: 3.8, w2: 3.0, yaw: 0, pitch: -0.06 }], [17.1, { l: [0.05, 1.85, 2.4], w: 2.5, w2: 2.3, yaw: 0.05, pitch: 0.03 }], [21.3, { l: [-0.35, 1.9, 2.4], w: 1.9, w2: 1.6, yaw: 0, pitch: 0.02 }], [23.0, { l: [-0.6, 1.6, 2.5], w: 3.2, w2: 2.7, yaw: 0, pitch: 0.05 }]],
    say: [[0.4, 'Opa: Dann habe ich meine Brille gesucht. Die hatte ich …', 2.4], [3.6, 'Opa: Wo ist eigentlich meine Brille?', 1.9], [5.9, 'Oma: Auf deiner Nase.', 1.4], [7.9, 'Opa: Das steht so nicht im Drehbuch.', 2.0], [11.2, 'Opa: Moment. Unterm Tisch war ich noch nicht.', 1.9], [13.5, 'Oma: Vorsicht, der Kuch…', 1.3], [19.3, 'Oma: Da fehlt noch Zitrone.', 1.8], [21.5, 'Opa: Jetzt seh ich wirklich nichts mehr.', 1.6], [24.3, 'Oma: Balu findet sie bestimmt.', 2.0]],
    fx: [[8.0, () => sfx.pop()], [14.95, () => { sfx.thud(); sfx.klonk(); window.MUSIC && window.MUSIC.duck(0.1); }], [15.1, 'rise'], [15.9, 'fall'], [16.1, 'klonk'], [16.6, () => { sfx.splat(); sfx.thud(); }], [17.3, 'pop'], [19.0, 'plop'], ...[24.3, 24.6, 24.9, 25.2, 25.5, 25.8].map(t => [t, 'plop'])]
  };

  /* 8 ---------------- Hotel: Die Flöte ---------------- */
  FILMS.hotel = {
    music: 'hotel', takes: [[0, 8.6], [9, 26.4]], replay: { a: 19.55, b: 20.75, rate: 0.2, cam: { l: [-0.1, 1.7, -1.9], w: 3.6, w2: 2.6, yaw: 0.5, yaw2: 0.05, pitch: 0.03 } },
    regie: ['weg', 'Regie ist kurz weg. Wegen der Federn.', 'Aufnahmeleitung'], shakes: [[3.35, 0.06], [11.6, 0.05], [12.4, 0.07], [14.5, 0.3], [20.35, 0.12]],
    build(R) {
      cast(R, jannis, julia); hide(R, [3.0, 2.0, 0.5, 1.6], [-3.2, 3.4, 1.5]); const pic = pivot(R, find(R, 3.2, -4.5, 0.4, 1.2, 1.8), 3.2, 2.9, -4.5);
      const parts = R.children.filter(o => { const b = new THREE.Box3().setFromObject(o), c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); return Math.abs(c.x - 1.6) < 0.12 && c.z < -4.2 && c.z > -4.5 && s.y > 2.2 && s.x < 1.6; });
      const door = grp(R, 1.6, 0, -4.42); R.updateMatrixWorld(true); parts.forEach(o => door.attach(o)); const hole = mk(G.box, new THREE.MeshBasicMaterial({ color: 0x2a1c30 }), { x: 1.6, y: 1.32, z: -4.425, sx: 1.34, sy: 2.56, sz: 0.02, nocast: true }, R);
      const flute = grp(R); mk(G.cylLo, 0xd9a860, { sx: 0.045, sy: 0.95, sz: 0.045 }, flute); [-0.2, -0.05, 0.1].forEach(y => mk(G.sphereLo, 0x6a4526, { y, z: 0.045, s: 0.02, nocast: true }, flute));
      const lamp = grp(R, -2.1, 0, -2.9); mk(G.cyl, 0xb98352, { y: 0.35, sx: 0.32, sy: 0.7, sz: 0.32 }, lamp); const vase = grp(R); mk(G.sphere, 0x6fb0d0, { y: 0.2, sx: 0.17, sy: 0.2, sz: 0.17 }, vase); mk(G.cyl, 0x6fb0d0, { y: 0.42, sx: 0.08, sy: 0.16, sz: 0.08 }, vase); [-1, 0, 1].forEach(k => { mk(G.cylLo, 0x4f9a5a, { x: k * 0.08, y: 0.66, sx: 0.015, sy: 0.4, sz: 0.015, rz: -k * 0.3, nocast: true }, vase); mk(G.sphere, 0xe8607f, { x: k * 0.15, y: 0.88, s: 0.075, nocast: true }, vase); });
      const pil = grp(R); mk(G.sphere, 0xfffaf2, { sx: 0.46, sy: 0.32, sz: 0.17 }, pil); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.sphere, 0xfffaf2, { x: a * 0.36, y: b * 0.22, sx: 0.13, sy: 0.12, sz: 0.09 }, pil));
      const JX = -0.35, JZ = -1.9, UX = 1.6, UZ = -3.75;
      swarm(R, 90, new THREE.SphereGeometry(0.1, 8, 5).scale(1, 0.14, 0.42), E.M(0xfffdf8), (i, t) => { const t0 = 20.35 + hash(i) * 0.12; if (t < t0 || t > 26.6) return null; const s = t - t0, a = hash(i + 1) * PI * 2, v = 0.5 + hash(i + 2) * 2.2, k = 1 - Math.exp(-s * 1.6), y = 1.8 + (hash(i + 3) * 2.2 + 0.4) * (1 - Math.exp(-s * 2.4)) - s * (0.28 + hash(i + 4) * 0.25); const fl = y < 0.03; return { x: JX + Math.cos(a) * v * k + (fl ? 0 : Math.sin(t * 2 + i) * 0.14), y: Math.max(0.03, y), z: JZ + Math.sin(a) * v * k * 0.8, rx: fl ? 0 : Math.sin(t * 2.6 + i), ry: i, rz: fl ? 0 : Math.cos(t * 2.2 + i) }; });
      swarm(R, 16, box(0.12, 0.02, 0.1), E.M(0x6fb0d0), (i, t) => { if (t < 12.4 || t > 26.6) return null; const a = hash(i) * PI * 2; return { ...toss(t, 12.4, [-2.1, 0.95, -2.9], [Math.cos(a) * 1.8, 1.5 + hash(i + 3) * 2, Math.sin(a) * 1.4], { floor: 0.03, rest: 0.25 }), rx: i, ry: i * 2 }; });
      const nt = sign(R, 'FIIIIEP', '#ffe08a', 0.6), q = sign(R, '?', '#fff', 1), sweat = sign(R, '…', '#fff', 1), knock = sign(R, 'POCH POCH', '#e0c0ff', 1.0);
      return (t, dt) => {
        const two = t >= 8.8, blow = !two ? within(t, 1.6, 2.7) : within(t, 11.2, 13.9), prep = !two ? ramp(t, 0.6, 1.3) * (1 - ramp(t, 3.4, 3.8)) : ramp(t, 10.6, 11.0) * (1 - ramp(t, 14.2, 14.6)), hit = two && t > 20.35;
        // Bild fällt von der Wand
        const p1 = ramp(t, 2.2, 2.5) * 1.1 + wob(t, 2.5, 14, 2.5) * 0.25; if (!two && t < 3.0) { pic.position.set(3.2, 2.9, -4.5); pic.rotation.set(0, 0, p1); } else { const k = two ? 1 : Math.pow(rampL(t, 3.0, 3.35), 2); pic.position.set(3.2, mix(2.9, 1.95, k), -4.42); pic.rotation.set(0, 0, 1.1 + (two ? 0 : wob(t, 3.35, 26, 6) * 0.15)); }
        // Vase zittert und platzt
        const tr = blow ? 1 : 0; vase.visible = t < 12.4 || !two; vase.position.set(-2.1 + tr * Math.sin(t * 75) * 0.02, 0.7, -2.9); vase.rotation.z = tr * Math.sin(t * 60) * 0.05;
        // Tür 27 kippt aus dem Rahmen
        const d = two ? ramp(t, 13.2, 13.8) * 0.1 + Math.pow(rampL(t, 13.8, 14.5), 2.2) * (PI / 2 - 0.1) + wob(t, 14.5, 30, 7) * 0.05 : 0; door.rotation.set(d, 0, two && t < 13.8 ? tr * Math.sin(t * 66) * 0.008 : 0); door.position.y = d > 1 ? 0.06 : 0;
        // Jannis
        const look = !two ? ramp(t, 3.4, 3.8) : ramp(t, 14.5, 14.9), aL = [-1.75 * prep, 0.42 * prep - 0.25 * (1 - prep)], aR = [-1.55 * prep, -0.55 * prep + 0.25 * (1 - prep)];
        if (!hit) act(jannis, { x: JX, z: JZ, ry: !two ? mix(0.25, 1.7, look * (1 - ramp(t, 4.6, 4.9))) : mix(0.25, 2.3, look), a0: prep > 0.03 ? aL : two && within(t, 17.0, 18.4) ? [0, -1.2] : undefined, a1: prep > 0.03 ? aR : two && within(t, 17.0, 18.4) ? [0, 1.2] : undefined, lean: blow ? -0.12 + Math.sin(t * 40) * 0.01 : two ? -0.1 * within(t, 10.6, 11.2) : 0, squash: two ? -0.06 * ramp(t, 10.7, 11.15) * (t < 11.2 ? 1 : 0) : 0, eyes: blow ? 0.1 : undefined, wide: within(t, 3.4, 4.6) || (two && within(t, 14.4, 15.8)) || (two && t > 19.9) ? 1 : 0, head: [0, 0, 0] });
        else { const k = ramp(t, 20.4, 21.1); act(jannis, { x: JX, z: JZ + 0.3 * k, ry: mix(2.3, 2.3, k), lean: -k * PI / 2 * 0.97, y: 0.28 * k + arc(t, 20.35, 21.1, 0.35), a0: [0, -1.4], a1: t > 23.4 ? [0, 2.8] : [0, 1.4], l0: t < 21.6 ? Math.sin(t * 15) * 0.4 : 0, l1: t < 21.6 ? -Math.sin(t * 15) * 0.4 : 0, noblob: true }); }
        // Flöte
        if (!hit) { if (prep > 0.5) { jannis.head.updateWorldMatrix(true, false); flute.position.set(0, 0.1, 0.92); jannis.head.localToWorld(flute.position); flute.rotation.set(0, jannis.group.rotation.y, 0); flute.rotateX(1.05); } else { jannis.arms[1].updateWorldMatrix(true, false); flute.position.set(0, -0.5, 0.06); jannis.arms[1].localToWorld(flute.position); flute.rotation.set(0.5, jannis.group.rotation.y, 0); } }
        else { const p = toss(t, 20.35, [JX, 1.6, JZ], [-0.8, 5.6, 1.1], { floor: 0.05, rest: 0.45 }), w = Math.min(t - 20.35, 2.2); flute.position.set(p.x, p.y, p.z); flute.rotation.set(p.rest ? PI / 2 : w * 9, 0.6, p.rest ? 0 : w * 3); }
        // Julia im Türrahmen
        julia.group.visible = true; const thr = ramp(t, 19.75, 19.95), wind = ramp(t, 18.9, 19.5) * (1 - thr), step = path(t, [[21.8, UX, UZ], [23.2, 0.75, -2.5]], -0.9);
        act(julia, { x: two ? step.x : UX, z: two ? step.z : -6.2, walk: two && step.walk, ry: two ? (step.walk ? step.ry : -0.85) : 0, a0: two && t < 18.9 ? [-0.9, 0.55] : undefined, a1: two ? (t < 18.9 ? [-0.9, -0.55] : t < 20.4 ? [mix(-0.4, -3.3, wind) - thr * 1.4 * (1 - wind), 0.15] : t > 24 ? [-2.2, -0.4] : undefined) : undefined, lean: -wind * 0.16 + thr * 0.25 * (1 - ramp(t, 20.3, 20.7)), head: [0, 0, t > 24 ? 0.14 : 0], y: two && t > 20.5 && t < 21.7 ? Math.abs(Math.sin(t * 8)) * 0.1 : 0 }); julia.group.visible = two && t > 14.42;
        // Kissen
        pil.visible = two && t > 15; const face = [JX + 0.38, 1.85, JZ - 0.38];
        if (t < 18.9) { pil.position.set(UX - 0.32, 0.95, UZ + 0.42); pil.rotation.set(0, -0.85, 0); }
        else if (t < 19.85) { julia.arms[1].updateWorldMatrix(true, false); pil.position.set(0, -0.55, 0); julia.arms[1].localToWorld(pil.position); pil.rotation.set(0, -0.85, 0.3); }
        else if (t < 20.6) { const k = rampL(t, 19.85, 20.35); pil.position.set(mix(1.3, face[0], k), mix(2.2, face[1], k) + Math.sin(k * PI) * 0.35, mix(-3.4, face[2], k)); pil.rotation.set(0, 2.3, k * 6.28); const s = 1 + arc(t, 20.35, 20.6, 0.35); pil.scale.set(s, s, 1 / s); }
        else { const p = toss(t, 20.6, face, [0.3, 1.2, 0.2], { floor: 0.16, rest: 0.1 }); pil.scale.setScalar(1); pil.position.set(p.x, p.y, p.z); pil.rotation.set(-PI / 2 * ramp(t, 20.7, 21.2), 0, 0.4); }
        nt(t, !two ? 1.6 : 11.2, !two ? 2.7 : 13.9, JX + 0.05 + Math.sin(t * 40) * 0.03, 2.95, JZ); q(t, 3.6, 4.8, JX, 3.1, JZ); sweat(t, 15.0, 15.9, JX, 3.1, JZ); knock(t, 24.0, 25.6, -1.3, 2.7, -2.6);
      };
    },
    cams: [[0, { l: [0.2, 1.7, -2.0], w: 3.8, w2: 2.2, yaw: 0.05, pitch: 0.06 }], [2.15, { l: [3.0, 2.3, -4.3], w: 2.2, yaw: -0.15, pitch: 0 }], [3.5, { l: [-0.2, 1.8, -1.9], w: 2.6, yaw: 0.1, pitch: 0.04 }], [5.9, { l: [-0.3, 1.9, -1.9], w: 1.8, w2: 1.5, yaw: 0.05, pitch: 0.0 }],
      [9, { l: [0.1, 1.7, -1.9], w: 3.0, w2: 2.5, yaw: 0.05, pitch: 0.05 }], [11.1, { l: [-0.3, 1.8, -1.8], w: 1.9, w2: 1.4, yaw: 0.15, pitch: -0.02 }], [12.05, { l: [-2.1, 1.15, -2.9], w: 1.7, yaw: 0.05, pitch: 0.04 }], [12.95, { l: [0.9, 1.6, -3.0], w: 4.2, w2: 3.8, yaw: -0.05, pitch: 0.1 }], [15.6, { l: [1.5, 1.6, -3.7], w: 2.2, w2: 1.9, yaw: -0.3, pitch: 0.03 }], [17.0, { l: [-0.2, 1.8, -2.0], w: 2.2, yaw: 0.35, pitch: 0.02 }], [18.5, { l: [1.5, 1.7, -3.7], w: 2.3, w2: 1.9, yaw: -0.3, pitch: 0.02 }], [19.75, { l: [0.45, 1.7, -2.6], w: 3.9, yaw: 0.05, pitch: 0.06 }], [21.3, { l: [-0.35, 1.1, -1.8], w: 4.0, w2: 3.6, yaw: 0.05, pitch: 0.25 }]],
    say: [[0.3, 'Der Flur ist still. Jannis hebt die Flöte. Der große Moment.', 1.3], [1.65, 'Fiiiiep.', 1.0], [4.7, 'Jannis: Das war die Flöte. Nicht ich.', 1.6], [6.6, 'Jannis: Nochmal. Mit mehr Gefühl.', 1.7], [9.3, 'Jannis: Achtung. Jetzt kommt die leise Stelle.', 1.7], [15.75, 'Julia: Spielst du das mit Absicht so?', 1.4], [17.1, 'Jannis: Das ist Jazz.', 1.3], [18.55, 'Julia: Und das hier ist Klassik.', 1.3], [22.0, 'Jannis: Mmpf. Schöner Anschlag.', 1.8], [24.1, 'Nachbar: Zugabe!', 1.8]],
    fx: [[1.6, () => sfx.fiep(1.0)], [2.2, 'creak'], [3.35, 'thud'], [6.0, () => window.MUSIC && window.MUSIC.duck(0.3)], [10.7, 'whoosh'], [11.2, () => { sfx.fiep(2.6); window.MUSIC && window.MUSIC.duck(0.05); }], [12.4, () => { sfx.crash(); sfx.ding(); }], [13.3, 'creak'], [14.5, () => { sfx.crash(); for (let i = 0; i < 7; i++) puff(0.9 + i * 0.22, 0.15, -2.2, 0.9, 6); }], [19.85, 'whoosh'], [20.35, () => { sfx.thud(); sfx.paper(); }], [21.0, 'thud'], [23.9, 'knock'], [24.7, 'knock']]
  };
}
