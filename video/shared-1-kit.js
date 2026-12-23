window.W ||= {};
// Les heures : ciel haut, ciel bas, roche éclairée, roche à l'ombre, avant-plan, soleil
W.hours = () => { const g = W.col('ground'), n = W.col('night'), d = W.col('day'), k = W.col('dusk'), r = W.col('rock'), a = W.col('accent'), p = W.col('peach'), s = W.col('second'), w = W.col('paper'); return {
  aube: { a: FX.mixHex(g, k, .18), b: FX.mixHex(p, w, .45), lit: FX.mixHex(r, p, .55), dark: FX.mixHex(r, n, .25), haze: p, near: n, sun: [.72, .5], sunc: FX.mixHex(a, w, .55), snow: w },
  matin: { a: d, b: FX.mixHex(p, w, .5), lit: FX.mixHex(r, w, .5), dark: FX.mixHex(r, d, .35), haze: FX.mixHex(d, w, .6), near: FX.mixHex(n, d, .3), sun: [.8, .16], sunc: w, snow: w },
  soir: { a: FX.mixHex(g, a, .3), b: FX.mixHex(a, w, .5), lit: FX.mixHex(r, a, .45), dark: FX.mixHex(r, n, .4), haze: FX.mixHex(a, p, .5), near: n, sun: [.22, .42], sunc: FX.mixHex(a, w, .5), snow: FX.mixHex(p, w, .5) },
  crepuscule: { a: FX.mixHex(n, k, .25), b: FX.mixHex(k, g, .55), lit: FX.mixHex(k, n, .35), dark: FX.mixHex(n, k, .25), haze: k, near: FX.mixHex(n, s, .5), sun: [.55, .62], sunc: g, snow: FX.mixHex(g, k, .3), stars: 60 },
  nuit: { a: s, b: FX.mixHex(n, k, .35), lit: FX.mixHex(n, k, .3), dark: FX.mixHex(n, s, .5), haze: FX.mixHex(n, k, .4), near: FX.shade(s, -.25), sun: [.82, .17], sunc: FX.mixHex(p, w, .5), snow: FX.mixHex(n, p, .55), stars: 260 } }; };
