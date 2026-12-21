/* Julias Jahr v3: Minispiele. Plain-Script, stellt window.MINI bereit.
   MINI.play(name, opts) -> Promise<{ok:true, score?, skipped?}>
   Spiele: blocks, catch, rhythm, clauses, parking, aufguss */
(function () {
'use strict';
const FONT = '"Fredoka","Baloo 2",system-ui,sans-serif';
const INK = '#4a3b47', ROSE = '#f28bb3', ROSED = '#e0648f', CREAM = '#fffaf3', GOLD = '#e9b949', MINT = '#9fdcc4';
const SAT = 'env(safe-area-inset-top,0px)', SAB = 'env(safe-area-inset-bottom,0px)';

/* ---------------- CSS ---------------- */
const CSS = `
.mg-root{position:fixed;inset:0;z-index:45;font-family:${FONT};color:${INK};user-select:none;-webkit-user-select:none;
 -webkit-touch-callout:none;touch-action:none;overscroll-behavior:none;overflow:hidden;background:#fde2ec;animation:mgFade .3s ease}
.mg-root *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
.mg-root.out{opacity:0;transition:opacity .25s}
.mg-game{position:absolute;inset:0;display:flex;flex-direction:column}
.mg-hud{flex:none;display:flex;gap:7px;align-items:center;justify-content:center;flex-wrap:wrap;position:relative;z-index:2;
 padding:calc(${SAT} + 10px) 10px 6px}
.mg-name{background:linear-gradient(180deg,#ff9cc2,${ROSED});color:#fff;font-weight:600;font-size:15px;padding:9px 14px;border-radius:999px;
 box-shadow:0 3px 0 #c24f78,0 8px 16px rgba(200,80,130,.25);white-space:nowrap}
.mg-chip{background:rgba(255,255,255,.9);border-radius:15px;padding:4px 11px 5px;box-shadow:0 4px 14px rgba(120,60,90,.13);text-align:center;
 min-width:58px;transition:transform .25s cubic-bezier(.2,1.6,.4,1)}
.mg-chip small{display:block;font-size:11.5px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#7c6a77}
.mg-chip b{display:block;font-size:17px;font-weight:600;line-height:1.15;white-space:nowrap}
.mg-chip canvas{display:block;margin:1px auto 0}
.mg-chip.bump{transform:scale(1.18)}
.mg-stage{flex:1;position:relative;min-height:0;touch-action:none}
.mg-cv{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
.mg-ctrl{flex:none;display:flex;gap:12px;justify-content:center;align-items:center;padding:8px 12px calc(${SAB} + 12px);position:relative;z-index:2}
.mg-pad{width:68px;height:64px;border-radius:22px;border:0;background:linear-gradient(#fff,#ffe6ef);font-family:inherit;
 box-shadow:0 5px 0 rgba(205,120,155,.55),0 10px 18px rgba(120,60,90,.15);font-size:27px;color:${ROSED};font-weight:700;
 display:grid;place-items:center;touch-action:none;cursor:pointer;transition:transform .08s,box-shadow .08s}
.mg-pad.on{transform:translateY(4px);box-shadow:0 1px 0 rgba(205,120,155,.55),0 4px 10px rgba(120,60,90,.15)}
.mg-pad.wide{width:auto;padding:0 18px;font-size:17px;height:52px;border-radius:999px}
.mg-layer{position:absolute;inset:0;z-index:6;display:grid;place-items:center;padding:24px;background:rgba(74,59,71,.32);
 -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);animation:mgFade .25s}
.mg-layer.out{opacity:0;transition:opacity .2s}
.mg-layer canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.mg-card{position:relative;width:min(86vw,370px);background:${CREAM};border-radius:30px;padding:24px 22px 22px;text-align:center;
 box-shadow:0 20px 50px rgba(90,40,70,.32),inset 0 -5px 0 rgba(242,139,179,.22);animation:mgPop .5s cubic-bezier(.2,1.5,.4,1)}
.mg-icon{width:80px;height:80px;margin:-62px auto 6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffd9e7);
 box-shadow:0 6px 0 rgba(224,100,143,.35),0 12px 24px rgba(160,70,110,.25);display:grid;place-items:center;font-size:42px;animation:mgFloat 3s ease-in-out infinite}
.mg-card h2{margin:4px 0 8px;font-size:27px;font-weight:700;color:${ROSED};line-height:1.1}
.mg-card p{margin:0 0 18px;font-size:16.5px;line-height:1.42;font-weight:500}
.mg-btns{display:flex;flex-direction:column;gap:11px;align-items:center}
.mg-btn{font-family:inherit;font-size:21px;font-weight:700;color:#fff;padding:14px 40px;border-radius:999px;border:0;cursor:pointer;
 background:linear-gradient(180deg,#ff9cc2,${ROSED});box-shadow:0 5px 0 #c24f78,0 12px 24px rgba(200,80,130,.35);animation:mgPulse 2.2s ease-in-out infinite}
.mg-btn:active{transform:translateY(4px);box-shadow:0 1px 0 #c24f78}
.mg-soft{font-family:inherit;font-size:17px;font-weight:600;color:${INK};padding:11px 24px;border-radius:999px;border:0;cursor:pointer;
 background:#fff;box-shadow:0 4px 0 rgba(180,130,150,.35),0 8px 18px rgba(0,0,0,.08)}
.mg-soft:active{transform:translateY(3px)}
.mg-ghost{font-family:inherit;font-size:15px;font-weight:500;color:#7c6a77;background:none;border:0;text-decoration:underline;padding:12px 18px;min-height:44px;cursor:pointer}
.mg-name{border:0;font-family:inherit;min-height:40px;cursor:pointer}
.mg-toast{position:absolute;left:50%;top:calc(${SAT} + 74px);transform:translate(-50%,-10px);width:max-content;max-width:min(88vw,420px);
 background:rgba(255,255,255,.96);padding:10px 16px;border-radius:18px;font-size:15.5px;font-weight:500;text-align:center;line-height:1.3;
 box-shadow:0 8px 26px rgba(120,60,90,.2);opacity:0;transition:opacity .3s,transform .3s;pointer-events:none;z-index:4}
.mg-toast.show{opacity:1;transform:translate(-50%,0)}
.mg-toast b{color:${ROSED}}
@keyframes mgPop{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes mgFade{from{opacity:0}}
@keyframes mgPulse{0%,100%{scale:1}50%{scale:1.05}}
@keyframes mgFloat{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-6px) rotate(3deg)}}
@keyframes mgShake{0%,100%{transform:translateX(0)}20%{transform:translateX(-7px) rotate(-1deg)}40%{transform:translateX(6px)}60%{transform:translateX(-4px)}80%{transform:translateX(3px)}}
@keyframes mgWob{0%,100%{transform:rotate(var(--r))}50%{transform:rotate(calc(var(--r) + 1.2deg)) scale(1.02)}}
/* Vertrag */
.mg-clauses{background:linear-gradient(180deg,#e9e4f5,#f7e8ef)}
.mg-desk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;padding:4px 12px calc(${SAB} + 10px)}
.mg-paper{position:relative;flex:1;min-height:0;width:min(100%,430px);background:#fffdf8;border-radius:6px 6px 14px 14px;overflow:hidden;
 padding:14px 16px 10px;box-shadow:0 2px 0 #eee6dc,0 4px 0 #fffdf8,0 6px 0 #e8ded2,0 16px 34px rgba(80,50,80,.18);
 background-image:linear-gradient(90deg,transparent 30px,rgba(242,139,179,.25) 30px,rgba(242,139,179,.25) 31px,transparent 31px);font-size:var(--fs,13.5px)}
.mg-lh{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid #2d3a5a;padding-bottom:5px;margin-bottom:6px}
.mg-lh b{font-family:Georgia,"Times New Roman",serif;font-size:1.15em;color:#2d3a5a;letter-spacing:.5px}
.mg-lh small{font-size:.78em;color:#7c6a77;text-align:right;line-height:1.2}
.mg-paper h3{margin:2px 0 1px;text-align:center;font-family:Georgia,serif;font-size:1.3em;color:#2d3a5a}
.mg-paper .sub{text-align:center;font-size:.8em;color:#7c6a77;margin-bottom:6px}
.mg-cl{position:relative;display:flex;gap:8px;padding:.32em 6px .32em 0;border-radius:8px;cursor:pointer;line-height:1.28;transition:background .2s}
.mg-cl .n{flex:none;min-width:30px;white-space:nowrap;text-align:right;font-weight:600;color:#2d3a5a;font-family:Georgia,serif}
.mg-cl .t{font-family:Georgia,"Times New Roman",serif;color:#33384a}
.mg-cl.bad .t,.mg-cl.bad .n{font-family:"Caveat","Chalkboard SE","Marker Felt","Comic Sans MS","Segoe Print","Bradley Hand",cursive;color:var(--c);
 font-weight:400;font-size:1.2em;line-height:1.1;letter-spacing:.2px;text-shadow:0 0 1px var(--c),.5px .5px 0 rgba(255,255,255,.6)}
.mg-cl.bad{transform:rotate(var(--r));transform-origin:30% 50%}
.mg-cl.hint{animation:mgWob 1.6s ease-in-out infinite}
.mg-cl.nope{animation:mgShake .45s;background:rgba(224,100,143,.12)}
.mg-cl.ok-flash{background:rgba(159,220,196,.35)}
.mg-cl.struck .t,.mg-cl.struck .n{opacity:.45}
.mg-cl::after{content:"";position:absolute;left:30px;right:4px;top:52%;height:3px;border-radius:3px;background:#d0344f;
 transform:scaleX(0) rotate(-1.5deg);transform-origin:left;transition:transform .35s ease-out;box-shadow:0 0 0 1px rgba(208,52,79,.15)}
.mg-cl.struck::after{transform:scaleX(1) rotate(-1.5deg)}
.mg-sig{display:flex;align-items:flex-end;gap:10px;margin-top:6px;padding:0 4px;position:relative}
.mg-sig .line{flex:1;border-bottom:1.5px solid #2d3a5a;height:40px;position:relative}
.mg-sig .line small{position:absolute;left:0;bottom:-15px;font-size:.7em;color:#7c6a77}
.mg-sig svg{position:absolute;left:4px;bottom:-4px;width:170px;height:52px;overflow:visible}
.mg-sig path{fill:none;stroke:#2346a0;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}
.mg-stamp{position:absolute;right:8px;bottom:6px;border:3px solid ${ROSED};color:${ROSED};font-weight:700;font-size:15px;padding:3px 10px;
 border-radius:10px;transform:rotate(-12deg) scale(2.4);opacity:0;transition:transform .35s cubic-bezier(.2,1.6,.4,1),opacity .2s;letter-spacing:1px;background:rgba(255,255,255,.6)}
.mg-stamp.on{transform:rotate(-12deg) scale(1);opacity:.92}
.mg-hak{flex:none;display:flex;align-items:flex-end;gap:8px;width:min(100%,430px);margin-top:8px;min-height:64px}
.mg-hak svg{flex:none;width:60px;height:64px}
.mg-bub{position:relative;flex:1;background:#fff;border-radius:16px 16px 16px 4px;padding:8px 12px;font-size:14.5px;line-height:1.3;
 box-shadow:0 6px 16px rgba(80,50,80,.14);transition:transform .25s cubic-bezier(.2,1.6,.4,1)}
.mg-bub b{color:#2d3a5a;font-size:.8em;display:block;letter-spacing:.4px}
.mg-bub.pop{transform:scale(1.05)}
`;
function injectCSS() {
  if (document.getElementById('mg-css')) return;
  /* Handschrift kommt aus fonts/caveat.woff2 (lokal, kein Nachladen) */
  const s = document.createElement('style'); s.id = 'mg-css'; s.textContent = CSS; document.head.appendChild(s);
}

/* ---------------- Helfer ---------------- */
function h(tag, cls, txt, parent) {
  const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt;
  if (parent) parent.appendChild(e); return e;
}
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const snd = (S, n, ...a) => { try { S?.[n]?.(...a); } catch (e) { } };

class Sess {
  constructor() { this.c = []; this.dead = false; }
  add(f) { this.c.push(f); return f; }
  on(el, ev, fn, o) { el.addEventListener(ev, fn, o); this.add(() => el.removeEventListener(ev, fn, o)); }
  to(fn, ms) { const id = setTimeout(() => { if (!this.dead) fn(); }, ms); this.add(() => clearTimeout(id)); return id; }
  iv(fn, ms) { const id = setInterval(fn, ms); this.add(() => clearInterval(id)); return id; }
  loop(fn) {
    let last = performance.now(), id;
    const f = t => { if (this.dead) return; const dt = Math.min(0.05, Math.max(0, (t - last) / 1000)); last = t; fn(dt, t); id = requestAnimationFrame(f); };
    id = requestAnimationFrame(f); this.add(() => cancelAnimationFrame(id));
  }
  kill() { if (this.dead) return; this.dead = true; for (const f of this.c.splice(0).reverse()) { try { f(); } catch (e) { } } }
}

function mkCanvas(sess, parent, onres) {
  const cv = h('canvas', 'mg-cv', null, parent), g = cv.getContext('2d');
  const o = { cv, g, W: 1, H: 1, dpr: 1 };
  const fit = () => {
    const r = parent.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.max(1, r.width), H = Math.max(1, r.height);
    if (W === o.W && H === o.H && d === o.dpr && cv.width > 1) return;
    o.W = W; o.H = H; o.dpr = d; cv.width = Math.round(W * d); cv.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0); onres && onres(o);
  };
  fit();
  if (window.ResizeObserver) { const ro = new ResizeObserver(fit); ro.observe(parent); sess.add(() => ro.disconnect()); }
  else sess.on(window, 'resize', fit);
  o.fit = fit; return o;
}
function pt(e, el) { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
function offscreen(W, H, dpr) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(W * dpr)); c.height = Math.max(1, Math.round(H * dpr)); const g = c.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0); return { c, g }; }

