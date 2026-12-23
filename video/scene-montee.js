const { seg, eo, eio, lerp } = kit;
const S = 2.1, OX = p => Math.max(0, Math.min(2300, (130 + p * 66) * S - 900));
const CAMPS = [[2, 'HTML'], [7, 'CSS'], [18, 'Bootstrap'], [22.4, 'Sass']];
kit.scene('montee', {
  init(kit) {
    const g = kit.h('<div class="ground"></div>'); kit.stage.append(g);
    const bg = FX.backdrop(kit, { into: g, flat: 'var(--dusk)', label: 'Le sentier au crépuscule' });
    this.back = bg.paint((c, d, f) => { const ox = OX(d.p), H = W.hours().crepuscule; c.save(); c.translate(-ox * .06, 0); c.drawImage(W.layer('fond-large', f, 2100, f.H, x => W.view(x, 2100, f.H, H)), 0, 0, 2100, f.H); c.restore(); W.drift(c, f, 'crepuscule'); W.hill(c, f, 'crepuscule', S, ox, d.p); const [x, y] = W.pt(24, S, ox); W.hut(c, x + 130, y + 26, 1.5, .5, f.T); W.finish(c, f); });
    this.set = W.marks(kit, g);
    this.c = CAMPS.map(([i, n]) => { const e = kit.h('<p class="line lit" style="position:absolute;left:0;top:0;white-space:nowrap">' + n + '</p>'); g.append(e); return e; });
    g.append(kit.h('<div class="words lit" style="left:110px;top:90px;max-width:1500px"><h2 class="line">25 étapes, dans l’ordre que tu veux</h2></div>'));
  },
  render(t) {
    const p = lerp(2, 24, eio(seg(t, .5, 4.2))), ox = OX(p);
    this.back({ t, p }); this.set(p, S, ox);
    this.c.forEach((e, k) => { const [x, y] = W.pt(CAMPS[k][0], S, ox); e.style.transform = 'translate(' + x + 'px,' + (y - 215) + 'px) translateX(-50%)'; e.style.opacity = eo(seg(p, CAMPS[k][0] - 3, CAMPS[k][0] - 1)); });
  },
});
