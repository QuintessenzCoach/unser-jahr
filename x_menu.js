/* x_menu.js: Startbildschirm mit Menü, Speichern und Laden auf drei Plätzen, Outtakes */
export default function install(E) {
  const { THREE, camera } = E;
  const $ = id => document.getElementById(id);
  const SLOT_KEY = 'julias-jahr-v3-slots';
  const esc = E.esc;
  const tap = () => { try { E.Sound.init(); E.Sound.tap(); } catch (e) {} };

  /* ---------- Speicherplätze ---------- */
  const readSlots = () => { try { return JSON.parse(localStorage.getItem(SLOT_KEY)) || {}; } catch (e) { return {}; } };
  const writeSlot = (k, st) => { const all = readSlots(); all[k] = { st: JSON.parse(JSON.stringify(st)), t: Date.now() }; try { localStorage.setItem(SLOT_KEY, JSON.stringify(all)); return true; } catch (e) { return false; } };
  const placeLabel = id => String((E.PLACE_NAMES[id] || (E.EXT.places[id] && E.EXT.places[id].name) || id)).split(',')[0];
  const when = t => { try { return new Date(t).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) + ' Uhr'; } catch (e) { return ''; } };
  const slotInfo = s => {
    if (!s || !s.st) return null;
    const st = s.st, d = (st.digits || []).filter(x => x !== null && x !== undefined).length;
    return { place: st.done ? 'Durchgespielt' : placeLabel(st.place || 'hof'), line: `♥ ${(st.hearts || []).length} · ${d} von 4 Ziffern · ${when(s.t)}` };
  };
  const SLOTS = [['s1', 'Platz 1'], ['s2', 'Platz 2'], ['s3', 'Platz 3']];

  if (!$('menuCss')) {
    const st = document.createElement('style'); st.id = 'menuCss';
    st.textContent = `
      #title .btns > #bStart, #title .btns > #bContinue { display: none !important; }
      #tMenu { display: flex; flex-direction: column; align-items: center; gap: 12px; width: min(86vw, 340px); }
      #tMenu .bigbtn { width: 100%; padding: 16px 20px; font-size: 22px; }
      #tMenu .bigbtn small { display: block; font-size: 13px; font-weight: 600; opacity: .92; margin-top: 2px; text-shadow: none; }
      #tMenu .row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; width: 100%; }
      #tMenu .row.two { grid-template-columns: 1fr 1fr; }
      #tMenu .softbtn { padding: 13px 6px; font-size: 15px; }
      .mrow { display: flex; flex-direction: column; gap: 8px; width: 100%; }
      .mslot { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; text-align: left; background: #fff; border: 2px solid #f3c9d8; border-radius: 16px; padding: 10px 14px; font: inherit; color: #4a3b47; }
      .mslot b { display: block; font-size: 16px; } .mslot span { display: block; font-size: 13.5px; color: #7c6a77; margin-top: 2px; }
      .mslot i { font-style: normal; font-size: 13px; font-weight: 700; letter-spacing: .6px; text-transform: uppercase; color: #b8446c; white-space: nowrap; }
      .mslot.empty { border-style: dashed; color: #9a8f98; } .mslot[disabled] { opacity: .55; }
      .mnote { font-size: 14px; color: #7c6a77; margin: 0; }
      #otUi { position: fixed; inset: 0; z-index: 12; pointer-events: none; font-family: Fredoka, system-ui, sans-serif; }
      #otUi .bar { position: absolute; left: 0; right: 0; height: 7vh; background: #241d33; }
      #otUi .bar.t { top: 0; } #otUi .bar.b { bottom: 0; }
      #otUi .rec { position: absolute; left: 14px; top: calc(7vh + 12px); color: #fff; font-weight: 700; font-size: 13px; letter-spacing: 1px; text-shadow: 0 1px 4px rgba(0,0,0,.6); }
      #otUi .rec::before { content: ''; display: inline-block; width: 10px; height: 10px; border-radius: 50%; background: #ff4d5e; margin-right: 7px; animation: otblink 1s steps(2) infinite; }
      @keyframes otblink { 50% { opacity: .15; } }
      #otClap { position: absolute; left: 50%; top: 38%; transform: translate(-50%, -50%) rotate(-3deg); width: min(80vw, 320px); background: #241d33; color: #fff; border-radius: 14px; overflow: hidden; box-shadow: 0 16px 40px rgba(0,0,0,.45); transition: opacity .35s, transform .35s; }
      #otClap .stripes { height: 34px; background: repeating-linear-gradient(-55deg, #fff 0 22px, #241d33 22px 44px); transform-origin: 0 100%; animation: otclap .5s .5s ease-in both; }
      @keyframes otclap { 0% { transform: rotate(-16deg); } 70% { transform: rotate(0); } 85% { transform: rotate(-3deg); } 100% { transform: rotate(0); } }
      #otClap .body { padding: 12px 16px 16px; text-align: left; }
      #otClap small { display: block; font-size: 12px; letter-spacing: 1.5px; text-transform: uppercase; color: #ffb1cf; }
      #otClap b { display: block; font-size: 22px; margin: 2px 0 8px; }
      #otClap .meta { display: flex; justify-content: space-between; font-size: 13px; border-top: 1px solid rgba(255,255,255,.25); padding-top: 8px; }`;
    document.head.appendChild(st);
  }

  // Der Startbildschirm liegt über den Tafeln: solange eine Tafel offen ist, tritt er zurück
  const ovEl = $('overlay');
  if (ovEl) new MutationObserver(() => { const t = $('title'); if (t) t.style.visibility = ovEl.classList.contains('hidden') ? '' : 'hidden'; }).observe(ovEl, { attributes: true, attributeFilter: ['class'] });
  function panel(html) { return E.overlay(`<div class="panel" style="max-width:420px">${html}</div>`); }
  function confirmBox(title, text, yes, no = 'Abbrechen') {
    return new Promise(res => {
      const o = panel(`<h3>${esc(title)}</h3><p class="mnote" style="font-size:15px;color:#4a3b47">${esc(text)}</p><div class="row" style="display:flex;gap:10px;margin-top:6px"><button class="softbtn" id="cNo">${esc(no)}</button><button class="bigbtn" id="cYes" style="font-size:18px;padding:12px 24px;animation:none">${esc(yes)}</button></div>`);
      o.querySelector('#cYes').onclick = () => { tap(); E.closeOverlay(); res(true); };
      o.querySelector('#cNo').onclick = () => { tap(); E.closeOverlay(); res(false); };
    });
  }

  /** Auswahl eines Speicherplatzes. mode 'load' oder 'save'. Liefert den Schlüssel oder null. */
  function slotPanel(mode) {
    return new Promise(res => {
      const all = readSlots();
      const list = (mode === 'load' ? [['auto', 'Letzter Stand davor']] : []).concat(SLOTS).filter(([k]) => mode === 'save' || k !== 'auto' || all.auto);
      const rows = list.map(([k, name]) => {
        const inf = slotInfo(all[k]);
        if (!inf) return `<button class="mslot empty" data-k="${k}" ${mode === 'load' ? 'disabled' : ''}><div><b>${esc(name)}</b><span>leer</span></div>${mode === 'save' ? '<i>Speichern</i>' : ''}</button>`;
        return `<button class="mslot" data-k="${k}"><div><b>${esc(name)} · ${esc(inf.place)}</b><span>${esc(inf.line)}</span></div><i>${mode === 'save' ? 'Überschreiben' : 'Laden'}</i></button>`;
      }).join('');
      const o = panel(`<h3>${mode === 'save' ? 'Spiel speichern' : 'Spiel laden'}</h3><div class="mrow">${rows}</div>
        <p class="mnote">${mode === 'save' ? 'Das Spiel speichert nebenbei auch von allein. Die Plätze sind für Stände, die du behalten willst.' : 'Dein aktueller Stand wird beim Laden ersetzt. Er liegt danach hier als letzter Stand.'}</p>
        <button class="softbtn" id="sBack">Zurück</button>`);
      o.querySelectorAll('.mslot').forEach(b => b.onclick = () => { if (b.disabled) return; tap(); E.closeOverlay(); res(b.dataset.k); });
      o.querySelector('#sBack').onclick = () => { tap(); E.closeOverlay(); res(null); };
    });
  }
  E.menuConfirm = confirmBox; E.backupAuto = () => writeSlot('auto', E.state);
  async function doSave() {
    const k = await slotPanel('save'); if (!k) return false;
    if (readSlots()[k] && !(await confirmBox('Platz überschreiben?', 'Der alte Stand auf diesem Platz geht dabei verloren.', 'Überschreiben'))) return false;
    E.saveState();
    const ok = writeSlot(k, E.state);
    E.toast(ok ? `Gespeichert auf ${SLOTS.find(s => s[0] === k)[1]}.` : 'Speichern hat nicht geklappt. Der Speicher des Browsers ist voll oder gesperrt.', 3200);
    return ok;
  }
  async function doLoad() {
    const k = await slotPanel('load'); if (!k) return false;
    const s = readSlots()[k]; if (!s || !s.st) return false;
    if (k !== 'auto' && E.state && E.state.prologDone) writeSlot('auto', E.state);   // der ersetzte Stand bleibt als „letzter Stand“ erhalten
    E.setState(s.st);
    $('title').classList.add('hidden');
    await E.continueGame();
    return true;
  }

  /* ---------- Startbildschirm ---------- */
  function renderTitle(hasSave) {
    const btns = document.querySelector('#title .btns'); if (!btns) return;
    let m = $('tMenu'); if (!m) { m = document.createElement('div'); m.id = 'tMenu'; btns.appendChild(m); }
    const slots = readSlots(), anySlot = Object.keys(slots).some(k => slots[k] && slots[k].st);
    const st = E.state, ot = unlocked().length;
    const main = hasSave
      ? `<button class="bigbtn" id="mCont">${st.done ? 'Gutschein ansehen' : 'Weiter spielen'}<small>${st.done ? 'Durchgespielt' : esc(placeLabel(st.place || 'hof')) + ' · ♥ ' + (st.hearts || []).length}</small></button>`
      : `<button class="bigbtn" id="mNew">Neues Spiel</button>`;
    m.innerHTML = `${main}<div class="row${hasSave ? '' : ' two'}">${hasSave ? '<button class="softbtn" id="mNew">Neues Spiel</button>' : ''}<button class="softbtn" id="mLoad" ${anySlot ? '' : 'disabled style="opacity:.5"'}>Laden</button><button class="softbtn" id="mOut">Outtakes${ot ? ' (' + ot + ')' : ''}</button></div>`;
    const on = (id, fn) => { const b = m.querySelector('#' + id); if (b) b.onclick = () => { if (b.disabled) return; tap(); fn(); }; };
    on('mCont', () => E.continueGame());
    on('mNew', async () => {
      if (hasSave) {
        const ok = await confirmBox('Neues Spiel beginnen?', 'Dein jetziger Stand geht nicht verloren. Er liegt danach unter „Laden“ als letzter Stand.', 'Neu starten');
        if (!ok) return;
        writeSlot('auto', E.state);
      }
      E.newGame();
    });
    on('mLoad', () => doLoad());
    on('mOut', () => outtakeMenu());
  }
  (E.EXT.onTitle = E.EXT.onTitle || []).push(renderTitle);

  /* ---------- Menü im Spiel ---------- */
  const hud = $('hud'), mute = $('bMute');
  if (hud && !$('bMenu')) {
    const b = document.createElement('button'); b.className = 'iconbtn'; b.id = 'bMenu'; b.setAttribute('aria-label', 'Menü');
    b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 7h16M4 12h16M4 17h16" stroke="#e0648f" stroke-width="2.6" stroke-linecap="round"/></svg>';
    hud.appendChild(b); if (mute) mute.style.display = 'none';
    b.addEventListener('click', () => { if (E.busy || !E.game.input || E.game.mode !== 'level') return; tap(); pauseMenu(); });
  }
  function pauseMenu() {
    const prev = E.game.input; E.game.input = false;
    const close = () => { E.closeOverlay(); E.game.input = prev; };
    const o = panel(`<h3>Pause</h3><div class="mrow">
      <button class="bigbtn" id="pGo" style="font-size:19px;padding:13px 20px;animation:none">Weiter spielen</button>
      <button class="softbtn" id="pSave">Speichern</button><button class="softbtn" id="pLoad">Laden</button>
      <button class="softbtn" id="pTon">Ton: ${E.Sound.muted ? 'aus' : 'an'}</button>
      <button class="softbtn" id="pGfx">Grafik: ${E.gfx.quality === 'low' ? 'einfach' : 'schön'}</button>
      <button class="softbtn" id="pTitle">Zum Startbildschirm</button></div>
      <p class="mnote">Das Spiel speichert auch von allein, jedes Mal wenn etwas passiert. Flimmert das Bild, hilft „Grafik: einfach“.</p>`);
    o.querySelector('#pGo').onclick = () => { tap(); close(); };
    o.querySelector('#pSave').onclick = async () => { tap(); E.closeOverlay(); await doSave(); E.game.input = prev; };
    o.querySelector('#pLoad').onclick = async () => { tap(); E.closeOverlay(); const ok = await doLoad(); if (!ok) E.game.input = prev; };
    o.querySelector('#pTon').onclick = () => { if (mute) mute.click(); o.querySelector('#pTon').textContent = 'Ton: ' + (E.Sound.muted ? 'aus' : 'an'); };
    o.querySelector('#pGfx').onclick = () => { tap(); const low = E.gfx.quality !== 'low'; try { E.setQuality(low ? 'low' : 'high'); } catch (e) {} try { low ? localStorage.setItem('jj-q', 'low') : localStorage.removeItem('jj-q'); } catch (e) {} o.querySelector('#pGfx').textContent = 'Grafik: ' + (low ? 'einfach' : 'schön'); };
    o.querySelector('#pTitle').onclick = async () => { tap(); E.closeOverlay(); E.saveState(); await E.fadeOut(); await E.showTitle(); await E.fadeIn(); };
  }

  /* ---------- Outtakes ---------- */
  const OUT = [
    { place: 'wohnzimmer', title: 'Der Quietschball', klappe: 14, cam: [2.2, -2.6, 13], lines: [
      'Szene 1, Klappe 14. Bella soll den Ball holen und ihn Julia vor die Füße legen. Mehr nicht.',
      'Bella: Quietsch.', 'Jannis: Bella. Ablegen. Aaablegen.', 'Bella: Quietsch. Quietsch. Quietschquietschquietsch.',
      'Balu legt sich demonstrativ ins Bild. Auf Julias Füße.', 'Balu: Wuff.',
      'Jannis: Gut. Wir nehmen die Aufnahme, in der sie ihn fallen lässt. Aus Versehen.'] },
    { place: 'hof', title: 'Die Möhrennase', klappe: 6, cam: [0, 0, 16], lines: [
      'Szene 4, Klappe 6. Der Schneemann steht perfekt. Das Licht stimmt, der Schnee fällt, Julia kommt aus der Tür.',
      'Balu frisst die Nase.', 'Jannis: Balu! Das war die dritte Möhre heute!', 'Balu: Wuff.',
      'Lotti: Papa, der Schneemann guckt jetzt wie Opa, wenn er seine Brille sucht.',
      'Jannis: Requisite! Wir brauchen eine Möhre. Und einen satten Hund.'] },
    { place: 'scheune', title: 'Der Tigerfeet-Abgang', klappe: 9, cam: [0, 0, 15], lines: [
      'Szene 7, Klappe 9. Boogie-Woogie in der Scheune.', 'Jannis: Und fünf, sechs, sieben, acht!',
      'Jannis dreht Julia ein. Julia dreht sich aus. Jannis dreht sich weiter. Alleine. Richtung Strohballen.',
      'Julia: Alles gut da hinten?', 'Jannis: Das war Absicht. Das ist der Tigerfeet-Abgang.',
      'Lene: Nochmal! Papa soll nochmal umfallen!'] },
    { place: 'buedesheim', title: 'Anwaltsgeheimnis', klappe: 4, cam: [0, 0, 16], lines: [
      'Szene 11, Klappe 4. Büdesheim. Hakima hat ihren Text selbst geschrieben.',
      'Hakima: Dazu sage ich nichts ohne meinen Anwalt.', 'Hakima: Moment.', 'Hakima: Ich BIN der Anwalt. Kann ich das nochmal machen?',
      'Daniel: Sie hat zwölf Seiten abgegeben. Mit Fußnoten.', 'Hakima: Einspruch. Das waren Anlagen.'] },
    { place: 'hoehle', title: 'Die Sorgenwolke hat einen Hänger', klappe: 3, cam: [0, -3, 16], lines: [
      'Szene 15, Klappe 3. Die Höhle der Sorgen. Dunkel, ernst, bedeutungsvoll.',
      'Wölkchen: Ich bin die Sorge, dass alles ... äh.', 'Wölkchen: Text?', 'Jannis: Dass alles zu viel wird.',
      'Wölkchen: Ach ja. Ich bin die Sorge, dass alles zu viel wird. Buh.',
      'Lene: Die ist gar nicht gruselig. Die ist flauschig. Darf ich die behalten?', 'Wölkchen: Ich kündige.'] },
    { place: 'otterberg', title: 'Die Rede des Bürgermeisters', klappe: 2, cam: [0, -1, 16], lines: [
      'Szene 18, Klappe 2. Otterberg, der Baum soll leuchten. Jan möchte nur kurz etwas sagen.',
      'Jan: Liebe Familie, liebe Gäste, liebe Otterbergerinnen und Otterberger ...', 'Ilka: Jan. Wir sind zu acht. Im Garten.',
      'Jan: ... bevor wir den Baum eröffnen, möchte ich zunächst kurz auf die Haushaltslage eingehen.',
      'Lasse: Mama, der Käse ist schon geschmolzen. Ohne uns.', 'Milla: Ich hab den Stern wieder verloren.',
      'Jannis: Schnitt! Alle nochmal auf Anfang. Außer der Käse.'] },
    { place: 'omaopa', title: 'Opas Brille', klappe: 5, cam: [-0.8, -0.6, 13], lines: [
      'Szene 20, Klappe 5. Opa hat nur einen Satz.', 'Opa: Dann habe ich meine Brille gesucht. Die hatte ich ...',
      'Opa: Wo ist eigentlich meine Brille?', 'Oma: Auf deiner Nase.', 'Opa: Das steht so nicht im Drehbuch.',
      'Oma: Doch. Genau so steht es da. Wort für Wort.'] },
    { place: 'hotel', title: 'Die Flöte', klappe: 23, cam: [0, 0, 14], lines: [
      'Letzte Szene, Klappe 23. Der Hotelflur ist still. Jannis hebt die Flöte. Der große Moment.',
      'Fiiiiep.', 'Jannis: Das war die Flöte. Nicht ich.', 'Julia: Spielst du das mit Absicht so?', 'Jannis: Das ist Jazz.',
      'Eine Tür weiter klopft jemand an die Wand. Im Takt. Immerhin.'] }
  ];
  const allOpen = () => { try { return localStorage.getItem('jj-outtakes-alle') === '1'; } catch (e) { return false; } };
  const isOpen = o => allOpen() || E.state.done || !!(E.state.seen && E.state.seen['place_' + o.place]);
  const unlocked = () => OUT.filter(isOpen);

  function outtakeMenu() {
    const o = panel(`<h3>Outtakes</h3><p class="mnote">Was beim Dreh schiefging. Zu jedem Ort, den du besucht hast, gibt es eine verpatzte Szene.</p>
      <div class="mrow">${OUT.map((x, i) => isOpen(x)
        ? `<button class="mslot" data-i="${i}"><div><b>${esc(x.title)}</b><span>${esc(placeLabel(x.place))} · Klappe ${x.klappe}</span></div><i>Ansehen</i></button>`
        : `<button class="mslot empty" disabled><div><b>???</b><span>Noch nicht entdeckt</span></div></button>`).join('')}</div>
      <div style="display:flex;gap:10px"><button class="softbtn" id="oBack">Zurück</button>${unlocked().length > 1 ? '<button class="softbtn" id="oAll">Alle abspielen</button>' : ''}</div>`);
    o.querySelectorAll('.mslot[data-i]').forEach(b => b.onclick = () => { tap(); E.closeOverlay(); playOuttakes([OUT[+b.dataset.i]]); });
    o.querySelector('#oBack').onclick = () => { tap(); E.closeOverlay(); };
    const a = o.querySelector('#oAll'); if (a) a.onclick = () => { tap(); E.closeOverlay(); playOuttakes(unlocked()); };
  }

  async function playOuttakes(list) {
    $('title').classList.add('hidden');
    const ui = document.createElement('div'); ui.id = 'otUi';
    ui.innerHTML = '<div class="bar t"></div><div class="bar b"></div><div class="rec">OUTTAKE</div>';
    const foc = new THREE.Vector3(); let dist = 15, t = 0;
    for (let n = 0; n < list.length; n++) {
      const x = list[n];
      await E.fadeOut();
      E.game.mode = 'title';
      try { await E.loadWorld(x.place, {}); } catch (e) { console.error('outtake', x.place, e); continue; }
      ['hud', 'inv', 'useHint'].forEach(id => { const el = $(id); if (el) el.classList.add('hidden'); });
      foc.set(x.cam[0], 1.0, x.cam[1]); dist = x.cam[2] * (innerWidth / innerHeight < 0.8 ? 1.25 : 1); t = 0;
      E.game.cine = (dt) => { t += dt; const yaw = 0.32 + Math.sin(t * 0.22) * 0.2, pitch = 0.7, d = dist * (1 - 0.06 * Math.min(1, t / 14));
        camera.position.set(foc.x + Math.sin(yaw) * Math.cos(pitch) * d, foc.y + Math.sin(pitch) * d, foc.z + Math.cos(yaw) * Math.cos(pitch) * d); camera.lookAt(foc); };
      E.game.cine(0);
      if (!ui.parentNode) document.body.appendChild(ui);
      ui.querySelector('.rec').textContent = `OUTTAKE ${OUT.indexOf(x) + 1} VON ${OUT.length}`;
      const clap = document.createElement('div'); clap.id = 'otClap';
      clap.innerHTML = `<div class="stripes"></div><div class="body"><small>Julias Jahr · Outtake</small><b>${esc(x.title)}</b><div class="meta"><span>${esc(placeLabel(x.place))}</span><span>Klappe ${x.klappe}</span></div></div>`;
      ui.appendChild(clap);
      await E.fadeIn();
      await E.sleep(850); try { E.Sound.tone(900, 0.05, 'square', 0.12); } catch (e) {}
      await E.sleep(900); clap.style.opacity = 0; clap.style.transform = 'translate(-50%, -80%) rotate(-3deg)'; await E.sleep(380); clap.remove();
      await E.dialog(x.lines);
      E.ALLCHARS.forEach(c => { if (c.group.parent && c.hop) c.hop(); });
      await E.sleep(700);
    }
    await E.fadeOut();
    E.game.cine = null; ui.remove();
    await E.showTitle();
    await E.fadeIn();
    outtakeMenu();
  }
  E.outtakes = { OUT, play: playOuttakes, menu: outtakeMenu };
  if (location.hash === '#outtakes') { try { localStorage.setItem('jj-outtakes-alle', '1'); } catch (e) {} }
}