function rr(g, x, y, w, hh, r) {
  r = Math.max(0, Math.min(r, w / 2, hh / 2)); g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + hh, r); g.arcTo(x + w, y + hh, x, y + hh, r); g.arcTo(x, y + hh, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function heart(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y + s * .35);
  g.bezierCurveTo(x - s * .1, y + s * .25, x - s * .5, y + s * .05, x - s * .5, y - s * .18);
  g.bezierCurveTo(x - s * .5, y - s * .45, x - s * .12, y - s * .52, x, y - s * .25);
  g.bezierCurveTo(x + s * .12, y - s * .52, x + s * .5, y - s * .45, x + s * .5, y - s * .18);
  g.bezierCurveTo(x + s * .5, y + s * .05, x + s * .1, y + s * .25, x, y + s * .35); g.closePath();
}
function sparkle(g, x, y, s) {
  g.beginPath(); g.moveTo(x, y - s); g.quadraticCurveTo(x, y, x + s, y); g.quadraticCurveTo(x, y, x, y + s);
  g.quadraticCurveTo(x, y, x - s, y); g.quadraticCurveTo(x, y, x, y - s); g.closePath();
}
function ell(g, x, y, rx, ry, rot) { g.beginPath(); g.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot || 0, 0, Math.PI * 2); }
function txt(g, s, x, y, size, col, opt = {}) {
  g.font = `${opt.w || 700} ${size}px ${FONT}`; g.textAlign = opt.al || 'center'; g.textBaseline = 'middle';
  if (opt.stroke) { g.lineWidth = opt.lw || size * .22; g.strokeStyle = opt.stroke; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = col; g.fillText(s, x, y);
}

/* Partikel: Kreise, Funken, Herzen, Konfetti, Texte */
function Parts() {
  const a = [];
  return {
    a,
    burst(x, y, n, o = {}) {
      for (let i = 0; i < n; i++) {
        const an = rand(0, Math.PI * 2), sp = rand(.3, 1) * (o.sp || 160);
        a.push({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - (o.up || 0), t: 0, life: rand(.7, 1.2) * (o.life || .8),
          r: rand(.6, 1.2) * (o.r || 4), col: pick(o.cols || [ROSE, GOLD, MINT, '#fff']), g: o.g ?? 500, sh: o.sh || 'c',
          rot: rand(0, 6), vr: rand(-8, 8), drag: o.drag || 0 });
      }
    },
    text(s, x, y, o = {}) { a.push({ s, x, y, vx: 0, vy: o.vy ?? -60, t: 0, life: o.life || 1, size: o.size || 24, col: o.col || ROSED, g: 0, sh: 't', stroke: o.stroke || '#fff' }); },
    step(dt) {
      for (let i = a.length - 1; i >= 0; i--) {
        const p = a[i]; p.t += dt; if (p.t >= p.life) { a.splice(i, 1); continue; }
        if (p.drag) { p.vx *= 1 - p.drag * dt; p.vy *= 1 - p.drag * dt; }
        p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.rot += (p.vr || 0) * dt;
      }
    },
    draw(g) {
      for (const p of a) {
        const k = p.t / p.life; g.globalAlpha = k < .7 ? 1 : 1 - (k - .7) / .3; g.fillStyle = p.col;
        if (p.sh === 't') { const sc = k < .15 ? .6 + k / .15 * .5 : 1.1 - Math.min(.1, (k - .15)); txt(g, p.s, p.x, p.y, p.size * sc, p.col, { stroke: p.stroke }); continue; }
        if (p.sh === 's') { sparkle(g, p.x, p.y, p.r * 1.6); g.fill(); }
        else if (p.sh === 'h') { heart(g, p.x, p.y, p.r * 2.4); g.fill(); }
        else if (p.sh === 'r') { g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.fillRect(-p.r, -p.r * .5, p.r * 2, p.r); g.restore(); }
        else if (p.sh === 'steam') { const r = p.r * (1 + k * 2.5); const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.globalAlpha *= .9; g.fillRect(p.x - r, p.y - r, r * 2, r * 2); }
        else { g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      }
      g.globalAlpha = 1;
    }
  };
}

function confetti(sess, layer) {
  const box = h('div', null, null, layer); box.style.cssText = 'position:absolute;inset:0;pointer-events:none';
  const V = mkCanvas(sess, box), P = Parts();
  const shoot = () => {
    for (let i = 0; i < 70; i++) P.a.push({ x: rand(0, V.W), y: rand(-V.H * .4, -10), vx: rand(-40, 40), vy: rand(60, 200), t: 0, life: rand(2.5, 4),
      r: rand(4, 7), col: pick([ROSE, GOLD, MINT, '#fff', '#b9a3e3', ROSED]), g: 120, sh: pick(['r', 'r', 'h', 's', 'c']), rot: rand(0, 6), vr: rand(-6, 6), drag: .4 });
  };
  shoot(); sess.to(shoot, 700);
  sess.loop(dt => { V.g.clearRect(0, 0, V.W, V.H); P.step(dt); for (const p of P.a) p.vx += Math.sin(p.t * 3 + p.r) * 8 * dt * 10; P.draw(V.g); });
}

function card(root, o, S) {
  return new Promise(res => {
    const sess = new Sess(), layer = h('div', 'mg-layer', null, root);
    if (o.confetti) confetti(sess, layer);
    const c = h('div', 'mg-card', null, layer);
    if (o.icon) h('div', 'mg-icon', o.icon, c);
    h('h2', null, o.title, c); h('p', null, o.text, c);
    const b = h('div', 'mg-btns', null, c); let done = false;
    o.btns.forEach(([label, val, cls]) => {
      const bt = h('button', cls || 'mg-btn', label, b); bt.type = 'button';
      bt.addEventListener('click', () => {
        if (done) return; done = true; snd(S, 'tap'); layer.classList.add('out');
        setTimeout(() => { sess.kill(); layer.remove(); res(val); }, 200);
      });
    });
  });
}

function chip(hud, label, val) {
  const c = h('div', 'mg-chip', null, hud); h('small', null, label, c); const b = h('b', null, val, c);
  return { el: c, set(v, bump) { b.textContent = v; if (bump) { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 260); } } };
}

/* ---------------- Ablauf ---------------- */
function attempt(G, root, ctx) {
  return new Promise(res => {
    const sess = new Sess(), wrap = h('div', 'mg-game', null, root);
    const hud = h('div', 'mg-hud', null, wrap); const nm = h('button', 'mg-name', '❙❙ ' + ctx.T.title, hud); nm.type = 'button'; nm.setAttribute('aria-label', 'Pause');
    nm.onclick = () => { if (A.over) return; A.over = true; clearTimeout(toastT); toastEl.classList.remove('show'); sess.kill(); res({ win: false, quit: true, wrap }); };
    const stage = h('div', 'mg-stage', null, wrap);
    const toastEl = h('div', 'mg-toast', null, wrap); let toastT = 0;
    const A = {
      sess, wrap, hud, stage, easy: ctx.easy, S: ctx.S, opts: ctx.opts, T: ctx.T, over: false,
      chip: (l, v) => chip(hud, l, v),
      toast(msg, ms = 2300) {
        toastEl.textContent = ''; const i = msg.indexOf(': ');
        if (i > 0 && i < 14) { h('b', null, msg.slice(0, i + 1) + ' ', toastEl); toastEl.appendChild(document.createTextNode(msg.slice(i + 2))); } else toastEl.textContent = msg;
        toastEl.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
      },
      end(win, score, msg, delay) {
        if (A.over) return; A.over = true;
        setTimeout(() => { clearTimeout(toastT); toastEl.classList.remove('show'); sess.kill(); res({ win, score, msg, wrap }); }, delay ?? (win ? 900 : 700));
      }
    };
    sess.add(() => clearTimeout(toastT));
    G.run(A);
    // Test-Hooks: MINI._debugWin / MINI._debugLose beenden den laufenden Versuch
    const t0 = performance.now();
    sess.iv(() => { if (A.over || performance.now() - t0 < 1000) return; if (MINI._debugWin) A.end(true, G.dbg || 1, null, 100); else if (MINI._debugLose) A.end(false, 0, null, 100); }, 200);
  });
}

async function play(name, opts) {
  opts = opts || {};
  const G = GAMES[name];
  if (!G) { console.warn('MINI: unbekanntes Spiel', name); return { ok: true, skipped: true }; }
  injectCSS();
  const T = Object.assign({}, G.texts, opts.texts || {}), S = opts.sound || null;
  const root = h('div', 'mg-root mg-' + name, null, document.body);
  const life = new Sess();
  life.on(root, 'touchmove', e => e.preventDefault(), { passive: false });
  life.on(root, 'gesturestart', e => e.preventDefault());
  life.on(root, 'contextmenu', e => e.preventDefault());
  let fails = 0, easy = !!opts.easy, result = { ok: true, skipped: true }, last = null;
  MINI.active = name;
  try {
    await card(root, { icon: G.icon, title: T.title, text: T.intro, btns: [["Los geht's", 'go']] }, S);
    try { S?.ctx?.resume?.(); } catch (e) { }
    for (;;) {
      const r = await attempt(G, root, { opts, S, easy, T });
      if (last) last.remove(); last = r.wrap;
      if (r.win) {
        snd(S, 'fanfare');
        await card(root, { icon: G.winIcon || G.icon, title: T.winTitle || 'Geschafft!', text: typeof T.win === 'function' ? T.win(r.score) : T.win, btns: [['Weiter', 'next']], confetti: true }, S);
        result = { ok: true, score: r.score }; break;
      }
      if (r.quit) {   // Pause über die Titelpille: neu anfangen oder überspringen, zählt nicht als Fehlversuch
        const c = await card(root, { icon: '☕', title: 'Pause', text: 'Kurz durchatmen. Du kannst neu anfangen oder dieses Spiel überspringen.', btns: [['Nochmal', 'retry'], ['Überspringen', 'skip', 'mg-soft']] }, S);
        if (c === 'skip') { result = { ok: true, skipped: true }; break; }
        continue;
      }
      fails++; snd(S, 'buzz');
      const btns = [['Nochmal', 'retry']];
      if (fails >= 1 && !easy) btns.push(['Etwas leichter, bitte', 'easy', 'mg-soft']);
      if (fails >= 2) btns.push(['Überspringen', 'skip', 'mg-ghost']);
      const c = await card(root, { icon: G.loseIcon || '🙈', title: T.loseTitle || 'Knapp daneben!', text: (r.msg ? r.msg + ' ' : '') + T.lose, btns }, S);
      if (c === 'easy') easy = true;
      if (c === 'skip') { result = { ok: true, skipped: true }; break; }
    }
  } catch (e) { console.error('MINI', e); result = { ok: true, skipped: true }; }
  root.classList.add('out');
  await new Promise(r => setTimeout(r, 260));
  life.kill(); root.remove(); MINI.active = null;
  return result;
}

/* =====================================================================
   1. blocks: Praxis einrichten
   ===================================================================== */
const PIECES = [
  { n: 'Liege', c: [[0, 1], [1, 1], [2, 1], [3, 1]], b: 4, col: '#a8e2cc', dk: '#5fae92', ic: 'liege' },
  { n: 'Teppich', c: [[0, 0], [1, 0], [0, 1], [1, 1]], b: 2, col: '#f7b1cb', dk: '#d6759b', ic: 'teppich' },
  { n: 'Schreibtisch', c: [[0, 0], [1, 0], [2, 0], [1, 1]], b: 3, col: '#d99a5e', dk: '#9a6332', ic: 'tisch' },
  { n: 'Pflanze', c: [[1, 0], [2, 0], [0, 1], [1, 1]], b: 3, col: '#9ed686', dk: '#5d9e4a', ic: 'pflanze' },
  { n: 'Kräuterregal', c: [[0, 0], [1, 0], [1, 1], [2, 1]], b: 3, col: '#b9896a', dk: '#7a5236', ic: 'regal' },
  { n: 'Sessel', c: [[0, 0], [0, 1], [1, 1], [2, 1]], b: 3, col: '#c5b2ec', dk: '#8a72bd', ic: 'sessel' },
  { n: 'Lampe', c: [[2, 0], [0, 1], [1, 1], [2, 1]], b: 3, col: '#f6da86', dk: '#cfa43a', ic: 'lampe' },
];
function furnIcon(g, ic, cx, cy, s, dk) {
  const u = s / 20; g.save(); g.translate(cx, cy - u); g.lineCap = g.lineJoin = 'round';
  g.fillStyle = 'rgba(255,255,255,.92)'; g.strokeStyle = dk; g.lineWidth = 1.5 * u;
  const L = (pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0] * u, p[1] * u) : g.moveTo(p[0] * u, p[1] * u)); g.stroke(); };
  switch (ic) {
    case 'liege': rr(g, -7 * u, -2 * u, 14 * u, 4 * u, 2 * u); g.fill(); g.fillStyle = dk; rr(g, -6.5 * u, -4.5 * u, 4 * u, 2.4 * u, 1.2 * u); g.fill(); L([[-5, 2], [-5, 6]]); L([[5, 2], [5, 6]]); break;
    case 'teppich': g.beginPath(); g.moveTo(0, -6 * u); g.lineTo(6 * u, 0); g.lineTo(0, 6 * u); g.lineTo(-6 * u, 0); g.closePath(); g.fill();
      g.fillStyle = dk; g.beginPath(); g.moveTo(0, -2.6 * u); g.lineTo(2.6 * u, 0); g.lineTo(0, 2.6 * u); g.lineTo(-2.6 * u, 0); g.closePath(); g.fill(); break;
    case 'tisch': rr(g, -7 * u, -3 * u, 14 * u, 3 * u, 1 * u); g.fill(); L([[-5.5, 0], [-5.5, 6]]); L([[5.5, 0], [5.5, 6]]); g.fillStyle = dk; rr(g, 1 * u, 0, 4 * u, 3.5 * u, 1 * u); g.fill(); break;
    case 'pflanze': g.fillStyle = dk; rr(g, -3.5 * u, 1.5 * u, 7 * u, 5 * u, 1.5 * u); g.fill(); g.fillStyle = 'rgba(255,255,255,.92)';
      ell(g, -3 * u, -2 * u, 3.4 * u, 1.8 * u, -.6); g.fill(); ell(g, 3 * u, -3 * u, 3.4 * u, 1.8 * u, .6); g.fill(); ell(g, 0, -5 * u, 1.6 * u, 3 * u, 0); g.fill(); break;
    case 'regal': g.strokeStyle = 'rgba(255,255,255,.92)'; g.lineWidth = 1.6 * u; g.strokeRect(-6 * u, -6 * u, 12 * u, 12 * u); L([[-6, 0], [6, 0]]);
      g.fillStyle = '#5d9e4a'; [[-3, -2.6], [0.5, -2.6], [3.5, -2.6], [-2, 3.4], [2.5, 3.4]].forEach(p => { g.beginPath(); g.arc(p[0] * u, p[1] * u, 1.6 * u, 0, 7); g.fill(); }); break;
    case 'sessel': rr(g, -7 * u, -4 * u, 14 * u, 9 * u, 3 * u); g.fill(); g.fillStyle = dk; rr(g, -4 * u, -1 * u, 8 * u, 4.5 * u, 1.5 * u); g.fill();
      g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(0, -2.5 * u, .9 * u, 0, 7); g.fill(); break;
    case 'lampe': g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.arc(0, -1 * u, 8 * u, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.95)';
      g.beginPath(); g.moveTo(-5 * u, 0); g.lineTo(5 * u, 0); g.lineTo(2.6 * u, -6 * u); g.lineTo(-2.6 * u, -6 * u); g.closePath(); g.fill(); L([[0, 0], [0, 5.5]]); L([[-3, 6], [3, 6]]); break;
  }
  g.restore();
}
function blockCell(g, x, y, s, P, alpha) {
  g.globalAlpha = alpha ?? 1; const p = Math.max(1, s * .05);
  g.fillStyle = 'rgba(90,50,30,.16)'; rr(g, x + p + 1, y + p + s * .07, s - 2 * p, s - 2 * p, s * .24); g.fill();
  rr(g, x + p, y + p, s - 2 * p, s - 2 * p, s * .24); g.fillStyle = P.dk; g.fill();
  rr(g, x + p, y + p, s - 2 * p, s - 2 * p - s * .1, s * .24);
  const gr = g.createLinearGradient(0, y, 0, y + s); gr.addColorStop(0, '#fff'); gr.addColorStop(.18, P.col); gr.addColorStop(1, P.col); g.fillStyle = gr; g.fill();
  g.fillStyle = 'rgba(255,255,255,.45)'; rr(g, x + s * .18, y + s * .12, s * .3, s * .1, s * .05); g.fill();
  furnIcon(g, P.ic, x + s / 2, y + s / 2, s * .9, P.dk);
  g.globalAlpha = 1;
}

