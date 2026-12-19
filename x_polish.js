/* x_polish.js: letzte Feinheiten nach allen Modulen */
export default function install(E) {
  const { THREE, G, mk, grp } = E;
  const P = E.EXT.places;
  if (P.neptunbad) P.neptunbad.pin = [236, 198];

  /* ---------- Die Kater Theo (kurzhaarig) und Chilli (flauschig), beide rot getigert ---------- */
  const OR = 0xe8943e, ORD = 0xcf7a2a, ORL = 0xf6c48a;
  function makeCat(fluffy) {
    const g = new THREE.Group(), f = fluffy ? 1.18 : 1;
    const body = mk(G.sphere, OR, { y: 0.2, sx: 0.27 * f, sy: 0.2 * f, sz: 0.4 * f }, g);
    [-0.14, 0.02, 0.18].forEach(z => mk(G.sphere, ORD, { y: 0.27, z, sx: 0.25 * f, sy: 0.15 * f, sz: 0.045 }, g));   // Tigerstreifen
    if (fluffy) [[-0.2, 0.1], [0.2, 0.1], [-0.18, -0.15], [0.18, -0.15], [0, 0.3]].forEach(([x, z]) => mk(G.sphere, ORL, { x, y: 0.13, z, s: 0.13 }, g));
    const head = grp(g, 0, 0.33, 0.36);
    mk(G.sphere, OR, { sx: 0.2 * f, sy: 0.17 * f, sz: 0.17 * f }, head);
    mk(G.sphere, ORL, { y: -0.05, z: 0.12, sx: 0.09, sy: 0.06, sz: 0.07 }, head);
    mk(G.sphereLo, 0xe88a9a, { y: -0.03, z: 0.185, s: 0.02 }, head);
    const ears = [-1, 1].map(k => mk(G.coneLo, OR, { x: k * 0.11, y: 0.15, sx: 0.07, sy: 0.12, sz: 0.05, rz: -k * 0.25 }, head));
    const eyes = [-1, 1].map(k => mk(G.sphereLo, 0x2d2230, { x: k * 0.075, y: 0.02, z: 0.14, sx: 0.028, sy: 0.028, sz: 0.02 }, head));
    [-1, 1].forEach(k => mk(G.sphere, ORL, { x: k * 0.1, y: 0.05, z: 0.36, sx: 0.06, sy: 0.05, sz: 0.09 }, g));       // Pfoten
    const tail = grp(g, 0.12, 0.18, -0.36);
    mk(E.capsule(fluffy ? 0.1 : 0.045, 0.34), fluffy ? ORL : OR, { x: 0.16, rz: Math.PI / 2 }, tail);
    if (fluffy) mk(G.sphere, OR, { x: 0.36, s: 0.13 }, tail);
    return { g, head, tail, eyes, ears, body };
  }
  E.makeCat = makeCat;
  E.SPEAKERS.Theo = { color: '#f0b070', svg: catPor('#e8943e', false) };
  E.SPEAKERS.Chilli = { color: '#f6c48a', svg: catPor('#ee9f4c', true) };
  function catPor(fur, fluffy) {
    return `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="#f6c48a" opacity=".4"/><path d="M12 30 L14 8 L28 20Z M52 30 L50 8 L36 20Z" fill="${fur}"/>${fluffy ? '<circle cx="11" cy="42" r="8" fill="#f6c48a"/><circle cx="53" cy="42" r="8" fill="#f6c48a"/>' : ''}<circle cx="32" cy="36" r="20" fill="${fur}"/><path d="M26 18 v8 M32 16 v9 M38 18 v8" stroke="#cf7a2a" stroke-width="3" stroke-linecap="round"/><ellipse cx="32" cy="44" rx="9" ry="7" fill="#f8dcb8"/><ellipse cx="24" cy="33" rx="3" ry="${fluffy ? 3.6 : 1.4}" fill="#2d2230"/><ellipse cx="40" cy="33" rx="3" ry="${fluffy ? 3.6 : 1.4}" fill="#2d2230"/><path d="M30 40 h4 l-2 2.5z" fill="#e88a9a"/><path d="M32 43 q-3 4 -6 1 M32 43 q3 4 6 1" stroke="#7a4a2a" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>`;
  }
  E.mergeStory({
    places: { wohnzimmer: { desc: {
      wz_theo: ['Theo thront auf der Sofalehne, die Augen halb zu. Er hat alles im Blick und nichts davon ist sein Problem.', 'Theo: Mrrp.'],
      wz_chilli: ['Chilli liegt auf dem Rücken, alle Viere in der Luft, der Schwanz ein einziger Staubwedel. Würde gilt hier als überbewertet.', 'Chilli: Mau?']
    } } },
    scenes: {
      wz_theo_nochmal: ['Du kraulst Theo hinter dem Ohr. Er schnurrt genau so laut, dass du es hörst, und genau so leise, dass er es abstreiten kann.', 'Theo öffnet ein Auge, prüft die Lage und schließt es wieder. Alles läuft nach Plan. Seinem Plan.'],
      wz_chilli_nochmal: ['Du kraulst Chillis Bauch. Drei Sekunden Glück, dann schnappen vier Pfoten zu. Ganz sanft. Meistens.', 'Chilli rollt sich auf die andere Seite und hinterlässt ein Fellbüschel auf dem blauen Samt. Als Andenken.']
    }
  });
  E.extendPlace('wohnzimmer', (R) => {
    const theo = makeCat(false); theo.g.position.set(2.55, 1.6, -4.98); theo.g.rotation.y = 0.5; theo.g.scale.setScalar(1.15); R.add(theo.g);
    theo.tail.rotation.y = -1.9; theo.tail.position.set(0.1, 0.12, -0.3);                       // Schwanz um den Körper gelegt
    theo.eyes.forEach(e => e.scale.y = 0.006);
    const chilli = makeCat(true); chilli.g.position.set(3.3, 0.86, -4.1); chilli.g.rotation.set(0, -1.2, 0); chilli.g.scale.setScalar(1.15); R.add(chilli.g);
    chilli.body.rotation.z = 0.5; chilli.head.rotation.z = 1.2; chilli.head.position.y = 0.26;
    let n1 = 0, n2 = 0;
    E.onUpdate((dt, t) => {
      theo.body.scale.y = 0.2 * (1 + Math.sin(t * 1.6) * 0.04); theo.ears[0].rotation.x = Math.sin(t * 0.9) > 0.96 ? 0.4 : 0;
      chilli.tail.rotation.y = Math.sin(t * 2.2) * 0.5; chilli.body.scale.y = 0.2 * 1.18 * (1 + Math.sin(t * 1.9 + 1) * 0.05);
    });
    E.hot('wz_theo', theo.g, { hy: 0.3, r: 0.6, sy: 0.9, reach: 3.0, minor: true, act: async () => { if (n1++ > 0) { E.Sound.tone(95, .5, 'sawtooth', .03); await E.dialog([E.L('scenes.wz_theo_nochmal')[n1 % 2]]); } } });
    E.hot('wz_chilli', chilli.g, { hy: 0.3, r: 0.6, sy: 0.9, reach: 3.0, minor: true, act: async () => { if (n2++ > 0) { E.Sound.tone(640, .16, 'sine', .08, 0, 1.3); await E.dialog([E.L('scenes.wz_chilli_nochmal')[n2 % 2]]); } } });
  });
}
