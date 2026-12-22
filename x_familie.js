/* x_familie.js: Heiligabend bei den Hocks in Otterberg, erster Weihnachtstag bei Oma und Opa.
   Herzbriefe: h_hocks, h_omaopa. Beide Orte sind ein Blick nach vorn (heute Abend, morgen). */
export default function install(E) {
  const { THREE, G, mk, grp } = E;
  const PI = Math.PI;
  const flag = k => E.flag(k), setFlag = k => E.setFlag(k);
  const say = lines => E.dialog(lines);

  E.mergeStory({
    places: {
      otterberg: {
        name: 'Otterberg, bei den Hocks',
        enter: [
          'Ein kleiner Blick nach vorn: heute Abend in Otterberg. Wie jedes Jahr an Heiligabend.',
          'Bei Jannis\' Schwester Ilka und ihrer Familie leuchten schon alle Fenster. Im Garten steht die große Tanne, und drinnen wartet das Raclette.',
          'Ilka: Julia! Da seid ihr ja. Komm rein in den Garten, wir sind fast fertig.'
        ],
        desc: {
          ot_haus: ['Das Haus der Hocks. Drinnen wartet der lange Tisch mit dem Raclette. Acht Pfännchen, jedes mit eigener Farbe. Und das Sofa vor dem Birkenwald ist heute Abend garantiert voll.', 'Hier ist an Heiligabend immer Platz für alle.'],
          ot_tanne: ['Die große Tanne im Garten. Die Lichterkette hängt schon, aber sie ist noch dunkel.', 'Ganz oben fehlt etwas.'],
          ot_tanne_an: ['Die Tanne leuchtet, und oben sitzt der Stern. Ein bisschen schief. Genau richtig.'],
          ot_schlitten: ['Millas Schlitten, halb im Schnee vergraben.'],
          ot_feuer: ['Die Feuerschale knistert. Daneben dampft der Punschtopf.'],
          ot_tisch: ['Ein Stehtisch mit Bechern. Auf jedem steht ein Name, mit Kreide geschrieben. Deiner ist auch dabei.']
        }
      },
      omaopa: {
        name: 'Oma und Opa',
        enter: [
          'Und noch ein Blick nach vorn: morgen, am ersten Weihnachtstag, bei Oma und Opa.',
          'Der Kaffeetisch ist gedeckt, es duftet nach Kuchen, und die Stube ist so warm wie immer.',
          'Oma: Da ist ja unsere Julia! Komm her, lass dich drücken.'
        ],
        desc: {
          oo_tisch: ['Der Kaffeetisch. Das gute Geschirr, Sahne in der Schüssel und ein Kuchen, der für doppelt so viele Leute reichen würde.'],
          oo_kranz: ['Der Adventskranz mitten auf dem Tisch. Vier Kerzen, alle noch aus.'],
          oo_kranz_an: ['Vier Kerzen brennen. Die Stube leuchtet.'],
          oo_anrichte: ['Die Anrichte mit den Familienfotos. Lotti und Lene stehen ganz vorn, frisch gerahmt.'],
          oo_sessel: ['Opas schwarzer Ledersessel. Wer sich hier hineinsetzt, steht so schnell nicht wieder auf.'],
          oo_fenster: ['Draußen schneit es leise. Drinnen tickt die Uhr und klappert das Geschirr.'],
          oo_baum: ['Ein kleiner Weihnachtsbaum mit Strohsternen. Einige davon haben eindeutig Kinder gebastelt.']
        }
      }
    },
    items: {
      baumstern: { name: 'Baumstern', desc: 'Der goldene Stern für die Tanne der Hocks. Ein Zacken ist leicht verbogen.' },
      streichhoelzer: { name: 'Streichhölzer', desc: 'Eine Schachtel Streichhölzer. Gut für alles, was brennen soll.' }
    },
    hearts: {
      h_hocks: { title: 'Heiligabend in Otterberg', text: 'Jedes Jahr Raclette bei meiner Schwester, und jedes Jahr freue ich mich wieder darauf. Weil du mittendrin sitzt, lachst, zuhörst und das letzte Pfännchen teilst. Meine Familie ist längst auch deine. Und ganz ehrlich: Inzwischen freuen sie sich mehr auf dich als auf mich. Zu Recht.' },
      h_omaopa: { title: 'Wie du Familie machst', text: 'Du setzt dich dazu, fragst nach früher und hörst wirklich zu. Oma und Opa strahlen, wenn du durch die Tür kommst. Lotti und Lene lernen von dir, wie man füreinander da ist. Ich lerne es auch noch. Jeden Tag.' }
    }
  });
  Object.assign(E.ITEMS, { baumstern: { name: 'Baumstern', p: 'otterberg' } });
  Object.assign(E.ICONS, {
    baumstern: `<svg viewBox="0 0 48 48"><path d="M24 4 L29.5 17.5 L44 18.5 L33 28 L36.5 42 L24 34.5 L11.5 42 L15 28 L4 18.5 L18.5 17.5Z" fill="#f4c04f" stroke="#d99a2a" stroke-width="2" stroke-linejoin="round"/><path d="M24 12 L26.5 20 L24 24 L21.5 20Z" fill="#fff3c4"/></svg>`,
    streichhoelzer: `<svg viewBox="0 0 48 48"><rect x="6" y="16" width="30" height="20" rx="3" fill="#e0483f"/><rect x="6" y="30" width="30" height="6" rx="2" fill="#5a3a2a"/><rect x="11" y="20" width="20" height="7" rx="2" fill="#fff3df"/><g transform="rotate(35 36 14)"><rect x="34" y="4" width="3" height="22" rx="1.5" fill="#e3bd8f"/><ellipse cx="35.5" cy="5" rx="3.2" ry="4" fill="#c0392b"/></g></svg>`
  });

  /* ---------- Figuren ---------- */
  const mkChar = (name, opts, speaker) => { const c = new E.Chibi(opts); E.ALLCHARS.push(c); E.CHAR[name] = c; E.SPEAKERS[name] = speaker; return c; };
  const ilka = mkChar('Ilka', { hair: 0xe9c77e, hairStyle: 'long', shirt: 0xf4f1ea, pants: 0x4e5f80, shoes: 0x6a4a3a, scale: 1.0, scarf: 0x2d3550, hatColor: 0xf4f1ea }, { color: '#6b7fb0', hair: '#e9c77e', long: true });
  const jan = mkChar('Jan', { hair: 0xb48e5c, hairStyle: 'short', glasses: true, glassesColor: 0xd8cfc4, shirt: 0x7d8256, pants: 0x4a4f5c, shoes: 0x4a3a30, scale: 1.12, scarf: 0xc9ccd2, hatColor: 0x7d8256 }, { color: '#7d8256', hair: '#b48e5c', glasses: true });
  const lasse = mkChar('Lasse', { hair: 0xa58a5e, hairStyle: 'short', shirt: 0xc9ccd2, pants: 0x3f4658, shoes: 0xf2f2f2, scale: 0.86, scarf: 0x3f6fb0, hatColor: 0x3f4658 }, { color: '#8f99ad', hair: '#a58a5e' });
  const milla = mkChar('Milla', { hair: 0xdb9a66, hairStyle: 'long', shirt: 0x2d3550, pants: 0x5a6b8c, shoes: 0xc9a0b8, scale: 0.72, scarf: 0xf0a8c0, hatColor: 0xf0a8c0 }, { color: '#d98aa8', hair: '#db9a66', long: true });
  const oma = mkChar('Oma', { hair: 0xf2dc96, hairStyle: 'curly', glasses: true, glassesColor: 0xe0483f, shirt: 0xd42f8a, pants: 0x4a4f5c, shoes: 0x7a4a3a, scale: 0.97, scarf: 0xd95fa0, hatColor: 0xd9382f }, { color: '#d42f8a', hair: '#f2dc96', curls: true, glasses: true });
  const opa = mkChar('Opa', { hair: 0xb9b6b0, hairStyle: 'short', glasses: true, mustache: true, shirt: 0x2f9e4f, pants: 0x39466b, shoes: 0x3a3a40, scale: 1.05, scarf: 0x39466b, hatColor: 0x39466b }, { color: '#2f9e4f', hair: '#b9b6b0', mustache: true, glasses: true });

  const glow = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o });
  /* Haus der Hocks von der Gartenseite, oben offen wie ein Puppenhaus: Birkenwand mit grauem Ecksofa,
     langer dunkler Esstisch mit weißen Schalenstühlen, weiße Küche mit schwarzem Kühlschrank, Klavier, Terrasse */
  function house(R, x, z) {
    const h = grp(R, x, 0, z), lit = (c, k = 0.34) => ({ emissive: c, ei: k });
    const WALL = 0xd8d2c6, OAK = 0xcbb497, BLACK = 0x2b2a2c, WHITE = 0xf6f4ef, SOFA = 0xcfcdc8;
    // Boden (Eichendielen), Wände, Schneekante
    mk(G.box, 0xb9b2a6, { y: 0.06, sx: 7.6, sy: 0.12, sz: 3.2, recv: true }, h);
    mk(G.box, OAK, { y: 0.13, sx: 7.4, sy: 0.04, sz: 3.0, recv: true, mat: lit(OAK, 0.18) }, h);
    for (let i = 0; i < 7; i++) mk(G.box, 0xb89f80, { y: 0.152, z: -1.3 + i * 0.43, sx: 7.4, sy: 0.005, sz: 0.015, nocast: true }, h);
    mk(G.box, WALL, { y: 1.6, z: -1.5, sx: 7.6, sy: 3.0, sz: 0.16, mat: lit(WALL, 0.16) }, h);
    [-1, 1].forEach(s => mk(G.box, WALL, { x: s * 3.76, y: 1.6, sx: 0.16, sy: 3.0, sz: 3.16, mat: lit(WALL, 0.16) }, h));
    mk(G.rboxS, 0xffffff, { y: 3.16, z: -1.5, sx: 7.8, sy: 0.16, sz: 0.34, nocast: true }, h);
    [-1, 1].forEach(s => mk(G.rboxS, 0xffffff, { x: s * 3.76, y: 3.16, sx: 0.34, sy: 0.16, sz: 3.3, nocast: true }, h));
    // Fensterfront zum Garten: weiße Rahmen, schwarze Lattenwand, Schiebetür offen
    [-3.68, -1.3, 1.5, 3.68].forEach(px => mk(G.box, WHITE, { x: px, y: 1.25, z: 1.5, sx: 0.12, sy: 2.3, sz: 0.12 }, h));
    mk(G.box, WHITE, { y: 2.44, z: 1.5, sx: 7.5, sy: 0.12, sz: 0.14 }, h);
    [[-2.5, 2.2], [2.6, 2.0]].forEach(([px, w]) => mk(G.box, 0xdff0ff, { x: px, y: 1.28, z: 1.5, sx: w, sy: 2.2, sz: 0.03, nocast: true, mat: { opacity: 0.16 } }, h));
    for (let i = 0; i < 9; i++) mk(G.box, i % 2 ? 0x232224 : BLACK, { x: 1.62 + i * 0.045, y: 1.25, z: 1.38 - i * 0.0, sx: 0.04, sy: 2.3, sz: 0.3 }, h);
    // Birkenwald-Tapete an der linken Wand
    const bc = document.createElement('canvas'); bc.width = 256; bc.height = 256; const bx = bc.getContext('2d');
    bx.fillStyle = '#6f6f6c'; bx.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 16; i++) { const tx = (i * 53) % 256, w = 6 + (i * 7) % 16; bx.fillStyle = i % 3 ? '#f1f0ea' : '#d9d8d2'; bx.fillRect(tx, 0, w, 256); bx.fillStyle = '#2a2a2a'; for (let k = 0; k < 7; k++) bx.fillRect(tx + ((k * 5) % Math.max(2, w - 4)), (k * 41 + i * 23) % 256, 3 + (k % 3) * 2, 2 + (k % 2)); }
    const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace;
    const bw = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: bt, color: 0xd8d8d8 })); bw.position.set(-3.67, 1.6, 0); bw.rotation.y = PI / 2; bw.scale.set(3.0, 2.9, 1); h.add(bw);
    // graues Ecksofa mit rosa Kissen und Decke, Tabletttisch, Teppich
    mk(G.rboxS, SOFA, { x: -2.55, y: 0.42, z: -0.95, sx: 2.0, sy: 0.34, sz: 0.85 }, h);
    mk(G.rboxS, SOFA, { x: -3.15, y: 0.42, z: 0.05, sx: 0.85, sy: 0.34, sz: 1.5 }, h);
    mk(G.rboxS, 0xdddbd6, { x: -2.55, y: 0.78, z: -1.28, sx: 2.0, sy: 0.5, sz: 0.2 }, h);
    mk(G.rboxS, 0xdddbd6, { x: -3.5, y: 0.78, z: -0.2, sx: 0.2, sy: 0.5, sz: 2.0 }, h);
    mk(G.rboxS, 0xf0a8b8, { x: -3.1, y: 0.7, z: -0.9, sx: 0.34, sy: 0.3, sz: 0.12, ry: 0.7, rx: -0.3 }, h);
    mk(G.rboxS, 0xe9b3bd, { x: -2.5, y: 0.62, z: -0.85, sx: 0.6, sy: 0.07, sz: 0.5, ry: 0.3 }, h);
    mk(G.rboxS, 0xe6e4df, { x: -1.9, y: 0.68, z: -1.05, sx: 0.4, sy: 0.14, sz: 0.24, ry: -0.2 }, h);
    mk(G.box, 0xc9b6b8, { x: -2.3, y: 0.16, z: 0.3, sx: 1.7, sy: 0.02, sz: 1.3, nocast: true, recv: true }, h);
    mk(G.rboxS, WHITE, { x: -2.2, y: 0.5, z: 0.25, sx: 0.62, sy: 0.05, sz: 0.62 }, h);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.box, WHITE, { x: -2.2 + a * 0.28, y: 0.32, z: 0.25 + b * 0.28, sx: 0.025, sy: 0.34, sz: 0.025 }, h));
    mk(G.cyl, 0xb98d5e, { x: -2.2, y: 0.54, z: 0.25, sx: 0.22, sy: 0.025, sz: 0.22 }, h);
    // große Zimmerpflanze
    const pl = grp(h, -1.25, 0.15, -1.05);
    mk(G.cyl, 0x4a4d55, { y: 0.2, sx: 0.2, sy: 0.4, sz: 0.2 }, pl);
    for (let i = 0; i < 6; i++) { const a = i * 1.05; mk(G.cylLo, 0x3f7a4a, { x: Math.cos(a) * 0.12, y: 0.75, z: Math.sin(a) * 0.12, sx: 0.015, sy: 0.8, sz: 0.015, rz: -Math.cos(a) * 0.3, rx: Math.sin(a) * 0.3 }, pl); mk(G.sphereLo, i % 2 ? 0x2f6b3f : 0x3f8650, { x: Math.cos(a) * 0.3, y: 1.15 + (i % 3) * 0.12, z: Math.sin(a) * 0.3, sx: 0.2, sy: 0.03, sz: 0.3, ry: -a, rz: 0.4 }, pl); }
    // Klavier und Fernseher an der Rückwand
    mk(G.rboxS, BLACK, { x: -0.35, y: 0.6, z: -1.2, sx: 1.25, sy: 0.9, sz: 0.4 }, h);
    mk(G.box, 0xf4f2ec, { x: -0.35, y: 0.82, z: -0.98, sx: 1.1, sy: 0.03, sz: 0.12 }, h);
    for (let i = 0; i < 7; i++) mk(G.box, 0x1c1c1e, { x: -0.8 + i * 0.15, y: 0.84, z: -1.0, sx: 0.04, sy: 0.02, sz: 0.07, nocast: true }, h);
    mk(G.box, WHITE, { x: -0.35, y: 1.22, z: -1.15, sx: 0.4, sy: 0.28, sz: 0.02, rx: -0.2 }, h);
    mk(G.rboxS, 0x1a1a1c, { x: -0.35, y: 2.05, z: -1.4, sx: 1.25, sy: 0.7, sz: 0.06 }, h);
    // langer dunkler Esstisch, weiße Schalenstühle, Industrielampe, Raclette
    const tb = grp(h, 0.2, 0, 0.35);
    mk(G.box, 0x3d3f45, { y: 0.92, sx: 2.3, sy: 0.05, sz: 0.85 }, tb);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.box, 0x3d3f45, { x: a * 1.1, y: 0.53, z: b * 0.38, sx: 0.04, sy: 0.76, sz: 0.04 }, tb));
    [[-0.7, -0.72, 0], [0.1, -0.72, 0], [0.85, -0.72, 0], [-0.7, 0.72, PI], [0.1, 0.72, PI], [0.85, 0.72, PI]].forEach(([cx, cz, ry]) => {
      const c = grp(tb, cx, 0.15, cz, ry);
      mk(G.rboxS, WHITE, { y: 0.5, sx: 0.44, sy: 0.07, sz: 0.42 }, c); mk(G.rboxS, WHITE, { y: 0.78, z: -0.2, sx: 0.44, sy: 0.5, sz: 0.07, rx: -0.15 }, c);
      mk(G.cylLo, 0xc9ccd2, { y: 0.24, sx: 0.02, sy: 0.46, sz: 0.02 }, c); mk(G.cylLo, 0xc9ccd2, { y: 0.03, sx: 0.24, sy: 0.02, sz: 0.24 }, c);
    });
    mk(G.rboxS, 0x2a2a2e, { y: 1.0, sx: 0.7, sy: 0.1, sz: 0.34 }, tb);
    mk(G.box, 0xffb347, { y: 0.97, sx: 0.6, sy: 0.03, sz: 0.36, nocast: true, mat: { basic: true } }, tb);
    [0xe0483f, 0xffd166, 0x5b8fd6, 0x62b37a, 0xf28bb3, 0xa77fd6, 0xf39a4a, 0x7ccdb0].forEach((c, i) => mk(G.box, c, { x: -0.42 + (i % 4) * 0.28, y: 0.955, z: (i < 4 ? -1 : 1) * 0.27, sx: 0.13, sy: 0.02, sz: 0.09, nocast: true }, tb));
    mk(G.cylLo, 0x55575c, { y: 2.55, sx: 0.01, sy: 1.1, sz: 0.01, nocast: true }, tb);
    mk(G.coneLo, 0x8b9a8c, { y: 1.95, sx: 0.34, sy: 0.26, sz: 0.34 }, tb);
    mk(G.sphereLo, 0xffe2a8, { y: 1.84, s: 0.09, mat: { basic: true }, nocast: true }, tb);
    // Küche: weiße Zeile, graue Platte, Hochschrank mit bunten Römern, schwarzer Kühlschrank
    mk(G.rboxS, WHITE, { x: 2.75, y: 0.6, z: -1.1, sx: 1.5, sy: 0.9, sz: 0.6 }, h);
    mk(G.box, 0x6b6660, { x: 2.75, y: 1.07, z: -1.1, sx: 1.54, sy: 0.05, sz: 0.64 }, h);
    mk(G.rboxS, 0xdfe3e2, { x: 2.75, y: 2.05, z: -1.25, sx: 1.4, sy: 0.5, sz: 0.34 }, h);
    [0xf2b21d, 0xe0483f, 0x3f9a5e, 0x7a4fa0, 0x3f6fd0, 0xe0483f, 0xf39a4a].forEach((c, i) => { mk(G.cylLo, c, { x: 2.2 + i * 0.18, y: 2.5, z: -1.25, sx: 0.05, sy: 0.12, sz: 0.05, mat: lit(c, 0.5) }, h); mk(G.cylLo, c, { x: 2.2 + i * 0.18, y: 2.38, z: -1.25, sx: 0.012, sy: 0.12, sz: 0.012, nocast: true }, h); });
    mk(G.rboxS, 0x2d2d30, { x: 2.3, y: 1.2, z: -1.02, sx: 0.3, sy: 0.22, sz: 0.24 }, h);
    mk(G.rboxS, 0xc9ccd2, { x: 2.8, y: 1.17, z: -1.02, sx: 0.26, sy: 0.16, sz: 0.2 }, h);
    mk(G.rboxS, 0x1c1c1f, { x: 3.2, y: 1.1, z: 0.1, sx: 0.8, sy: 1.95, sz: 1.1 }, h);
    mk(G.box, 0x0e0e10, { x: 2.79, y: 1.5, z: 0.1, sx: 0.01, sy: 1.0, sz: 0.012, nocast: true }, h);
    mk(G.box, 0x55585e, { x: 2.79, y: 0.72, z: 0.1, sx: 0.012, sy: 0.02, sz: 1.06, nocast: true }, h);
    [[1.7, 0xfff3c4], [1.4, 0xbfe8d6], [1.15, 0xffc4d8]].forEach(([py, c], i) => mk(G.box, c, { x: 2.785, y: py, z: 0.4 - i * 0.12, sx: 0.01, sy: 0.2, sz: 0.16, rx: i * 0.1, nocast: true }, h));
    mk(G.rboxS, WHITE, { x: 1.95, y: 0.6, z: 0.2, sx: 0.6, sy: 0.9, sz: 1.3 }, h);
    mk(G.box, 0x4a4744, { x: 1.95, y: 1.07, z: 0.2, sx: 0.64, sy: 0.05, sz: 1.34 }, h);
    mk(G.rboxS, 0xb9bcc2, { x: 1.95, y: 2.6, z: 0.3, sx: 0.5, sy: 0.9, sz: 0.4 }, h);
    // warmes Licht aus dem Haus, Lichterkette an der Front
    E.lightString(h, [[-3.6, 2.6, 1.6], [-1.3, 2.3, 1.62], [1.5, 2.6, 1.62], [3.6, 2.3, 1.6]], 7, [0xffd98a, 0xffe7b0, 0xffc46b], 0.32);
    // Holzterrasse mit zwei hellen Loungesesseln
    mk(G.box, 0xb5a48f, { x: -0.6, y: 0.05, z: 2.2, sx: 6.0, sy: 0.1, sz: 1.3, recv: true }, h);
    for (let i = 0; i < 12; i++) mk(G.box, 0x9c8c78, { x: -3.5 + i * 0.5, y: 0.102, z: 2.2, sx: 0.015, sy: 0.005, sz: 1.3, nocast: true }, h);
    [[-3.0, 0.5], [-2.2, 0.2]].forEach(([px, ry]) => { const c = grp(h, px, 0.1, 2.25, ry); mk(G.rboxS, 0xb98d5e, { y: 0.22, sx: 0.62, sy: 0.14, sz: 0.6 }, c); mk(G.rboxS, 0xf2efe8, { y: 0.36, sx: 0.54, sy: 0.14, sz: 0.52 }, c); mk(G.rboxS, 0xf2efe8, { y: 0.6, z: -0.24, sx: 0.54, sy: 0.4, sz: 0.14 }, c); mk(G.sphereLo, 0xffffff, { y: 0.45, sx: 0.2, sy: 0.04, sz: 0.2, nocast: true }, c); });
    return h;
  }

  /* =====================================================================
     Otterberg: Heiligabend bei den Hocks
     ===================================================================== */
  function buildOtterberg(R, opts = {}) {
    E.setSky('#5a5f9a', '#f3b8a8'); E.setMood('abend');
    E.makeIsland(R, 9.5, 0xf1f4fb, 0xb9967c, { rim: 0xffffff, rock: 0xb8aaa0 });
    E.addClouds(R, 0xffe9e0, 3);
    E.particles(R, 150, 9.5, { h: 9, size: 0.15, tex: E.dotTex, colors: [0xffffff], speed: 0.5, drift: 0.3 });
    const hs = house(R, -1.45, -6.1); hs.scale.setScalar(1.12);
    E.addCollider(-4.4, -5.6, 1.7); E.addCollider(-1.6, -5.6, 1.7); E.addCollider(1.2, -5.6, 1.7);
    E.hot('ot_haus', hs, { hy: 1.2, r: 2.2, sy: 3.0, reach: 3.6, act: async () => { E.Sound.door ? E.Sound.door() : E.Sound.whoosh(); await E.goPlace('otterberg_innen', { from: 'otterberg' }); } });
    [[-7.2, -2.5, 1.3], [7.0, -3.6, 1.5], [6.6, 4.6, 1.1], [-6.9, 4.2, 1.2], [4.9, -6.4, 1.2]].forEach(([x, z, s]) => { E.fir(R, x, z, s, 0x5fae86, true); E.addCollider(x, z, 0.6 * s); });
    [[-1.2, -3.6], [-0.9, -2.4], [-0.3, -1.3], [0.2, -0.1], [0.4, 1.2], [0.2, 2.5], [-0.2, 3.8], [-0.6, 5.0]].forEach(([x, z], i) => mk(G.rboxS, 0xc9ccd6, { x, y: 0.02, z, sx: 0.9, sy: 0.05, sz: 0.7, ry: (i % 3) * 0.2, cast: false, recv: true }, R));

    // die große Tanne
    const T = grp(R, 2.6, 0, -2.2);
    mk(G.cylLo, 0x8a5a3a, { y: 0.4, sx: 0.28, sy: 0.8, sz: 0.28 }, T);
    [[1.9, 2.0, 1.5], [1.5, 1.8, 2.7], [1.1, 1.6, 3.8], [0.7, 1.4, 4.8]].forEach(([r, h, y]) => { mk(E.tierGeo(13), E.M(0x3f8a66, { vc: true }), { y, sx: r, sy: h, sz: r }, T); mk(E.tierGeo(13), E.M(0xffffff, { vc: true }), { y: y + h * 0.22, sx: r * 0.62, sy: h * 0.56, sz: r * 0.62, nocast: true }, T); });
    E.addCollider(2.6, -2.2, 1.3);
    const lights = grp(T), cols = [0xffd166, 0xff7f9a, 0x8fd8ff, 0xb8f0a0, 0xffffff];
    for (let i = 0; i < 46; i++) { const k = i / 45, a = k * PI * 9, y = 0.9 + k * 4.3, r = 1.85 * (1 - k * 0.78) + 0.12; mk(G.sphereLo, glow(cols[i % 5]), { x: Math.cos(a) * r, y, z: Math.sin(a) * r, s: 0.075, nocast: true }, lights); }
    const star = grp(T, 0, 5.75, 0);
    mk(G.oct, glow(0xffd76a), { sx: 0.34, sy: 0.42, sz: 0.1, nocast: true }, star); mk(G.oct, glow(0xffe9a8), { sx: 0.42, sy: 0.2, sz: 0.1, nocast: true }, star);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: E.dotTex, color: 0xffd98a, transparent: true, opacity: 0.5, depthWrite: false })); halo.scale.setScalar(2.2); star.add(halo);
    const tLight = new THREE.PointLight(0xffd9a0, 0, 12, 1.5); tLight.position.set(0, 3.2, 1.6); T.add(tLight);
    const treeOn = on => { lights.visible = on; star.visible = on; tLight.intensity = on ? 7 : 0; };
    treeOn(flag('ot_baum'));
    E.onUpdate((dt, t) => { if (!lights.visible) return; star.rotation.y = t * 0.8; lights.children.forEach((m, i) => { m.scale.setScalar(0.075 * (0.8 + 0.35 * Math.sin(t * 2.4 + i * 1.7))); }); });
    const tHot = E.hot('ot_tanne', T, { hy: 1.6, r: 1.5, sy: 3.2, reach: 3.0, use: { baumstern: () => say(['Viel zu hoch. Da brauchst du jemanden mit langen Armen und wenig Angst.']) } });
    if (flag('ot_baum')) tHot.descKey = 'ot_tanne_an';

    // Feuerschale, Punsch, Stehtisch
    const fire = grp(R, -3.6, 0, 0.6);
    mk(G.cyl, 0x4a4650, { y: 0.45, sx: 0.7, sy: 0.22, sz: 0.7 }, fire); [0, 1, 2].forEach(i => mk(G.cylLo, 0x4a4650, { x: Math.cos(i * 2.09) * 0.45, y: 0.2, z: Math.sin(i * 2.09) * 0.45, sx: 0.05, sy: 0.4, sz: 0.05 }, fire));
    const fl = [0xffb347, 0xff7f3f, 0xffe08a].map((c, i) => mk(G.cone, glow(c, 0.9), { x: (i - 1) * 0.16, y: 0.8, sx: 0.2, sy: 0.6, sz: 0.2, nocast: true }, fire));
    const fLight = new THREE.PointLight(0xffa85a, 6, 9, 1.6); fLight.position.set(0, 1.3, 0); fire.add(fLight);
    E.onUpdate((dt, t) => { fl.forEach((m, i) => { m.scale.y = 0.6 * (0.8 + 0.3 * Math.sin(t * 9 + i * 2)); m.position.y = 0.62 + m.scale.y * 0.4; }); fLight.intensity = 5.5 + Math.sin(t * 11) * 0.9; });
    E.addCollider(-3.6, 0.6, 0.8); E.hot('ot_feuer', fire, { hy: 0.6, r: 0.9, sy: 1.8, reach: 2.4, minor: true });
    const tab = grp(R, -5.2, 0, -1.4);
    mk(G.cylLo, 0x8a6a4a, { y: 0.55, sx: 0.08, sy: 1.1, sz: 0.08 }, tab); mk(G.cyl, 0xb88a5a, { y: 1.12, sx: 0.6, sy: 0.07, sz: 0.6 }, tab);
    [[0.25, 0.1, 0xe0483f], [-0.2, 0.2, 0x3f8a66], [-0.05, -0.28, 0xffffff], [0.3, -0.2, 0xf4c04f]].forEach(([x, z, c]) => mk(G.cyl, c, { x, y: 1.25, z, sx: 0.09, sy: 0.18, sz: 0.09 }, tab));
    E.addCollider(-5.2, -1.4, 0.6); E.hot('ot_tisch', tab, { hy: 1.1, r: 0.7, sy: 1.9, reach: 2.2, minor: true });

    // Schlitten im Schneehaufen
    const sl = grp(R, 5.6, 0, 2.6, -0.5);
    mk(G.sphere, 0xffffff, { x: 0.5, y: 0.2, z: -0.3, sx: 1.1, sy: 0.5, sz: 0.9, recv: true }, sl);
    mk(G.rboxS, 0xc9834a, { y: 0.42, sx: 1.3, sy: 0.07, sz: 0.5, rz: 0.12 }, sl); [-0.2, 0.2].forEach(z => mk(G.rboxS, 0xd9382f, { y: 0.2, z, sx: 1.4, sy: 0.06, sz: 0.05, rz: 0.12 }, sl));
    E.addCollider(5.9, 2.4, 0.9);
    E.hot('ot_schlitten', sl, { hy: 0.4, r: 0.9, sy: 1.4, reach: 2.4, act: async () => {
      if (flag('ot_stern')) { await say(['Im Schnee ist nichts mehr. Nur noch ein Abdruck in Sternform.']); return; }
      if (!flag('ot_auftrag')) { await say(['Im Schnee neben dem Schlitten glitzert etwas. Aber du weißt nicht, wem es gehört.']); return; }
      setFlag('ot_stern'); E.Sound.pick && E.Sound.pick(); E.addItem('baumstern');
      await say(['Du schiebst den Schnee beiseite. Da liegt er: der goldene Stern, eiskalt und ein bisschen verbogen.', 'Milla: Jaaa! Du hast ihn! Der muss ganz nach oben!']);
    } });

    // Familie Hock
    E.placeChar(ilka, R, -1.9, -2.6, 0.4); E.placeChar(jan, R, -4.4, 1.5, 2.3); E.placeChar(lasse, R, 0.9, -1.2, 0.9); E.placeChar(milla, R, 4.3, 3.5, -0.6);
    [ilka, jan, lasse, milla, E.julia].forEach(c => c.setWinter(true));
    ilka.winterHat.visible = false; jan.winterHat.visible = false; jan.hairGroup.visible = true;
    [[-1.9, -2.6], [-4.4, 1.5], [0.9, -1.2], [4.3, 3.5]].forEach(([x, z]) => E.addCollider(x, z, 0.45));
    E.hot('ot_ilka', ilka.group, { kind: 'person', hy: 1.3, r: 1.0, act: async () => {
      if (flag('ot_baum')) { await say(['Ilka: Jetzt ist Heiligabend. Vorher war es nur der 24.', 'Ilka: Schön, dass ihr jedes Jahr kommt. Mein kleiner Bruder hat wirklich Glück mit dir. Sag ihm das ruhig öfter.']); return; }
      setFlag('ot_auftrag');
      await say(['Ilka: Das Raclette ist heiß, der Käse geschnitten, die Kinder sind halbwegs sauber. Nur der Baum macht mir Sorgen.', 'Ilka: Die Lichter gehen erst an, wenn der Stern oben sitzt. Alte Hock-Regel. Und der Stern ist weg.', 'Ilka: Milla hatte ihn zuletzt in der Hand. Frag sie mal ganz vorsichtig.']);
    }, useAny: async () => say(['Ilka: Lieb von dir. Aber heute wird nichts mehr getauscht, heute wird gefeiert.']) });
    E.hot('ot_milla', milla.group, { kind: 'person', hy: 1.0, r: 0.85, sy: 2.0, act: async () => {
      if (flag('ot_baum')) { milla.hop(); await say(['Milla: Das ist der schönste Baum der Welt. Und ich hab geholfen. Also fast.']); return; }
      if (flag('ot_stern')) { await say(['Milla: Gib ihn Lasse. Der kommt überall hoch, sagt Mama. Meistens da, wo er nicht soll.']); return; }
      setFlag('ot_auftrag');
      await say(['Milla: Ich wollte dem Stern nur kurz den Schlitten zeigen.', 'Milla: Dann sind wir sehr schnell gefahren. Und dann war er weg.', 'Milla: Er muss irgendwo beim Schlitten im Schnee liegen. Sag es nicht Mama.']);
    }, use: { baumstern: () => say(['Milla: Ich bin zu klein für da oben. Noch. Gib ihn Lasse!']) } });
    const putStar = async () => {
      E.removeItem('baumstern'); setFlag('ot_baum');
      await say(['Lasse: Gib her. Ich mach das.', 'Lasse klettert auf die Leiter, streckt sich und setzt den Stern auf die Spitze. Ein bisschen schief.']);
      treeOn(true); tHot.descKey = 'ot_tanne_an'; E.Sound.fanfare(); E.burst('stars', 40);
      [ilka, jan, lasse, milla].forEach(c => c.hop());
      await say(['Die Lichter springen an. Die ganze Tanne leuchtet, und für einen Moment sagt niemand etwas.', 'Jan: Hiermit erkläre ich Heiligabend offiziell für eröffnet. Alle rein, die Pfännchen werden kalt!', 'Ilka: Er kann nicht anders. Ganz Otterberg hört auf ihn. Nur beim Raclette bestimme ich.', 'Unter der Tanne steht plötzlich eine Truhe. Die war vorhin noch nicht da. Oder?']);
    };
    E.hot('ot_lasse', lasse.group, { kind: 'person', hy: 1.2, r: 0.95, act: async () => {
      if (flag('ot_baum')) { await say(['Lasse: Der Stern sitzt schief. Das ist Absicht. Sag ich jetzt einfach.', 'Lasse: Papa würde sagen, das wurde einstimmig so beschlossen.']); return; }
      if (E.has('baumstern')) { await putStar(); return; }
      await say(['Lasse: Die Leiter steht, die Lichterkette hängt. Ich warte nur noch auf den Stern.', 'Lasse: Frag Milla. Die guckt schon den ganzen Abend so unschuldig.']);
    }, use: { baumstern: putStar } });
    E.hot('ot_jan', jan.group, { kind: 'person', hy: 1.4, r: 1.0, act: async () => {
      if (flag('ot_baum')) { await say(['Jan: Auf euch. Auf dieses Jahr, das es uns allen nicht leicht gemacht hat.', 'Jan: Und auf das nächste. Das wird gut. Ich hab da ein Gefühl.']); return; }
      await say(['Jan: Julia! Punsch zum Aufwärmen? Gleich gibt es Raclette, wie jedes Jahr. Ich habe mein Pfännchen schon reserviert.', 'Jan: Der Baum wartet noch auf seinen Stern. Vorher wird nicht gegessen. Das ist hier Beschlusslage.', 'Jan: Als Bürgermeister von Otterberg könnte ich jetzt eine Rede halten. Als hungriger Mann sage ich: Beeilt euch bitte.']);
    } });
    // Leiter am Baum
    const lad = grp(R, 1.55, 0, -1.25, 0.7); [-0.2, 0.2].forEach(x => mk(G.box, 0xb88a5a, { x, y: 1.1, sx: 0.06, sy: 2.3, sz: 0.06, rx: -0.2 }, lad)); [0.4, 0.9, 1.4, 1.9].forEach(y => mk(G.box, 0xb88a5a, { y, z: -y * 0.2 + 0.22, sx: 0.44, sy: 0.05, sz: 0.05 }, lad));

    E.chest(R, 1.6, 2.2, { id: 'ot_truhe', ry: -0.3, heart: 'h_hocks', locked: () => flag('ot_baum') ? null : 'Die Truhe klemmt. An der Seite ist ein kleiner Stern eingeritzt, und daneben eine dunkle Tanne.' });
    return { start: opts.from === 'otterberg_innen' ? [-2.6, -2.9] : [-0.4, 5.2], bounds: { r: 8.5 }, camDist: 18.5, bannerSmall: 'Heute Abend', music: 'nachbarn' };
  }

  /* =====================================================================
     Otterberg, drinnen: das Wohnzimmer der Hocks, in dem gleich Raclette gegessen wird
     ===================================================================== */
  function pianoTune(notes) {
    const S = E.Sound, c = S && S.ctx; if (!c || S.muted) return;
    let t = c.currentTime + 0.05;
    notes.forEach(([f, d]) => {
      [1, 2].forEach((h, i) => { const o = c.createOscillator(), g = c.createGain(); o.type = i ? 'sine' : 'triangle'; o.frequency.value = f * h; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(i ? 0.03 : 0.11, t + 0.015); g.gain.exponentialRampToValueAtTime(0.001, t + d * 1.6); o.connect(g); g.connect(S.master || c.destination); o.start(t); o.stop(t + d * 1.7); });
      t += d;
    });
  }
  function buildHockInnen(R, opts = {}) {
    E.setSky('#3f437e', '#e9a9a4'); E.setMood('innen');
    E.makeIsland(R, 9.3, 0xf1f4fb, 0xb9967c, { rim: 0xffffff, rock: 0xb8aaa0 });
    E.particles(R, 110, 9.5, { h: 9, size: 0.14, tex: E.dotTex, colors: [0xffffff], speed: 0.5, drift: 0.3 });
    const OAK = 0xcdb596, WALL = 0xd9d4c8, BLACK = 0x2b2a2c, WHITE = 0xf6f4ef, SOFA = 0x9fa3ab;
    E.room(R, { w: 11.6, d: 9.6, floor: OAK, wall: WALL, wallH: 3.6 });
    for (let i = 0; i < 10; i++) mk(G.box, 0xb89f80, { y: 0.112, z: -4.3 + i * 0.95, sx: 11.4, sy: 0.005, sz: 0.02, nocast: true }, R);
    E.lightString(R, [[-5.6, 3.45, -4.62], [-1.9, 3.3, -4.62], [1.9, 3.45, -4.62], [5.7, 3.3, -4.62]], 8, [0xffd98a, 0xffe7b0, 0xffc46b], 0.36);
    // Birkenwald an der linken Wand
    const bc = document.createElement('canvas'); bc.width = 512; bc.height = 256; const bx = bc.getContext('2d');
    bx.fillStyle = '#6c6c69'; bx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 30; i++) { const tx = (i * 53) % 512, w = 6 + (i * 7) % 18; bx.fillStyle = i % 3 ? '#f1f0ea' : '#d6d5cf'; bx.fillRect(tx, 0, w, 256); bx.fillStyle = '#262626'; for (let k = 0; k < 8; k++) bx.fillRect(tx + ((k * 5) % Math.max(2, w - 4)), (k * 37 + i * 23) % 256, 3 + (k % 3) * 2, 2 + (k % 2)); }
    const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace;
    const birch = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: bt, color: 0xdcdcdc })); birch.position.set(-5.6, 1.85, -1.6); birch.rotation.y = PI / 2; birch.scale.set(6.2, 3.3, 1); R.add(birch);
    // graues Ecksofa, Tabletttisch, Teppich
    const sofa = grp(R, -4.0, 0, -3.0);
    mk(G.rbox, SOFA, { x: 0.4, y: 0.45, z: -0.9, sx: 3.6, sy: 0.5, sz: 1.2 }, sofa); mk(G.rbox, SOFA, { x: -0.85, y: 0.45, z: 0.75, sx: 1.2, sy: 0.5, sz: 2.2 }, sofa);
    mk(G.rbox, 0xb4b8bf, { x: 0.4, y: 0.95, z: -1.4, sx: 3.6, sy: 0.7, sz: 0.3 }, sofa); mk(G.rbox, 0xb4b8bf, { x: -1.35, y: 0.95, z: 0.2, sx: 0.3, sy: 0.7, sz: 3.3 }, sofa);
    mk(G.rboxS, 0xf0a8b8, { x: -0.7, y: 0.9, z: -0.8, sx: 0.5, sy: 0.42, sz: 0.16, ry: 0.7, rx: -0.3 }, sofa); mk(G.rboxS, 0xe3e1dc, { x: 1.4, y: 0.82, z: -1.0, sx: 0.6, sy: 0.2, sz: 0.36, ry: -0.2 }, sofa);
    mk(G.rboxS, 0xe9b3bd, { x: 0.3, y: 0.74, z: -0.8, sx: 0.9, sy: 0.08, sz: 0.7, ry: 0.3 }, sofa);
    mk(G.box, 0xc9b6b8, { x: 0.9, y: 0.125, z: 0.9, sx: 2.6, sy: 0.02, sz: 2.0, nocast: true, recv: true }, sofa);
    const tray = grp(sofa, 0.9, 0, 0.9);
    mk(G.rboxS, WHITE, { y: 0.6, sx: 0.85, sy: 0.06, sz: 0.85 }, tray); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.box, WHITE, { x: a * 0.38, y: 0.34, z: b * 0.38, sx: 0.03, sy: 0.5, sz: 0.03 }, tray)); mk(G.cyl, 0xb98d5e, { y: 0.65, sx: 0.3, sy: 0.03, sz: 0.3 }, tray);
    E.addCollider(-5.0, -3.9, 0.9); E.addCollider(-3.6, -3.9, 0.9); E.addCollider(-2.3, -3.9, 0.9); E.addCollider(-4.9, -2.3, 0.9); E.addCollider(-3.1, -2.1, 0.6);
    E.hot('oi_sofa', sofa, { hy: 0.7, r: 1.4, sy: 1.8, reach: 3.0, act: () => say(['Das große graue Sofa vor dem Birkenwald. Nach dem Raclette liegen hier erfahrungsgemäß vier Kinder, zwei Decken und ein Bürgermeister.', 'Die rosa Decke hat Milla schon für sich reserviert. Mit einem Zettel.']) });
    // große Pflanze
    const pl = grp(R, -1.3, 0.1, -4.0);
    mk(G.cyl, 0x4a4d55, { y: 0.3, sx: 0.32, sy: 0.6, sz: 0.32 }, pl);
    for (let i = 0; i < 7; i++) { const a = i * 0.9; mk(G.cylLo, 0x3f7a4a, { x: Math.cos(a) * 0.18, y: 1.1, z: Math.sin(a) * 0.18, sx: 0.02, sy: 1.2, sz: 0.02, rz: -Math.cos(a) * 0.3, rx: Math.sin(a) * 0.3 }, pl); mk(G.sphereLo, i % 2 ? 0x2f6b3f : 0x3f8650, { x: Math.cos(a) * 0.45, y: 1.65 + (i % 3) * 0.16, z: Math.sin(a) * 0.45, sx: 0.3, sy: 0.04, sz: 0.44, ry: -a, rz: 0.4 }, pl); }
    E.addCollider(-1.3, -4.0, 0.5);
    // Klavier mit Notenheft, Fernseher
    const piano = grp(R, 0.6, 0, -4.2);
    mk(G.rboxS, BLACK, { y: 0.65, sx: 1.9, sy: 1.1, sz: 0.55 }, piano); mk(G.box, 0xf4f2ec, { y: 0.95, z: 0.33, sx: 1.7, sy: 0.04, sz: 0.2 }, piano);
    for (let i = 0; i < 11; i++) mk(G.box, 0x1c1c1e, { x: -0.75 + i * 0.15, y: 0.98, z: 0.29, sx: 0.05, sy: 0.03, sz: 0.11, nocast: true }, piano);
    mk(G.box, WHITE, { y: 1.5, z: 0.1, sx: 0.6, sy: 0.4, sz: 0.02, rx: -0.2 }, piano); mk(G.rboxS, 0x26262a, { y: 0.3, z: 0.75, sx: 0.9, sy: 0.5, sz: 0.4 }, piano);
    mk(G.rboxS, 0x1a1a1c, { x: 0, y: 2.5, z: -0.38, sx: 1.9, sy: 1.05, sz: 0.08 }, piano);
    E.addCollider(0.1, -4.1, 0.7); E.addCollider(1.1, -4.1, 0.7);
    E.hot('oi_klavier', piano, { hy: 1.0, r: 1.1, sy: 1.8, reach: 2.8, act: async () => {
      pianoTune([[392, 0.42], [440, 0.14], [392, 0.28], [330, 0.8], [392, 0.42], [440, 0.14], [392, 0.28], [330, 0.8], [587, 0.56], [587, 0.28], [494, 0.8], [523, 0.56], [523, 0.28], [392, 0.9]]);
      if (!flag('oi_klavier')) { setFlag('oi_klavier'); E.burst && E.burst('stars', 16); await say(['Du setzt dich kurz ans Klavier. Das Notenheft ist bei „Stille Nacht“ aufgeschlagen, mit Bleistiftkringeln von Lasse.', 'Draußen im Garten wird es einen Moment lang ganz ruhig. Dann klatscht jemand. Wahrscheinlich Jan. Der klatscht beruflich.']); }
    } });
    // Glasfront mit schwarzer Lattenwand (rechts hinten), dahinter Terrasse im Schnee
    const gl = grp(R, 3.9, 0, -4.62);
    for (let i = 0; i < 16; i++) mk(G.box, i % 2 ? 0x232224 : BLACK, { x: -1.9 + i * 0.25, y: 1.75, sx: 0.22, sy: 3.4, sz: 0.12 }, gl);
    mk(G.rboxS, WHITE, { y: 1.3, z: 0.06, sx: 2.6, sy: 2.5, sz: 0.1 }, gl); mk(G.plane, glow(0x4f5a96), { y: 1.3, z: 0.12, sx: 2.4, sy: 2.3, nocast: true }, gl); mk(G.plane, glow(0xaeb8dc), { y: 0.6, z: 0.122, sx: 2.4, sy: 0.9, nocast: true }, gl);
    mk(G.box, WHITE, { y: 1.3, z: 0.13, sx: 0.08, sy: 2.3, sz: 0.03, nocast: true }, gl);
    [[-0.6, 0xffd98a], [0.5, 0xffc46b]].forEach(([x, c]) => mk(G.sphereLo, glow(c), { x, y: 1.15, z: 0.125, s: 0.06, nocast: true }, gl));
    // langer dunkler Esstisch mit Raclette, weiße Schalenstühle, Industrielampe
    const tb = grp(R, 0.4, 0, -0.6);
    mk(G.rboxS, 0x3d3f45, { y: 1.0, sx: 4.4, sy: 0.08, sz: 1.5 }, tb); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.box, 0x3d3f45, { x: a * 2.1, y: 0.52, z: b * 0.66, sx: 0.07, sy: 0.92, sz: 0.07 }, tb));
    [[-1.4, -1.25, 0], [0, -1.25, 0], [1.4, -1.25, 0], [-1.4, 1.25, PI], [0, 1.25, PI], [1.4, 1.25, PI], [-2.75, 0, PI / 2], [2.75, 0, -PI / 2]].forEach(([cx, cz, ry]) => {
      const c = grp(tb, cx, 0.1, cz, ry);
      mk(G.rbox, WHITE, { y: 0.56, sx: 0.72, sy: 0.14, sz: 0.68 }, c); mk(G.rbox, WHITE, { y: 0.98, z: -0.3, sx: 0.72, sy: 0.8, sz: 0.14, rx: -0.15 }, c);
      mk(G.cylLo, 0xc9ccd2, { y: 0.26, sx: 0.035, sy: 0.5, sz: 0.035 }, c); [0, 1, 2, 3].forEach(i => mk(G.cylLo, 0xc9ccd2, { x: Math.cos(i * PI / 2 + 0.78) * 0.2, y: 0.05, z: Math.sin(i * PI / 2 + 0.78) * 0.2, sx: 0.02, sy: 0.42, sz: 0.02, rz: PI / 2, ry: -(i * PI / 2 + 0.78) }, c));
    });
    const rac = grp(tb, 0, 1.04, 0);
    mk(G.rboxS, 0x2a2a2e, { y: 0.16, sx: 1.3, sy: 0.08, sz: 0.62 }, rac); [-0.55, 0.55].forEach(x => mk(G.box, 0x2a2a2e, { x, y: 0.08, sx: 0.08, sy: 0.16, sz: 0.5 }, rac));
    const heat = mk(G.box, glow(0xff9a3c), { y: 0.1, sx: 1.05, sy: 0.03, sz: 0.5, nocast: true }, rac);
    const PAN = [0xe0483f, 0xffd166, 0x5b8fd6, 0x62b37a, 0xf28bb3, 0xa77fd6, 0xf39a4a, 0x7ccdb0];
    PAN.forEach((c, i) => { const px = -0.6 + (i % 4) * 0.4, pz = (i < 4 ? -1 : 1) * 0.5; mk(G.box, 0x2d2d30, { x: px, y: 0.02, z: pz, sx: 0.2, sy: 0.03, sz: 0.2 }, rac); mk(G.box, c, { x: px, y: 0.02, z: pz + (i < 4 ? -1 : 1) * 0.17, sx: 0.07, sy: 0.035, sz: 0.16 }, rac); mk(G.box, 0xffe9a8, { x: px, y: 0.04, z: pz, sx: 0.16, sy: 0.01, sz: 0.16, nocast: true }, rac); });
    [[-1.6, 0xf4f2ec], [1.6, 0xf4f2ec]].forEach(([x, c]) => { mk(G.cyl, c, { x, y: 0.06, sx: 0.34, sy: 0.1, sz: 0.34 }, rac); [0, 1, 2, 3, 4, 5].forEach(i => mk(G.sphereLo, x < 0 ? 0xe9cf8a : [0xd9382f, 0x62b37a, 0xf2c94c][i % 3], { x: x + Math.cos(i) * 0.16, y: 0.13, z: Math.sin(i) * 0.16, s: 0.08 }, rac)); });
    [-1.4, 0, 1.4].forEach(x => [-0.52, 0.52].forEach(z => { mk(G.cyl, 0xffffff, { x, y: 0.01, z: z * 1.05, sx: 0.24, sy: 0.02, sz: 0.24 }, rac); }));
    const kLight = new THREE.PointLight(0xffb86a, 2.2, 9, 1.6); kLight.position.set(0, 1.4, 0); rac.add(kLight);
    mk(G.cylLo, 0x55575c, { y: 2.6, sx: 0.035, sy: 1.9, sz: 0.035, nocast: true }, rac); mk(G.coneLo, 0x3d3f45, { y: 1.55, sx: 0.5, sy: 0.4, sz: 0.5 }, rac); mk(G.coneLo, 0x3d3f45, { y: 1.85, sx: 0.3, sy: 0.3, sz: 0.3 }, rac); mk(G.sphereLo, glow(0xffe2a8), { y: 1.4, s: 0.12, nocast: true }, rac);
    E.onUpdate((dt, t) => { heat.material.opacity = 1; heat.scale.z = 0.5 * (0.96 + Math.sin(t * 6) * 0.04); kLight.intensity = 2.1 + Math.sin(t * 7) * 0.2; });
    E.addCollider(-1.4, -0.6, 1.3); E.addCollider(0.4, -0.6, 1.3); E.addCollider(2.2, -0.6, 1.3); E.addCollider(-2.6, -0.6, 0.7); E.addCollider(3.4, -0.6, 0.7);
    E.hot('oi_raclette', rac, { hy: 0.2, r: 1.0, sy: 1.0, reach: 3.4, act: async () => {
      if (flag('oi_pfanne')) { await say(['Dein rosa Pfännchen steht bereit. Ilka hat schon ein Stück Käse hineingelegt, damit es dir keiner wegnimmt.']); return; }
      await say(['Das Raclette glüht schon vor. Acht Pfännchen, jedes mit eigener Farbe, damit es keinen Streit gibt.', 'Es gibt trotzdem jedes Jahr Streit. Um das rosa Pfännchen.']);
      setFlag('oi_pfanne'); E.Sound.pick && E.Sound.pick(); E.burst && E.burst('hearts', 12);
      await say(['Du schiebst das rosa Pfännchen unauffällig an deinen Platz. Wer zuerst kommt.', 'Kartoffeln, Käse, Mais, Paprika und Jans berühmte Zwiebeln. Heute Abend wird das hier der lauteste und schönste Tisch von ganz Otterberg.']);
    } });
    // Küche: weiße Zeile mit bunten Römern, Insel, schwarzer Kühlschrank mit Kinderbildern
    const ki = grp(R, 4.6, 0, 1.2);
    mk(G.rboxS, WHITE, { x: 0.75, y: 0.6, z: -0.6, sx: 0.8, sy: 1.0, sz: 3.0 }, ki); mk(G.box, 0x6b6660, { x: 0.75, y: 1.12, z: -0.6, sx: 0.84, sy: 0.06, sz: 3.04 }, ki);
    mk(G.rboxS, 0xdfe3e2, { x: 0.9, y: 2.45, z: -0.9, sx: 0.5, sy: 0.7, sz: 2.2 }, ki);
    [0xf2b21d, 0xe0483f, 0x3f9a5e, 0x7a4fa0, 0x3f6fd0, 0xe0483f, 0xf39a4a].forEach((c, i) => { mk(G.cylLo, c, { x: 0.9, y: 3.05, z: -1.8 + i * 0.3, sx: 0.08, sy: 0.18, sz: 0.08, mat: { emissive: c, ei: 0.45 } }, ki); mk(G.cylLo, c, { x: 0.9, y: 2.88, z: -1.8 + i * 0.3, sx: 0.02, sy: 0.16, sz: 0.02, nocast: true }, ki); mk(G.cylLo, c, { x: 0.9, y: 2.81, z: -1.8 + i * 0.3, sx: 0.07, sy: 0.02, sz: 0.07, nocast: true }, ki); });
    mk(G.rboxS, 0x2d2d30, { x: 0.75, y: 1.33, z: -1.4, sx: 0.4, sy: 0.36, sz: 0.44 }, ki); mk(G.rboxS, 0xc9ccd2, { x: 0.75, y: 1.28, z: -0.5, sx: 0.34, sy: 0.26, sz: 0.4 }, ki);
    const fridge = grp(ki, 0.6, 0, 2.0);
    mk(G.rboxS, 0x1c1c1f, { y: 1.3, sx: 1.1, sy: 2.5, sz: 1.5 }, fridge); mk(G.box, 0x0c0c0e, { x: -0.56, y: 1.75, sx: 0.01, sy: 1.5, sz: 0.012, nocast: true }, fridge); mk(G.box, 0x55585e, { x: -0.56, y: 0.92, sx: 0.012, sy: 0.02, sz: 1.44, nocast: true }, fridge);
    [[2.0, 0.45, 0xfff3c4], [1.6, 0.5, 0xbfe8d6], [1.9, -0.35, 0xffc4d8], [1.45, -0.3, 0xcfe0ff]].forEach(([py, pz, c], i) => { mk(G.box, c, { x: -0.565, y: py, z: pz, sx: 0.01, sy: 0.3, sz: 0.24, rx: (i - 1.5) * 0.08, nocast: true }, fridge); mk(G.sphereLo, [0xe0483f, 0x3f6fd0, 0xf2c94c, 0x62b37a][i], { x: -0.575, y: py + 0.11, z: pz, s: 0.03, nocast: true }, fridge); });
    const isl = grp(R, 2.6, 0, 2.9);
    mk(G.rboxS, WHITE, { y: 0.6, sx: 2.2, sy: 1.0, sz: 0.9 }, isl); mk(G.box, 0x4a4744, { y: 1.12, sx: 2.26, sy: 0.06, sz: 0.96 }, isl);
    mk(G.cyl, 0xf4f2ec, { x: -0.5, y: 1.2, sx: 0.3, sy: 0.1, sz: 0.3 }, isl); [0, 1, 2, 3, 4].forEach(i => mk(G.sphereLo, [0xf39a4a, 0xf2c94c, 0xd9382f][i % 3], { x: -0.5 + Math.cos(i * 1.26) * 0.13, y: 1.3, z: Math.sin(i * 1.26) * 0.13, s: 0.09 }, isl));
    mk(G.cyl, 0x3f8ea0, { x: 0.5, y: 1.3, sx: 0.09, sy: 0.3, sz: 0.09 }, isl);
    E.addCollider(5.3, -0.9, 0.8); E.addCollider(5.3, 0.3, 0.8); E.addCollider(5.3, 1.6, 0.8); E.addCollider(5.2, 3.2, 1.0); E.addCollider(2.0, 2.9, 0.8); E.addCollider(3.2, 2.9, 0.8);
    E.hot('oi_kuehlschrank', fridge, { hy: 1.4, r: 1.0, sy: 2.4, reach: 2.8, act: () => say(['Der große schwarze Kühlschrank. An der Seite hängen Stundenpläne, Einkaufszettel und ein Bild von Milla: sechs Leute, zwei Hunde, eine sehr große Tanne.', 'Darunter steht in Krakelschrift: „Wenn alle da sind“.']) });
    E.hot('oi_glaeser', mk(G.box, glow(0xffffff, 0.01), { x: 5.5, y: 3.0, z: 0.3, sx: 0.4, sy: 0.5, sz: 2.2, nocast: true }, R), { hy: 0, r: 1.0, sy: 0.8, reach: 3.4, minor: true, act: () => say(['Sieben bunte Römer, oben auf dem Hängeschrank. Die kommen nur an Heiligabend herunter.', 'Ilka sagt, das Rote ist deins. Jan sagt, das Rote ist seins. Ilka hat recht.']) });
    // Terrassentür nach draußen (links vorn)
    const door = grp(R, -5.62, 0, 2.6, PI / 2);
    mk(G.rboxS, WHITE, { y: 1.3, sx: 2.0, sy: 2.6, sz: 0.14 }, door); mk(G.plane, glow(0x9fb2dc), { y: 1.3, z: 0.08, sx: 1.76, sy: 2.36, nocast: true }, door); mk(G.plane, glow(0xeef2fa), { y: 0.55, z: 0.082, sx: 1.76, sy: 0.86, nocast: true }, door);
    mk(G.box, WHITE, { y: 1.3, z: 0.09, sx: 0.08, sy: 2.36, sz: 0.03, nocast: true }, door); mk(G.box, 0xc9ccd2, { x: 0.14, y: 1.2, z: 0.12, sx: 0.03, sy: 0.4, sz: 0.03, nocast: true }, door);
    mk(G.sphereLo, glow(0xffa24a), { x: -0.4, y: 0.9, z: 0.085, s: 0.07, nocast: true }, door);
    mk(G.rboxS, 0x8a8d92, { y: 0.115, z: 0.6, sx: 1.4, sy: 0.03, sz: 0.7, cast: false }, door);
    E.hot('oi_tuer', door, { hy: 1.2, r: 1.1, sy: 2.7, reach: 2.4, act: async () => { E.Sound.door ? E.Sound.door() : E.Sound.whoosh(); await E.goPlace('otterberg', { from: 'otterberg_innen' }); } });
    return { start: [-4.2, 2.6], bounds: { rect: [-5.1, 4.6, -3.3, 4.2] }, camDist: 16, camCenter: [0, -0.4], bannerSmall: 'Heute Abend', hudSmall: 'Heute Abend', music: 'wohnzimmer',
      onEnter: async () => { if (!flag('oi_gesehen')) { setFlag('oi_gesehen'); await say(['Drinnen ist es warm und riecht nach Käse und Tannengrün.', 'Der lange Tisch ist gedeckt, das Raclette glüht vor, und auf dem Klavier liegt ein aufgeschlagenes Notenheft.']); } } };
  }

  /* =====================================================================
     Bei Oma und Opa: erster Weihnachtstag
     ===================================================================== */
  function buildOmaOpa(R) {
    E.setSky('#f1cfc4', '#fff1df'); E.setMood('innen');
    E.makeIsland(R, 9.3, 0xf4f7fc, 0xb9967c, { rim: 0xffffff, rock: 0xb8aaa0 });
    E.addClouds(R, 0xffffff, 3, 17, 4);
    E.room(R, { w: 11.6, d: 10.6, floor: 0xe6c088, wall: 0xf2d93c, wallH: 3.6 });
    // helles Ahornparkett, pinker Blumenteppich
    for (let i = 0; i < 12; i++) mk(G.box, 0xd6ad72, { x: -5.3 + i * 0.96, y: 0.112, sx: 0.02, sy: 0.005, sz: 10.4, nocast: true }, R);
    const rug = grp(R, -2.4, 0.115, 3.3, 0.15);
    mk(G.box, 0xb8457a, { sx: 2.2, sy: 0.03, sz: 1.5, cast: false, recv: true }, rug);
    [[-0.5, 0.2], [0.55, -0.25]].forEach(([x, z]) => { for (let i = 0; i < 8; i++) mk(G.sphereLo, 0xf2a8cc, { x: x + Math.cos(i * 0.785) * 0.28, y: 0.02, z: z + Math.sin(i * 0.785) * 0.28, sx: 0.16, sy: 0.01, sz: 0.09, ry: -i * 0.785, nocast: true }, rug); mk(G.cylLo, 0xffe08a, { x, y: 0.025, z, sx: 0.12, sy: 0.01, sz: 0.12, nocast: true }, rug); });
    // Blumenvorhang (weiß mit roten und orangen Blüten)
    const curtain = (par, x, y, z, h, ry = 0) => { const c = grp(par, x, y, z, ry); mk(G.rboxS, 0xfff6f0, { sx: 0.6, sy: h, sz: 0.1 }, c); for (let i = 0; i < 9; i++) mk(G.sphereLo, [0xe8456a, 0xf39a4a, 0xf27da5][i % 3], { x: -0.18 + (i % 3) * 0.18 + (i % 2) * 0.04, y: -h / 2 + 0.2 + i * (h - 0.4) / 8, z: 0.055, sx: 0.11, sy: 0.13, sz: 0.01, nocast: true }, c); return c; };
    // schwarzes Ledersofa unter dem Fenster, Glastisch, gelbe Strahler
    const sofa = grp(R, 1.5, 0, -4.45);
    mk(G.rbox, 0x1f1f22, { y: 0.42, sx: 3.3, sy: 0.5, sz: 0.95 }, sofa); mk(G.rbox, 0x26262a, { y: 0.85, z: -0.36, sx: 3.3, sy: 0.75, sz: 0.3 }, sofa);
    [-1, 0, 1].forEach(i => mk(G.rboxS, 0x2c2c30, { x: i * 1.05, y: 0.7, z: 0.05, sx: 1.0, sy: 0.14, sz: 0.8 }, sofa));
    mk(G.rboxS, 0xe8456a, { x: -1.1, y: 0.82, z: 0.05, sx: 0.7, sy: 0.1, sz: 0.5, ry: 0.3 }, sofa); mk(G.rboxS, 0xf39a4a, { x: -1.0, y: 0.88, z: 0.1, sx: 0.5, sy: 0.05, sz: 0.2, ry: 0.3 }, sofa);
    E.addCollider(0.4, -4.5, 0.7); E.addCollider(1.5, -4.5, 0.7); E.addCollider(2.6, -4.5, 0.7);
    const gt = grp(R, -4.6, 0, 3.6);
    mk(G.box, 0xcfeee6, { y: 0.55, sx: 1.2, sy: 0.04, sz: 1.2, mat: { opacity: 0.45 }, nocast: true }, gt); [-1, 1].forEach(s => mk(G.box, 0xcfeee6, { x: s * 0.4, y: 0.28, sx: 0.03, sy: 0.54, sz: 0.9, mat: { opacity: 0.4 }, nocast: true }, gt));
    mk(G.cylLo, 0xffffff, { y: 0.68, sx: 0.08, sy: 0.22, sz: 0.08 }, gt); [0, 1, 2, 3, 4].forEach(i => mk(G.sphereLo, 0xd9382f, { x: Math.cos(i * 1.26) * 0.09, y: 0.9 + (i % 2) * 0.05, z: Math.sin(i * 1.26) * 0.09, s: 0.06 }, gt));
    E.addCollider(-4.6, 3.6, 0.75);
    [[-2.2, -1.0], [0.2, -1.2], [2.6, -1.0]].forEach(([x, z]) => { mk(G.cyl, 0xf2a81d, { x, y: 3.45, z: -4.6 - z * 0.0, sx: 0.16, sy: 0.14, sz: 0.16, rx: PI / 2 - 0.5 }, R); mk(G.sphereLo, 0xfff3c4, { x, y: 3.4, z: -4.5, s: 0.07, mat: { basic: true }, nocast: true }, R); });
    // weißes Bücherregal mit roten Kanten an der rechten Wand
    const shelf = grp(R, 5.45, 0, 1.2, -PI / 2);
    mk(G.rboxS, 0xf7f5f0, { y: 1.5, sx: 1.6, sy: 3.0, sz: 0.5 }, shelf); [-0.82, 0.82].forEach(x => mk(G.box, 0xa8323a, { x, y: 1.5, z: 0.2, sx: 0.05, sy: 3.0, sz: 0.12 }, shelf));
    [0.5, 1.1, 1.7, 2.3].forEach((y, r) => { mk(G.box, 0xdedbd4, { y: y - 0.22, z: 0.22, sx: 1.5, sy: 0.04, sz: 0.1 }, shelf); for (let i = 0; i < 9; i++) mk(G.box, [0x3f6fb0, 0xd9382f, 0x3f9a5e, 0xf2c94c, 0x7a4fa0, 0xf4f1ea][(i + r * 2) % 6], { x: -0.62 + i * 0.155, y: y + ((i * 7 + r) % 3) * 0.02, z: 0.24, sx: 0.12, sy: 0.38 + ((i + r) % 3) * 0.04, sz: 0.06, nocast: true }, shelf); });
    E.addCollider(5.4, 0.7, 0.6); E.addCollider(5.4, 1.7, 0.6);
    // Fenster
    const win = grp(R, 1.5, 2.1, -5.1);
    mk(G.rboxS, 0x232326, { sx: 4.3, sy: 2.1, sz: 0.12 }, win); mk(G.plane, glow(0xcfe6f7), { z: 0.07, sx: 4.05, sy: 1.85, nocast: true }, win);
    mk(G.plane, glow(0xf4f7fc), { y: -0.6, z: 0.072, sx: 4.05, sy: 0.65, nocast: true }, win);
    [[-1.3, 0.7], [0.2, 0.9], [1.4, 0.6]].forEach(([x, r]) => mk(G.circle, glow(0xe3eef0), { x, y: -0.2, z: 0.074, sx: r, sy: r * 0.8, nocast: true }, win));
    [-0.75, 0.75].forEach(x => mk(G.box, 0x232326, { x, z: 0.08, sx: 0.08, sy: 1.85, sz: 0.03, nocast: true }, win));
    mk(G.cylLo, 0x8a8d92, { y: 1.25, z: 0.2, sx: 0.03, sy: 4.9, sz: 0.03, rz: PI / 2, nocast: true }, win);
    [-2.2, 0.75, 2.2].forEach(x => curtain(win, x, -0.1, 0.2, 2.6));
    E.gfx.shaft(R, 1.5, 2.1, -4.95, 0, 4.0, 1.8, { color: 0xfff0d2, strength: 0.11, slope: 0.7, slant: -0.25 });
    const oFoto = E.wallPhoto(R, 'vier4.jpg', -5.6, 2.1, 1.0, PI / 2, 1.2, 0.9, 0xa8323a);
    E.hot('oo_foto', oFoto, { hy: 0, r: 0.8, sy: 1.1, reach: 3.2, minor: true, act: () => E.viewPhotos([['vier4', 'Grimasse muss sein']]) });
    E.hot('oo_fenster', win, { hy: 0, r: 1.2, sy: 1.3, reach: 3.2, minor: true });
    // Kaffeetisch
    const tb = grp(R, 0.6, 0, -0.4);
    mk(G.rboxS, 0xf7f6f2, { y: 0.95, sx: 2.9, sy: 0.09, sz: 2.3 }, tb); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => mk(G.box, 0xe9e7e1, { x: a * 1.3, y: 0.46, z: b * 1.0, sx: 0.09, sy: 0.92, sz: 0.09 }, tb));
    [[0.15, 0.85, 0x62b84a], [-0.95, -0.3, 0xc7379a], [0.9, -0.5, 0xd9382f], [-0.1, -0.9, 0x62b84a]].forEach(([x, z, c]) => mk(G.box, c, { x, y: 0.998, z, sx: 0.62, sy: 0.008, sz: 0.44, nocast: true }, tb));
    const cake = grp(tb, -0.6, 1.0, 0.35); mk(G.cyl, 0xffffff, { sx: 0.4, sy: 0.04, sz: 0.4 }, cake); mk(G.cyl, 0xe9c48a, { y: 0.14, sx: 0.32, sy: 0.22, sz: 0.32 }, cake); mk(G.cyl, 0xfff6ea, { y: 0.27, sx: 0.33, sy: 0.05, sz: 0.33 }, cake); [0, 1, 2, 3, 4, 5].forEach(i => mk(G.sphereLo, 0xd9382f, { x: Math.cos(i * 1.05) * 0.22, y: 0.32, z: Math.sin(i * 1.05) * 0.22, s: 0.045 }, cake));
    const pot = grp(tb, 0.7, 1.0, 0.3); mk(G.cyl, 0xffffff, { y: 0.2, sx: 0.17, sy: 0.4, sz: 0.17 }, pot); mk(G.sphereLo, 0x4a78c0, { y: 0.43, s: 0.05 }, pot); mk(new THREE.TorusGeometry(0.1, 0.03, 6, 12), 0xffffff, { x: 0.2, y: 0.22 }, pot);
    [[0.15, 0.85], [-0.95, -0.3], [0.9, -0.5], [-0.1, -0.9]].forEach(([x, z]) => { mk(G.cyl, 0xffffff, { x, y: 1.0, z, sx: 0.2, sy: 0.02, sz: 0.2 }, tb); mk(G.cyl, 0xcfe0f2, { x, y: 1.06, z, sx: 0.09, sy: 0.1, sz: 0.09 }, tb); });
    const kr = grp(tb, 0, 1.02, -0.05); mk(new THREE.TorusGeometry(0.3, 0.1, 8, 20), 0x3f8a5a, { rx: PI / 2 }, kr);
    const flames = [0, 1, 2, 3].map(i => { const a = i * PI / 2 + 0.4, x = Math.cos(a) * 0.3, z = Math.sin(a) * 0.3; mk(G.cyl, 0xd9382f, { x, y: 0.2, z, sx: 0.045, sy: 0.28, sz: 0.045 }, kr); return mk(G.cone, glow(0xffd76a), { x, y: 0.42, z, sx: 0.04, sy: 0.14, sz: 0.04, nocast: true }, kr); });
    const kLight = new THREE.PointLight(0xffc98a, 0, 8, 1.6); kLight.position.set(0, 0.9, 0); kr.add(kLight);
    const candles = on => { flames.forEach(f => f.visible = on); kLight.intensity = on ? 2.2 : 0; };
    candles(flag('oo_kerzen'));
    E.onUpdate((dt, t) => { if (flames[0].visible) { flames.forEach((f, i) => { f.scale.y = 0.14 * (0.85 + 0.3 * Math.sin(t * 10 + i * 2)); }); kLight.intensity = 2.0 + Math.sin(t * 9) * 0.3; } });
    E.addCollider(0.6, -0.4, 1.55);
    [[2.75, -0.4, -PI / 2], [-1.55, -0.4, PI / 2], [0.6, 1.5, PI]].forEach(([x, z, ry]) => { const c = grp(R, x, 0, z, ry); mk(G.rboxS, 0x1f1f22, { y: 0.52, sx: 0.6, sy: 0.07, sz: 0.58 }, c); mk(G.rboxS, 0x1f1f22, { y: 1.0, z: -0.28, sx: 0.6, sy: 0.5, sz: 0.06 }, c); [-0.3, 0.3].forEach(a => { mk(G.cylLo, 0xd5d8dd, { x: a, y: 0.28, z: 0.27, sx: 0.022, sy: 0.5, sz: 0.022 }, c); mk(G.cylLo, 0xd5d8dd, { x: a, y: 0.04, sx: 0.022, sy: 0.58, sz: 0.022, rx: PI / 2 }, c); mk(G.cylLo, 0xd5d8dd, { x: a, y: 0.9, z: -0.29, sx: 0.022, sy: 0.8, sz: 0.022 }, c); }); });
    const light = async () => {
      E.removeItem('streichhoelzer'); setFlag('oo_kerzen'); E.Sound.pick && E.Sound.pick();
      await say(['Ratsch. Die erste Kerze brennt. Dann die zweite, die dritte, die vierte.']);
      candles(true); kHot.descKey = 'oo_kranz_an'; E.Sound.fanfare(); E.burst('stars', 30); oma.hop();
      await say(['Oma: Na also. Jetzt ist es richtig Weihnachten.', 'Opa: Setz dich, Julia. Es gibt Kuchen, und ich erzähle dir die Geschichte vom Weihnachtsbaum, der umgefallen ist.', 'Oma: Die kennt sie schon. Aber erzähl ruhig. Sie hört so schön zu.', 'Neben Opas Sessel steht eine kleine Truhe. Die hat wohl jemand für dich dort hingestellt.']);
    };
    E.hot('oo_tisch', cake, { hy: 0.2, r: 0.6, sy: 0.9, reach: 2.6, minor: true });
    const kHot = E.hot('oo_kranz', kr, { hy: 0.2, r: 0.6, sy: 1.0, reach: 2.8, use: { streichhoelzer: light }, act: async () => { if (!flag('oo_kerzen') && E.has('streichhoelzer')) await light(); } });
    if (flag('oo_kerzen')) kHot.descKey = 'oo_kranz_an';
    // Anrichte mit Fotos
    const an = grp(R, -3.2, 0, -4.7);
    mk(G.rboxS, 0xf4f2ec, { y: 0.6, sx: 3.0, sy: 1.2, sz: 0.7 }, an); [-0.75, 0.75].forEach(x => { mk(G.rboxS, 0xfbfaf6, { x, y: 0.65, z: 0.36, sx: 1.3, sy: 0.95, sz: 0.04 }, an); mk(G.sphereLo, 0xc9ccd2, { x: x * 0.2, y: 0.75, z: 0.4, s: 0.04 }, an); });
    [-1.5, 0, 1.5].forEach(x => mk(G.box, 0xa8323a, { x, y: 0.6, z: 0.34, sx: 0.06, sy: 1.2, sz: 0.06 }, an));
    mk(G.rboxS, 0x18181a, { x: 2.6, y: 1.55, z: 0.0, sx: 1.5, sy: 0.9, sz: 0.08 }, an); mk(G.rboxS, 0xf4f2ec, { x: 2.6, y: 0.5, sx: 1.5, sy: 1.0, sz: 0.6 }, an); mk(G.box, 0xa8323a, { x: 3.36, y: 0.5, z: 0.3, sx: 0.06, sy: 1.0, sz: 0.06 }, an);
    mk(G.rboxS, 0x3d5a52, { x: -0.6, y: 2.6, z: -0.3, sx: 1.2, sy: 1.3, sz: 0.06 }, an); mk(G.plane, glow(0xf4f2ec), { x: -0.6, y: 2.6, z: -0.265, sx: 1.0, sy: 1.1, nocast: true }, an); mk(G.plane, glow(0x8fd0c4), { x: -0.6, y: 2.6, z: -0.26, sx: 0.66, sy: 0.76, nocast: true }, an);
    mk(G.rboxS, 0x8a7a60, { x: 0.9, y: 2.5, z: -0.3, sx: 0.5, sy: 0.6, sz: 0.05 }, an); mk(G.plane, glow(0xf7f2e4), { x: 0.9, y: 2.5, z: -0.27, sx: 0.36, sy: 0.46, nocast: true }, an);
    mk(G.cylLo, 0xffffff, { x: 1.2, y: 1.32, z: 0.1, sx: 0.04, sy: 0.24, sz: 0.04 }, an); mk(G.sphereLo, 0xe8456a, { x: 1.2, y: 1.52, z: 0.1, s: 0.12 }, an);
    [[-1.0, 0xffd9c4], [-0.35, 0xcfe6f7], [0.35, 0xf6e2a8], [1.0, 0xd9f0d0]].forEach(([x, c], i) => { mk(G.rboxS, 0xffffff, { x, y: 1.45, z: 0.05, sx: 0.42, sy: 0.5, sz: 0.05, rx: -0.15, ry: (i - 1.5) * 0.12 }, an); mk(G.plane, glow(c), { x, y: 1.45, z: 0.085, sx: 0.32, sy: 0.4, rx: -0.15, ry: (i - 1.5) * 0.12, nocast: true }, an); });
    E.addCollider(-4.2, -4.6, 0.8); E.addCollider(-3.2, -4.6, 0.8); E.addCollider(-2.2, -4.6, 0.8);
    E.hot('oo_anrichte', an, { hy: 0.9, r: 1.2, sy: 2.2, reach: 2.6, act: async () => {
      if (flag('oo_hoelzer')) return;
      if (!flag('oo_auftrag')) { await say(['Die Schubladen gehören Oma. Da geht man nicht einfach dran.']); return; }
      setFlag('oo_hoelzer'); E.addItem('streichhoelzer');
      await say(['Linke Schublade: Servietten. Rechte Schublade: Kerzen, Tesafilm, drei Lesebrillen und eine Schachtel Streichhölzer.', 'Die Streichhölzer nimmst du mit.']);
    } });
    // Opas Sessel, kleiner Baum
    const se = grp(R, -4.2, 0, -0.6, PI / 2 - 0.3);
    mk(G.rbox, 0x1f1f22, { y: 0.55, sx: 1.2, sy: 0.45, sz: 1.15 }, se); mk(G.rbox, 0x26262a, { y: 1.15, z: -0.48, sx: 1.2, sy: 1.2, sz: 0.36, rx: -0.15 }, se); [-0.62, 0.62].forEach(x => { mk(G.rbox, 0x2c2c30, { x, y: 0.8, sx: 0.22, sy: 0.5, sz: 1.05 }, se); mk(G.rboxS, 0xd5d8dd, { x: x * 0.85, y: 0.12, z: 0.05, sx: 0.07, sy: 0.07, sz: 1.3 }, se); });
    E.addCollider(-4.2, -0.6, 0.95); E.hot('oo_sessel', se, { hy: 0.8, r: 0.9, sy: 2.0, reach: 2.4, minor: true });
    const bt = grp(R, 4.4, 0, -3.9);
    mk(G.cyl, 0xb0483f, { y: 0.2, sx: 0.35, sy: 0.4, sz: 0.35 }, bt); [[0.75, 1.0, 0.9], [0.55, 0.9, 1.6], [0.35, 0.8, 2.2]].forEach(([r, h, y]) => mk(E.tierGeo(13), E.M(0x4a9a70, { vc: true }), { y, sx: r, sy: h, sz: r }, bt));
    for (let i = 0; i < 14; i++) { const k = i / 13, a = k * PI * 5, y = 0.7 + k * 1.7, r = 0.7 * (1 - k * 0.7); mk(G.sphereLo, glow([0xffe9a8, 0xff9fb5, 0xffffff][i % 3]), { x: Math.cos(a) * r, y, z: Math.sin(a) * r, s: 0.05, nocast: true }, bt); }
    mk(G.oct, glow(0xffd76a), { y: 2.72, sx: 0.14, sy: 0.18, sz: 0.05, nocast: true }, bt);
    E.addCollider(4.4, -3.9, 0.8); E.hot('oo_baum', bt, { hy: 1.2, r: 0.9, sy: 3.0, reach: 2.6, minor: true });

    E.placeChar(oma, R, 2.6, -2.2, -0.5); E.placeChar(opa, R, -3.1, 0.6, 1.2);
    oma.winter.visible = true;   // Omas bunter Schal gehört auch drinnen dazu
    curtain(R, 5.68, 1.9, -2.6, 3.2, -PI / 2);
    E.addCollider(2.6, -2.2, 0.45); E.addCollider(-3.1, 0.6, 0.45);
    E.hot('oo_oma', oma.group, { kind: 'person', hy: 1.3, r: 1.0, act: async () => {
      if (flag('oo_kerzen')) { await say(['Oma: Nimm noch ein Stück. Du hast dieses Jahr genug geschafft, da darf man zweimal Kuchen.', 'Oma: Und nächstes Jahr wird leichter, mein Schatz. Das spüre ich in den Knochen.']); return; }
      setFlag('oo_auftrag');
      await say(['Oma: Der Kaffee ist durch, der Kuchen ist angeschnitten. Nur der Adventskranz ist noch aus.', 'Oma: Opa wollte die Kerzen anzünden. Das war vor einer halben Stunde.', 'Oma: Die Streichhölzer liegen in der Anrichte. Sei so lieb, du darfst an die Schublade.']);
    }, use: { streichhoelzer: () => say(['Oma: Nicht mir geben, Kind. Zünd du sie an, du hast die ruhigere Hand.']) } });
    E.hot('oo_opa', opa.group, { kind: 'person', hy: 1.4, r: 1.0, act: async () => {
      if (flag('oo_kerzen')) { await say(['Opa: Also, der Baum. Der stand gerade, das schwöre ich. Bis die Katze kam.', 'Opa: Schön, dass du da bist, Julia. Mit dir ist der Tisch voller.']); return; }
      await say(['Opa: Ich wollte gerade die Kerzen anzünden. Dann habe ich die Streichhölzer gesucht.', 'Opa: Dann habe ich meine Brille gesucht. Die hatte ich auf.', 'Opa: Jetzt ruhe ich mich kurz aus. Suchen strengt an.']);
    }, use: { streichhoelzer: () => say(['Opa: Mach du das. Ich gucke zu und gebe Ratschläge. Das kann ich am besten.']) } });

    E.chest(R, -4.3, 1.9, { id: 'oo_truhe', ry: 0.9, heart: 'h_omaopa', locked: () => flag('oo_kerzen') ? null : 'Die Truhe geht nicht auf. Im Deckel sind vier kleine Kerzen eingeschnitzt, alle ohne Flamme.' });
    return { start: [0.6, 3.6], bounds: { rect: [-5.0, 5.0, -4.2, 4.6] }, camDist: 16, camCenter: [0, -0.6], bannerSmall: 'Morgen, am ersten Weihnachtstag', music: 'wohnzimmer' };
  }

  const LOCK = 'Ohne Autoschlüssel kommst du hier nicht weg.';
  E.registerPlace('otterberg', { name: 'Otterberg, bei den Hocks', build: buildOtterberg, open: () => flag('auto_frei'), pin: [182, 438], lock: LOCK,
    icon: `<path d="M0 -30 L15 -6 L8 -6 L18 10 L-18 10 L-8 -6 L-15 -6Z" fill="#3f8a66"/><path d="M0 -40 L3 -33 L10 -32 L5 -27 L6 -20 L0 -24 L-6 -20 L-5 -27 L-10 -32 L-3 -33Z" fill="#f4c04f"/><circle cx="-5" cy="0" r="2.5" fill="#ff7f9a"/><circle cx="6" cy="4" r="2.5" fill="#ffd166"/><rect x="-3" y="10" width="6" height="6" fill="#8a5a3a"/>` });
  E.registerPlace('otterberg_innen', { name: 'Bei den Hocks, drinnen', build: buildHockInnen, open: () => flag('auto_frei') });
  E.registerPlace('omaopa', { name: 'Oma und Opa in Schönenberg-Kübelberg', build: buildOmaOpa, open: () => flag('auto_frei'), pin: [58, 282], lock: LOCK,
    icon: `<ellipse cx="0" cy="10" rx="24" ry="5" fill="#e9d9c4"/><path d="M-16 8 V-6 Q-16 -10 -12 -10 H8 Q12 -10 12 -6 V8Z" fill="#fff" stroke="#c9b8a8" stroke-width="2"/><path d="M12 -5 Q22 -5 22 1 Q22 7 12 6" fill="none" stroke="#c9b8a8" stroke-width="3"/><path d="M-8 -16 Q-4 -22 -8 -28 M0 -16 Q4 -22 0 -28" stroke="#c9a88a" stroke-width="2.5" fill="none" stroke-linecap="round"/>` });
  if (E.EXT.debug) {
    const mkDbg = (place, flags, inv) => async () => { const s = E.state; flags.concat(['auto_frei']).forEach(f => { s.flags[f] = true; }); (inv || []).forEach(i => { if (!s.inv.includes(i)) s.inv.push(i); }); s.prologDone = true; s.seen['place_' + place] = true; await E.goPlace(place); };
    E.EXT.debug.otter = mkDbg('otterberg', []); E.EXT.debug.otter2 = mkDbg('otterberg', ['ot_auftrag', 'ot_stern', 'ot_baum']);
    E.EXT.debug.oma = mkDbg('omaopa', []); E.EXT.debug.oma2 = mkDbg('omaopa', ['oo_auftrag', 'oo_hoelzer', 'oo_kerzen']);
  }

  /* Tipps für die beiden Familienorte (fehlten bisher) */
  E.mergeStory({ hints: {
    fam_ot_start: ['Bei den Hocks fehlt noch etwas, bevor gefeiert wird. Frag mal die Gastgeberin.', 'Sprich mit Ilka an der Haustür. Sie weiß, warum der Baum noch dunkel ist.'],
    fam_ot_stern: ['Milla hatte den Stern zuletzt. Und Milla war Schlitten fahren.', 'Tippe den Schlitten rechts im Schnee an. Dort liegt der goldene Stern.'],
    fam_ot_lasse: ['Der Stern muss ganz nach oben. Du brauchst jemanden, der gern klettert.', 'Gib den Stern Lasse an der Tanne. Er setzt ihn auf die Spitze.'],
    fam_ot_truhe: ['Die Tanne leuchtet. Unter ihr steht etwas, das vorher geklemmt hat.', 'Öffne die Truhe bei den Hocks. Drin liegt ein Herzbrief.'],
    fam_oo_start: ['Am Kaffeetisch fehlt noch das Licht. Oma weiß, woran es liegt.', 'Sprich mit Oma. Sie sagt dir, was für den Adventskranz fehlt.'],
    fam_oo_hoelzer: ['Oma hat dir eine Schublade erlaubt.', 'Tippe die Anrichte hinten an der Wand an. In der rechten Schublade liegen Streichhölzer.'],
    fam_oo_kranz: ['Vier Kerzen, eine Schachtel Streichhölzer. Du hast die ruhigere Hand.', 'Benutze die Streichhölzer mit dem Adventskranz auf dem Tisch.'],
    fam_oo_truhe: ['Die Kerzen brennen. Neben Opas Sessel hat jemand etwas für dich hingestellt.', 'Öffne die kleine Truhe neben Opas Sessel.']
  } });
  E.EXT.hint.unshift(() => {
    const p = E.state.place, hearts = E.state.hearts || [];
    if (p === 'otterberg' && !hearts.includes('h_hocks')) {
      if (flag('ot_baum')) return 'fam_ot_truhe';
      if (E.has('baumstern')) return 'fam_ot_lasse';
      if (flag('ot_auftrag')) return 'fam_ot_stern';
      return 'fam_ot_start';
    }
    if (p === 'omaopa' && !hearts.includes('h_omaopa')) {
      if (flag('oo_kerzen')) return 'fam_oo_truhe';
      if (E.has('streichhoelzer')) return 'fam_oo_kranz';
      if (flag('oo_auftrag')) return 'fam_oo_hoelzer';
      return 'fam_oo_start';
    }
    return null;
  });
}