const blocks = {
  icon: '🛋️', winIcon: '🌿', dbg: 5,
  texts: {
    title: 'Praxis einrichten',
    intro: 'Deine InVita-Praxis braucht Möbel! Schieb und dreh die Teile, bis eine Reihe lückenlos voll ist. Räum 5 Reihen auf, bevor das Zimmer überquillt.',
    win: 'Liege, Kräuterregal, Lampe: alles an seinem Platz. Deine Praxis sieht aus wie aus dem Katalog, nur viel gemütlicher.',
    lose: 'Das Zimmer ist voll bis unter die Decke. Kurz lüften und nochmal!'
  },
  run(A) {
    const COLS = 8, ROWS = 13, goal = A.easy ? 3 : 5;
    const cLines = A.chip('Reihen', '0/' + goal);
    const cNext = A.chip('Nächstes', null); cNext.el.querySelector('b').remove();
    const nc = h('canvas', null, null, cNext.el); nc.width = 88; nc.height = 52; nc.style.cssText = 'width:44px;height:26px';
    const ng = nc.getContext('2d'); ng.setTransform(2, 0, 0, 2, 0, 0);
    const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(-1));
    const P = Parts(); let bag = [], cur = null, nxt, lines = 0, pieces = 0, acc = 0, clearing = null, shake = 0, L = {}, bgc = null;
    const nextP = () => { if (!bag.length) { bag = [0, 1, 2, 3, 4, 5, 6]; for (let i = 6; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } } return bag.pop(); };
    const shape = (p, r) => { let c = PIECES[p].c.map(a => a.slice()); const n = PIECES[p].b; for (let i = 0; i < r % 4; i++) c = c.map(([x, y]) => [n - 1 - y, x]); return c; };
    const fits = (c, x, y) => c.every(([cx, cy]) => { const X = x + cx, Y = y + cy; return X >= 0 && X < COLS && Y < ROWS && (Y < 0 || grid[Y][X] < 0); });
    const drawNext = () => {
      ng.clearRect(0, 0, 44, 26); const c = shape(nxt, 0), s = 9.5;
      const xs = c.map(a => a[0]), ys = c.map(a => a[1]), w = Math.max(...xs) - Math.min(...xs) + 1, hh = Math.max(...ys) - Math.min(...ys) + 1;
      c.forEach(([x, y]) => blockCell(ng, 22 - w * s / 2 + (x - Math.min(...xs)) * s, 13 - hh * s / 2 + (y - Math.min(...ys)) * s, s, PIECES[nxt]));
    };
    nxt = nextP();
    const lose = () => { snd(A.S, 'buzz'); shake = .5; A.end(false, lines); };
    const spawn = () => {
      const p = nxt; nxt = nextP(); drawNext();
      const c = shape(p, 0); cur = { p, r: 0, x: Math.floor((COLS - PIECES[p].b) / 2), y: -Math.min(...c.map(a => a[1])) };
      if (!fits(c, cur.x, cur.y)) { cur = null; lose(); }
    };
    const cells = () => shape(cur.p, cur.r);
    const move = dx => { if (!cur || A.over || clearing) return false; if (fits(cells(), cur.x + dx, cur.y)) { cur.x += dx; snd(A.S, 'tone', 520, .04, 'sine', .05); return true; } return false; };
    const rotate = () => {
      if (!cur || A.over || clearing) return; const c = shape(cur.p, cur.r + 1);
      for (const k of [0, -1, 1, -2, 2]) if (fits(c, cur.x + k, cur.y)) { cur.x += k; cur.r = (cur.r + 1) % 4; snd(A.S, 'tap'); return; }
      for (const k of [0, -1, 1]) if (fits(c, cur.x + k, cur.y - 1)) { cur.x += k; cur.y -= 1; cur.r = (cur.r + 1) % 4; snd(A.S, 'tap'); return; }
    };
    const ghostY = () => { let y = cur.y; while (fits(cells(), cur.x, y + 1)) y++; return y; };
    const lock = () => {
      const c = cells(); let over = false;
      c.forEach(([x, y]) => { const X = cur.x + x, Y = cur.y + y; if (Y < 0) over = true; else grid[Y][X] = cur.p; });
      pieces++; snd(A.S, 'place');
      c.forEach(([x, y]) => P.burst(L.ox + (cur.x + x + .5) * L.cs, L.oy + (cur.y + y + 1) * L.cs, 2, { sp: 50, up: 40, g: 200, r: 2.5, cols: ['#fff', '#f2e2c9'] }));
      cur = null; if (over) return lose();
      const full = []; for (let y = 0; y < ROWS; y++) if (grid[y].every(v => v >= 0)) full.push(y);
      if (full.length) { clearing = { rows: full, t: 0 }; snd(A.S, 'success'); } else spawn();
    };
    const drop = () => {
      if (!cur || A.over || clearing) return; const gy = ghostY();
      for (let y = cur.y; y < gy; y += 1) if (y % 2 === 0) cells().forEach(([cx, cy]) => P.burst(L.ox + (cur.x + cx + .5) * L.cs, L.oy + (y + cy + .5) * L.cs, 1, { sp: 10, g: 0, r: 2, life: .3, cols: ['rgba(255,255,255,.8)'] }));
      cur.y = gy; shake = .12; snd(A.S, 'whoosh'); lock(); acc = 0;
    };
    const interval = () => Math.max(.34, (A.easy ? 1.2 : .9) - lines * .08 - pieces * .005);

    const V = mkCanvas(A.sess, A.stage, (V) => {
      const cs = Math.max(6, Math.floor(Math.min((V.W - 20) / COLS, (V.H - 14) / ROWS))); L = { cs, ox: Math.round((V.W - cs * COLS) / 2), oy: Math.round((V.H - cs * ROWS) / 2) + 2 };
      bgc = offscreen(V.W, V.H, V.dpr); const g = bgc.g, { ox, oy } = L, BW = cs * COLS, BH = cs * ROWS;
      const wall = g.createLinearGradient(0, 0, 0, V.H); wall.addColorStop(0, '#fdeef1'); wall.addColorStop(1, '#f9e3d6'); g.fillStyle = wall; g.fillRect(0, 0, V.W, V.H);
      g.fillStyle = 'rgba(242,139,179,.08)'; for (let x = 0; x < V.W; x += 22) g.fillRect(x, 0, 11, V.H);
      g.fillStyle = 'rgba(120,70,60,.18)'; rr(g, ox - 9, oy - 9, BW + 18, BH + 20, 18); g.fill();
      g.fillStyle = '#fff'; rr(g, ox - 8, oy - 8, BW + 16, BH + 16, 16); g.fill();
      g.save(); rr(g, ox, oy, BW, BH, 10); g.clip();
      const R = rng(4), ph = cs * .55;
      for (let r = 0, y = oy; y < oy + BH; r++, y += ph) {
        let x = ox - R() * cs * 3;
        while (x < ox + BW) {
          const w = cs * rand(2.2, 3.6), l = 84 + R() * 6; g.fillStyle = `hsl(${32 + R() * 6},${38 + R() * 10}%,${l}%)`; g.fillRect(x, y, w, ph);
          g.strokeStyle = 'rgba(150,95,55,.12)'; g.lineWidth = 1; for (let k = 0; k < 2; k++) { g.beginPath(); const yy = y + ph * (.3 + k * .35); g.moveTo(x + 4, yy); g.bezierCurveTo(x + w * .3, yy - 2, x + w * .6, yy + 2, x + w - 4, yy); g.stroke(); }
          g.fillStyle = 'rgba(140,90,50,.25)'; g.fillRect(x + w - 1, y, 1.5, ph); x += w;
        }
        g.fillStyle = 'rgba(140,90,50,.22)'; g.fillRect(ox, y + ph - 1, BW, 1.2);
      }
      const vg = g.createRadialGradient(ox + BW / 2, oy + BH / 2, BW * .3, ox + BW / 2, oy + BH / 2, BH * .75); vg.addColorStop(0, 'rgba(255,255,255,0)'); vg.addColorStop(1, 'rgba(120,70,40,.18)');
      g.fillStyle = vg; g.fillRect(ox, oy, BW, BH);
      g.fillStyle = 'rgba(255,255,255,.08)'; for (let x = 0; x < COLS; x++) for (let y = 0; y < ROWS; y++) { g.beginPath(); g.arc(ox + x * cs + cs / 2, oy + y * cs + cs / 2, 1.4, 0, 7); g.fill(); }
      g.restore();
    });

    // Steuerung
    const ctrl = h('div', 'mg-ctrl', null, A.wrap);
    const pad = (label, fn, rep) => {
      const b = h('button', 'mg-pad', label, ctrl); b.type = 'button'; let t1 = 0, t2 = 0;
      const stop = () => { b.classList.remove('on'); clearTimeout(t1); clearInterval(t2); };
      A.sess.on(b, 'pointerdown', e => { e.preventDefault(); b.classList.add('on'); fn(); if (rep) t1 = setTimeout(() => { t2 = setInterval(fn, 75); }, 190); });
      ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => A.sess.on(b, ev, stop)); A.sess.add(stop);
    };
    pad('◀', () => move(-1), true); pad('▶', () => move(1), true); pad('⟳', rotate); pad('⤓', drop);
    let sw = null;
    A.sess.on(V.cv, 'pointerdown', e => { const p = pt(e, V.cv); sw = { x: p.x, y: p.y, lx: p.x, t: performance.now(), moved: false, dropped: false }; try { V.cv.setPointerCapture(e.pointerId); } catch (_) { } });
    A.sess.on(V.cv, 'pointermove', e => {
      if (!sw) return; const p = pt(e, V.cv), st = L.cs * .85;
      while (p.x - sw.lx > st) { move(1); sw.lx += st; sw.moved = true; }
      while (sw.lx - p.x > st) { move(-1); sw.lx -= st; sw.moved = true; }
      if (!sw.dropped && p.y - sw.y > L.cs * 2.2 && Math.abs(p.y - sw.y) > Math.abs(p.x - sw.x) * 1.4) { sw.dropped = true; sw.moved = true; drop(); }
    });
    A.sess.on(V.cv, 'pointerup', e => { if (!sw) return; const p = pt(e, V.cv); if (!sw.moved && Math.hypot(p.x - sw.x, p.y - sw.y) < 14 && performance.now() - sw.t < 400) rotate(); sw = null; });
    A.sess.on(V.cv, 'pointercancel', () => sw = null);
    A.sess.on(window, 'keydown', e => {
      const k = e.key; if (k === 'ArrowLeft') move(-1); else if (k === 'ArrowRight') move(1); else if (k === 'ArrowUp' || k === 'x') rotate();
      else if (k === ' ' || k === 'ArrowDown') drop(); else return; e.preventDefault();
    });

    spawn();
    A.sess.loop(dt => {
      if (!A.over) {
        if (clearing) {
          clearing.t += dt;
          if (clearing.t > .36) {
            const rows = clearing.rows; rows.forEach(y => { grid.splice(y, 1); grid.unshift(Array(COLS).fill(-1)); });
            lines += rows.length; cLines.set(Math.min(lines, goal) + '/' + goal, true); clearing = null;
            const cy = L.oy + (rows[0] + .5) * L.cs;
            P.text(rows.length > 1 ? rows.length + ' Reihen! Wow!' : pick(['Aufgeräumt!', 'Schön!', 'Feng Shui!', 'Ordnung!']), V.W / 2, cy, { size: 26, col: ROSED, life: 1.1 });
            if (lines >= goal) { A.end(true, lines, null, 1100); P.burst(V.W / 2, V.H / 2, 60, { sp: 300, up: 100, g: 300, sh: 'h', r: 5 }); }
            else spawn();
          }
        } else if (cur) {
          acc += dt; if (acc >= interval()) { acc = 0; if (fits(cells(), cur.x, cur.y + 1)) cur.y++; else lock(); }
        }
      }
      // Zeichnen
      const g = V.g, { cs, ox, oy } = L; P.step(dt);
      g.clearRect(0, 0, V.W, V.H); g.save();
      if (shake > 0) { shake -= dt; g.translate(rand(-3, 3) * shake * 8, rand(-2, 2) * shake * 8); }
      if (bgc) g.drawImage(bgc.c, 0, 0, V.W, V.H);
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) if (grid[y][x] >= 0) {
        if (clearing && clearing.rows.includes(y)) { const k = clearing.t / .36; g.save(); g.translate(ox + x * cs + cs / 2, oy + y * cs + cs / 2); g.scale(1 - k * .9, 1 - k * .9); blockCell(g, -cs / 2, -cs / 2, cs, PIECES[grid[y][x]]); g.restore(); }
        else blockCell(g, ox + x * cs, oy + y * cs, cs, PIECES[grid[y][x]]);
      }
      if (clearing) clearing.rows.forEach(y => { g.fillStyle = `rgba(255,255,255,${.7 * (1 - clearing.t / .36)})`; rr(g, ox, oy + y * cs, cs * COLS, cs, 8); g.fill(); if (Math.random() < .5) P.burst(ox + rand(0, cs * COLS), oy + (y + .5) * cs, 1, { sh: 's', sp: 60, g: -40, r: 4, cols: [GOLD, '#fff'] }); });
      if (cur && !A.over) {
        const c = cells(), gy = ghostY(), Pp = PIECES[cur.p];
        g.setLineDash([4, 4]); g.lineWidth = 2; g.strokeStyle = Pp.dk;
        c.forEach(([x, y]) => { if (gy + y >= 0) { rr(g, ox + (cur.x + x) * cs + 3, oy + (gy + y) * cs + 3, cs - 6, cs - 6, cs * .2); g.globalAlpha = .55; g.stroke(); g.globalAlpha = .18; g.fillStyle = Pp.col; g.fill(); g.globalAlpha = 1; } });
        g.setLineDash([]);
        c.forEach(([x, y]) => { if (cur.y + y >= 0) blockCell(g, ox + (cur.x + x) * cs, oy + (cur.y + y) * cs, cs, Pp); });
      }
      P.draw(g); g.restore();
    });
  }
};

/* =====================================================================
   2. catch: Sonntagsessen
   ===================================================================== */