W.peak = (g, x, base, ww, hh, H, seed) => {
  const r = FX.rng(seed), n = 9, L = [], R = [], M = [], top = base - hh;
  for (let i = 0; i <= n; i++) { const k = i / n; L.push([x - ww * k * (1 + .1 * (r() - .5)), top + hh * k + (i && i < n ? (r() - .5) * hh * .07 : 0)]); R.push([x + ww * k * (1 + .1 * (r() - .5)), top + hh * k + (i && i < n ? (r() - .5) * hh * .07 : 0)]); M.push([x + ww * (.1 * k + (i ? (r() - .5) * .14 : 0)), top + hh * k]); }
  const poly = p => { g.beginPath(); p.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.closePath(); };
  g.fillStyle = FX.lin(g, 0, top, 0, base, H.lit, FX.mixHex(H.lit, H.haze, .7)); poly([...L, ...M.slice().reverse()]); g.fill();
  g.fillStyle = FX.lin(g, 0, top, 0, base, H.dark, FX.mixHex(H.dark, H.haze, .6)); poly([...R, ...M.slice().reverse()]); g.fill();
  g.save(); poly([...L, ...R.slice().reverse()]); g.clip();
  for (let i = 0; i < 26; i++) { const k = .2 + r() * .75, sx = x + (r() - .5) * 1.7 * ww * k, sy = top + hh * k; g.strokeStyle = FX.rgba(sx < x ? H.dark : H.lit, .22); g.lineWidth = 2 + r() * 5; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + (sx < x ? -1 : 1) * hh * .1, sy + hh * (.08 + r() * .1)); g.stroke(); }
  const sn = (side, col) => { const p = [[x, top - 4]]; for (let i = 0; i <= 6; i++) { const k = i / 6; p.push([x + side * ww * .4 * (1 - k), top + hh * (.34 - .1 * k) + (i % 2 ? hh * .07 : -hh * .02)]); } p.push([x, top + hh * .2]); g.fillStyle = col; poly(p); g.fill(); };
  sn(-1, H.snow); sn(1, FX.mixHex(H.snow, H.dark, .35)); g.restore();
};
W.pine = (g, x, y, h, col, lit) => { for (let i = 0; i < 4; i++) { const w = h * (.12 + i * .07), t = y - h + i * h * .2; g.fillStyle = col; g.beginPath(); g.moveTo(x, t); g.quadraticCurveTo(x + w * .5, t + h * .2, x + w, t + h * .34); g.quadraticCurveTo(x, t + h * .28, x - w, t + h * .34); g.quadraticCurveTo(x - w * .5, t + h * .2, x, t); g.fill(); g.fillStyle = FX.rgba(lit, .22); g.beginPath(); g.moveTo(x, t); g.quadraticCurveTo(x - w * .5, t + h * .2, x - w, t + h * .34); g.lineTo(x - w * .2, t + h * .28); g.fill(); } g.fillStyle = col; g.fillRect(x - h * .025, y - h * .1, h * .05, h * .12); };
W.view = (g, w, h, H, low = .78) => {   // un paysage entier, peint une fois
  g.fillStyle = FX.lin(g, 0, 0, 0, h * .8, H.a, H.b); g.fillRect(0, 0, w, h);
  const r = FX.rng(11); for (let i = 0; i < (H.stars || 0); i++) { g.fillStyle = FX.rgba(W.col('peach'), .35 + r() * .6); g.beginPath(); g.arc(r() * w, r() * h * .55, 1 + r() * 2.2, 0, FX.TAU); g.fill(); }
  const sx = w * H.sun[0], sy = h * H.sun[1]; FX.glow(g, sx, sy, h * .75, H.sunc, .55); FX.glow(g, sx, sy, h * .25, H.sunc, .6); g.fillStyle = H.sunc; g.beginPath(); g.arc(sx, sy, h * .045, 0, FX.TAU); g.fill();
  for (let i = 0; i < 9; i++) { const cx = r() * w, cy = h * (.08 + r() * .3), cw = 180 + r() * 320; for (let j = 0; j < 7; j++) { g.save(); g.translate(cx + (r() - .5) * cw, cy + r() * 16); g.scale(1, .22); FX.glow(g, 0, 0, 90 + r() * 90, H.snow, H.stars ? .12 : .4); g.restore(); } }
  const far = { ...H, lit: FX.mixHex(H.lit, H.haze, .55), dark: FX.mixHex(H.dark, H.haze, .5), snow: FX.mixHex(H.snow, H.haze, .3) };
  for (let i = 0; i < 9; i++) W.peak(g, w * (i + .5 + (r() - .5) * .5) / 9, h * .72, w * (.09 + r() * .05), h * (.16 + r() * .16), far, 20 + i);
  g.fillStyle = FX.lin(g, 0, h * .45, 0, h * .72, FX.rgba(H.haze, 0).replace(/^/, '') && [0, H.haze + '00'], [1, H.haze + 'aa']); g.fillRect(0, h * .45, w, h * .27);
  [[.1, .3, .2], [.4, .42, .19], [.64, .33, .17], [.92, .46, .2]].forEach(([x, hh, ww], i) => W.peak(g, w * x, h * .8, w * ww, h * hh, H, 50 + i));
  g.fillStyle = FX.lin(g, 0, h * .6, 0, h * .84, [0, H.haze + '00'], [1, H.haze + 'cc']); g.fillRect(0, h * .6, w, h * .24);
  for (let q = 0; q < 2; q++) { const col = FX.mixHex(H.near, H.haze, .42 - q * .27), y0 = h * (low + q * .08); g.fillStyle = FX.lin(g, 0, y0 - 40, 0, h, col, FX.mixHex(col, H.near, .6)); g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 24) g.lineTo(x, y0 + FX.noise(x / 420, q * 7) * h * .05); g.lineTo(w, h); g.fill();
    for (let i = 0; i < 70; i++) { const x = r() * w, y = y0 + FX.noise(x / 420, q * 7) * h * .05 + 14 + r() * 40; W.pine(g, x, y, (46 + r() * 60) * (1 + q * .5), FX.mixHex(col, H.near, .35 + r() * .4), H.sunc); } }
};
W.back = (c, f, hour, blur) => { const H = W.hours()[hour], d = g => W.view(g, f.W, f.H, H); c.drawImage(blur ? FX.lens('fond-' + hour + blur, f, f.W, f.H, blur, d) : W.layer('fond-' + hour, f, f.W, f.H, d), 0, 0, f.W, f.H); };
W.drift = (c, f, hour) => { const H = W.hours()[hour], r = FX.rng(5); for (let i = 0; i < 34; i++) { const s = .4 + r(), x = ((r() * f.W + f.T * 26 * s) % (f.W + 80)) - 40, y = r() * f.H + Math.sin(f.T * .5 + i) * 18; FX.glow(c, x, y, 5 + s * 7, H.sunc, .45); } };
W.finish = (c, f) => { FX.vignette(c, f, .16, W.col('second')); FX.grain(c, f, .03); };
W.hut = (c, x, y, s, on, T) => {   // le refuge, posé par sa base en x, y
  const m = W.col('main'), k = W.col('second'), p = W.col('peach'), a = W.col('accent'); c.save(); c.translate(x, y); c.scale(s, s);
  for (let i = 0; i < 9; i++) { const q = ((T * .25 + i / 9) % 1); c.globalAlpha = .35 * (1 - q); FX.glow(c, 62 + q * 70 + Math.sin(T + i) * 5, -205 - q * 120, 14 + q * 34, p, .7); } c.globalAlpha = 1;
  c.fillStyle = FX.lin(c, -110, 0, 30, 0, FX.mixHex(p, W.col('paper'), .25), FX.shade(p, -.12)); c.fillRect(-120, -100, 150, 100); c.fillStyle = FX.lin(c, 30, 0, 125, 0, FX.shade(p, -.25), FX.shade(p, -.42)); c.fillRect(30, -100, 95, 100);
  const r = FX.rng(8); for (let i = 0; i < 46; i++) { const u = -116 + r() * 225, v = -94 + r() * 84; c.fillStyle = FX.rgba(k, .06 + r() * .1); c.beginPath(); c.roundRect(u, v, 12 + r() * 14, 7 + r() * 5, 3); c.fill(); }
  c.fillStyle = FX.shade(p, -.5); c.fillRect(52, -190, 24, 60); c.fillStyle = k; c.fillRect(48, -196, 32, 9);
  c.fillStyle = FX.lin(c, 0, -180, 0, -94, FX.shade(m, .12), m); c.beginPath(); c.moveTo(-142, -94); c.lineTo(-76, -176); c.lineTo(78, -176); c.lineTo(30, -94); c.fill(); c.fillStyle = FX.shade(m, -.32); c.beginPath(); c.moveTo(78, -176); c.lineTo(146, -94); c.lineTo(30, -94); c.fill();
  c.strokeStyle = FX.rgba(k, .22); c.lineWidth = 2; for (let i = 1; i < 5; i++) { c.beginPath(); c.moveTo(-142 + i * 13, -94 - i * 16.4); c.lineTo(30 + i * 9.6, -94 - i * 16.4); c.stroke(); }
  c.fillStyle = FX.rgba(k, .28); c.fillRect(-120, -94, 245, 8);
  for (const [u, w, h] of [[-98, 34, 34], [-40, 34, 34]]) { c.fillStyle = k; c.fillRect(u - 4, -74, w + 8, h + 8); c.fillStyle = FX.mixHex(FX.mixHex(k, W.col('day'), .4), a, on); c.fillRect(u, -70, w, h); c.fillStyle = k; c.fillRect(u + w / 2 - 1.5, -70, 3, h); c.fillRect(u, -70 + h / 2 - 1.5, w, 3); if (on > .02) FX.glow(c, u + w / 2, -53, 70, a, .7 * on); }
  c.fillStyle = FX.shade(m, -.55); c.fillRect(62, -66, 36, 66); c.fillStyle = a; c.beginPath(); c.arc(91, -32, 3, 0, FX.TAU); c.fill(); c.restore();
};
// Le sentier : 25 étapes, à l'échelle s, décalé de ox
W.pt = (i, s = 1, ox = 0) => [(130 + i * 66) * s - ox, 1080 - (1080 - (890 - i * 17.5 + 40 * Math.sin(i * 1.15))) * (s > 1 ? 1 : 1)];
W.hill = (c, f, hour, s, ox, p) => {
  const H = W.hours()[hour], n = H.near; c.beginPath(); c.moveTo(-10, f.H + 10); for (let u = -8; u <= 34; u += .2) { const [x, y] = W.pt(u, s, ox); if (x > -200 && x < f.W + 200) c.lineTo(x, u > 24 ? W.pt(24, s, ox)[1] + (u - 24) * 26 : y); } c.lineTo(f.W + 10, f.H + 10); c.closePath(); c.fillStyle = FX.lin(c, 0, 420, 0, f.H, FX.mixHex(n, H.haze, .16), n); c.fill();
  c.save(); c.clip(); const r = FX.rng(3); for (let i = 0; i < 90; i++) { const u = r() * 32 - 3, [x, y] = W.pt(u, s, ox); if (x > -80 && x < f.W + 80) { const yy = (u > 24 ? W.pt(24, s, ox)[1] + (u - 24) * 26 : y) + 120 + r() * 340; W.pine(c, x, yy, 60 + r() * 60, FX.mixHex(n, W.col('second'), .5), H.sunc); } } c.restore();
  c.lineCap = 'round'; c.lineWidth = 5; c.setLineDash([2, 15]); const path = (a, b, col) => { c.strokeStyle = col; c.beginPath(); for (let u = a; u <= b + .001; u += .1) { const [x, y] = W.pt(u, s, ox); u === a ? c.moveTo(x, y) : c.lineTo(x, y); } c.stroke(); };
  path(0, 24, W.col('paper')); c.setLineDash([]); if (p > 0) path(0, Math.min(24, p), W.col('accent'));
};
W.marks = (kit, into) => { const m = []; for (let i = 0; i < 25; i++) { const e = kit.el('div', { class: 'mark', text: String(i + 1) }); into.append(e); m.push(e); } return (p, s = 1, ox = 0) => m.forEach((e, i) => { const [x, y] = W.pt(i, s, ox), k = Math.max(0, Math.min(1, (p - i) * 2 + 1)); e.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + (1 + .35 * Math.sin(Math.PI * k)) + ')'; e.style.background = k > .5 ? 'var(--main)' : 'var(--paper)'; e.style.color = k > .5 ? 'var(--paper)' : 'var(--second)'; }); };
W.refuge = '<svg viewBox="0 0 800 500" style="display:block;width:100%;border-radius:12px"><rect width="800" height="500" style="fill:var(--ground)"/><circle cx="620" cy="150" r="42" style="fill:var(--cream)"/><path d="M0 300 L120 200 L210 260 L340 130 L450 250 L560 180 L690 280 L800 220 V500 H0Z" style="fill:var(--rock)"/><path d="M340 130 L390 184 L352 178 L330 196 L306 170Z" style="fill:var(--paper)"/><path d="M0 370 Q150 290 300 350 T600 330 T800 360 V500 H0Z" style="fill:var(--plum)"/><g transform="translate(330 270)"><path d="M0 60H190V150H0Z" style="fill:var(--peach)"/><path d="M-22 66 L62 0 H150 L214 66Z" style="fill:var(--main)"/><path d="M24 84h30v30H24zM74 84h30v30H74z" style="fill:var(--accent)"/><path d="M138 96h30v54h-30z" style="fill:var(--night)"/></g><path d="M0 430 Q200 380 420 420 T800 410 V500 H0Z" style="fill:var(--night)"/></svg>';
// Un décor d'écran : fond flou, écran, titre
W.stage = (kit, hour, title, lit, html) => { const g = kit.h('<div class="ground"></div>'); kit.stage.append(g); const bg = FX.backdrop(kit, { into: g, flat: 'var(--ground)', label: 'La montagne' }), p = bg.paint((c, d, f) => { W.back(c, f, hour, 16); W.drift(c, f, hour); W.finish(c, f); }); g.append(kit.h('<div class="words' + (lit ? ' lit' : '') + '" style="left:110px;top:78px;max-width:1700px"><h2 class="line">' + title + '</h2></div>'), kit.h(html)); return { g, paint: t => p({ t }), q: s => g.querySelector(s), title: g.querySelector('.words'), ui: g.querySelector('.ui') }; };
W.typed = (el, full, t, a, b) => { el.textContent = full.slice(0, Math.round(full.length * Math.max(0, Math.min(1, (t - a) / (b - a))))); };
