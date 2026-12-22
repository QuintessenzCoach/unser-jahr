/* =====================================================================
   x_home.js  ·  Zuhause: Wohnzimmer (Startort) und Hof-Erweiterung
   Herzbriefe: h_zuhause (Wohnzimmer), h_hof (Hof)
   Items: quietschball, leckerlituete, truhenschluessel
   Flags: zettel_gelesen, weiss_balu, weiss_bella, ball_gefunden, bella_ball,
          leckerli_genommen, balu_auf, schluessel_genommen, foto_hunde2,
          weiss_haufen, bella_draussen, hof_truhe_frei, foto_hunde1
          (+ chest_zuhause, chest_hof aus E.chest)
   ===================================================================== */
export default function install(E) {
  const { THREE, G, mk, grp } = E;
  const flag = f => E.flag(f), has = i => E.has(i);
  const gotHeart = id => (E.state.hearts || []).includes(id);

  /* ------------------------------------------------------------------
     Texte
     ------------------------------------------------------------------ */
  E.mergeStory({
    intro: [
      'Heiligabend, früh am Morgen. Im Wohnzimmer in Fronderath brennt schon die Lichterkette, draußen fällt leise Schnee.',
      'Das Haus ist verdächtig still. Kein Jannis, keine Mädels. Nur zwei Hunde und ein Zettel auf dem Couchtisch.',
      'Jannis: Guten Morgen, mein Herz. Dein Geschenk wartet auf dem Weihnachtsmarkt. In einer großen Kiste. Mit Zahlenschloss.',
      'Jannis: Die vier Ziffern hab ich an den Orten unseres Jahres versteckt. Du findest sie, ich kenne dich. Gründlich bist du ja.',
      'Jannis: Unterwegs stehen Truhen mit Herzbriefen von mir. Sammel so viele du kannst. Am Ende wirst du sie brauchen.',
      'Jannis: Heute Abend geht es wie immer zu den Hocks nach Otterberg, morgen zu Oma und Opa. Aber der Morgen gehört nur dir.',
      'Jannis: Dein Fotoalbum hast du schon dabei. Und die erste Truhe steht gleich hier, neben dem Baum. Viel Spaß, mein Herz.'
    ],
    places: {
      wohnzimmer: {
        name: 'Zuhause, das Wohnzimmer',
        enter: [
          'Balu liegt mitten im Raum, Bella im Körbchen. Beide gucken, als hätten sie mit überhaupt nichts irgendetwas zu tun.'
        ],
        desc: {
          wz_zettel: 'Ein Zettel in Jannis\' Handschrift. Mit Kaffeefleck und einer kleinen Zeichnung von einer Kiste mit Schleife.',
          wz_balu: 'Balu. Ein gutmütiger Riese in Schwarz und Weiß. Er liegt mitten im Wohnzimmer und hat nicht vor, das heute noch zu ändern.',
          wz_bella: 'Bella liegt im Körbchen wie eine cremefarbene Wolke. Unter ihr knistert etwas. Sie guckt sehr, sehr unschuldig.',
          wz_sofa: 'Das blaue Ecksofa. Hier wird gekuschelt, vorgelesen, gebaut und abends zuverlässig eingeschlafen. Meistens von Jannis.',
          wz_koerbchen: 'Das Hundekörbchen mit der blauen Decke. Jetzt, wo Bella weg ist, sieht man: Unter der Decke beult sich etwas.',
          wz_schluessel: 'Wo eben noch Balu lag, liegt ein kleiner goldener Schlüssel mit rotem Band. Angewärmt. Sehr gründlich angewärmt.',
          wz_tapete: 'Die Aquarell-Tapete in Blau mit Gold. Je nach Laune sieht man darin Wolken, ein Meer oder das Wetter über Fronderath.',
          wz_baum: 'Der Weihnachtsbaum. Oben ordentlich geschmückt, unten eher frei interpretiert. Auf Lenes Höhe hängen neun Kugeln an einem Ast.',
          wz_lampe: 'Die Stehlampe. Ein Studio-Scheinwerfer auf Stativ. Macht aus jedem Fernsehabend eine Filmpremiere.',
          wz_fenster: 'Draußen schneit es. Auf dem Hof stapfen drei Gestalten durch den Schnee. Eine davon trägt einen Imkeranzug. Im Dezember.',
          wz_spielkiste: 'Die Spielzeugkiste. Der Deckel geht schon lange nicht mehr zu. Ganz oben liegt ein Einhorn ohne Horn. Also ein Pferd.',
          wz_hausschuh: 'Ein einzelner Hausschuh, mitten im Raum. Leicht angesabbert. Der zweite lebt vermutlich in einem Hundekörbchen im Exil.',
          wz_tuer_hof: 'Die Haustür. Dahinter: Schnee, der Hof und der Rest von deinem Heiligabend.'
        },
        items: {
          quietschball: { name: 'Quietschball', desc: 'Bellas Quietschball. Gelb, leicht klebrig und lauter, als ein so kleiner Ball sein dürfte.' },
          leckerlituete: { name: 'Leckerlitüte', desc: 'Eine Tüte Hundeleckerli. An einer Ecke angeknabbert, aber noch gut gefüllt. Währung auf vier Pfoten.' },
          truhenschluessel: { name: 'Truhenschlüssel', desc: 'Ein kleiner goldener Schlüssel mit rotem Band. Noch warm von Balu.' }
        }
      },
      hof: {
        desc: {
          haustuer: 'Das große Hoftor mit dem Kranz. Dahinter geht es ins Haus. Drinnen ist es warm, und es riecht nach Tannenbaum und nassem Hund.',
          gartentor: 'Das Gartentor. Dahinter geht es rüber zu Fronderath 6. Der Trampelpfad im Schnee verrät, wie oft ihr den Weg nehmt.',
          schneehaufen: 'Ein Schneehaufen hinter dem Vogelhaus. Verdächtig rund und verdächtig ordentlich. Schnee macht so was nicht von allein.',
          bella_hof: 'Bella im Schnee. Die Nase am Boden, der Schwanz in der Luft. Sie hat eindeutig eine Spur.'
        }
      }
    },
    scenes: {
      wz_zettel: [
        'Du liest den Zettel noch einmal. Jannis schreibt, wie er redet: mit Aufzählungspunkten.',
        'Jannis: Erstens: Kiste auf dem Weihnachtsmarkt, vier Ziffern, verteilt über unser Jahr. Zweitens: Herzbriefe in Truhen.',
        'Jannis: Drittens: Die erste Truhe steht neben dem Baum. Den Schlüssel hab ich an einem sicheren Ort verwahrt.',
        'Jannis: P.S.: Sicherer Ort heißt, Balu liegt drauf. Er weiß nichts davon. Er liegt einfach gern.',
        'Jannis: P.P.S.: Ich bin mit den Mädels draußen auf dem Hof. Komm raus, wenn du die Hunde überzeugt hast.'
      ],
      wz_balu_liegt: [
        'Unter Balus Bauch guckt ein rotes Band hervor. Da hängt doch etwas dran.',
        'Balu: Wuff.',
        'Das hieß eindeutig: Ich liege gut. Für ein Leckerli könnte man aber über alles reden.'
      ],
      wz_balu_leckerli: [
        'Balu: Wuff!',
        'So schnell war Balu zuletzt, als mal eine Bratwurst vom Grill gefallen ist. Er nimmt das Leckerli ganz vorsichtig.',
        'Dann trottet er zum Sofa, als wäre das von Anfang an sein Plan gewesen. Auf dem Boden bleibt ein Schlüssel zurück.'
      ],
      wz_balu_sofa: [
        'Balu sitzt jetzt vor dem Sofa und wartet, dass jemand kurz nicht hinschaut. Dann liegt er oben. Ihr wisst es beide.',
        'Balu: Wuff.'
      ],
      wz_balu_ball: ['Balu schaut den Ball an. Dann dich. Dann wieder den Ball. Quietschen ist Bellas Abteilung.'],
      wz_balu_nix: ['Balu schnuppert höflich daran. Nicht essbar. Kein weiteres Interesse.'],
      wz_bella_bewacht: [
        'Bella hat etwas ins Körbchen verschleppt und liegt jetzt drauf. Es knistert verdächtig nach Leckerlitüte.',
        'Bella: Wuff?',
        'Sie schaut sehnsüchtig zum Sofa. Da ist doch neulich ihr Quietschball zwischen den Kissen verschwunden.'
      ],
      wz_bella_ball: [
        'Bella: Wuff! Wuff!',
        'Der Quietschball! Bella springt aus dem Körbchen, als wäre sie wieder ein Welpe, und trägt ihn stolz zur Tür.',
        'Im Körbchen liegt jetzt nur noch die blaue Decke. Und darunter beult sich etwas.'
      ],
      wz_bella_gluecklich: [
        'Bella quietscht den Ball. Quietsch. Quietsch. Quietsch. Das wird ein langer Heiligabend.',
        'Bella: Wuff!'
      ],
      wz_bella_leckerli: ['Bella nimmt eins. Ganz zart, wie eine Dame. Dann guckt sie, als hätte es nie eins gegeben.'],
      wz_bella_nix: ['Bella schnuppert, niest und legt den Kopf schief. Das ist kein Ball und auch nichts zu essen.'],
      wz_sofa_fund: [
        'Du greifst tief zwischen die Sofakissen. Ein Haargummi. Ein Legostein. Kekskrümel aus mindestens zwei Jahrgängen.',
        'Und ganz hinten, zwischen Lehne und Polster: ein gelber Quietschball. Er quietscht beleidigt.'
      ],
      wz_sofa_leer: ['Zwischen den Kissen ist jetzt nur noch der Legostein. Den lässt du da. Irgendwer tritt bestimmt noch drauf.'],
      wz_koerbchen_fund: [
        'Unter der Decke liegt die Leckerlitüte. Angeknabbert, aber noch gut gefüllt.',
        'Bella guckt von der Tür herüber, als hätte sie diese Tüte noch nie in ihrem Leben gesehen.'
      ],
      wz_koerbchen_leer: ['Das Körbchen: blaue Decke, cremefarbene Haare, ein angekauter Hausschuh. Der zweite, immerhin.'],
      wz_truhe_zu: 'Abgeschlossen. Am Schloss hängt ein Zettelchen: Schlüssel liegt sicher. Frag Balu.',
      wz_truhe_auf: [
        'In der Truhe liegt noch etwas: ein Foto. Jannis hat hinten drauf geschrieben: So sieht Zuhause aus.'
      ],
      wz_fertig: [
        'Balu gähnt, Bella quietscht. Hier drin ist alles erledigt. Draußen auf dem Hof wartet der Rest der Familie.'
      ],
      hof_bella_raus: [
        'Bella drängelt sich an dir vorbei nach draußen. Schnee ist ihr zweitliebstes Ding. Gleich nach Leckerli.',
        'Sie schießt quer über den Hof und bleibt hinter dem Vogelhaus an einem Schneehaufen stehen. Nase runter, Schwanz hoch.'
      ],
      hof_haufen: [
        'Du gräbst ein bisschen mit den Händen. Kalt. Sehr kalt. Und darunter ist alles festgefroren.',
        'Dafür bräuchte man Pfoten. Große Pfoten. Und eine gute Nase.'
      ],
      hof_haufen_bella: ['Bella schnüffelt am Haufen und schaut dich erwartungsvoll an. Buddeln ist Arbeit. Arbeit wird in Leckerli bezahlt.'],
      hof_haufen_ohne: ['Im Wohnzimmer liegen zwei Paar große Pfoten herum. Vielleicht hat eins davon Lust auf Schnee.'],
      hof_bella_spur: [
        'Bella läuft zum Schneehaufen, schnüffelt, läuft zurück zu dir. Sie weiß etwas. Aber sie arbeitet nicht umsonst.',
        'Bella: Wuff?'
      ],
      hof_bella_buddelt: [
        'Bella: Wuff!',
        'Ein Leckerli, und Bella wird zur Schneefräse. Der Schnee fliegt bis zum Vogelhaus.',
        'Unter dem Haufen kommt eine Truhe zum Vorschein. Jannis hat an alles gedacht. Sogar an die Buddelhilfe.'
      ],
      hof_bella_schnee: [
        'Bella wälzt sich im Schnee. Cremefarben auf Weiß. Man sieht nur noch die Nase.',
        'Bella: Wuff!'
      ],
      hof_bella_nix: ['Bella schnuppert daran und schaut dich an. Falsche Währung.'],
      hof_truhe_auf: ['Unter dem Brief klebt ein Foto. Zwei Hunde, ein Körbchen und eine Decke, die niemandem gehört und allen.'],
      hof_scheune_zu: ['Das Scheunentor klemmt im Frost. Jannis ölt es gleich. Sagt er.'],
      hof_tor_zu: ['Das Gartentor ist zugeschneit. Später geht es bestimmt auf.']
    },
    hints: {
      wz_ball: [
        'Bella vermisst etwas. Und auf diesem Sofa verschwindet ständig alles zwischen den Kissen.',
        'Tippe das blaue Sofa an. Zwischen den Kissen steckt Bellas Quietschball.'
      ],
      wz_bella: [
        'Der Quietschball gehört einer cremefarbenen Dame im Körbchen.',
        'Tippe unten den Quietschball an und dann Bella. Dafür räumt sie das Körbchen.'
      ],
      wz_leckerli: [
        'Bella ist raus aus dem Körbchen. Unter der blauen Decke beult sich etwas.',
        'Tippe das Hundekörbchen an. Unter der Decke liegt die Leckerlitüte.'
      ],
      wz_balu: [
        'Balu liegt auf dem Schlüssel. Zum Glück ist er bestechlich.',
        'Tippe unten die Leckerlitüte an und dann Balu. Dann gibt er den Schlüssel frei.'
      ],
      wz_schluessel: [
        'Wo Balu lag, glitzert etwas auf dem Boden.',
        'Heb den Schlüssel vom Boden auf. Er passt zur Truhe neben dem Weihnachtsbaum.'
      ],
      wz_truhe: [
        'Du hast den Schlüssel. Und neben dem Baum steht etwas mit Schloss.',
        'Tippe die Truhe neben dem Weihnachtsbaum an. Der Schlüssel passt.'
      ],
      wz_raus: [
        'Hier drin ist alles erledigt. Der Rest des Tages wartet draußen.',
        'Geh durch die Haustür links nach draußen auf den Hof.'
      ],
      hof_truhe0: [
        'Auf dem Hof ist etwas vergraben. Dafür braucht man Pfoten. Die liegen noch im Wohnzimmer.',
        'Hilf drinnen erst Bella und Balu. Mit Bella und der Leckerlitüte findest du draußen eine Truhe.'
      ],
      hof_truhe: [
        'Bella hat draußen eine Spur. Hunde arbeiten allerdings selten umsonst.',
        'Tippe unten die Leckerlitüte an und dann Bella oder den Schneehaufen hinter dem Vogelhaus. Dann buddelt sie.'
      ],
      hof_truhe_offen: [
        'Bella hat ganze Arbeit geleistet. Hinter dem Vogelhaus steht jetzt etwas.',
        'Öffne die Truhe hinter dem Vogelhaus, zwischen Haus und Scheune.'
      ]
    },
    hearts: {
      h_zuhause: {
        title: 'Zuhause',
        text: 'Du machst aus vier Wänden ein Zuhause. Bei dir weiß jeder, wo sein Platz ist, sogar zwei riesige Hunde. Und wenn bei uns alles drunter und drüber geht, bist du der Ort, an dem es wieder ruhig wird.'
      },
      h_hof: {
        title: 'Unser Hof',
        text: 'Du hast Ja gesagt zu Bienen, Baustellen und einem Mann mit zu vielen Projekten. Wenn du über den Hof läufst und alles im Blick hast, denke ich jedes Mal: Ohne dich wären das hier nur Steine.'
      }
    },
    photoCaptions: {
      hunde2: 'Zuhause: blaues Sofa, Balu mittendrin',
      hunde1: 'Balu, Bella und die Decke, die allen gehört'
    }
  });

  /* ------------------------------------------------------------------
     Gegenstände
     ------------------------------------------------------------------ */
  E.ITEMS.quietschball = { name: 'Quietschball', p: 'wohnzimmer' };
  E.ITEMS.leckerlituete = { name: 'Leckerlitüte', p: 'wohnzimmer' };
  E.ITEMS.truhenschluessel = { name: 'Truhenschlüssel', p: 'wohnzimmer' };
  E.ICONS.quietschball = `<svg viewBox="0 0 48 48"><circle cx="24" cy="25" r="16" fill="#ffd34d"/><path d="M9 21 Q24 30 39 21" stroke="#f08a5d" stroke-width="4" fill="none"/><circle cx="18" cy="17" r="4" fill="#fff" opacity=".7"/><path d="M36 8 l3 -4 M40 12 l5 -2 M33 5 l0 -4" stroke="#f08a5d" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  E.ICONS.leckerlituete = `<svg viewBox="0 0 48 48"><path d="M11 12 L15 8 L19 12 L24 8 L29 12 L33 8 L37 12 V40 Q37 43 34 43 H14 Q11 43 11 40Z" fill="#c98a52"/><rect x="11" y="14" width="26" height="4" fill="#a86c3a"/><rect x="15" y="22" width="18" height="14" rx="3" fill="#fff3d6"/><g fill="#b5652f"><rect x="19" y="27.5" width="10" height="3.4" rx="1.5"/><circle cx="19" cy="27" r="2.3"/><circle cx="19" cy="31.4" r="2.3"/><circle cx="29" cy="27" r="2.3"/><circle cx="29" cy="31.4" r="2.3"/></g></svg>`;
  E.ICONS.truhenschluessel = `<svg viewBox="0 0 48 48"><circle cx="15" cy="20" r="9" fill="none" stroke="#e8b530" stroke-width="5"/><path d="M22 24 L40 40" stroke="#e8b530" stroke-width="5" stroke-linecap="round"/><path d="M33 33 l5 -5 M37 37 l4 -4" stroke="#e8b530" stroke-width="4" stroke-linecap="round"/><path d="M9 26 Q4 34 8 42 M12 28 Q12 36 16 42" stroke="#e0483f" stroke-width="3.4" fill="none" stroke-linecap="round"/></svg>`;
  ['hunde2', 'hunde1'].forEach(n => { if (!E.ALBUM_ALL.includes(n)) { const i = E.ALBUM_ALL.indexOf('finale'); E.ALBUM_ALL.splice(i < 0 ? E.ALBUM_ALL.length : i, 0, n); } });

  // Leckerlitüte bleibt, bis sie drinnen (Balu) und draußen (Bella buddelt) gebraucht wurde
  const leckerliCheck = () => { if (flag('balu_auf') && flag('hof_truhe_frei') && has('leckerlituete')) E.removeItem('leckerlituete'); };

  /* ------------------------------------------------------------------
     Hunde (aus x_core; Notlösung, falls x_core fehlt)
     ------------------------------------------------------------------ */
  const stub = {};
  function stubDog(kind) {
    const c = kind === 'bella' ? 0xf0dfc0 : 0x2d2a2e, w = kind === 'bella' ? c : 0xffffff;
    const g = new THREE.Group(), b = grp(g);
    mk(G.sphere, w, { y: 0.55, sx: 0.42, sy: 0.4, sz: 0.75 }, b);
    mk(G.sphere, c, { y: 0.62, z: -0.2, sx: 0.44, sy: 0.42, sz: 0.5 }, b);
    mk(G.sphere, c, { y: 0.95, z: 0.7, s: 0.34 }, b);
    mk(G.sphere, w, { y: 0.88, z: 0.98, sx: 0.17, sy: 0.15, sz: 0.2 }, b);
    mk(G.sphereLo, 0x2d2230, { y: 0.92, z: 1.16, s: 0.06 }, b);
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([x, z]) => mk(G.cylLo, w, { x: x * 0.22, y: 0.2, z: z * 0.4, sx: 0.1, sy: 0.4, sz: 0.1 }, b));
    return {
      group: g, update() {}, wag() {}, bark() { E.Sound.tone(180, .12, 'square', .08); }, follow() {},
      sit(on) { b.rotation.x = on ? -0.25 : 0; },
      moveTo(x, z) { const p = g.position, fx = p.x, fz = p.z; g.rotation.y = Math.atan2(x - fx, z - fz); return E.tween(Math.max(.3, Math.hypot(x - fx, z - fz) / 3.4), k => p.set(fx + (x - fx) * k, 0, fz + (z - fz) * k)); }
    };
  }
  function dog(kind) {
    if (E.dogs && E.dogs[kind]) return E.dogs[kind];
    if (!stub[kind]) stub[kind] = E.makeDog ? E.makeDog({ kind }) : stubDog(kind);
    return stub[kind];
  }
  function putDog(d, R, x, z, ry = 0) {
    try { d.follow && d.follow(null); } catch (e) {}
    R.add(d.group); d.group.visible = true; d.group.position.set(x, 0, z); d.group.rotation.y = ry;
    E.onUpdate((dt, t) => { try { d.update && d.update(dt, t); } catch (e) {} });
  }
  const dsit = (d, on) => { try { d.sit && d.sit(on); } catch (e) {} };
  const dlie = (d, on) => { try { if (d.lie) d.lie(on); else d.sit && d.sit(on); } catch (e) {} };
  const dwag = d => { try { d.wag && d.wag(); } catch (e) {} };
  const dbark = d => { try { d.bark && d.bark(); } catch (e) {} };
  const dmove = async (d, x, z, sp) => {
    try { dsit(d, false); await Promise.race([d.moveTo(x, z, sp), E.sleep(6000)]); } catch (e) {}
    const p = d.group.position; if (Math.hypot(p.x - x, p.z - z) > 0.6) p.set(x, 0, z);   // Sicherheitsnetz: Hund steht am Ende sicher am Ziel
  };
  const dface = (d, x, z) => { d.group.rotation.y = Math.atan2(x - d.group.position.x, z - d.group.position.z); };
  ['Balu', 'Bella'].forEach(n => {
    if (!E.SPEAKERS[n]) {
      const c = n === 'Balu' ? ['#8fa3c8', '#2d2a2e', '#ffffff'] : ['#e8c98a', '#f0dfc0', '#f7ecd6'];
      E.SPEAKERS[n] = { color: c[0], svg: `<svg viewBox="0 0 64 64"><rect width="64" height="64" fill="${c[0]}" opacity=".35"/><ellipse cx="14" cy="30" rx="8" ry="15" fill="${c[1]}"/><ellipse cx="50" cy="30" rx="8" ry="15" fill="${c[1]}"/><circle cx="32" cy="34" r="20" fill="${c[1]}"/><ellipse cx="32" cy="42" rx="11" ry="10" fill="${c[2]}"/><circle cx="24" cy="30" r="2.6" fill="#2d2230"/><circle cx="40" cy="30" r="2.6" fill="#2d2230"/><ellipse cx="32" cy="38" rx="4" ry="3" fill="#2d2230"/><path d="M27 45 Q32 50 37 45" stroke="#2d2230" stroke-width="2" fill="none" stroke-linecap="round"/></svg>` };
    }
  });

  /* Truhe (E.chest aus x_core; schlichte Notlösung, falls x_core fehlt). Liefert den Hotspot zurück. */
  function chest(R, x, z, o) {
    const before = new Set(Object.keys(E.game.hot));
    if (E.chest) {
      const ret = E.chest(R, x, z, o);
      const id = Object.keys(E.game.hot).find(k => !before.has(k));
      return (id && E.game.hot[id]) || (ret && ret.it ? ret : null);
    }
    const g = grp(R, x, 0, z, o.ry || 0);
    mk(G.rboxS, 0xa8703f, { y: 0.3, sx: 0.9, sy: 0.6, sz: 0.6 }, g);
    const lid = mk(G.rboxS, 0xc28a4e, { y: 0.66, sx: 0.94, sy: 0.2, sz: 0.64 }, g);
    mk(G.box, 0xf0c04a, { y: 0.5, z: 0.31, sx: 0.16, sy: 0.2, sz: 0.04 }, g);
    if (flag('chest_' + o.id)) lid.rotation.x = -0.9;
    E.addCollider(x, z, 0.6);
    return E.hot('truhe_' + o.id, g, {
      hy: 0.4, r: 0.7, sy: 1.3, fallbackDesc: [],
      act: async () => {
        if (flag('chest_' + o.id)) { await E.dialog(['Die Truhe ist leer. Der Herzbrief steckt längst in deinem Herzbuch.']); return; }
        const l = o.locked && o.locked(); if (l) { E.Sound.buzz(); await E.dialog([l]); return; }
        E.setFlag('chest_' + o.id); lid.rotation.x = -0.9; E.Sound.fanfare();
        if (o.heart) await E.addHeart(o.heart);
        if (o.item) E.addItem(o.item);
        if (o.onOpen) await o.onOpen();
      }
    });
  }

  /* ------------------------------------------------------------------
     Texturen (einmalig)
     ------------------------------------------------------------------ */
  let _wall = null, _floor = null, _note = null;
  function rng(seed) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function wallTex() {
    if (_wall) return _wall;
    _wall = E.canvasTex(512, 256, (g, w, h) => {
      const r = rng(2712);
      const bg = g.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, '#d9dfe6'); bg.addColorStop(.3, '#a9bccb'); bg.addColorStop(.62, '#6f93a8'); bg.addColorStop(1, '#8fb0bf');
      g.fillStyle = bg; g.fillRect(0, 0, w, h);
      const blob = (x, y, rad, col, a) => {
        const gr = g.createRadialGradient(x, y, 0, x, y, rad);
        gr.addColorStop(0, col); gr.addColorStop(.55, col); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = a; g.fillStyle = gr; g.save(); g.translate(x, y); g.rotate(r() * 1.2 - .6); g.scale(1.2 + r() * .8, 0.6 + r() * .5);
        g.beginPath(); g.arc(0, 0, rad, 0, 7); g.translate(-x, -y); g.fill(); g.restore();
      };
      // dunkle Wolkenbänder
      for (let i = 0; i < 46; i++) blob(r() * w, 70 + r() * 110, 26 + r() * 46, ['#2f4a63', '#3d6079', '#1f3550', '#4a7088', '#27425c'][i % 5], 0.16 + r() * 0.2);
      // helle Auswaschungen
      for (let i = 0; i < 22; i++) blob(r() * w, r() * h, 18 + r() * 40, ['#eef2f4', '#cfe0e6', '#e6eef0'][i % 3], 0.12 + r() * 0.2);
      // Laufspuren (Aquarell)
      g.globalAlpha = 0.12; g.fillStyle = '#2f4a63';
      for (let i = 0; i < 26; i++) { const x = r() * w, y = 110 + r() * 60; g.fillRect(x, y, 1.5 + r() * 3, 30 + r() * 80); }
      // Gold
      const gold = (x0, y0, len, th) => {
        g.globalAlpha = 0.95; g.fillStyle = '#d6a543'; g.beginPath(); g.moveTo(x0, y0);
        const n = 12; for (let i = 1; i <= n; i++) g.lineTo(x0 + len * i / n, y0 - th * (0.4 + r() * 0.9) * Math.sin(i / n * Math.PI) - r() * 2);
        for (let i = n; i >= 0; i--) g.lineTo(x0 + len * i / n, y0 + th * (0.3 + r() * 0.7) * Math.sin(i / n * Math.PI) + r() * 2);
        g.closePath(); g.fill();
        g.globalAlpha = 0.5; g.fillStyle = '#f3d68a'; g.fillRect(x0 + len * .2, y0 - 1, len * .35, 1.6);
      };
      gold(20, 112, 120, 7); gold(128, 120, 96, 5); gold(300, 168, 44, 6); gold(402, 96, 60, 4);
      g.globalAlpha = 1;
    });
    return _wall;
  }
  function floorTex() {
    if (_floor) return _floor;
    _floor = E.canvasTex(512, 512, (g, w, h) => {
      const r = rng(41);
      g.fillStyle = '#c98b54'; g.fillRect(0, 0, w, h);
      const pw = 64;
      for (let i = 0; i < w / pw; i++) {
        let y = -r() * 200;
        while (y < h) {
          const len = 150 + r() * 200;
          g.fillStyle = ['#cf9159', '#c4844c', '#d39a63', '#bf7f49', '#c98b54'][Math.floor(r() * 5)];
          g.fillRect(i * pw + 1, y + 1, pw - 2, len - 2);
          g.globalAlpha = 0.18; g.strokeStyle = '#8a5a2e'; g.lineWidth = 1;
          for (let k = 0; k < 4; k++) { const x = i * pw + 8 + r() * (pw - 16); g.beginPath(); g.moveTo(x, y + 4); g.bezierCurveTo(x + 4, y + len * .3, x - 4, y + len * .6, x + 2, y + len - 4); g.stroke(); }
          g.globalAlpha = 1; y += len;
        }
      }
      g.fillStyle = 'rgba(110,70,36,.55)';
      for (let i = 0; i <= w / pw; i++) g.fillRect(i * pw - 1, 0, 2, h);
    });
    _floor.wrapS = _floor.wrapT = THREE.RepeatWrapping; _floor.repeat.set(2.5, 2.3);
    return _floor;
  }
  const _up = new THREE.Vector3(0, 1, 0);
  function rod(parent, a, b, r, color) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va);
    const m = mk(G.cylLo, color, { sx: r, sy: d.length(), sz: r }, parent);
    m.position.copy(va).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(_up, d.clone().normalize()); return m;
  }
  function noteTex() {
    if (_note) return _note;
    _note = E.canvasTex(128, 160, (g, w, h) => {
      g.fillStyle = '#fffdf3'; g.fillRect(0, 0, w, h);
      g.strokeStyle = '#6b7fb0'; g.lineWidth = 3; g.lineCap = 'round';
      for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(14, 24 + i * 18); g.lineTo(w - 16 - (i % 3) * 14, 24 + i * 18); g.stroke(); }
      g.fillStyle = '#e0648f'; g.translate(w - 30, h - 26); g.scale(1.1, 1.1);
      g.beginPath(); g.moveTo(0, 10); g.bezierCurveTo(-16, 0, -12, -14, 0, -6); g.bezierCurveTo(12, -14, 16, 0, 0, 10); g.fill();
    });
    return _note;
  }

  /* ------------------------------------------------------------------
     Ort: Wohnzimmer
     ------------------------------------------------------------------ */
  const BALU_HOME = [-0.9, 0.7], BALU_SOFA = [2.7, -0.55], BELLA_KORB = [3.2, 1.9], BELLA_TUER = [-3.2, 4.1];
  const BLUE = 0x27458f, BLUE2 = 0x3257a8, BLUE3 = 0x1f3877;

  function buildWohnzimmer(R, opts = {}) {
    E.setSky('#f1cfc4', '#fff1df');
    E.hemi.color.set(0xffe8cc); E.hemi.groundColor.set(0xc79a70);
    E.makeIsland(R, 9.3, 0xf4f7fc, 0xb9967c, { rim: 0xffffff, rock: 0xb8aaa0 });
    E.addClouds(R, 0xffffff, 3, 17, 4);

    // --- Raum ---
    const fl = new THREE.Mesh(G.plane, new THREE.MeshLambertMaterial({ map: floorTex() }));
    fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.1, -0.1); fl.scale.set(11.6, 10.6, 1); fl.receiveShadow = true; R.add(fl);
    mk(G.rboxS, 0xa87446, { y: 0.03, z: -0.1, sx: 11.7, sy: 0.12, sz: 10.7, cast: false }, R);
    mk(G.rboxS, 0xf3ece2, { y: 1.85, z: -5.5, sx: 11.8, sy: 3.7, sz: 0.25 }, R);           // Rückwand
    mk(G.rboxS, 0xf1e8dc, { x: -5.9, y: 1.85, z: -0.1, sx: 0.25, sy: 3.7, sz: 10.8 }, R);   // linke Wand
    const wp = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: wallTex() }));
    wp.position.set(0, 2.0, -5.36); wp.scale.set(11.5, 3.0, 1); R.add(wp);
    mk(G.box, 0xffffff, { y: 0.3, z: -5.34, sx: 11.5, sy: 0.4, sz: 0.06, nocast: true }, R); // Fußleisten
    mk(G.box, 0xffffff, { x: -5.75, y: 0.3, z: -0.1, sx: 0.06, sy: 0.4, sz: 10.6, nocast: true }, R);
    mk(G.box, 0x3a302c, { y: 3.72, z: -5.4, sx: 12.0, sy: 0.24, sz: 0.5 }, R);               // Deckenbalken
    mk(G.box, 0x3a302c, { x: -5.8, y: 3.72, z: -0.1, sx: 0.5, sy: 0.24, sz: 11.0 }, R);
    E.gfx.setIndoor();
    const tapete = grp(R, 1.2, 2.3, -5.3);
    // Familienfotos: das große über dem Sofa, drei neben dem Fenster
    const fotoGross = E.wallPhoto(R, 'vier1.jpg', -1.6, 2.35, -5.3, 0, 1.36, 1.02, 0x3a302c);
    const fotoWand = grp(R, -5.74, 2.0, 1.22, Math.PI / 2);
    E.wallPhoto(fotoWand, 'vier2.jpg', 0, 0.48, 0, 0, 0.96, 0.72, 0xb5652f, 0.05);
    E.wallPhoto(fotoWand, 'vier3.jpg', -0.42, -0.42, 0, 0.0, 0.62, 0.35, 0x3a302c, 0.04);
    E.wallPhoto(fotoWand, 'imker.jpg', 0.42, -0.42, 0, 0.0, 0.62, 0.35, 0x3a302c, 0.04);


    // Lichterkette an der Rückwand und über dem Fenster
    const warm = [0xffd98a, 0xffe7b0, 0xffc46b, 0xfff0c8];
    E.lightString(R, [[-5.6, 3.5, -5.28], [-1.9, 3.5, -5.28], [1.9, 3.5, -5.28], [5.7, 3.5, -5.28]], 8, warm, 0.38);
    E.lightString(R, [[-5.7, 3.4, -4.9], [-5.7, 3.4, -1.3], [-5.7, 3.4, 2.2], [-5.7, 3.4, 5.0]], 6, warm, 0.3);

    // --- Fenster (links) mit Vorhängen ---
    const win = grp(R, -5.74, 2.0, -1.5, Math.PI / 2);
    mk(G.rboxS, 0xffffff, { sx: 2.0, sy: 1.7, sz: 0.12 }, win);
    mk(G.box, 0xdcecf8, { z: 0.05, sx: 1.75, sy: 1.45, sz: 0.04, mat: { emissive: 0xcfe6ff, ei: 0.55 } }, win);
    mk(G.box, 0xffffff, { z: 0.08, sx: 0.07, sy: 1.45, sz: 0.03 }, win);
    mk(G.box, 0xffffff, { z: 0.08, sx: 1.75, sy: 0.07, sz: 0.03 }, win);
    mk(G.rboxS, 0xffffff, { y: -0.92, z: 0.14, sx: 2.2, sy: 0.08, sz: 0.3 }, win);
    [-1, 1].forEach(s => mk(G.rboxS, 0xe9dcc6, { x: s * 1.25, y: -0.35, z: 0.14, sx: 0.5, sy: 2.6, sz: 0.14 }, win));
    mk(G.cylLo, 0x3a302c, { y: 1.02, z: 0.16, sx: 0.03, sy: 3.2, sz: 0.03, rz: Math.PI / 2 }, win);
    E.gfx.shaft(R, -5.6, 2.0, -1.5, Math.PI / 2, 1.75, 1.45, { color: 0xffe9c8, strength: 0.13, slope: 0.62, slant: -0.25 });
    // Schneeflocken vor dem Fenster (kleine Punkte auf der Scheibe)
    const flakes = [];
    for (let i = 0; i < 9; i++) flakes.push(mk(G.sphereLo, 0xffffff, { x: -0.8 + (i % 5) * 0.4, y: -0.6 + (i * 0.37 % 1.2), z: 0.075, s: 0.03, nocast: true, mat: { basic: true } }, win));
    E.onUpdate((dt) => flakes.forEach((f, i) => { f.position.y -= dt * (0.22 + (i % 3) * 0.07); if (f.position.y < -0.68) f.position.y = 0.68; }));

    // --- Sideboard unter dem Fenster ---
    const sb = grp(R, -5.15, 0, -1.5, Math.PI / 2);
    mk(G.rboxS, 0xb5652f, { y: 0.62, sx: 2.3, sy: 0.8, sz: 0.75 }, sb);
    [[-0.75, 0.82], [-0.75, 0.48], [0, 0.82]].forEach(([x, y]) => { mk(G.box, 0xc47a3f, { x, y, z: 0.38, sx: 0.68, sy: 0.28, sz: 0.03 }, sb); mk(G.box, 0xe8c27a, { x, y, z: 0.4, sx: 0.3, sy: 0.04, sz: 0.03 }, sb); });
    mk(G.box, 0x7a4320, { x: 0.55, y: 0.52, z: 0.38, sx: 1.0, sy: 0.34, sz: 0.03 }, sb);
    [-1, 1].forEach(s => mk(G.cylLo, 0x2d2a2e, { x: s * 1.0, y: 0.11, z: 0.2, sx: 0.03, sy: 0.22, sz: 0.03 }, sb));
    mk(G.cyl, 0xfff3e0, { x: 0.7, y: 1.14, sx: 0.16, sy: 0.24, sz: 0.16 }, sb);                 // Kerze im Glas
    mk(G.sphereLo, 0xffc46b, { x: 0.7, y: 1.32, s: 0.06, mat: { basic: true } }, sb);
    mk(G.rboxS, 0xe0648f, { x: -0.5, y: 1.07, sx: 0.5, sy: 0.1, sz: 0.36, ry: 0.2 }, sb);       // Buch
    mk(G.rboxS, 0x9fd3bd, { x: -0.46, y: 1.16, sx: 0.44, sy: 0.08, sz: 0.32, ry: -0.15 }, sb);
    E.addCollider(-5.15, -1.5, 0.75); E.addCollider(-5.15, -0.7, 0.6); E.addCollider(-5.15, -2.3, 0.6);

    // --- Haustür (links vorne) ---
    const door = grp(R, -5.74, 0, 3.0, Math.PI / 2);
    mk(G.rboxS, 0x4a4f5c, { y: 1.2, z: 0.02, sx: 1.45, sy: 2.5, sz: 0.16 }, door);
    mk(G.rboxS, 0x7a8fa8, { y: 1.15, z: 0.1, sx: 1.15, sy: 2.25, sz: 0.1 }, door);
    mk(G.box, 0xdcecf8, { y: 1.65, z: 0.16, sx: 0.6, sy: 0.75, sz: 0.03, mat: { emissive: 0xcfe6ff, ei: 0.5 } }, door);
    mk(G.sphereLo, 0xe8c27a, { x: 0.42, y: 1.1, z: 0.2, s: 0.07 }, door);
    mk(new THREE.TorusGeometry(0.24, 0.08, 8, 18), 0x4f9c6a, { y: 1.66, z: 0.2 }, door);
    mk(G.sphereLo, 0xe0483f, { y: 1.44, z: 0.26, s: 0.07 }, door);
    mk(G.rboxS, 0xc0504d, { y: 0.115, z: 0.75, sx: 1.2, sy: 0.03, sz: 0.75, cast: false }, door); // Fußmatte
    // Stiefel neben der Tür
    [[0.95, 0xf27da5, 0.2], [1.2, 0xa77fd6, 0.14], [1.4, 0x7ccdb0, 0.1]].forEach(([x, c, s]) => { mk(G.rboxS, c, { x, y: 0.1 + s, z: 0.32, sx: s, sy: s * 2, sz: s * 1.1 }, door); mk(G.rboxS, c, { x, y: 0.1 + s * 0.4, z: 0.32 + s * 0.6, sx: s, sy: s * 0.8, sz: s * 1.6 }, door); });

    // --- Weihnachtsbaum (hinten links) ---
    const tree = grp(R, -4.2, 0, -3.9);
    mk(G.cyl, 0x8a5a3a, { y: 0.28, sx: 0.5, sy: 0.36, sz: 0.5 }, tree);
    mk(G.cyl, 0x7a5236, { y: 0.6, sx: 0.12, sy: 0.6, sz: 0.12 }, tree);
    [[1.15, 1.25, 1.3], [1.85, 1.0, 1.15], [2.5, 0.75, 1.0], [3.05, 0.5, 0.85]].forEach(([y, r, h]) => mk(E.tierGeo(13), E.M(0x3f8f63, { vc: true }), { y, sx: r, sy: h, sz: r }, tree));
    const star = mk(G.oct, 0xffd166, { y: 3.62, s: 0.2, mat: { emissive: 0xffc24a, ei: 0.9 } }, tree);
    const bcol = [0xe0483f, 0xffd166, 0x5b8fd6, 0xffffff, 0xf28bb3];
    const balls = new THREE.InstancedMesh(G.sphereLo, new THREE.MeshBasicMaterial({ color: 0xffffff }), 26);
    {
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), c = new THREE.Color(), r = rng(7);
      for (let i = 0; i < 26; i++) {
        const low = i < 9;   // Lenes Ast: neun Kugeln dicht beieinander
        const y = low ? 0.9 + r() * 0.2 : 1.0 + r() * 2.1;
        const rad = (1.3 - (y - 0.55) * 0.36) * 0.86;
        const a = low ? 0.55 + r() * 0.5 : r() * Math.PI * 1.4 - 0.5;
        m.compose(new THREE.Vector3(Math.sin(a) * rad, y, Math.cos(a) * rad), q, new THREE.Vector3(0.085, 0.085, 0.085));
        balls.setMatrixAt(i, m); balls.setColorAt(i, c.set(bcol[i % bcol.length]));
      }
    }
    tree.add(balls);
    // Geschenke
    [[1.2, 0.6, 0xf27da5, 0.5], [0.7, 1.25, 0x5b8fd6, 0.38], [1.55, 1.2, 0xffd166, 0.3]].forEach(([x, z, c, s]) => {
      const p = grp(tree, x, 0.1, z, x); mk(G.rboxS, c, { y: s / 2, sx: s, sy: s, sz: s }, p);
      mk(G.box, 0xffffff, { y: s / 2, sx: s * 0.18, sy: s * 1.02, sz: s * 1.02 }, p); mk(G.box, 0xffffff, { y: s / 2, sx: s * 1.02, sy: s * 1.02, sz: s * 0.18 }, p);
    });
    E.addCollider(-4.2, -3.9, 1.25); E.addCollider(-3.1, -3.2, 0.5);
    E.onUpdate((dt, t) => { star.rotation.y = t * 1.2; star.scale.setScalar(0.2 + Math.sin(t * 3) * 0.02); });

    // --- Spielzeugkiste (hinten, zwischen Baum und Lampe) ---
    const box = grp(R, -2.25, 0, -4.75, 0.08);
    mk(G.rboxS, 0xf6d7e2, { y: 0.4, sx: 1.1, sy: 0.6, sz: 0.7, mat: { opacity: 0.9 } }, box);
    mk(G.rboxS, 0xe86a9a, { y: 0.78, z: -0.08, sx: 1.16, sy: 0.08, sz: 0.74, rx: -0.25 }, box);
    mk(G.sphere, 0xffffff, { x: -0.2, y: 0.82, z: 0.05, sx: 0.2, sy: 0.16, sz: 0.3 }, box);     // Einhorn ohne Horn
    mk(G.sphere, 0xffffff, { x: -0.2, y: 0.98, z: 0.3, s: 0.12 }, box);
    mk(G.sphereLo, 0xb9a3f0, { x: -0.2, y: 1.04, z: 0.2, sx: 0.05, sy: 0.12, sz: 0.1 }, box);
    mk(G.rboxS, 0x5b8fd6, { x: 0.25, y: 0.78, z: 0.12, sx: 0.22, sy: 0.16, sz: 0.22, ry: 0.5 }, box);
    mk(G.rboxS, 0xffd166, { x: 0.3, y: 0.94, z: 0.1, sx: 0.18, sy: 0.14, sz: 0.18, ry: 0.2 }, box);
    E.addCollider(-2.25, -4.75, 0.7);

    // --- Stehlampe: Studio-Scheinwerfer auf Stativ ---
    const lamp = grp(R, -0.95, 0, -4.75);
    [0.4, 2.5, 4.6].forEach(a => rod(lamp, [0, 1.5, 0], [Math.sin(a) * 0.5, 0.1, Math.cos(a) * 0.5], 0.035, 0xb07a4f));
    mk(G.cylLo, 0x2d2a2e, { y: 1.5, sx: 0.07, sy: 0.14, sz: 0.07 }, lamp);
    const head = grp(lamp, 0, 1.82, 0, 0.5); head.rotation.x = 0.25;
    mk(G.cyl, 0x2d2a2e, { sx: 0.3, sy: 0.42, sz: 0.3, rx: Math.PI / 2 }, head);
    mk(G.cyl, 0xfff0c8, { z: 0.22, sx: 0.26, sy: 0.02, sz: 0.26, rx: Math.PI / 2, mat: { emissive: 0xffdf9a, ei: 0.9 } }, head);
    E.addCollider(-0.95, -4.75, 0.45);

    // --- Blaues Ecksofa ---
    const sofa = grp(R, 0, 0, 0);
    const foot = (x, z) => mk(G.cylLo, 0x2d2a2e, { x, y: 0.17, z, sx: 0.05, sy: 0.14, sz: 0.05 }, sofa);
    // langer Teil an der Rückwand (x 0.1 .. 5.0)
    mk(G.rbox, BLUE3, { x: 2.55, y: 0.42, z: -4.35, sx: 5.0, sy: 0.4, sz: 1.5 }, sofa);
    [0.95, 2.55, 4.15].forEach(x => mk(G.rbox, BLUE, { x, y: 0.7, z: -4.2, sx: 1.56, sy: 0.3, sz: 1.3 }, sofa));
    [0.95, 2.55].forEach(x => mk(G.rbox, BLUE2, { x, y: 1.2, z: -4.92, sx: 1.5, sy: 0.85, sz: 0.42, rx: -0.12 }, sofa));
    mk(G.rbox, BLUE2, { x: 4.2, y: 1.2, z: -4.92, sx: 1.4, sy: 0.85, sz: 0.42, rx: -0.12 }, sofa);
    // kurzer Teil nach vorn (rechts)
    mk(G.rbox, BLUE3, { x: 4.3, y: 0.42, z: -2.5, sx: 1.5, sy: 0.4, sz: 2.4 }, sofa);
    mk(G.rbox, BLUE, { x: 4.25, y: 0.7, z: -2.45, sx: 1.4, sy: 0.3, sz: 2.3 }, sofa);
    [-3.6, -2.35].forEach(z => mk(G.rbox, BLUE2, { x: 4.98, y: 1.15, z, sx: 0.4, sy: 0.8, sz: 1.15, rz: -0.1 }, sofa));
    mk(G.rbox, BLUE3, { x: 4.35, y: 0.8, z: -1.25, sx: 1.5, sy: 0.75, sz: 0.3 }, sofa);          // Armlehne vorn
    mk(G.rbox, BLUE3, { x: 0.02, y: 0.8, z: -4.35, sx: 0.3, sy: 0.75, sz: 1.5 }, sofa);          // Armlehne links
    [[0.2, -3.75], [4.9, -1.3], [3.75, -1.3], [0.2, -4.95]].forEach(([x, z]) => foot(x, z));
    mk(G.rbox, 0xe0a83a, { x: 4.55, y: 1.02, z: -1.75, sx: 0.6, sy: 0.55, sz: 0.22, rx: -0.3, ry: 0.3 }, sofa);  // senfgelbes Kissen
    mk(G.rbox, 0x9fcfc8, { x: 3.75, y: 0.88, z: -2.6, sx: 0.9, sy: 0.1, sz: 1.3, ry: 0.25 }, sofa);              // Decke
    mk(G.rbox, 0x9fcfc8, { x: 3.42, y: 0.6, z: -2.3, sx: 0.12, sy: 0.6, sz: 1.0, ry: 0.25, rz: 0.12 }, sofa);
    mk(G.rbox, 0xf0d9c4, { x: 1.2, y: 0.95, z: -4.2, sx: 0.6, sy: 0.3, sz: 0.5, ry: 0.5 }, sofa);                // Kuscheldecke
    [[0.6, -4.3, 0.85], [1.7, -4.3, 0.85], [2.8, -4.3, 0.85], [3.9, -4.3, 0.85], [4.4, -3.3, 0.85], [4.4, -2.4, 0.85], [4.4, -1.6, 0.8]].forEach(c => E.addCollider(...c));
    const sofaSpot = grp(R, 2.3, 0.9, -4.1);

    // --- Couchtisch ---
    const table = grp(R, 1.55, 0, -2.2, 0.04);
    mk(G.rboxS, 0xb5652f, { y: 0.56, sx: 2.0, sy: 0.14, sz: 1.1 }, table);
    mk(G.rboxS, 0xa1562a, { y: 0.4, sx: 1.7, sy: 0.16, sz: 0.85 }, table);
    [[-0.8, -0.4], [0.8, -0.4], [-0.8, 0.4], [0.8, 0.4]].forEach(([x, z]) => mk(G.rbox, 0x9b5226, { x, y: 0.22, z, sx: 0.22, sy: 0.4, sz: 0.2 }, table));
    const note = grp(table, -0.35, 0.64, 0.12, 0.3);
    const np = new THREE.Mesh(G.plane, new THREE.MeshBasicMaterial({ map: noteTex() })); np.rotation.x = -Math.PI / 2; np.scale.set(0.42, 0.52, 1); note.add(np);
    mk(G.cyl, 0xdff1f7, { x: 0.45, y: 0.82, z: -0.2, sx: 0.09, sy: 0.38, sz: 0.09, mat: { opacity: 0.55 } }, table);   // Karaffe
    mk(G.cyl, 0xf28bb3, { x: 0.55, y: 0.645, z: 0.28, sx: 0.1, sy: 0.02, sz: 0.1 }, table);                              // Spielzeugspiegel
    mk(G.box, 0xf28bb3, { x: 0.7, y: 0.645, z: 0.36, sx: 0.14, sy: 0.02, sz: 0.04, ry: -0.5 }, table);
    mk(G.cyl, 0xffffff, { x: -0.75, y: 0.7, z: -0.25, sx: 0.09, sy: 0.14, sz: 0.09 }, table);                            // Kaffeetasse
    mk(G.cyl, 0x6b4a36, { x: -0.75, y: 0.765, z: -0.25, sx: 0.075, sy: 0.01, sz: 0.075 }, table);
    E.addCollider(1.05, -2.2, 0.62); E.addCollider(2.05, -2.2, 0.62);

    // --- Hundekörbchen mit blauer Decke (vorne rechts) + rosa Flauschkörbchen ---
    const korb = grp(R, BELLA_KORB[0], 0, BELLA_KORB[1], -0.3);
    mk(G.rbox, 0x6f7480, { y: 0.24, sx: 1.9, sy: 0.3, sz: 1.5 }, korb);
    mk(G.rbox, 0x7c828f, { y: 0.46, z: -0.68, sx: 1.9, sy: 0.5, sz: 0.24 }, korb);
    [-1, 1].forEach(s => mk(G.rbox, 0x7c828f, { x: s * 0.88, y: 0.42, z: -0.1, sx: 0.24, sy: 0.42, sz: 1.3 }, korb));
    mk(G.rbox, 0x7fb6c2, { x: -0.1, y: 0.44, z: 0.05, sx: 1.25, sy: 0.14, sz: 0.95, ry: 0.3 }, korb);
    const beule = mk(G.sphere, 0x8cc3cd, { x: 0.15, y: 0.52, z: 0.0, sx: 0.36, sy: 0.2, sz: 0.3 }, korb);
    mk(G.rbox, 0x7fb6c2, { x: 0.55, y: 0.3, z: 0.72, sx: 0.5, sy: 0.3, sz: 0.12, ry: 0.2, rx: 0.2 }, korb);
    E.addCollider(BELLA_KORB[0], BELLA_KORB[1], 0.95);
    const fluff = grp(R, 4.9, 0, 4.1);
    mk(new THREE.TorusGeometry(0.5, 0.24, 10, 20), 0xf7b8d2, { y: 0.3, rx: Math.PI / 2 }, fluff);
    mk(G.cyl, 0xd8c7f0, { y: 0.2, sx: 0.5, sy: 0.16, sz: 0.5 }, fluff);
    E.addCollider(4.9, 4.1, 0.7);

    // --- Hausschuh ---
    const shoe = grp(R, 0.7, 0.1, 3.2, 0.9);
    mk(G.rbox, 0xb9a3f0, { y: 0.07, sx: 0.26, sy: 0.12, sz: 0.52 }, shoe);
    mk(G.rbox, 0xd8c7f0, { y: 0.15, z: 0.12, sx: 0.28, sy: 0.16, sz: 0.3 }, shoe);

    // --- Licht ---
    const addLight = (x, y, z, col, i) => {
      if (E.lantern) { try { return E.lantern(R, x, y, z, col, i); } catch (e) {} }
      const l = new THREE.PointLight(col, i * 6, 9, 1.6); l.position.set(x, y, z); R.add(l); return l;
    };
    addLight(-3.3, 2.2, -3.0, 0xffc978, 1.0);
    addLight(-0.6, 2.0, -4.0, 0xffe2a8, 0.8);
    // Staub im Morgenlicht
    E.particles(R, 26, 5, { h: 3.2, size: 0.07, tex: E.dotTex, colors: [0xfff2c9, 0xffe0a0], speed: 0.05, drift: 0.12 });

    // --- Hunde ---
    const balu = dog('balu'), bella = dog('bella');
    const baluUp = flag('balu_auf'), bellaOut = flag('bella_ball');
    putDog(balu, R, ...(baluUp ? BALU_SOFA : BALU_HOME), baluUp ? -0.5 : 0.5);
    putDog(bella, R, ...(bellaOut ? BELLA_TUER : BELLA_KORB), bellaOut ? 1.2 : -0.5);
    if (baluUp) dsit(balu, true); else dlie(balu, true);
    if (!bellaOut) { dlie(bella, true); bella.group.position.y = 0.3; } else dsit(bella, true);
    let wagT = 2;
    E.onUpdate((dt) => { wagT -= dt; if (wagT < 0) { wagT = 3 + Math.random() * 3; dwag(Math.random() < 0.5 ? balu : bella); } });
    // rotes Band unter Balu und der Schlüssel
    const band = mk(G.rboxS, 0xe0483f, { x: BALU_HOME[0] + 0.75, y: 0.13, z: BALU_HOME[1] + 0.55, sx: 0.42, sy: 0.03, sz: 0.09, ry: 0.6, cast: false }, R);
    band.visible = !baluUp;
    const key = grp(R, BALU_HOME[0], 0.16, BALU_HOME[1], 0.6);
    const gold = { emissive: 0xb8860b, ei: 0.35 };
    mk(new THREE.TorusGeometry(0.11, 0.04, 6, 14), 0xf0c04a, { x: -0.16, rx: Math.PI / 2, mat: gold }, key);
    mk(G.box, 0xf0c04a, { x: 0.1, sx: 0.34, sy: 0.05, sz: 0.06, mat: gold }, key);
    mk(G.box, 0xf0c04a, { x: 0.22, z: 0.07, sx: 0.06, sy: 0.05, sz: 0.1, mat: gold }, key);
    mk(G.rboxS, 0xe0483f, { x: -0.36, z: 0.08, sx: 0.3, sy: 0.02, sz: 0.07, ry: 0.5 }, key);
    key.visible = baluUp && !flag('schluessel_genommen');
    // Quietschball bei Bella an der Tür
    const ball = mk(G.sphere, 0xffd34d, { x: BELLA_TUER[0] + 0.55, y: 0.24, z: BELLA_TUER[1] + 0.35, s: 0.14 }, R);
    ball.visible = bellaOut;
    beule.visible = !flag('leckerli_genommen');

    /* ---------- Hotspots ---------- */
    E.hot('wz_zettel', note, {
      hy: 0.05, r: 0.55, sy: 0.75, reach: 2.2,
      act: async () => { await E.playScene('wz_zettel'); E.setFlag('zettel_gelesen'); }
    });

    let hKey = null, hKorb = null;
    E.hot('wz_balu', balu.group, {
      hy: 0.6, r: 0.9, sy: 1.7, reach: 2.1,
      act: async () => {
        dwag(balu);
        if (!flag('balu_auf')) { await E.playScene('wz_balu_liegt'); E.setFlag('weiss_balu'); }
        else { dbark(balu); await E.playScene('wz_balu_sofa'); }
      },
      use: {
        leckerlituete: async () => {
          if (flag('balu_auf')) { await E.dialog(['Balu nimmt auch ein zweites. Und ein drittes. Aber aufstehen muss er dafür ja jetzt nicht mehr.']); return; }
          dbark(balu); E.Sound.success();
          await E.playScene('wz_balu_leckerli');
          E.setFlag('balu_auf'); band.visible = false; key.visible = true;
          dlie(balu, false);
          await dmove(balu, BALU_SOFA[0], BALU_SOFA[1], 2.6);
          balu.group.rotation.y = -0.5; dsit(balu, true); dwag(balu);
          E.enableInteract(hKey.it);
          leckerliCheck();
        },
        quietschball: async () => { await E.playScene('wz_balu_ball'); }
      },
      useAny: async () => { await E.playScene('wz_balu_nix'); }
    });

    hKey = E.hot('wz_schluessel', key, {
      hy: 0.1, r: 0.6, sy: 0.7, reach: 1.8,
      act: async () => {
        if (flag('schluessel_genommen')) return;
        E.setFlag('schluessel_genommen'); key.visible = false; E.addItem('truhenschluessel'); E.disableInteract(hKey.it);
      }
    });
    if (!key.visible) E.disableInteract(hKey.it);

    const squeak = () => { E.Sound.tone(1400, .08, 'square', .07); E.Sound.tone(1100, .1, 'square', .07, .1); };
    E.hot('wz_bella', bella.group, {
      hy: 0.6, r: 0.9, sy: 1.7, reach: 2.2,
      act: async () => {
        dwag(bella);
        if (!flag('bella_ball')) { await E.playScene('wz_bella_bewacht'); E.setFlag('weiss_bella'); }
        else { squeak(); await E.playScene('wz_bella_gluecklich'); }
      },
      use: {
        quietschball: async () => {
          E.removeItem('quietschball'); E.setFlag('bella_ball'); dbark(bella); squeak();
          await E.playScene('wz_bella_ball');
          dlie(bella, false); bella.group.position.y = 0;
          await dmove(bella, BELLA_TUER[0], BELLA_TUER[1], 4.2);
          bella.group.rotation.y = 1.2; dsit(bella, true); dwag(bella); ball.visible = true;
          E.enableInteract(hKorb.it);
        },
        leckerlituete: async () => { dwag(bella); await E.playScene('wz_bella_leckerli'); }
      },
      useAny: async () => { await E.playScene('wz_bella_nix'); }
    });

    hKorb = E.hot('wz_koerbchen', korb, {
      hy: 0.5, r: 0.9, sy: 1.5, reach: 2.2,
      act: async () => {
        if (!flag('leckerli_genommen')) {
          await E.playScene('wz_koerbchen_fund');
          E.setFlag('leckerli_genommen'); beule.visible = false; E.addItem('leckerlituete');
        } else await E.playScene('wz_koerbchen_leer');
      }
    });
    if (!bellaOut) E.disableInteract(hKorb.it);

    E.hot('wz_sofa', sofaSpot, {
      hy: 0, r: 1.3, sy: 1.2, reach: 2.6,
      act: async () => {
        if (!flag('ball_gefunden')) { await E.playScene('wz_sofa_fund'); E.setFlag('ball_gefunden'); squeak(); E.addItem('quietschball'); }
        else await E.playScene('wz_sofa_leer');
      }
    });

    // Truhe mit Herzbrief neben dem Baum
    const hChest = chest(R, -2.75, -3.15, {
      id: 'zuhause', ry: 0.25, heart: 'h_zuhause',
      locked: () => has('truhenschluessel') ? null : E.T('scenes.wz_truhe_zu', 'Abgeschlossen. Der Schlüssel fehlt.'),
      onOpen: async () => {
        if (has('truhenschluessel')) E.removeItem('truhenschluessel');
        if (!flag('foto_hunde2')) {
          E.setFlag('foto_hunde2'); E.addPhoto('hunde2');
          await E.playScene('wz_truhe_auf');
          await E.showPolaroid('hunde2.jpg', E.T('photoCaptions.hunde2', ''), 'Neues Foto im Album');
        }
        await E.playScene('wz_fertig');
      }
    });
    if (hChest) hChest.use = Object.assign({}, hChest.use, { truhenschluessel: async () => { if (hChest.act) await hChest.act(); } });

    // Deko
    E.hot('wz_tapete', tapete, { hy: 0, r: 1.3, sy: 0.9, reach: 3.4, minor: true });
    E.hot('wz_baum', tree, { hy: 2.0, r: 1.3, sy: 4.0, reach: 2.8, minor: true });
    const FOTOS = [['vier1', 'Wir vier unterwegs'], ['vier2', 'Picknick im Bett'], ['vier3', 'Alle auf einem Sofa'], ['imker', 'Bienen und ihr Imker']];
    E.hot('wz_foto_gross', fotoGross, { hy: 0, r: 0.8, sy: 1.2, reach: 3.4, minor: true, act: () => E.viewPhotos(FOTOS) });
    E.hot('wz_fotowand', fotoWand, { hy: 0, r: 0.8, sy: 1.4, reach: 3.0, minor: true, act: () => E.viewPhotos([FOTOS[1], FOTOS[2], FOTOS[3], FOTOS[0]]) });
    E.hot('wz_lampe', lamp, { hy: 1.6, r: 0.6, sy: 2.5, reach: 2.6, minor: true });
    E.hot('wz_fenster', win, { hy: 0, r: 0.9, sy: 1.1, reach: 2.6, minor: true });
    E.hot('wz_spielkiste', box, { hy: 0.6, r: 0.7, sy: 1.5, reach: 2.4, minor: true });
    E.hot('wz_hausschuh', shoe, { hy: 0.1, r: 0.5, sy: 0.7, reach: 1.6, minor: true });
    E.hot('wz_tuer_hof', door, {
      hy: 1.2, r: 1.1, sy: 2.9, reach: 2.2,
      act: async () => { E.Sound.whoosh(); await E.goPlace('hof', { from: 'wohnzimmer' }); }
    });

    const fromHof = opts.from === 'hof';
    return {
      start: fromHof ? [-4.3, 3.0] : [0.6, 1.9],
      bounds: { rect: [-5.1, 5.3, -3.2, 4.7] }, camDist: 16, camCenter: [0, -0.6],
      bannerSmall: 'Heiligabend, früh am Morgen',
      onEnter: async () => {
        if (!E.state.seen.tapHint) { E.state.seen.tapHint = true; E.saveState(); await E.dialog(['Tippe auf den Boden, dann läuft Julia dorthin. Du kannst auch den Finger ziehen.', 'Was glitzert, kannst du antippen.', 'Kommst du mal nicht weiter, tippe oben auf das Fragezeichen.']); }
      }
    };
  }

  E.registerPlace('wohnzimmer', { name: 'Zuhause, das Wohnzimmer', build: buildWohnzimmer, open: () => true });
  E.EXT.startPlace = 'wohnzimmer';

  /* ------------------------------------------------------------------
     Hof erweitern: Haustür, Scheunentor, Gartentor, vergrabene Truhe
     ------------------------------------------------------------------ */
  const HAUFEN = [0.35, -4.95];
  E.extendPlace('hof', (R, cfg, opts = {}) => {
    const HRY = 0.55, hc = Math.cos(HRY), hs = Math.sin(HRY);
    const houseW = (lx, lz) => [-5.0 + lx * hc + lz * hs, -4.3 - lx * hs + lz * hc];

    // --- Eingang: Kranz, Fußmatte und Laterne am großen Hoftor ---
    const [dx, dz] = houseW(3.27, 1.42);
    const hd = grp(R, dx, 0, dz, HRY);
    mk(new THREE.TorusGeometry(0.2, 0.07, 8, 16), 0x4f9c6a, { y: 1.2, z: 0.04 }, hd);
    mk(G.sphereLo, 0xe0483f, { y: 1.02, z: 0.1, s: 0.07 }, hd);
    mk(G.sphereLo, 0xe8c27a, { x: 0.28, y: 0.8, z: 0.04, s: 0.05 }, hd);
    mk(G.rboxS, 0xc0504d, { y: 0.03, z: 0.45, sx: 0.9, sy: 0.05, sz: 0.55, cast: false }, hd);
    mk(G.rboxS, 0x4a4f5c, { x: 0.62, y: 1.75, z: 0.06, sx: 0.14, sy: 0.22, sz: 0.14 }, hd);
    mk(G.sphereLo, 0xffe2a8, { x: 0.62, y: 1.72, z: 0.1, s: 0.06, mat: { basic: true } }, hd);
    E.hot('haustuer', hd, {
      hy: 0.9, r: 0.75, sy: 2.1, reach: 2.9,
      act: async () => { E.Sound.whoosh(); await E.goPlace('wohnzimmer', { from: 'hof' }); }
    });
    // Küchen-Hotspot (Streichhölzer) ans Fenster rücken, damit Tür und Fenster getrennt antippbar sind
    const hk = E.game.hot.kueche;
    if (hk && hk.it) {
      const [wx, wz] = houseW(1.12, 1.62);
      const wg = grp(R, wx, 1.25, wz);
      hk.it.obj = wg; hk.it.baseScale = wg.scale.clone(); hk.it.hy = 0; hk.it.sy = 0.85; hk.it.r = 0.75; hk.it.reach = 3.2;
    }

    // --- Scheunentor ---
    const hsch = E.game.hot.scheune;
    if (hsch) hsch.act = async () => {
      if (E.BUILD.scheune) { E.Sound.whoosh(); await E.goPlace('scheune', { from: 'hof' }); }
      else E.toast(E.L('scenes.hof_scheune_zu')[0] || 'Das Scheunentor klemmt.', 3200);
    };

    // --- Gartentor zu den Nachbarn (linker Inselrand) ---
    const GX = -8.25, GZ = 1.2, gry = 0.85;
    const gate = grp(R, GX, 0, GZ, gry);
    [-1, 1].forEach(s => mk(G.rboxS, 0xa77b5a, { x: s * 0.8, y: 1.05, sx: 0.2, sy: 2.1, sz: 0.2 }, gate));
    mk(G.rboxS, 0xa77b5a, { y: 2.12, sx: 2.1, sy: 0.18, sz: 0.24 }, gate);
    mk(G.rboxS, 0xffffff, { y: 2.25, sx: 2.16, sy: 0.12, sz: 0.3, nocast: true }, gate);
    const leaf = grp(gate, -0.7, 0, 0.04); leaf.rotation.y = 0.3;
    for (let i = 0; i < 5; i++) { const a = Math.sin((i + 0.5) / 5 * Math.PI); mk(G.rboxS, 0xfff3e0, { x: 0.16 + i * 0.27, y: 0.55 + a * 0.12, sx: 0.16, sy: 0.9 + a * 0.24, sz: 0.06 }, leaf); }
    [0.35, 0.8].forEach(y => mk(G.box, 0xe6d6bd, { x: 0.7, y, z: -0.04, sx: 1.3, sy: 0.07, sz: 0.04 }, leaf));
    const sg = new THREE.Mesh(G.plane, E.textSign('Nr. 6', { w: 256, h: 128, size: 70, color: '#7a5236', border: '#c49a72', bg: '#fff3e0' }));
    sg.position.set(0, 1.68, 0.14); sg.scale.set(1.1, 0.55, 1); gate.add(sg);
    [-0.35, 0.35].forEach(x => mk(G.box, 0x5b4a44, { x, y: 1.98, z: 0.13, sx: 0.03, sy: 0.14, sz: 0.03 }, gate));
    // Zaunstücke am Inselrand, Trampelpfad
    E.fence(R, -8.78, 1.85, -8.3, 3.2); E.fence(R, -7.72, 0.6, -8.55, -0.5);
    for (let i = 0; i < 5; i++) mk(G.cylLo, 0xdfe6f0, { x: GX + 1.0 + i * 0.8, y: 0.012, z: GZ + 0.9 + i * 0.5 + (i % 2) * 0.2, sx: 0.3, sy: 0.02, sz: 0.22, ry: 0.4, cast: false, recv: true }, R);
    E.hot('gartentor', gate, {
      hy: 0.9, r: 1.0, sy: 2.7, reach: 2.4,
      act: async () => {
        if (E.BUILD.nachbarn) {
          E.Sound.flip(); await E.tween(0.35, k => { leaf.rotation.y = 0.3 + k * 0.9; });
          await E.goPlace('nachbarn', { from: 'hof' });
        } else E.toast(E.L('scenes.hof_tor_zu')[0] || 'Das Gartentor klemmt.', 3200);
      }
    });

    // --- Schneehaufen und vergrabene Truhe (hinter dem Vogelhaus) ---
    const [MX, MZ] = HAUFEN;
    const mound = grp(R, MX, 0, MZ);
    mk(G.sphere, 0xffffff, { y: 0.05, sx: 0.95, sy: 0.6, sz: 0.85 }, mound);
    mk(G.sphere, 0xf4f7fc, { x: 0.45, y: 0.02, z: 0.3, sx: 0.5, sy: 0.32, sz: 0.5 }, mound);
    mk(G.sphere, 0xf4f7fc, { x: -0.5, y: 0.02, z: 0.2, sx: 0.45, sy: 0.28, sz: 0.4 }, mound);
    mk(G.rboxS, 0xc28a4e, { x: 0.2, y: 0.52, z: 0.35, sx: 0.22, sy: 0.16, sz: 0.2, ry: 0.5, rz: 0.3 }, mound); // eine Ecke guckt raus
    const rest = grp(R, MX, 0, MZ);   // Schneereste nach dem Buddeln
    [[-0.95, 0.1], [0.95, 0.2], [-0.6, -0.7], [0.7, -0.6], [0.1, 0.95], [-0.8, 0.8]].forEach(([x, z], i) => mk(G.sphere, 0xffffff, { x, y: 0.02, z, sx: 0.36 + (i % 2) * 0.1, sy: 0.2, sz: 0.3 }, rest));
    const dug = flag('hof_truhe_frei');
    mound.visible = !dug; rest.visible = dug;
    E.addCollider(MX, MZ, 0.75);

    const bella = flag('bella_ball') ? dog('bella') : null;
    const BSPOT = [MX - 1.0, MZ + 0.95];
    const startFollow = () => { if (!bella) return; dsit(bella, false); try { bella.follow && bella.follow(E.julia.group, 1.7); } catch (e) {} };
    let hMound = null;

    const hofChest = () => chest(R, MX, MZ, {
      id: 'hof', ry: 0.2, heart: 'h_hof',
      onOpen: async () => {
        if (!flag('foto_hunde1')) {
          E.setFlag('foto_hunde1'); E.addPhoto('hunde1');
          await E.playScene('hof_truhe_auf');
          await E.showPolaroid('hunde1.jpg', E.T('photoCaptions.hunde1', ''), 'Neues Foto im Album');
        }
      }
    });

    async function dig() {
      if (flag('hof_truhe_frei') || !bella) return;
      try { bella.follow && bella.follow(null); } catch (e) {}
      dbark(bella); E.Sound.success();
      await dmove(bella, MX - 0.85, MZ + 0.65, 4.5);
      dface(bella, MX, MZ);
      // Schnee fliegt
      const bits = [];
      for (let i = 0; i < 14; i++) bits.push({ m: mk(G.sphereLo, 0xffffff, { x: MX, y: 0.3, z: MZ, s: 0.09 + Math.random() * 0.08, nocast: true }, R), a: Math.random() * 6.3, d: 0.8 + Math.random() * 1.6, h: 1 + Math.random() * 1.3, o: Math.random() * 0.5 });
      [0, .15, .3, .45, .6, .75, .9, 1.05].forEach(d => E.Sound.tone(240 + Math.random() * 80, .07, 'triangle', .08, d));
      const ry0 = bella.group.rotation.y;
      await E.tween(1.5, k => {
        mound.scale.set(1 + k * 0.15, Math.max(0.05, 1 - k * 0.95), 1 + k * 0.15);
        bella.group.rotation.y = ry0 + Math.sin(k * 40) * 0.12;
        bits.forEach(b => { const q = Math.min(1, Math.max(0, (k - b.o) * 2)); b.m.position.set(MX + Math.sin(b.a) * b.d * q, 0.3 + Math.sin(q * Math.PI) * b.h, MZ + Math.cos(b.a) * b.d * q); b.m.visible = q > 0 && q < 1; });
      });
      bits.forEach(b => R.remove(b.m));
      mound.visible = false; rest.visible = true;
      E.setFlag('hof_truhe_frei');
      if (hMound) E.disableInteract(hMound.it);
      hofChest(); E.burst('stars', 30);
      dwag(bella);
      await E.playScene('hof_bella_buddelt');
      leckerliCheck();
      await dmove(bella, BSPOT[0], BSPOT[1], 3);
      startFollow();
    }

    hMound = E.hot('schneehaufen', mound, {
      hy: 0.4, r: 0.9, sy: 1.4, reach: 2.3,
      act: async () => {
        if (flag('hof_truhe_frei')) return;
        E.setFlag('weiss_haufen');
        await E.playScene('hof_haufen');
        await E.playScene(bella ? 'hof_haufen_bella' : 'hof_haufen_ohne');
      },
      use: { leckerlituete: async () => dig() }
    });
    if (dug) { E.disableInteract(hMound.it); hofChest(); }

    if (bella) {
      const fromHouse = opts.from === 'wohnzimmer';
      if (!dug) { putDog(bella, R, BSPOT[0], BSPOT[1], 0); dface(bella, MX, MZ); dsit(bella, true); }
      else { const [sx, sz] = houseW(2.4, 3.2); putDog(bella, R, sx, sz, 0.5); startFollow(); }
      let bt = 2.5;
      E.onUpdate((dt) => { bt -= dt; if (bt < 0) { bt = 3.5 + Math.random() * 3; dwag(bella); if (!flag('hof_truhe_frei') && Math.random() < 0.4) dbark(bella); } });
      E.hot('bella_hof', bella.group, {
        hy: 0.6, r: 0.9, sy: 1.7, reach: 2.2,
        act: async () => { dwag(bella); await E.playScene(flag('hof_truhe_frei') ? 'hof_bella_schnee' : 'hof_bella_spur'); if (!flag('hof_truhe_frei')) E.setFlag('weiss_haufen'); },
        use: { leckerlituete: async () => { if (flag('hof_truhe_frei')) await E.playScene('wz_bella_leckerli'); else await dig(); } },
        useAny: async () => { await E.playScene('hof_bella_nix'); }
      });
      if (!flag('bella_draussen')) {
        const prev = cfg.onEnter;
        cfg.onEnter = async () => { if (prev) await prev(); if (!flag('bella_draussen')) { E.setFlag('bella_draussen'); if (fromHouse) await E.playScene('hof_bella_raus'); } };
      }
    }

    // --- Startposition je nach Herkunft ---
    if (opts.from === 'wohnzimmer') cfg.start = houseW(3.2, 2.9);
    else if (opts.from === 'scheune') cfg.start = [0.45, -3.0];
    else if (opts.from === 'nachbarn') cfg.start = [GX + 1.2, GZ + 1.0];
  });

  /* ------------------------------------------------------------------
     Hinweise
     ------------------------------------------------------------------ */
  E.EXT.hint.push(() => {
    const p = E.state.place;
    if (p === 'wohnzimmer') {
      if (gotHeart('h_zuhause') || flag('chest_zuhause')) return 'wz_raus';
      if (has('truhenschluessel')) return 'wz_truhe';
      if (flag('balu_auf')) return 'wz_schluessel';
      if (has('leckerlituete')) return 'wz_balu';
      if (flag('bella_ball')) return 'wz_leckerli';
      if (has('quietschball')) return 'wz_bella';
      return 'wz_ball';
    }
    if (p === 'hof' && !gotHeart('h_hof')) {
      const key = flag('hof_truhe_frei') ? 'hof_truhe_offen' : flag('bella_ball') ? 'hof_truhe' : 'hof_truhe0';
      // Die Hauptkette auf dem Hof hat Vorrang; der Truhen-Hinweis kommt danach oder kurz, wenn man gerade am Haufen war
      if (flag('auto_frei')) return key;
      if ((flag('weiss_haufen') || flag('hof_truhe_frei')) && (E.state.hintLvl[key] || 0) < 2) return key;
    }
    return null;
  });

  /* ------------------------------------------------------------------
     Debug-Einstiege:  #wz  #wz-mitte  #wz-ende  #hof-bella  #hof-truhe
     ------------------------------------------------------------------ */
  const F = (...fs) => fs.forEach(f => { E.state.flags[f] = true; });
  E.EXT.debug.wz = async () => { await E.goPlace('wohnzimmer', { intro: true }); };
  E.EXT.debug['wz-mitte'] = async () => { F('zettel_gelesen', 'weiss_bella', 'weiss_balu', 'ball_gefunden', 'bella_ball', 'leckerli_genommen'); E.state.inv.push('leckerlituete'); E.state.seen.place_wohnzimmer = true; await E.goPlace('wohnzimmer'); };
  E.EXT.debug['wz-ende'] = async () => { F('zettel_gelesen', 'weiss_bella', 'weiss_balu', 'ball_gefunden', 'bella_ball', 'leckerli_genommen', 'balu_auf', 'schluessel_genommen'); E.state.inv.push('leckerlituete', 'truhenschluessel'); E.state.seen.place_wohnzimmer = true; await E.goPlace('wohnzimmer'); };
  const wzDone = () => { F('zettel_gelesen', 'weiss_bella', 'weiss_balu', 'ball_gefunden', 'bella_ball', 'leckerli_genommen', 'balu_auf', 'schluessel_genommen', 'chest_zuhause', 'foto_hunde2'); E.state.hearts.push('h_zuhause'); E.state.photos.push('hunde2'); E.state.inv.push('leckerlituete'); E.state.seen.place_wohnzimmer = true; E.state.seen.tapHint = true; };
  E.EXT.debug['hof-bella'] = async () => { wzDone(); E.state.seen.place_hof = true; await E.goPlace('hof', { from: 'wohnzimmer' }); };
  E.EXT.debug['hof-truhe'] = async () => { wzDone(); F('bella_draussen', 'weiss_haufen', 'hof_truhe_frei'); E.state.inv = E.state.inv.filter(i => i !== 'leckerlituete'); E.state.seen.place_hof = true; await E.goPlace('hof'); };
}