const FOOD = ['kartoffel', 'moehre', 'zwiebel', 'lauch', 'petersilie', 'tomate'], JUNK = ['stein', 'socke', 'stiefel', 'ball'];
function drawFood(g, t, s) {
  const u = s / 40; g.lineCap = g.lineJoin = 'round';
  const shine = (x, y, r) => { g.fillStyle = 'rgba(255,255,255,.45)'; ell(g, x * u, y * u, r * u, r * .6 * u, -.6); g.fill(); };
  switch (t) {
    case 'kartoffel': g.fillStyle = '#c99a5f'; ell(g, 0, 0, 17 * u, 13 * u, .3); g.fill(); g.fillStyle = '#a87a45'; [[-6, -3], [5, 4], [8, -5], [-2, 7]].forEach(p => { ell(g, p[0] * u, p[1] * u, 1.6 * u, 1.2 * u); g.fill(); }); shine(-6, -6, 5); break;
    case 'moehre': g.fillStyle = '#6cbf4a'; [[-4, -24, -.4], [0, -26, 0], [4, -24, .4]].forEach(p => { ell(g, p[0] * u, p[1] * u + 8 * u, 2.4 * u, 7 * u, p[2]); g.fill(); });
      g.fillStyle = '#f39a3c'; g.beginPath(); g.moveTo(-8 * u, -14 * u); g.quadraticCurveTo(0, -18 * u, 8 * u, -14 * u); g.lineTo(1 * u, 20 * u); g.quadraticCurveTo(0, 22 * u, -1 * u, 20 * u); g.closePath(); g.fill();
      g.strokeStyle = '#d97a24'; g.lineWidth = 1.4 * u; [[-5, -6, 1, -6], [-3, 3, 2, 3], [-1, 11, 1, 11]].forEach(p => { g.beginPath(); g.moveTo(p[0] * u, p[1] * u); g.lineTo(p[2] * u, p[3] * u); g.stroke(); }); shine(-4, -10, 3); break;
    case 'zwiebel': g.fillStyle = '#e8b25a'; g.beginPath(); g.moveTo(0, -20 * u); g.bezierCurveTo(5 * u, -12 * u, 16 * u, -6 * u, 15 * u, 5 * u); g.bezierCurveTo(14 * u, 15 * u, -14 * u, 15 * u, -15 * u, 5 * u); g.bezierCurveTo(-16 * u, -6 * u, -5 * u, -12 * u, 0, -20 * u); g.fill();
      g.strokeStyle = '#c98b35'; g.lineWidth = 1.4 * u; [-6, 0, 6].forEach(x => { g.beginPath(); g.moveTo(x * .3 * u, -16 * u); g.quadraticCurveTo(x * 1.6 * u, 0, x * u, 13 * u); g.stroke(); });
      g.strokeStyle = '#8a6a40'; [-3, 0, 3].forEach(x => { g.beginPath(); g.moveTo(x * .3 * u, 14 * u); g.lineTo(x * u, 18 * u); g.stroke(); }); shine(-7, -2, 4); break;
    case 'lauch': g.fillStyle = '#f6f3e6'; rr(g, -5 * u, 2 * u, 10 * u, 22 * u, 4 * u); g.fill(); const gr = g.createLinearGradient(0, -26 * u, 0, 4 * u); gr.addColorStop(0, '#3f8f3a'); gr.addColorStop(1, '#a7d97f'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(-5 * u, 4 * u); g.lineTo(-10 * u, -24 * u); g.lineTo(-3 * u, -14 * u); g.lineTo(0, -28 * u); g.lineTo(3 * u, -14 * u); g.lineTo(10 * u, -24 * u); g.lineTo(5 * u, 4 * u); g.closePath(); g.fill();
      g.strokeStyle = '#d8d2bb'; g.lineWidth = 1.2 * u; [-2, 2].forEach(x => { g.beginPath(); g.moveTo(x * u, 22 * u); g.lineTo(x * 1.5 * u, 25 * u); g.stroke(); }); break;
    case 'petersilie': g.strokeStyle = '#4f9a3d'; g.lineWidth = 2 * u; [[-8, -8], [0, -12], [8, -7]].forEach(p => { g.beginPath(); g.moveTo(0, 16 * u); g.quadraticCurveTo(p[0] * .3 * u, 4 * u, p[0] * u, p[1] * u); g.stroke(); });
      [[-8, -8], [0, -12], [8, -7]].forEach(p => { g.fillStyle = '#5fb548'; for (let i = 0; i < 4; i++) { ell(g, (p[0] + Math.cos(i * 1.6) * 4.5) * u, (p[1] + Math.sin(i * 1.6) * 4.5) * u, 4.4 * u, 4 * u); g.fill(); } g.fillStyle = '#7fd062'; ell(g, p[0] * u, p[1] * u, 3.5 * u, 3.5 * u); g.fill(); }); break;
    case 'tomate': g.fillStyle = '#ef5a4c'; ell(g, 0, 2 * u, 17 * u, 15 * u); g.fill(); g.fillStyle = '#d8402f'; ell(g, 4 * u, 6 * u, 10 * u, 9 * u); g.globalAlpha = .4; g.fill(); g.globalAlpha = 1;
      g.fillStyle = '#4f9a3d'; g.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2, r = (i % 2 ? 2.5 : 8) * u; g.lineTo(Math.cos(a) * r, -11 * u + Math.sin(a) * r * .6); } g.closePath(); g.fill(); shine(-7, -3, 4.5); break;
    case 'stein': g.fillStyle = '#e84d5b'; rr(g, -16 * u, -8 * u, 32 * u, 18 * u, 3 * u); g.fill(); g.fillStyle = '#c93644'; g.fillRect(-16 * u, 6 * u, 32 * u, 4 * u);
      [-8, 8].forEach(x => { g.fillStyle = '#c93644'; rr(g, (x - 5) * u, -13 * u, 10 * u, 6 * u, 2 * u); g.fill(); g.fillStyle = '#f37a85'; rr(g, (x - 5) * u, -14 * u, 10 * u, 4 * u, 2 * u); g.fill(); }); break;
    case 'socke': g.save(); g.rotate(.2); g.fillStyle = '#9fd3f0'; g.beginPath(); g.moveTo(-8 * u, -18 * u); g.lineTo(6 * u, -18 * u); g.lineTo(6 * u, 4 * u); g.quadraticCurveTo(18 * u, 6 * u, 16 * u, 14 * u); g.quadraticCurveTo(14 * u, 20 * u, 0, 18 * u); g.quadraticCurveTo(-10 * u, 16 * u, -8 * u, 4 * u); g.closePath(); g.fill();
      g.fillStyle = '#f28bb3'; [-14, -6, 2].forEach(y => g.fillRect(-8 * u, y * u, 14 * u, 3.5 * u)); g.fillStyle = '#fff'; rr(g, -9 * u, -21 * u, 16 * u, 5 * u, 2 * u); g.fill(); g.restore(); break;
    case 'stiefel': g.fillStyle = '#f5c537'; g.beginPath(); g.moveTo(-10 * u, -20 * u); g.lineTo(5 * u, -20 * u); g.lineTo(5 * u, 4 * u); g.quadraticCurveTo(18 * u, 5 * u, 18 * u, 14 * u); g.lineTo(-10 * u, 14 * u); g.closePath(); g.fill();
      g.fillStyle = '#4a3b47'; g.fillRect(-11 * u, 14 * u, 30 * u, 5 * u); g.fillStyle = '#e0a91f'; g.fillRect(-10 * u, -20 * u, 15 * u, 4 * u); g.fillStyle = 'rgba(255,255,255,.5)'; g.fillRect(-7 * u, -14 * u, 3 * u, 18 * u); break;
    case 'ball': g.fillStyle = '#fff'; ell(g, 0, 0, 16 * u, 16 * u); g.fill(); g.strokeStyle = '#4a3b47'; g.lineWidth = 1.5 * u; g.stroke();
      g.fillStyle = '#4a3b47'; const pent = (cx, cy, r, rot) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = rot + i * Math.PI * 2 / 5; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } g.closePath(); g.fill(); };
      pent(0, 0, 5.5 * u, -Math.PI / 2); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; g.save(); g.beginPath(); g.arc(0, 0, 16 * u, 0, 7); g.clip(); pent(Math.cos(a) * 15 * u, Math.sin(a) * 15 * u, 5 * u, a + Math.PI / 5); g.restore(); } break;
  }
}
const catchGame = {
  icon: '🍲', winIcon: '🥕', dbg: 18,
  texts: {
    title: 'Sonntagsessen',
    intro: 'Sonntag in Fronderath bei David, Kimi, Ella, Phil und Max. Zieh den Topf hin und her und fang 18 Zutaten. Spielzeug hat in der Suppe nichts verloren!',
    win: 'Die Suppe dampft, alle haben Nachschlag genommen. Max fragt trotzdem, ob es nächsten Sonntag Nudeln gibt.',
    lose: 'Zu viel Spielzeug im Topf. Die Kinder haben ihre Sachen zurück, auf ein Neues!'
  },
  run(A) {
    const goal = A.easy ? 12 : 18, spd = A.easy ? .72 : 1;
    const cCnt = A.chip('Zutaten', '0/' + goal), cLife = A.chip('Leben', '♥♥♥');
    const P = Parts(); let items = [], caught = 0, lives = 3, potX = 0, tgt = 0, spawnT = .6, shake = 0, bounce = 0, soup = 0, t = 0, said = {}, bg = null;
    const V = mkCanvas(A.sess, A.stage, (V) => {
      if (!potX) potX = tgt = V.W / 2; potX = clamp(potX, 0, V.W); tgt = clamp(tgt, 0, V.W);
      bg = offscreen(V.W, V.H, V.dpr); const g = bg.g, W = V.W, H = V.H;
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#ffe9dc'); gr.addColorStop(1, '#fcdcca'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.35)'; for (let x = 8; x < W; x += 30) for (let y = 10; y < H; y += 30) { heart(g, x + ((y / 30) % 2) * 15, y, 7); g.fill(); }
      const ww = Math.min(W * .56, 260), wx = W / 2 - ww / 2, wy = Math.max(52, H * .08), wh = ww * .62;
      g.fillStyle = '#fff'; rr(g, wx - 8, wy - 8, ww + 16, wh + 16, 16); g.fill();
      const sk = g.createLinearGradient(0, wy, 0, wy + wh); sk.addColorStop(0, '#ffc9a3'); sk.addColorStop(1, '#f7a6c3'); g.fillStyle = sk; rr(g, wx, wy, ww, wh, 10); g.fill();
      g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(wx + ww * .7, wy + wh * .55, wh * .16, 0, 7); g.fill();
      g.fillStyle = '#b8d9a5'; g.beginPath(); g.moveTo(wx, wy + wh); for (let i = 0; i <= 8; i++) g.lineTo(wx + ww * i / 8, wy + wh * (.72 + Math.sin(i * 1.3) * .06)); g.lineTo(wx + ww, wy + wh); g.fill();
      g.fillStyle = '#fff'; g.fillRect(wx + ww / 2 - 3, wy, 6, wh); g.fillRect(wx, wy + wh / 2 - 3, ww, 6);
      g.fillStyle = '#f7b1cb'; [[wx - 14, 1], [wx + ww + 14, -1]].forEach(([x, d]) => { g.beginPath(); g.moveTo(x, wy - 12); g.quadraticCurveTo(x + d * 30, wy + wh * .4, x + d * 8, wy + wh + 10); g.lineTo(x - d * 10, wy + wh + 10); g.lineTo(x - d * 10, wy - 12); g.fill(); });
      for (let i = 0; i < 13; i++) { const x = W * i / 12, k = (i / 12 - .5) * 2, y = 8 + 26 * (1 - k * k); g.fillStyle = [ROSE, GOLD, MINT, '#b9a3e3'][i % 4]; g.beginPath(); g.moveTo(x - 11, y); g.lineTo(x + 11, y + 1); g.lineTo(x, y + 22); g.fill(); }
      g.strokeStyle = 'rgba(74,59,71,.35)'; g.lineWidth = 1.2; g.beginPath(); for (let x = 0; x <= W; x += 6) { const k = (x / W - .5) * 2; g.lineTo(x, 8 + 26 * (1 - k * k)); } g.stroke();
      g.fillStyle = '#c99566'; rr(g, W / 2 - 92, wy + wh + 18, 184, 34, 10); g.fill(); g.strokeStyle = '#a8713d'; g.lineWidth = 2; g.stroke();
      txt(g, 'Sonntag in Fronderath', W / 2, wy + wh + 35.5, 15, '#fff', { w: 600 });
      const ty = H - Math.max(70, H * .11); g.fillStyle = '#fff'; g.fillRect(0, ty, W, H - ty); const cs = 22;
      g.fillStyle = 'rgba(159,220,196,.55)'; for (let x = 0; x < W; x += cs * 2) g.fillRect(x, ty, cs, H - ty); for (let y = ty; y < H; y += cs * 2) g.fillRect(0, y, W, cs);
      g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, ty, W, 5);
      bg.ty = ty;
    });
    const potW = () => clamp(V.W * .3, 104, 150), rimY = () => bg.ty - potW() * .5;
    const setT = e => { tgt = clamp(pt(e, V.cv).x, potW() / 2, V.W - potW() / 2); };
    A.sess.on(V.cv, 'pointerdown', e => { setT(e); try { V.cv.setPointerCapture(e.pointerId); } catch (_) { } });
    A.sess.on(V.cv, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons || e.pressure) setT(e); });
    const keys = {}; A.sess.on(window, 'keydown', e => { keys[e.key] = 1; }); A.sess.on(window, 'keyup', e => { keys[e.key] = 0; });
    const line = (n) => { if (said[n]) return; said[n] = 1; A.toast(n); };
    const JUNKTALK = { stein: 'Kimi: Bauklötze sind keine Croutons!', socke: 'Ella: Hey, das ist meine Socke!', stiefel: 'David: Das ist Phils Gummistiefel! Der ist nicht zum Kochen!', ball: 'Phil: Ball! Meins!' };
    A.sess.loop(dt => {
      t += dt; const W = V.W, H = V.H, pw = potW(), ry = rimY();
      if (keys.ArrowLeft) tgt = clamp(tgt - 520 * dt, pw / 2, W - pw / 2); if (keys.ArrowRight) tgt = clamp(tgt + 520 * dt, pw / 2, W - pw / 2);
      potX += (tgt - potX) * Math.min(1, dt * 16);
      if (!A.over) {
        spawnT -= dt;
        if (spawnT <= 0) {
          spawnT = Math.max(.5, 1.05 - caught * .025) / spd * rand(.8, 1.2);
          const bad = Math.random() < (caught < 2 ? .15 : .32), s = clamp(W * .11, 38, 52);
          items.push({ x: rand(s, W - s), y: -s, s, vy: (150 + caught * 7 + rand(0, 50)) * spd * clamp(H / 700, .8, 1.3), vx: 0, rot: rand(-.3, .3), vr: rand(-1.5, 1.5), type: bad ? pick(JUNK) : pick(FOOD), bad, st: 0 });
        }
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i], py = it.y; it.y += it.vy * dt; it.x += it.vx * dt; it.rot += it.vr * dt;
        if (it.st === 2) { it.vy += 900 * dt; }
        if (it.st === 0 && !A.over && py < ry && it.y >= ry && Math.abs(it.x - potX) < pw * .48) {
          if (it.bad) {
            it.st = 2; it.vy = -380; it.vx = (it.x < potX ? -1 : 1) * 160; it.vr = 9; lives--; shake = .4; snd(A.S, 'buzz');
            cLife.set('♥'.repeat(Math.max(0, lives)) + '♡'.repeat(3 - Math.max(0, lives)), true); line(JUNKTALK[it.type]);
            P.burst(it.x, ry, 10, { sp: 150, up: 80, cols: ['#4a3b47', '#7c6a77'], r: 3 });
            if (lives <= 0) A.end(false, caught, 'Drei Mal Spielzeug erwischt.');
          } else {
            it.st = 1; caught++; bounce = .25; soup = Math.min(1, caught / goal); snd(A.S, 'pick'); cCnt.set(caught + '/' + goal, true);
            P.burst(it.x, ry + 6, 9, { sp: 130, up: 140, g: 600, cols: ['#f2a65a', '#ffd39a', '#fff'], r: 3.5 });
            P.text(pick(['+1', 'Lecker!', 'Mjam!', '+1']), it.x, ry - 30, { size: 20, col: '#e0648f' });
            if (caught === Math.round(goal * .25)) line('Ella: Darf ich gleich umrühren?');
            if (caught === Math.round(goal * .5)) line('David: Riecht schon richtig nach Sonntag!');
            if (caught === Math.round(goal * .8)) line('Kimi: Phil hat die Petersilie entdeckt. Er ist skeptisch.');
            if (caught >= goal) { A.end(true, caught); P.burst(potX, ry, 40, { sh: 'h', sp: 260, up: 200, r: 5 }); }
            items.splice(i, 1); continue;
          }
        }
        if (it.y > H + 80 || it.x < -80 || it.x > W + 80) items.splice(i, 1);
      }
      // Zeichnen
      const g = V.g; P.step(dt); g.clearRect(0, 0, W, H); if (bg) g.drawImage(bg.c, 0, 0, W, H);
      g.save(); if (shake > 0) { shake -= dt; g.translate(Math.sin(t * 60) * shake * 10, 0); }
      // Topf
      const bz = bounce > 0 ? Math.sin(bounce / .25 * Math.PI) * 6 : 0; bounce = Math.max(0, bounce - dt);
      const px = potX, y0 = ry + bz, ph = pw * .55;
      g.fillStyle = 'rgba(0,0,0,.12)'; ell(g, px, bg.ty + 8, pw * .55, 9); g.fill();
      for (let k = 0; k < 3; k++) { g.strokeStyle = `rgba(255,255,255,${.5 * soup + .15})`; g.lineWidth = 5; g.beginPath(); const sx = px + (k - 1) * pw * .25; for (let j = 0; j < 12; j++) { const yy = y0 - 10 - j * 6; g.lineTo(sx + Math.sin(t * 3 + j * .6 + k * 2) * 6, yy); } g.stroke(); }
      g.fillStyle = '#e0648f'; [-1, 1].forEach(d => { rr(g, px + d * pw * .5 - (d > 0 ? 0 : pw * .14), y0 + ph * .18, pw * .14, ph * .16, 6); g.fill(); });
      const pg = g.createLinearGradient(px - pw / 2, 0, px + pw / 2, 0); pg.addColorStop(0, '#e0648f'); pg.addColorStop(.35, '#ff9cc2'); pg.addColorStop(1, '#d9578a');
      g.fillStyle = pg; g.beginPath(); g.moveTo(px - pw / 2, y0); g.lineTo(px + pw / 2, y0); g.lineTo(px + pw * .46, y0 + ph - 12); g.quadraticCurveTo(px + pw * .45, y0 + ph, px + pw * .38, y0 + ph); g.lineTo(px - pw * .38, y0 + ph); g.quadraticCurveTo(px - pw * .45, y0 + ph, px - pw * .46, y0 + ph - 12); g.closePath(); g.fill();
      g.fillStyle = 'rgba(255,255,255,.85)'; [[-.25, .45], [0, .3], [.25, .5], [-.1, .72], [.15, .75]].forEach(([a, b]) => { g.beginPath(); g.arc(px + a * pw, y0 + b * ph, pw * .035, 0, 7); g.fill(); });
      g.fillStyle = '#7a3d55'; ell(g, px, y0, pw * .5, pw * .09); g.fill();
      g.fillStyle = soup > 0 ? `hsl(${32 - soup * 6},85%,${70 - soup * 8}%)` : '#7a3d55'; ell(g, px, y0 + 2, pw * .44, pw * .065); g.fill();
      g.strokeStyle = '#fbe0ea'; g.lineWidth = 5; ell(g, px, y0, pw * .51, pw * .095); g.stroke();
      // Items
      for (const it of items) { g.save(); g.translate(it.x, it.y); g.rotate(it.rot); g.shadowColor = 'rgba(80,40,40,.18)'; g.shadowBlur = 6; g.shadowOffsetY = 3; drawFood(g, it.type, it.s); g.restore(); }
      P.draw(g); g.restore();
    });
  }
};

/* =====================================================================
   3. rhythm: Boogie-Woogie in der Scheune
   ===================================================================== */
