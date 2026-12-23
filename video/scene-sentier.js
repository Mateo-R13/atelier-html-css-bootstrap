const { seg, eo, eio, lerp } = kit;
kit.scene('sentier', {
  init(kit) {
    const g = kit.h('<div class="ground"></div>'); kit.stage.append(g);
    const bg = FX.backdrop(kit, { into: g, flat: 'var(--ground)', label: 'Le sentier à l’aube' });
    this.back = bg.paint((c, d, f) => { W.back(c, f, 'aube', 0); W.drift(c, f, 'aube'); W.hill(c, f, 'aube', 1, 0, d.p); const [x, y] = W.pt(24); W.hut(c, x + 24, y - 8, 1, 0, f.T); W.finish(c, f); });
    this.set = W.marks(kit, g);
    g.append(kit.h('<div class="words" style="left:110px;top:120px;max-width:1000px"><h1 class="line big">Réviser le web, une étape à la fois</h1><p class="sub sentier-sub">25 leçons à pratiquer dans ton navigateur</p></div>'));
    this.sub = g.querySelector('.sentier-sub'); this.w = g.querySelector('.words');
  },
  render(t) {
    const p = lerp(-1, 3, eio(seg(t, 1.2, 4.4)));
    this.back({ t, p }); this.set(p);
    this.w.style.transform = 'translateY(' + lerp(24, 0, eo(seg(t, -.5, .7))) + 'px)';
    this.sub.style.opacity = eo(seg(t, .5, 1.1));
  },
});