const BPM = 150, BEAT = 60 / BPM, BAR = BEAT * 4, SW = BEAT * 2 / 3;
const PROG = [0, 0, 0, 0, 5, 5, 0, 0, 7, 5, 0, 7];
function boogieChart(easy) {
  const R = rng(easy ? 11 : 40), notes = []; let lane = 1;
  const add = t => { if (R() < .72) lane = (lane + (R() < .5 ? 1 : 2)) % 3; notes.push({ t, lane, kind: R() < .55 ? 'heart' : 'shoe' }); };
  for (let b = 1; b <= 24; b++) {
    const t0 = b * BAR, ch2 = b > 12;
    if (easy) { add(t0); add(t0 + 2 * BEAT); if (ch2 && b % 2 === 0) add(t0 + 3 * BEAT); continue; }
    add(t0); add(t0 + 2 * BEAT);
    if (ch2 || b % 2) add(t0 + BEAT);
    if (ch2 || b % 2 === 0) add(t0 + 3 * BEAT);
    if (ch2 && b % 3 === 0) add(t0 + 2 * BEAT + SW);
  }
  notes.sort((a, b) => a.t - b.t); notes.push({ t: 25 * BAR, lane: 1, kind: 'heart', big: true }); return notes;
}
function boogieMusic(S, sess, songStartAudio) {
  const ctx = S?.ctx, master = S?.master; if (!ctx || !master || !ctx.createGain) return;
  const bus = ctx.createGain(); bus.gain.value = .5; bus.connect(master);
  sess.add(() => { try { bus.gain.cancelScheduledValues(0); bus.gain.setValueAtTime(0, ctx.currentTime); bus.disconnect(); } catch (e) { } });
  const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * .5), ctx.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const mf = m => 440 * Math.pow(2, (m - 69) / 12);
  const env = (t, a, d, v, dst) => { const gn = ctx.createGain(); gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(v, t + a); gn.gain.exponentialRampToValueAtTime(.0001, t + a + d); gn.connect(dst || bus); return gn; };
  const osc = (type, f, t, d, dst) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(dst); o.start(t); o.stop(t + d + .05); };
  const noise = (t, d, ftype, fq, v, a = .002) => { const s = ctx.createBufferSource(); s.buffer = nb; const f = ctx.createBiquadFilter(); f.type = ftype; f.frequency.value = fq; s.connect(f); f.connect(env(t, a, d, v)); s.start(t); s.stop(t + d + .05); };
  const I = {
    bass(t, m) { const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 650; lp.connect(env(t, .008, .26, .32)); osc('sawtooth', mf(m), t, .28, lp); osc('sine', mf(m), t, .3, env(t, .008, .28, .25)); },
    keys(t, ms, v = .07, d = .3) { ms.forEach(m => { osc('triangle', mf(m), t, d + .05, env(t, .004, d, v)); osc('square', mf(m) * 2, t, .12, env(t, .003, .1, v * .18)); }); },
    hat(t, v = .05) { noise(t, .04, 'highpass', 7500, v); },
    snare(t) { noise(t, .13, 'bandpass', 1900, .22); osc('triangle', 190, t, .08, env(t, .002, .07, .12)); },
    kick(t) { const o = ctx.createOscillator(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .14); o.connect(env(t, .003, .2, .55)); o.start(t); o.stop(t + .3); },
    crash(t) { noise(t, 1.2, 'highpass', 5000, .12, .005); }
  };
  const ev = [], E = (t, f) => ev.push([t, f]);
  const BASS = [0, 4, 7, 9, 10, 9, 7, 4], CH = { 0: [64, 67, 70, 72], 5: [63, 65, 69, 72], 7: [65, 67, 71, 74] };
  for (let k = 0; k < 4; k++) { E(k * BEAT, t => I.hat(t, .09)); if (k === 3) E(k * BEAT + SW, t => I.hat(t, .05)); }
  E(0, t => I.kick(t)); E(2 * BEAT, t => I.kick(t));
  for (let b = 1; b <= 24; b++) {
    const r = PROG[(b - 1) % 12], t0 = b * BAR, ch = CH[r];
    for (let k = 0; k < 8; k++) { const t = t0 + Math.floor(k / 2) * BEAT + (k % 2 ? SW : 0); E(t, tt => I.bass(tt, 36 + r + BASS[k])); E(t, tt => I.hat(tt, k % 2 ? .035 : .06)); }
    [0, 2].forEach(k => E(t0 + k * BEAT, t => I.kick(t))); [1, 3].forEach(k => E(t0 + k * BEAT, t => I.snare(t)));
    E(t0 + SW, t => I.keys(t, ch)); E(t0 + BEAT + SW, t => I.keys(t, ch, .05, .15)); E(t0 + 2 * BEAT + SW, t => I.keys(t, ch));
    if (b > 12) { E(t0 + 3 * BEAT, t => I.keys(t, [ch[3] + 3], .06, .1)); E(t0 + 3 * BEAT + SW, t => I.keys(t, [ch[3] + 4, ch[3] + 12], .07, .25)); }
    if (b === 12) [0, 1, 2, 3].forEach(k => E(t0 + k * BEAT, t => I.keys(t, [72 + [7, 6, 5, 4][k]], .07, .18)));
  }
  E(25 * BAR, t => { I.kick(t); I.crash(t); I.bass(t, 36); I.bass(t, 24); I.keys(t, [60, 64, 67, 70, 72, 76], .08, 1.6); });
  ev.sort((a, b) => a[0] - b[0]); let i = 0;
  const pump = () => { const now = ctx.currentTime; while (i < ev.length && songStartAudio + ev[i][0] < now + .25) { const at = songStartAudio + ev[i][0]; if (at > now - .02) { try { ev[i][1](Math.max(at, now)); } catch (e) { } } i++; } };
  pump(); sess.iv(pump, 30);
}
function stick(g, x, fy, hh, ph, beat, she, spin, col) {
  const b = Math.abs(Math.sin(ph * Math.PI)), hip = fy - hh * .46 - b * hh * .04, neck = hip - hh * .32, hr = hh * .085;
  g.save(); g.translate(x, 0); g.scale(spin, 1); g.strokeStyle = col; g.fillStyle = col; g.lineWidth = hh * .055; g.lineCap = g.lineJoin = 'round';
  const sw = Math.sin(ph * Math.PI), kick = Math.max(0, Math.sin(beat * Math.PI / 2));
  g.beginPath(); g.moveTo(-hh * .02, hip); g.lineTo(-hh * .1 - sw * hh * .05, hip + hh * .24); g.lineTo(-hh * .12, fy); g.stroke();
  g.beginPath(); g.moveTo(hh * .02, hip); g.lineTo(hh * .1 + kick * hh * .1, hip + hh * .22 - kick * hh * .06); g.lineTo(hh * .12 + kick * hh * .16, fy - kick * hh * .12); g.stroke();
  if (she) { g.beginPath(); g.moveTo(-hh * .03, hip - hh * .08); g.lineTo(hh * .03, hip - hh * .08); g.lineTo(hh * (.17 + b * .05), hip + hh * .17); g.lineTo(-hh * (.17 + b * .05), hip + hh * .17); g.closePath(); g.fill(); }
  g.beginPath(); g.moveTo(0, hip); g.lineTo(sw * hh * .02, neck); g.stroke();
  const sh = neck + hh * .04;
  g.beginPath(); g.moveTo(0, sh); g.lineTo(hh * .16, sh + hh * .05 - b * hh * .06); g.lineTo(hh * .26, sh - hh * .08 - b * hh * .05); g.stroke();
  g.beginPath(); g.moveTo(0, sh); g.lineTo(-hh * .14, sh + hh * .1 - sw * hh * .1); g.lineTo(-hh * .2, sh - hh * .08 - sw * hh * .16); g.stroke();
  g.beginPath(); g.arc(sw * hh * .02, neck - hr * 1.1, hr, 0, 7); g.fill();
  if (she) { g.beginPath(); g.moveTo(-hr * .6, neck - hr * 1.8); g.quadraticCurveTo(-hr * 2.4 - sw * hr, neck - hr * .8, -hr * 1.8 - sw * hr * 1.4, neck + hr * .9); g.lineWidth = hh * .045; g.stroke(); }
  g.restore();
}
function shoe(g, x, y, s) {
  g.beginPath(); g.moveTo(x - s * .5, y - s * .3); g.lineTo(x - s * .18, y - s * .3); g.quadraticCurveTo(x - s * .1, y - s * .05, x + s * .2, y - s * .02);
  g.quadraticCurveTo(x + s * .55, y + s * .02, x + s * .55, y + s * .2); g.lineTo(x - s * .5, y + s * .2); g.closePath();
}
const rhythm = {
  icon: '🪩', winIcon: '🎉', dbg: 88,
  texts: {
    title: 'Boogie in der Scheune',
    intro: 'April, der große 40. von Jannis, die Scheune bebt! Tipp auf die Spur, wenn Herz oder Schuh die leuchtende Linie berührt. Ab 60 Prozent Treffern tanzt die ganze Scheune mit.',
    win: s => `${s} Prozent im Takt! Die Scheune tobt, Jannis ist leicht außer Atem und du siehst mit 40 einfach umwerfend aus.`,
    lose: 'Die Band spielt die Nummer gern nochmal. Einfach locker in den Knien bleiben!'
  },
  run(A) {
    const notes = boogieChart(A.easy), need = A.easy ? .45 : .6, travel = A.easy ? 1.85 : 1.5, WIN_P = A.easy ? .085 : .07, WIN_G = .15;
    const cPct = A.chip('Treffer', '0 %'), cCombo = A.chip('Combo', '0');
    const P = Parts(); let hits = 0, judged = 0, combo = 0, best = 0, flash = [0, 0, 0], lastJ = null, endT = notes[notes.length - 1].t + 1.4;
    const S = A.S, ctx = S?.ctx; let lat = 0;
    try { lat = ctx ? (ctx.outputLatency || ctx.baseLatency || 0) : 0; } catch (e) { }
    const lead = 1.6, p0 = performance.now() + lead * 1000;
    const a0 = ctx ? ctx.currentTime + lead : 0;
    if (ctx && S.master) boogieMusic(S, A.sess, a0);
    // Bild folgt der Uhr des Tons, damit nach einer Unterbrechung nichts auseinanderläuft
    const now = () => (ctx && S.master && ctx.state === 'running') ? (ctx.currentTime - a0 - lat) : (performance.now() - p0) / 1000 - lat;
    let lay = {}, bg = null;
    const V = mkCanvas(A.sess, A.stage, (V) => {
      const W = V.W, H = V.H, lw = Math.min(W * .3, 120), top = H * .34, hit = H - Math.max(96, H * .15);
      lay = { lw, x0: W / 2 - lw * 1.5, top, hit };
      bg = offscreen(W, H, V.dpr); const g = bg.g;
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#3a2232'); gr.addColorStop(.6, '#5a3530'); gr.addColorStop(1, '#4a2b2a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 34) { g.fillStyle = `rgba(255,200,150,${.03 + ((x / 34) % 3) * .015})`; g.fillRect(x, 0, 32, H); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(x + 32, 0, 2, H); }
      g.strokeStyle = '#2a1520'; g.lineWidth = 14; g.beginPath(); g.moveTo(-20, H * .2); g.lineTo(W / 2, -10); g.lineTo(W + 20, H * .2); g.stroke();
      g.lineWidth = 10; g.beginPath(); g.moveTo(0, H * .1); g.lineTo(W, H * .1); g.stroke();
      const fy = top + 2; const fl = g.createLinearGradient(0, fy, 0, H); fl.addColorStop(0, '#7a4a35'); fl.addColorStop(1, '#5a3427'); g.fillStyle = fl; g.fillRect(0, fy, W, H - fy);
      g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 1; for (let i = -8; i <= 8; i++) { g.beginPath(); g.moveTo(W / 2 + i * 14, fy); g.lineTo(W / 2 + i * 90, H); g.stroke(); }
      [[-10, 1], [W + 10, -1]].forEach(([x, d]) => { for (let k = 0; k < 2; k++) { const bx = x + d * (k * 30), by = fy - 26 + k * 34; g.fillStyle = '#e8c35f'; rr(g, bx - 46, by, 92, 40, 10); g.fill(); g.strokeStyle = '#c99d3a'; g.lineWidth = 2; for (let j = 1; j < 4; j++) { g.beginPath(); g.moveTo(bx - 46, by + j * 10); g.lineTo(bx + 46, by + j * 10); g.stroke(); } } });
      g.fillStyle = 'rgba(255,250,243,.07)'; rr(g, lay.x0 - 6, top, lw * 3 + 12, H - top + 20, 18); g.fill();
    });
    const tap = lane => {
      if (A.over) return; flash[lane] = 1; const t = now(); let bestN = null, bd = 9;
      for (const n of notes) { if (n.j || n.lane !== lane) continue; const d = Math.abs(n.t - t); if (d < bd) { bd = d; bestN = n; } if (n.t > t + .5) break; }
      const x = lay.x0 + (lane + .5) * lay.lw;
      if (bestN && bd <= WIN_G) {
        bestN.j = bd <= WIN_P ? 'p' : 'g'; hits++; judged++; combo++; best = Math.max(best, combo);
        lastJ = { s: bestN.j === 'p' ? 'Perfekt!' : 'Gut!', c: bestN.j === 'p' ? GOLD : MINT, t: 0, x };
        P.burst(x, lay.hit, bestN.j === 'p' ? 14 : 8, { sh: bestN.kind === 'heart' ? 'h' : 's', sp: 200, up: 120, g: 300, r: 4, cols: bestN.j === 'p' ? [GOLD, '#fff', ROSE] : [MINT, '#fff'] });
        snd(S, 'tone', bestN.j === 'p' ? 880 : 660, .07, 'triangle', .05); upd();
      }
    };
    const upd = () => { cPct.set(Math.round(hits / Math.max(1, notes.length) * 100) + ' %'); cCombo.set(String(combo), combo > 0 && combo % 10 === 0); };
    A.sess.on(V.cv, 'pointerdown', e => { e.preventDefault(); const x = pt(e, V.cv).x; tap(clamp(Math.floor((x - lay.x0) / lay.lw), 0, 2)); });
    const KM = { a: 0, s: 1, d: 2, j: 0, k: 1, l: 2, ArrowLeft: 0, ArrowDown: 1, ArrowUp: 1, ArrowRight: 2 };
    A.sess.on(window, 'keydown', e => { if (e.repeat) return; const l = KM[e.key]; if (l != null) { e.preventDefault(); tap(l); } });
    const LIGHTS = [];
    A.sess.loop(dt => {
      const t = now(), W = V.W, H = V.H, g = V.g, { lw, x0, top, hit } = lay;
      if (!A.over) {
        for (const n of notes) { if (n.t > t) break; if (!n.j && t - n.t > WIN_G) { n.j = 'm'; judged++; combo = 0; lastJ = { s: 'Daneben', c: '#c9b7c2', t: 0, x: x0 + (n.lane + .5) * lw }; upd(); } }
        if (t > endT) { const pct = hits / notes.length, sc = Math.round(pct * 100); if (pct >= need) A.end(true, sc, null, 600); else A.end(false, sc, `Du hattest ${sc} Prozent, gebraucht werden ${Math.round(need * 100)}.`); }
      }
      P.step(dt); g.clearRect(0, 0, W, H); if (bg) g.drawImage(bg.c, 0, 0, W, H);
      const bt = Math.max(0, t) / BEAT, bph = bt % 1, pulse = t > 0 && t < endT ? Math.pow(1 - bph, 3) : 0;
      // Scheinwerfer
      g.save(); g.globalCompositeOperation = 'lighter';
      [[.25, ROSE, 1], [.75, GOLD, -1]].forEach(([fx, c, d]) => {
        const a = Math.sin(t * .9 * d) * .35, sx = W * fx; g.save(); g.translate(sx, -10); g.rotate(a);
        const lg = g.createLinearGradient(0, 0, 0, H * .7); lg.addColorStop(0, c); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = .13 + pulse * .08; g.fillStyle = lg;
        g.beginPath(); g.moveTo(-8, 0); g.lineTo(8, 0); g.lineTo(W * .22, H * .7); g.lineTo(-W * .22, H * .7); g.closePath(); g.fill(); g.restore();
      });
      g.restore();
      // 40-Ballons
      [['4', W * .14], ['0', W * .86]].forEach(([d, x], i) => {
        const y = H * .14 + Math.sin(t * 1.4 + i) * 5; g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y + 26); g.quadraticCurveTo(x + 8, y + 50, x, y + 70); g.stroke();
        txt(g, d, x, y, Math.min(64, W * .16), GOLD, { stroke: '#a6781c', lw: 5 }); g.fillStyle = 'rgba(255,255,255,.5)'; ell(g, x - 8, y - 14, 4, 8, .3); g.fill();
      });
      // Lichterketten
      for (let s = 0; s < 3; s++) {
        const y0 = H * (.035 + s * .07), sag = 22 + s * 6; g.strokeStyle = 'rgba(30,15,20,.8)'; g.lineWidth = 1.5; g.beginPath();
        for (let x = -10; x <= W + 10; x += 8) { const k = (x / W - .5) * 2; g.lineTo(x, y0 + sag * (1 - k * k) + (s % 2 ? Math.sin(x * .05) * 2 : 0)); } g.stroke();
        for (let i = 0; i < 14; i++) {
          const x = (i + .5 + (s % 2) * .5) * W / 14, k = (x / W - .5) * 2, y = y0 + sag * (1 - k * k) + 5;
          const tw = .55 + .45 * Math.sin(t * 3 + i * 1.7 + s) * ((i + s + Math.floor(bt)) % 3 === 0 ? 1 : .3);
          const c = ['255,214,120', '255,150,190', '160,230,210'][(i + s) % 3];
          const rg = g.createRadialGradient(x, y, 0, x, y, 13); rg.addColorStop(0, `rgba(${c},${.6 * tw})`); rg.addColorStop(1, `rgba(${c},0)`); g.fillStyle = rg; g.fillRect(x - 13, y - 13, 26, 26);
          g.fillStyle = `rgba(${c},${.7 + .3 * tw})`; ell(g, x, y, 3, 4.2); g.fill();
        }
      }
      // Tanzpaar
      const dh = Math.min(H * .17, 130), fy = top - 4, cx = W / 2;
      const glow = g.createRadialGradient(cx, fy - dh * .4, 0, cx, fy - dh * .4, dh * 1.3); glow.addColorStop(0, `rgba(255,190,210,${.28 + pulse * .2})`); glow.addColorStop(1, 'rgba(255,190,210,0)'); g.fillStyle = glow; g.fillRect(cx - dh * 1.4, fy - dh * 1.8, dh * 2.8, dh * 2);
      const bar = Math.floor(bt / 4), spin = (bar % 4 === 3) ? Math.cos(Math.min(1, (bt % 4) / 2) * Math.PI * 2) : 1, sway = Math.sin(bt * Math.PI / 2) * dh * .06;
      g.fillStyle = 'rgba(0,0,0,.25)'; ell(g, cx, fy + 2, dh * .7, 5); g.fill();
      stick(g, cx - dh * .26 + sway, fy, dh, bph, bt, true, spin, '#26141f');
      stick(g, cx + dh * .26 + sway, fy, dh, (bph + .5) % 1, bt + 2, false, -1, '#26141f');
      txt(g, 'Julia', cx - dh * .26 + sway, fy + 14, 11, 'rgba(255,230,240,.7)', { w: 600 }); txt(g, 'Jannis', cx + dh * .26 + sway, fy + 14, 11, 'rgba(255,230,240,.7)', { w: 600 });
      // Spuren
      for (let l = 0; l < 3; l++) {
        const x = x0 + l * lw; flash[l] = Math.max(0, flash[l] - dt * 5);
        const lg = g.createLinearGradient(0, top, 0, hit + 40); lg.addColorStop(0, 'rgba(255,250,243,0)'); lg.addColorStop(1, `rgba(255,250,243,${.14 + flash[l] * .25})`);
        g.fillStyle = lg; rr(g, x + 4, top, lw - 8, H - top, 14); g.fill();
        const rcol = ['#ff9cc2', '#ffd27a', '#a8ecd4'][l];
        g.lineWidth = 4; g.strokeStyle = rcol; g.globalAlpha = .55 + pulse * .45 + flash[l] * .4; g.beginPath(); g.arc(x + lw / 2, hit, lw * .3 + flash[l] * 6, 0, 7); g.stroke(); g.globalAlpha = 1;
        g.fillStyle = `rgba(255,255,255,${.06 + flash[l] * .3})`; g.beginPath(); g.arc(x + lw / 2, hit, lw * .3, 0, 7); g.fill();
      }
      g.fillStyle = `rgba(255,240,200,${.35 + pulse * .4})`; rr(g, x0, hit - 1.5, lw * 3, 3, 2); g.fill();
      // Noten
      for (const n of notes) {
        const dtn = n.t - t; if (dtn > travel) break; if (n.j && n.j !== 'm') continue; if (dtn < -.4) continue;
        const y = hit - dtn / travel * (hit - top), x = x0 + (n.lane + .5) * lw, s = lw * (n.big ? .62 : .46) * (.75 + .25 * clamp(1 - dtn / travel, 0, 1));
        g.globalAlpha = n.j === 'm' ? .35 : clamp((y - top) / 40, 0, 1);
        g.fillStyle = 'rgba(0,0,0,.25)'; ell(g, x + 2, y + s * .35, s * .38, s * .1); g.fill();
        if (n.kind === 'heart') { heart(g, x, y, s); const hg = g.createLinearGradient(0, y - s / 2, 0, y + s / 2); hg.addColorStop(0, '#ffb3cf'); hg.addColorStop(1, ROSED); g.fillStyle = hg; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = 'rgba(255,255,255,.6)'; ell(g, x - s * .2, y - s * .2, s * .08, s * .05, -.6); g.fill(); }
        else { shoe(g, x, y, s); g.fillStyle = '#b9a3e3'; g.fill(); g.lineWidth = 2.5; g.strokeStyle = '#fff'; g.stroke(); g.fillStyle = '#fff'; g.fillRect(x - s * .5, y + s * .12, s * 1.05, s * .08); g.fillStyle = GOLD; g.beginPath(); g.arc(x - s * .3, y - s * .1, s * .07, 0, 7); g.fill(); }
        g.globalAlpha = 1;
      }
      // Anzeige
      if (t < 0) txt(g, 'Bereit?', W / 2, (top + hit) / 2, 34, '#fff', { stroke: ROSED, lw: 7 });
      else if (t < BAR) txt(g, String(Math.floor(t / BEAT) + 1), W / 2, (top + hit) / 2, 56 - bph * 14, '#fff', { stroke: ROSED, lw: 8 });
      if (lastJ) { lastJ.t += dt; const k = lastJ.t; if (k < .7) { g.globalAlpha = 1 - k / .7; txt(g, lastJ.s, lastJ.x, hit - lw * .55 - k * 30, 24 * (k < .1 ? .7 + k * 3 : 1), lastJ.c, { stroke: '#3a2232', lw: 6 }); g.globalAlpha = 1; } }
      if (combo >= 5) txt(g, combo + 'er Combo', W / 2, top + 28, 18 + pulse * 3, '#fff', { stroke: ROSED, lw: 5 });
      P.draw(g);
      const pr = clamp(t / endT, 0, 1); g.fillStyle = 'rgba(255,255,255,.2)'; rr(g, 16, H - 14, W - 32, 5, 3); g.fill(); g.fillStyle = GOLD; rr(g, 16, H - 14, (W - 32) * pr, 5, 3); g.fill();
    });
  }
};

/* =====================================================================
   4. clauses: Vertrag prüfen
   ===================================================================== */
const CLAUSES = [
  { text: 'Die Vergütung beträgt 15 Euro pro Stunde und wird am Ende jedes Einsatzes gezahlt.', bad: false },
  { text: 'Die Babysitterin muss ein echtes Einhorn mitbringen.', bad: true },
  { text: 'Ab 23 Uhr gilt ein Nachtzuschlag von 25 Prozent.', bad: false },
  { text: 'Zwischen zwei Einsätzen liegen mindestens 11 Stunden Ruhezeit.', bad: false },
  { text: 'Zähneputzen ist ab sofort freiwillig.', bad: true },
  { text: 'Die Eltern sind im Notfall jederzeit telefonisch erreichbar. Die Nummern hängen am Kühlschrank.', bad: false },
  { text: 'Eis zum Frühstück ist Pflicht!!!', bad: true },
  { text: 'Die Kinder gehen spätestens um 20 Uhr ins Bett, am Wochenende um 20:30 Uhr.', bad: false },
  { text: 'Medikamente gibt es nur nach ausdrücklicher Absprache mit den Eltern.', bad: false },
  { text: 'Rania bestimmt alles. Amina ein bisschen auch.', bad: true },
];
const HAK_NO = ['Der bleibt drin, der ist rechtlich wasserdicht.', 'Einspruch abgelehnt! Das ist geltendes Recht.', 'Nee nee, den hab ich geschrieben. Mit Füller!', 'Arbeitsrecht ist kein Wunschkonzert, Julia.', 'Den streichst du nur über meine Robe.'];
const HAK_YES = ['Sehr gut. Amina, Rania, wir sprechen uns noch!', 'Gestrichen. Und zwar mit Nachdruck.', 'Genau! Das hält vor keinem Gericht.', 'Raus damit. Ich kenne diese Handschrift…'];
const HAK_SVG = '<svg viewBox="0 0 60 64"><path d="M8 64c0-14 9-20 22-20s22 6 22 20z" fill="#2d3a5a"/><path d="M24 44l6 9 6-9z" fill="#fff"/><path d="M28 47l2 8 2-8z" fill="#e0648f"/>' +
  '<circle cx="30" cy="26" r="15" fill="#2b1d1a"/><circle cx="30" cy="9" r="6.5" fill="#2b1d1a"/><ellipse cx="30" cy="29" rx="11.5" ry="13" fill="#e7b68e"/>' +
  '<path d="M18 25c2-9 9-12 12-12s10 3 12 12c-4-5-9-6-12-6s-8 1-12 6z" fill="#2b1d1a"/><circle cx="25" cy="29" r="3.6" fill="none" stroke="#4a3b47" stroke-width="1.3"/>' +
  '<circle cx="35" cy="29" r="3.6" fill="none" stroke="#4a3b47" stroke-width="1.3"/><path d="M28.6 29h2.8" stroke="#4a3b47" stroke-width="1.2"/><circle cx="25" cy="29.3" r="1.1" fill="#4a3b47"/><circle cx="35" cy="29.3" r="1.1" fill="#4a3b47"/>' +
  '<path d="M26 36c2 2 6 2 8 0" fill="none" stroke="#c2456c" stroke-width="1.6" stroke-linecap="round"/><circle cx="21" cy="34" r="2.2" fill="#f28bb3" opacity=".45"/><circle cx="39" cy="34" r="2.2" fill="#f28bb3" opacity=".45"/></svg>';
const clauses = {
  icon: '📜', winIcon: '✍️', dbg: 100,
  texts: {
    title: 'Vertrag prüfen',
    intro: 'Patentante Hakima hat einen Babysitter-Vertrag aufgesetzt. Amina und Rania haben heimlich mit Buntstift ergänzt. Tipp die unsinnigen Paragraphen an, um sie zu streichen.',
    win: 'Vertrag unterschrieben und wasserdicht. Hakima ist stolz auf dich. Amina und Rania verhandeln schon über einen Nachtrag.',
    lose: 'Hakima: „Wir fangen nochmal ganz von vorne an. Sorgfalt, Julia!“'
  },
  run(A) {
    A.root = A.wrap; A.wrap.parentNode.classList.add('mg-clauses');
    const list = (A.opts.clauses && A.opts.clauses.length ? A.opts.clauses : CLAUSES).map(c => ({ text: String(c.text), bad: !!c.bad }));
    const nBad = list.filter(c => c.bad).length, maxErr = A.easy ? 6 : 3;
    const cLeft = A.chip('Gekritzel', '0/' + nBad), cErr = A.chip('Einwände', '0/' + maxErr);
    const desk = h('div', 'mg-desk', null, A.stage), paper = h('div', 'mg-paper', null, desk);
    const lh = h('div', 'mg-lh', null, paper); h('b', null, 'Kanzlei Hakima', lh); const sm = h('small', null, 'Arbeitsrecht', lh); h('br', null, null, sm); sm.appendChild(document.createTextNode('Büdesheim'));
    h('h3', null, 'Babysitter-Vertrag', paper); h('div', 'sub', 'zwischen Julia & Jannis und der Babysitterin', paper);
    const CR = ['#e0648f', '#2f9fd6', '#38a852', '#f08a1c', '#9b59d0'], DOODLE = ['§ ∞', '§ 99', '§ 7½', '§ 0', '§ !!', '§ 1000'];
    let n = 0, bi = 0, struck = 0, errs = 0; const rows = [];
    list.forEach((c, i) => {
      const r = h('div', 'mg-cl' + (c.bad ? ' bad' : ''), null, paper);
      if (c.bad) { r.style.setProperty('--c', CR[bi % CR.length]); r.style.setProperty('--r', (bi % 2 ? 1.6 : -1.8) + 'deg'); if (A.easy) r.classList.add('hint'); }
      h('span', 'n', c.bad ? DOODLE[bi++ % DOODLE.length] : '§ ' + (++n), r); h('span', 't', c.text + (c.bad ? ' ' + ['♥', '★', '☺', '✿'][i % 4] : ''), r);
      rows.push(r);
      A.sess.on(r, 'pointerdown', e => {
        e.preventDefault(); if (A.over || r.classList.contains('struck')) return;
        if (c.bad) {
          r.classList.add('struck'); r.classList.remove('hint'); struck++; cLeft.set(struck + '/' + nBad, true); snd(A.S, 'pick');
          say(HAK_YES[(struck - 1) % HAK_YES.length]);
          if (struck >= nBad) finish();
        } else {
          errs++; cErr.set(errs + '/' + maxErr, true); snd(A.S, 'buzz'); r.classList.remove('nope'); void r.offsetWidth; r.classList.add('nope');
          say(HAK_NO[(errs - 1) % HAK_NO.length]);
          if (errs >= maxErr) A.end(false, 0, null, 1300);
        }
      });
    });
    const sig = h('div', 'mg-sig', null, paper), ln = h('div', 'line', null, sig); h('small', null, 'Unterschrift Julia', ln);
    ln.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 170 52"><path d="M14 14c8-6 14-4 12 10-2 16-10 24-18 20-6-3-2-10 8-12 9-2 14-4 18-12 1 8 0 16 4 16 4 0 6-8 8-14 0 8-1 14 3 14s6-10 7-24c1 12 0 22 4 22 3 0 4-6 6-10 2 6 8 8 12 3 2-3 1-7-3-6-4 1-4 8 1 9 5 1 8-3 10-6 12 2 32-6 60-4"/></svg>');
    const path = ln.querySelector('path'); const stamp = h('div', 'mg-stamp', 'GEPRÜFT ✓', sig);
    const hak = h('div', 'mg-hak', null, desk); hak.innerHTML = HAK_SVG; const bub = h('div', 'mg-bub', null, hak); h('b', null, 'TANTE HAKIMA', bub); const bt = h('span', null, 'Lies genau, Julia. Kinderschrift erkennt man an den Herzchen.', bub);
    function say(s) { bt.textContent = s; bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop'); A.sess.to(() => bub.classList.remove('pop'), 260); }
    let L0 = 0; try { L0 = path.getTotalLength(); } catch (e) { L0 = 400; }
    path.style.strokeDasharray = L0; path.style.strokeDashoffset = L0;
    function finish() {
      A.over = true; say('Perfekt. Jetzt nur noch unterschreiben.');
      A.sess.to(() => { path.style.transition = 'stroke-dashoffset 1.3s ease-in-out'; path.style.strokeDashoffset = 0; snd(A.S, 'whoosh'); }, 500);
      A.sess.to(() => { stamp.classList.add('on'); snd(A.S, 'place'); say('Rechtskräftig. Ich bin stolz auf dich!'); }, 2000);
      A.sess.to(() => { A.over = false; A.end(true, Math.max(0, 100 - errs * 20), null, 800); }, 2300);
    }
    // Schriftgröße passend machen, damit nichts scrollt
    const fitFont = () => { let fs = 19; paper.style.setProperty('--fs', fs + 'px'); let k = 0; while (paper.scrollHeight > paper.clientHeight + 1 && fs > 9 && k++ < 40) { fs -= .4; paper.style.setProperty('--fs', fs + 'px'); } };
    requestAnimationFrame(fitFont); A.sess.on(window, 'resize', fitFont);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!A.sess.dead) fitFont(); });
  }
};

/* =====================================================================
   5. parking: Volvo ausparken
   ===================================================================== */
const PN = 6, EXIT = 2;
// [x, y, len, horizontal]; Index 0 = Volvo. Optimal: 6, 10, 14 Züge (siehe test/parking_test.js)
const PARK = [
  [[0, 2, 2, 1], [2, 4, 2, 1], [2, 2, 2, 0], [3, 2, 2, 0], [5, 2, 2, 0], [1, 3, 2, 0], [4, 4, 2, 0], [3, 0, 2, 0], [1, 1, 2, 1]],
  [[1, 2, 2, 1], [1, 0, 2, 0], [4, 2, 2, 0], [5, 1, 2, 0], [1, 5, 2, 1], [2, 3, 2, 0], [0, 0, 2, 0], [3, 2, 3, 0], [0, 2, 3, 0], [3, 0, 2, 0], [4, 0, 2, 1], [5, 4, 2, 0]],
  [[0, 2, 2, 1], [3, 4, 2, 1], [0, 4, 2, 0], [5, 0, 2, 0], [3, 1, 2, 0], [4, 0, 2, 0], [3, 3, 2, 1], [2, 4, 2, 0], [2, 2, 2, 0], [1, 0, 3, 1]],
];
function solvePark(cars) { // cars: [{x,y,len,h}] -> [[index, newPos], ...] oder null
  const key = s => s.join(','), start = cars.map(c => c.h ? c.x : c.y), seen = new Map([[key(start), null]]); let q = [start];
  while (q.length) {
    const nq = [];
    for (const s of q) {
      if (s[0] === PN - cars[0].len) { const path = []; let k = key(s); while (seen.get(k)) { const [p, m] = seen.get(k); path.unshift(m); k = p; } return path; }
      const g = new Int8Array(PN * PN).fill(-1);
      cars.forEach((c, i) => { for (let j = 0; j < c.len; j++) g[(c.h ? c.y : s[i] + j) * PN + (c.h ? s[i] + j : c.x)] = i; });
      cars.forEach((c, i) => {
        for (const d of [-1, 1]) {
          let p = s[i];
          for (;;) {
            p += d; const lo = p, hi = p + c.len - 1; if (lo < 0 || hi >= PN) break;
            const cell = d < 0 ? lo : hi; if (g[(c.h ? c.y : cell) * PN + (c.h ? cell : c.x)] !== -1) break;
            const ns = s.slice(); ns[i] = p; const k = key(ns); if (!seen.has(k)) { seen.set(k, [key(s), [i, p]]); nq.push(ns); }
          }
        }
      });
    }
    q = nq;
  }
  return null;
}
const CAR_COLS = ['#f6a9c6', '#9fdcc4', '#f3d27a', '#b9a3e3', '#9fd3f0'];
function drawVehicle(g, v, cs, sel) {
  const L = v.len * cs, Wd = cs, k = v.kind;
  g.save(); g.translate(v.h ? (v.fx + v.len / 2) * cs : (v.x + .5) * cs, v.h ? (v.y + .5) * cs : (v.fy + v.len / 2) * cs); if (!v.h) g.rotate(Math.PI / 2);
  if (v.flip) g.scale(-1, 1);
  const l = L - cs * .14, w = Wd - cs * .18;
  g.fillStyle = 'rgba(40,30,40,.22)'; rr(g, -l / 2 + 3, -w / 2 + 5, l, w, cs * .22); g.fill();
  if (sel) { g.strokeStyle = '#fff'; g.lineWidth = 4; rr(g, -l / 2 - 4, -w / 2 - 4, l + 8, w + 8, cs * .26); g.stroke(); }
  if (k === 'bins') {
    const n = v.len, bw = l / n; for (let i = 0; i < n; i++) {
      const bx = -l / 2 + i * bw + bw / 2, cc = ['#5b6b78', '#4f8fd6', '#3f9a5a', '#c98a2a'][(i + v.ci) % 4];
      g.fillStyle = cc; rr(g, bx - bw * .44, -w * .46, bw * .88, w * .92, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,.18)'; rr(g, bx - bw * .36, -w * .38, bw * .72, w * .5, 6); g.fill();
      g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(bx - bw * .44, w * .28, bw * .88, 4); g.fillStyle = '#333'; g.beginPath(); g.arc(bx - bw * .28, w * .4, 3, 0, 7); g.arc(bx + bw * .28, w * .4, 3, 0, 7); g.fill();
    }
  } else if (k === 'trailer') {
    g.strokeStyle = '#555'; g.lineWidth = 3; g.beginPath(); g.moveTo(l * .36, 0); g.lineTo(l / 2 + 2, 0); g.stroke();
    g.fillStyle = '#333'; rr(g, -l * .18, -w / 2 - 3, l * .26, 7, 3); g.fill(); rr(g, -l * .18, w / 2 - 4, l * .26, 7, 3); g.fill();
    g.fillStyle = '#ff8a3d'; rr(g, -l / 2 + 4, -w * .42, l * .8, w * .84, cs * .25); g.fill(); g.fillStyle = '#ffd23f'; rr(g, -l / 2 + 4, -w * .42, l * .3, w * .84, cs * .22); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; rr(g, -l * .12, -w * .3, l * .3, w * .6, 8); g.fill();
    g.strokeStyle = '#555'; g.lineWidth = 2; g.beginPath(); g.moveTo(-l * .4, -w * .2); g.lineTo(-l * .4, -w * .7); g.stroke(); g.fillStyle = '#ff5a8a'; g.beginPath(); g.moveTo(-l * .4, -w * .7); g.lineTo(-l * .28, -w * .62); g.lineTo(-l * .4, -w * .54); g.fill();
  } else if (k === 'bobby') {
    const s = Math.min(l, cs * 1.5) / 2; g.fillStyle = '#222'; [[-.55, -1], [.55, -1], [-.55, 1], [.55, 1]].forEach(([a, b]) => { rr(g, a * s - s * .2, b * w * .36 - w * .09, s * .4, w * .18, 4); g.fill(); });
    g.fillStyle = '#e8413c'; rr(g, -s * .85, -w * .3, s * 1.7, w * .6, w * .28); g.fill(); g.fillStyle = '#ff7a6e'; rr(g, -s * .7, -w * .22, s * .6, w * .44, w * .2); g.fill();
    g.fillStyle = '#ffd23f'; rr(g, -s * .2, -w * .2, s * .45, w * .4, 8); g.fill(); g.fillStyle = '#fff'; g.fillRect(s * .4, -w * .22, 4, w * .44);
    g.fillStyle = '#fff'; g.beginPath(); g.arc(s * .82, -w * .18, 3, 0, 7); g.arc(s * .82, w * .18, 3, 0, 7); g.fill();
  } else {
    const isV = k === 'volvo', van = k === 'van', col = isV ? '#1d3461' : k === 'daniel' ? '#c8ced6' : van ? '#fbf7ee' : CAR_COLS[v.ci % CAR_COLS.length];
    const r = cs * .24; g.fillStyle = '#2b2b33'; [[-.3, -1], [.3, -1], [-.3, 1], [.3, 1]].forEach(([a, b]) => { rr(g, a * l - cs * .14, b * w / 2 - cs * .06, cs * .28, cs * .12, 3); g.fill(); });
    const bg = g.createLinearGradient(0, -w / 2, 0, w / 2); bg.addColorStop(0, col); bg.addColorStop(.5, isV ? '#2a4a85' : col); bg.addColorStop(1, col);
    g.fillStyle = bg; rr(g, -l / 2, -w / 2, l, w, r); g.fill(); g.strokeStyle = 'rgba(0,0,0,.15)'; g.lineWidth = 1.5; g.stroke();
    if (van) {
      g.fillStyle = '#f5c537'; g.fillRect(-l / 2 + 4, -w * .08, l * .7, w * .16); g.fillStyle = '#e9e3d6'; rr(g, -l / 2 + 6, -w * .38, l * .66, w * .76, 6); g.fill();
      txt(g, 'PAKETE', -l * .14, 0, cs * .2, '#c99a1d', { w: 700 }); g.fillStyle = '#5a7590'; rr(g, l * .24, -w * .38, l * .1, w * .76, 5); g.fill();
    } else {
      g.fillStyle = isV ? '#8fb3e8' : '#4c5f7a'; g.globalAlpha = .9; rr(g, l * .02, -w * .36, l * .16, w * .72, 6); g.fill(); rr(g, -l * .4, -w * .33, l * .1, w * .66, 5); g.fill(); g.globalAlpha = 1;
      g.fillStyle = 'rgba(255,255,255,.18)'; rr(g, -l * .28, -w * .34, l * .28, w * .68, 6); g.fill();
      if (isV) { g.strokeStyle = '#c9d3e0'; g.lineWidth = 2; [-1, 1].forEach(d => { g.beginPath(); g.moveTo(-l * .3, d * w * .28); g.lineTo(0, d * w * .28); g.stroke(); });
        txt(g, 'VOLVO', l * .33, 0, Math.min(cs * .19, 14), '#e8eef7', { w: 700 }); }
      if (k === 'daniel') txt(g, 'D', -l * .14, 0, cs * .26, 'rgba(74,59,71,.55)', { w: 700 });
    }
    g.fillStyle = '#fff6c4'; [-1, 1].forEach(d => { ell(g, l / 2 - 3, d * w * .32, 3, 5); g.fill(); });
    g.fillStyle = '#ff5a5a'; [-1, 1].forEach(d => { rr(g, -l / 2, d * w * .32 - 4, 3, 8, 1); g.fill(); });
  }
  g.restore();
}
const parking = {
  icon: '🚙', winIcon: '🏁', dbg: 10,
  texts: {
    title: 'Volvo ausparken',
    intro: 'Büdesheim, Hakimas Einfahrt. Alle haben kreuz und quer geparkt! Schieb die Fahrzeuge in Fahrtrichtung, bis der blaue Volvo rechts durch die Ausfahrt passt.',
    win: 'Freie Fahrt! Der Volvo ist draußen, und Daniel tut so, als hätte er nie quer geparkt.',
    lose: 'Probier es nochmal, die Einfahrt läuft nicht weg.'
  },
  run(A) {
    const lv = A.easy ? 0 : clamp(A.opts.level ?? 1, 0, 2) | 0, opt = [6, 10, 14][lv];
    const cMv = A.chip('Züge', '0'), cOpt = A.chip('Ideal', String(opt));
    const mk = () => { let ci = 0, dn = false; return PARK[lv].map((a, i) => {
      let kind = i === 0 ? 'volvo' : a[2] === 3 ? 'van' : !dn ? (dn = true, 'daniel') : ['bins', 'trailer', 'car', 'bobby', 'car', 'bins'][(ci++) % 6];
      return { x: a[0], y: a[1], len: a[2], h: !!a[3], kind, fx: a[0], fy: a[1], ci: i, flip: i > 0 && i % 2 === 0 };
    }); };
    let cars = mk(), moves = 0, drag = null, anim = null, L = {}, bg = null, out = 0; const P = Parts();
    const V = mkCanvas(A.sess, A.stage, (V) => {
      const W = V.W, H = V.H, bs = Math.floor(Math.min(W - 92, H - 40, 460) / 6) * 6, cs = bs / 6; L = { cs, ox: Math.round((W - bs) / 2 - 24), oy: Math.round((H - bs) / 2) };
      bg = offscreen(W, H, V.dpr); const g = bg.g, { ox, oy } = L;
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#bfe6b0'); gr.addColorStop(1, '#a8d898'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      const R = rng(9); for (let i = 0; i < 90; i++) { const x = R() * W, y = R() * H; g.fillStyle = ['#fff', '#ffd1e1', '#fff3b0'][i % 3]; g.beginPath(); for (let p = 0; p < 5; p++) { g.arc(x + Math.cos(p * 1.26) * 3, y + Math.sin(p * 1.26) * 3, 2.4, 0, 7); } g.fill(); g.fillStyle = GOLD; g.beginPath(); g.arc(x, y, 1.5, 0, 7); g.fill(); }
      g.fillStyle = '#cfd3d8'; g.fillRect(ox + bs, oy + EXIT * cs - 6, W - ox - bs, cs + 12); g.fillStyle = '#b5bac2'; g.fillRect(ox + bs, oy + EXIT * cs - 6, W, 4); g.fillRect(ox + bs, oy + (EXIT + 1) * cs + 2, W, 4);
      g.fillStyle = 'rgba(255,255,255,.9)'; for (let x = ox + bs + 14; x < W; x += 26) g.fillRect(x, oy + (EXIT + .5) * cs - 2, 13, 4);
      g.fillStyle = 'rgba(40,60,30,.25)'; rr(g, ox - 12, oy - 8, bs + 24, bs + 24, 22); g.fill();
      g.fillStyle = '#5fae5a'; rr(g, ox - 14, oy - 14, bs + 28, bs + 28, 22); g.fill();
      g.fillStyle = '#e9e4dc'; rr(g, ox - 2, oy - 2, bs + 4, bs + 4, 12); g.fill();
      for (let y = 0; y < 12; y++) for (let x = 0; x < 12; x++) { g.fillStyle = (x + y) % 2 ? '#ddd6cc' : '#e6e0d6'; rr(g, ox + x * cs / 2 + 1, oy + y * cs / 2 + 1, cs / 2 - 2, cs / 2 - 2, 3); g.fill(); }
      g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.setLineDash([6, 6]); for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(ox + i * cs, oy + 4); g.lineTo(ox + i * cs, oy + bs - 4); g.stroke(); } g.setLineDash([]);
      g.fillStyle = '#e9e4dc'; g.fillRect(ox + bs - 2, oy + EXIT * cs + 2, 18, cs - 4);
      g.fillStyle = '#4f9a4a'; for (let i = 0; i < 26; i++) { const a = i / 26; const pts = [[ox - 14 + a * (bs + 28), oy - 14], [ox - 14 + a * (bs + 28), oy + bs + 14], [ox - 14, oy - 14 + a * (bs + 28)]]; pts.forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }); const ry = oy - 14 + a * (bs + 28); if (ry < oy + EXIT * cs - 8 || ry > oy + (EXIT + 1) * cs + 8) { g.beginPath(); g.arc(ox + bs + 14, ry, 9, 0, 7); g.fill(); } }
      txt(g, 'Ausfahrt', (ox + bs + 14 + W) / 2, oy + (EXIT + 1) * cs + 26, 13, '#3d6b35', { w: 600, stroke: '#fff', lw: 4 });
      txt(g, 'Einfahrt Büdesheim', ox + bs / 2, oy + bs + 30, 13, '#3d6b35', { w: 600, stroke: '#fff', lw: 4 });
    });
    const occ = (skip) => { const o = new Int8Array(36).fill(-1); cars.forEach((c, i) => { if (i === skip) return; for (let j = 0; j < c.len; j++) o[(c.h ? c.y : c.y + j) * 6 + (c.h ? c.x + j : c.x)] = i; }); return o; };
    const range = i => { const c = cars[i], o = occ(i); let lo = c.h ? c.x : c.y, hi = lo; const free = p => { const x = c.h ? p : c.x, y = c.h ? c.y : p; return o[y * 6 + x] === -1; };
      while (lo - 1 >= 0 && free(lo - 1)) lo--; while (hi + c.len < 6 && free(hi + c.len)) hi++; return [lo, hi]; };
    const at = (x, y) => { const X = Math.floor((x - L.ox) / L.cs), Y = Math.floor((y - L.oy) / L.cs); if (X < 0 || Y < 0 || X > 5 || Y > 5) return -1; return occ(-1)[Y * 6 + X]; };
    const commit = (i, p) => { const c = cars[i], old = c.h ? c.x : c.y; if (c.h) c.x = p; else c.y = p; c.fx = c.x; c.fy = c.y; if (p !== old) { moves++; cMv.set(String(moves), true); snd(A.S, 'place'); } if (i === 0 && c.x === 4) win(); };
    const win = () => { A.over = true; out = .001; snd(A.S, 'whoosh'); A.toast('Hakima: Danke, Julia! Ich bin pünktlich wie nie.'); };
    A.sess.on(V.cv, 'pointerdown', e => {
      if (A.over || anim) return; const p = pt(e, V.cv), i = at(p.x, p.y); if (i < 0) return; const c = cars[i];
      drag = { i, s: c.h ? p.x : p.y, p0: c.h ? c.x : c.y, r: range(i) }; snd(A.S, 'tap'); try { V.cv.setPointerCapture(e.pointerId); } catch (_) { }
    });
    A.sess.on(V.cv, 'pointermove', e => { if (!drag) return; const c = cars[drag.i], p = pt(e, V.cv), d = ((c.h ? p.x : p.y) - drag.s) / L.cs; const v = clamp(drag.p0 + d, drag.r[0], drag.r[1]); if (c.h) c.fx = v; else c.fy = v; });
    const up = () => { if (!drag) return; const c = cars[drag.i], v = Math.round(c.h ? c.fx : c.fy); anim = { i: drag.i, from: c.h ? c.fx : c.fy, to: v, t: 0, d: .12 }; drag = null; };
    A.sess.on(V.cv, 'pointerup', up); A.sess.on(V.cv, 'pointercancel', up);
    const ctrl = h('div', 'mg-ctrl', null, A.wrap);
    const b1 = h('button', 'mg-pad wide', '↺ Zurücksetzen', ctrl), b2 = h('button', 'mg-pad wide', '💡 Tipp', ctrl);
    A.sess.on(b1, 'click', () => { if (A.over || anim) return; cars = mk(); moves = 0; cMv.set('0', true); snd(A.S, 'whoosh'); });
    A.sess.on(b2, 'click', () => {
      if (A.over || anim || drag) return; const sol = solvePark(cars); if (!sol || !sol.length) return; const [i, p] = sol[0], c = cars[i];
      anim = { i, from: c.h ? c.x : c.y, to: p, t: 0, d: .35 }; A.toast(sol.length === 1 ? 'Daniel: Jetzt nur noch der Volvo!' : `Daniel: Noch ${sol.length} Züge, wenn du mich fragst.`, 1800);
    });
    A.sess.loop(dt => {
      if (anim) { anim.t += dt; const k = Math.min(1, anim.t / anim.d), e = 1 - Math.pow(1 - k, 3), c = cars[anim.i], v = anim.from + (anim.to - anim.from) * e; if (c.h) c.fx = v; else c.fy = v; if (k >= 1) { const a = anim; anim = null; commit(a.i, a.to); } }
      if (out) { out += dt; const c = cars[0]; c.fx = 4 + Math.pow(out, 2) * 9; if (Math.random() < .6) P.burst(L.ox + c.fx * L.cs, L.oy + 2.5 * L.cs, 1, { cols: ['rgba(200,200,210,.8)'], sp: 30, g: -30, r: 6, life: .6 }); if (out > 1 && !A.end._d) { A.end._d = 1; A.over = false; A.end(true, moves, null, 300); } }
      const g = V.g, { cs, ox, oy } = L; P.step(dt); g.clearRect(0, 0, V.W, V.H); if (bg) g.drawImage(bg.c, 0, 0, V.W, V.H);
      const pulse = .5 + .5 * Math.sin(performance.now() / 300);
      g.fillStyle = `rgba(233,185,73,${.25 + pulse * .25})`; g.beginPath(); const ax = ox + 6 * cs + 18, ay = oy + 2.5 * cs; g.moveTo(ax, ay - 12); g.lineTo(ax + 16, ay); g.lineTo(ax, ay + 12); g.fill();
      g.save(); g.translate(ox, oy); cars.forEach((c, i) => { if (i) drawVehicle(g, c, cs, drag && drag.i === i); }); drawVehicle(g, cars[0], cs, drag && drag.i === 0); g.restore();
      P.draw(g);
    });
  }
};

/* =====================================================================
   6. aufguss: Saunaaufguss
   ===================================================================== */
const AUF_LINES = ['Zisch! Der erste Aufguss sitzt.', 'Uff. Wird hier gerade nur die Sauna heiß?', 'Jannis tut so, als würde er nicht hinschauen.', 'Handtuch locker halten, Julia. Nur das Handtuch.', 'Niemand muss heute früh ins Bett. Nur so als Info.', 'Hitzewarnung! Ab hier wird es privat.'];
const aufguss = {
  icon: '🧖‍♀️', winIcon: '🔥', loseIcon: '💨', dbg: 6,
  texts: {
    title: 'Saunaaufguss',
    intro: 'Neptunbad, nur ihr zwei und viel Dampf. Tipp, wenn der Zeiger im goldenen Bereich ist, und wedel die heiße Luft rüber zu Jannis. 6 perfekte Aufgüsse!',
    win: 'Ein Aufguss für die Geschichtsbücher. Die Sauna ist offiziell zu klein für so viel Knistern.',
    lose: 'Zu viel heiße Luft, zu wenig Dampf. Nochmal schön einheizen!'
  },
  run(A) {
    A.wrap.parentNode.style.background = '#3a2420';
    const goal = A.easy ? 4 : 6, maxMiss = A.easy ? 5 : 3;
    const cHeat = A.chip('Hitze', '0 %'), cMiss = A.chip('Patzer', '0/' + maxMiss);
    const P = Parts(); let hits = 0, miss = 0, ph = 0, zc = .5, wave = 0, t = 0, heat = 0, shown = 0, bg = null, L = {}, flashMiss = 0;
    const zw = () => Math.max(A.easy ? .2 : .11, (A.easy ? .34 : .26) - hits * (A.easy ? .025 : .03)), speed = () => (A.easy ? 1.8 : 2.2) + hits * (A.easy ? .3 : .45);
    const newZone = () => { const w = zw(); zc = rand(w / 2 + .04, 1 - w / 2 - .04); };
    const V = mkCanvas(A.sess, A.stage, (V) => {
      const W = V.W, H = V.H; L = { bw: Math.min(W * .84, 380), by: H - Math.max(64, H * .1), bench: H * .62 };
      bg = offscreen(W, H, V.dpr); const g = bg.g;
      const R = rng(3), sh = 26; for (let y = 0; y < H; y += sh) { const l = 52 + R() * 8; g.fillStyle = `hsl(28,${55 + R() * 10}%,${l}%)`; g.fillRect(0, y, W, sh - 2); g.fillStyle = 'rgba(80,40,20,.35)'; g.fillRect(0, y + sh - 2, W, 2); g.fillStyle = 'rgba(255,230,190,.12)'; g.fillRect(0, y, W, 3);
        g.strokeStyle = 'rgba(110,60,30,.18)'; g.lineWidth = 1; for (let k = 0; k < 3; k++) { const x0 = R() * W; g.beginPath(); g.moveTo(x0, y + 8 + k * 5); g.bezierCurveTo(x0 + 40, y + 6 + k * 5, x0 + 80, y + 12 + k * 5, x0 + 140, y + 8 + k * 5); g.stroke(); } }
      const by = L.bench; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, by + 18, W, 14);
      for (let k = 0; k < 2; k++) { const y = by + k * 70; const bgd = g.createLinearGradient(0, y, 0, y + 22); bgd.addColorStop(0, '#e9b27a'); bgd.addColorStop(1, '#b97a45'); g.fillStyle = bgd; g.fillRect(0, y, W, 22); g.fillStyle = 'rgba(80,40,20,.3)'; for (let x = 0; x < W; x += 60) g.fillRect(x, y, 2, 22); g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(0, y + 22, W, 46); }
      const ox = W * .1, oy = by - 30; g.fillStyle = '#5b5552'; rr(g, ox - 34, oy - 20, 68, 70, 8); g.fill(); g.fillStyle = '#3f3a38'; rr(g, ox - 34, oy - 20, 68, 10, 4); g.fill();
      for (let i = 0; i < 9; i++) { const sx = ox - 24 + (i % 5) * 12 + (i > 4 ? 6 : 0), sy = oy - 26 - (i > 4 ? 9 : 0); g.fillStyle = ['#7a6f6a', '#8b807a', '#6a605c'][i % 3]; ell(g, sx, sy, 8, 6); g.fill(); }
      const bx = W * .9, byy = by - 22; g.fillStyle = '#b97a45'; g.beginPath(); g.moveTo(bx - 20, byy - 20); g.lineTo(bx + 20, byy - 20); g.lineTo(bx + 15, byy + 18); g.lineTo(bx - 15, byy + 18); g.fill(); g.fillStyle = '#8a5a30'; g.fillRect(bx - 20, byy - 8, 40, 4); g.fillRect(bx - 18, byy + 6, 36, 4);
      g.strokeStyle = '#8a5a30'; g.lineWidth = 4; g.beginPath(); g.moveTo(bx + 4, byy - 18); g.lineTo(bx - 18, byy - 50); g.stroke();
      const sx = W * .24, sy = H * .34; g.fillStyle = 'rgba(0,0,0,.25)'; rr(g, sx - 70, sy - 16, 144, 44, 12); g.fill(); g.fillStyle = '#7a4a2a'; rr(g, sx - 72, sy - 20, 144, 44, 12); g.fill(); g.strokeStyle = '#c98a55'; g.lineWidth = 2; rr(g, sx - 66, sy - 14, 132, 32, 8); g.stroke();
      txt(g, 'Neptunbad', sx, sy + 2, 18, '#ffe2b8', { w: 600 });
      const lx = W * .62, ly = H * .12; g.strokeStyle = '#3a2216'; g.lineWidth = 2; g.beginPath(); g.moveTo(lx, 0); g.lineTo(lx, ly - 14); g.stroke();
      const lg2 = g.createRadialGradient(lx, ly, 0, lx, ly, 90); lg2.addColorStop(0, 'rgba(255,200,120,.55)'); lg2.addColorStop(1, 'rgba(255,200,120,0)'); g.fillStyle = lg2; g.fillRect(lx - 90, ly - 90, 180, 180);
      g.fillStyle = '#8a5a30'; g.beginPath(); g.moveTo(lx - 22, ly + 4); g.lineTo(lx + 22, ly + 4); g.lineTo(lx + 12, ly - 16); g.lineTo(lx - 12, ly - 16); g.closePath(); g.fill(); g.fillStyle = '#ffe9b0'; ell(g, lx, ly + 5, 12, 4); g.fill();
      const vg = g.createRadialGradient(W / 2, H * .45, H * .2, W / 2, H * .45, H * .8); vg.addColorStop(0, 'rgba(255,170,90,0)'); vg.addColorStop(1, 'rgba(40,10,5,.55)'); g.fillStyle = vg; g.fillRect(0, 0, W, H);
    });
    const person = (g, x, y, s, she, tilt, blush) => {
      g.save(); g.translate(x, y); g.rotate(tilt);
      g.fillStyle = '#fff'; rr(g, -s * .55, s * .2, s * 1.1, s * 1.1, s * .35); g.fill(); g.fillStyle = she ? '#ffd0e0' : '#cfe9ff'; for (let k = 0; k < 3; k++) g.fillRect(-s * .55, s * (.45 + k * .28), s * 1.1, s * .1);
      g.fillStyle = '#f0c29a'; ell(g, 0, s * .27, s * .18, s * .12); g.fill(); g.fillStyle = '#f0c29a'; ell(g, 0, -s * .12, s * .36, s * .4); g.fill();
      g.fillStyle = she ? '#fff' : '#5a3a2a';
      if (she) { ell(g, 0, -s * .44, s * .42, s * .2); g.fill(); g.beginPath(); g.arc(s * .1, -s * .6, s * .16, 0, 7); g.fill(); g.fillStyle = '#ffd0e0'; g.fillRect(-s * .4, -s * .42, s * .8, s * .05); }
      else { ell(g, 0, -s * .4, s * .36, s * .14); g.fill(); }
      g.fillStyle = `rgba(242,110,150,${.2 + blush * .55})`; ell(g, -s * .19, -s * .03, s * .09, s * .055); g.fill(); ell(g, s * .19, -s * .03, s * .09, s * .055); g.fill();
      g.strokeStyle = '#4a3b47'; g.lineWidth = s * .04; g.lineCap = 'round'; [-1, 1].forEach(d => { g.beginPath(); g.arc(d * s * .13, -s * .14, s * .055, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); });
      g.beginPath(); g.arc(0, s * .03, s * .08, .2, Math.PI - .2); g.stroke(); g.restore();
    };
    const tap = () => {
      if (A.over) return; const p = .5 + .5 * Math.sin(ph), w = zw(), W = V.W, H = V.H;
      if (Math.abs(p - zc) <= w / 2) {
        hits++; heat = hits / goal; wave = 1; snd(A.S, 'whoosh'); snd(A.S, 'tone', 300 + hits * 80, .2, 'sine', .06);
        for (let i = 0; i < 26; i++) P.a.push({ x: W * .12 + rand(-20, 20), y: L.bench - 50, vx: rand(20, 200), vy: rand(-140, -40), t: 0, life: rand(1.4, 2.4), r: rand(14, 26), col: '#fff', g: -10, sh: 'steam', drag: .8 });
        P.burst(W / 2, H * .3, 10, { sh: 'h', sp: 120, up: 60, g: -40, r: 5, cols: [ROSE, '#ffd0e0', GOLD] });
        A.toast(AUF_LINES[Math.min(AUF_LINES.length - 1, Math.round((hits - 1) * (AUF_LINES.length - 1) / Math.max(1, goal - 1)))], 2600);
        cHeat.set(Math.round(heat * 100) + ' %', true);
        if (hits >= goal) { A.end(true, hits, null, 1700); for (let i = 0; i < 40; i++) P.a.push({ x: rand(0, W), y: rand(H * .3, H), vx: rand(-30, 30), vy: rand(-80, -20), t: 0, life: rand(1.5, 2.5), r: rand(30, 50), col: '#fff', g: 0, sh: 'steam' }); }
        else newZone();
      } else {
        miss++; flashMiss = 1; snd(A.S, 'buzz'); cMiss.set(miss + '/' + maxMiss, true); A.toast(pick(['Daneben! Das war nur heiße Luft.', 'Zu hastig! Erst atmen, dann wedeln.', 'Fast. Das Handtuch hat kurz gezögert.']), 1500);
        if (miss >= maxMiss) A.end(false, hits);
      }
    };
    A.sess.on(V.cv, 'pointerdown', e => { e.preventDefault(); tap(); });
    A.sess.on(window, 'keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); tap(); } });
    newZone();
    A.sess.loop(dt => {
      t += dt; if (!A.over) ph += dt * speed(); shown += (heat - shown) * Math.min(1, dt * 3); wave = Math.max(0, wave - dt * 1.4); flashMiss = Math.max(0, flashMiss - dt * 3);
      if (Math.random() < .25 + shown * .5) P.a.push({ x: V.W * .1 + rand(-20, 20), y: L.bench - 56, vx: rand(-10, 30), vy: rand(-50, -25), t: 0, life: rand(2, 3), r: rand(8, 16), col: '#fff', g: -5, sh: 'steam' });
      const g = V.g, W = V.W, H = V.H; P.step(dt); g.clearRect(0, 0, W, H); if (bg) g.drawImage(bg.c, 0, 0, W, H);
      g.fillStyle = `rgba(255,120,60,${.06 + shown * .14 + Math.sin(t * 2) * .02})`; g.fillRect(0, 0, W, H);
      const glow = g.createRadialGradient(W * .1, L.bench - 50, 0, W * .1, L.bench - 50, 60); glow.addColorStop(0, `rgba(255,120,40,${.5 + shown * .4})`); glow.addColorStop(1, 'rgba(255,120,40,0)'); g.fillStyle = glow; g.fillRect(0, L.bench - 120, W * .3, 140);
      // Thermometer
      const tx = W - 34, ty = H * .06, th = Math.min(H * .3, 200); g.fillStyle = '#fffaf3'; rr(g, tx - 13, ty - 6, 26, th + 30, 13); g.fill(); g.fillStyle = '#f0e2d8'; rr(g, tx - 5, ty, 10, th, 5); g.fill();
      const fh = th * (.12 + shown * .88); const tg = g.createLinearGradient(0, ty + th, 0, ty); tg.addColorStop(0, GOLD); tg.addColorStop(1, '#ff4d4d'); g.fillStyle = tg; rr(g, tx - 5, ty + th - fh, 10, fh + 6, 5); g.fill();
      g.beginPath(); g.arc(tx, ty + th + 10, 10, 0, 7); g.fillStyle = '#ff6a4d'; g.fill(); txt(g, Math.round(70 + shown * 40) + '°', tx, ty + th + 34, 14, '#fff', { stroke: '#7a3a20', lw: 4 });
      // Paar
      const s = Math.min(W * .2, 86), lean = shown * .16;
      person(g, W * .42, L.bench - s * 1.2, s, true, lean, shown); person(g, W * .62, L.bench - s * 1.2, s * 1.06, false, -lean * .9, shown * .8);
      if (shown > .3) { g.fillStyle = `rgba(242,139,179,${(shown - .3) * 1.2})`; heart(g, W * .52, L.bench - s * 1.75 + Math.sin(t * 3) * 4, 14 + shown * 8); g.fill(); }
      // Handtuch
      const hx = W * .55, hy = H * .24, sw = wave > 0 ? Math.sin((1 - wave) * Math.PI * 3) * wave : Math.sin(t * 2) * .08;
      g.save(); g.translate(hx, hy); g.rotate(sw * .9); const tw = Math.min(W * .4, 170), tH = 44;
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-tw / 2, 0); for (let i = 0; i <= 10; i++) g.lineTo(-tw / 2 + tw * i / 10, Math.sin(t * 6 + i * .8) * (3 + wave * 10)); for (let i = 10; i >= 0; i--) g.lineTo(-tw / 2 + tw * i / 10, tH + Math.sin(t * 6 + i * .8 + 1) * (3 + wave * 10)); g.closePath(); g.fill();
      g.fillStyle = ROSE; [.25, .75].forEach(k => g.fillRect(-tw / 2 + 4, tH * k - 3 + Math.sin(t * 6) * 2, tw - 8, 5));
      g.fillStyle = '#f0c29a'; g.strokeStyle = '#d9a27a'; g.lineWidth = 1.5; ell(g, -tw / 2 - 4, tH / 2, 13, 15); g.fill(); g.stroke(); for (let f = 0; f < 4; f++) { ell(g, -tw / 2 + 6, tH / 2 - 9 + f * 6, 6, 3.2); g.fill(); g.stroke(); }
      g.fillStyle = '#f0c29a'; g.fillRect(-tw / 2 - 40, tH / 2 - 7, 30, 14); g.restore();
      P.draw(g);
      // Leiste
      const bw = L.bw, bx = (W - bw) / 2, by = L.by, bh = 34, w = zw(), p = .5 + .5 * Math.sin(ph);
      g.fillStyle = 'rgba(0,0,0,.3)'; rr(g, bx - 4, by - 2, bw + 8, bh + 10, 20); g.fill();
      g.fillStyle = flashMiss > 0 ? `rgb(255,${250 - flashMiss * 90},${243 - flashMiss * 90})` : CREAM; rr(g, bx - 4, by - 4, bw + 8, bh + 8, 20); g.fill();
      const zg = g.createLinearGradient(0, by, 0, by + bh); zg.addColorStop(0, '#ffe07a'); zg.addColorStop(1, GOLD); g.fillStyle = zg; rr(g, bx + (zc - w / 2) * bw, by, w * bw, bh, 12); g.fill();
      g.fillStyle = 'rgba(255,255,255,.55)'; rr(g, bx + (zc - w / 2) * bw + 4, by + 4, w * bw - 8, 7, 4); g.fill();
      const px = bx + p * bw; g.fillStyle = ROSED; g.beginPath(); g.moveTo(px - 11, by - 14); g.lineTo(px + 11, by - 14); g.lineTo(px, by + 4); g.closePath(); g.fill(); g.fillRect(px - 2.5, by, 5, bh); g.beginPath(); g.arc(px, by - 16, 7, 0, 7); g.fill();
      txt(g, 'Tippen zum Wedeln', W / 2, by + bh + 22, 14, 'rgba(255,240,225,.85)', { w: 500 });
    });
  }
};

const GAMES = { blocks, catch: catchGame, rhythm, clauses, parking, aufguss };
const MINI = window.MINI = window.MINI || {};
Object.assign(MINI, { play, games: Object.keys(GAMES), _debugWin: MINI._debugWin || false, _parking: { levels: PARK, solve: solvePark }, _chart: boogieChart });
})();
