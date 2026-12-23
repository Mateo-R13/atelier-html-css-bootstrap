const { seg, eo, eio, lerp } = kit;
kit.scene('sommet', {
  init(kit) {
    const g = kit.h('<div class="ground"></div>'); kit.stage.append(g);
    const bg = FX.backdrop(kit, { into: g, flat: 'var(--second)', label: 'Le refuge la nuit' });
    this.back = bg.paint((c, d, f) => {
      const H = W.hours().nuit; W.back(c, f, 'nuit', 0); W.drift(c, f, 'nuit');
      const top = x => 900 - 70 * Math.exp(-(((x - 1450) / 420) ** 2)) + FX.noise(x / 300, 3) * 14;
      c.fillStyle = FX.lin(c, 0, 800, 0, f.H, FX.mixHex(H.near, W.col('night'), .7), H.near); c.beginPath(); c.moveTo(0, f.H); for (let x = 0; x <= f.W; x += 16) c.lineTo(x, top(x)); c.lineTo(f.W, f.H); c.fill();
      if (d.on > .02) { c.save(); c.translate(1400, 870); c.scale(1, .22); FX.glow(c, 0, 0, 460, W.col('accent'), .4 * d.on); c.restore(); }
      for (const [x, h] of [[1040, 190], [1130, 250], [1800, 270], [1880, 210], [960, 130]]) W.pine(c, x, top(x) + 12, h, FX.mixHex(H.near, W.col('night'), .35), W.col('accent'));
      W.hut(c, 1450, top(1450) + 14, 2.5, d.on, f.T); W.finish(c, f);
    });
    g.append(kit.h('<div class="words lit" style="left:110px;top:250px;max-width:900px"><h2 class="line" style="font-size:104px">Atelier HTML, CSS et Bootstrap</h2><p class="sub sommet-sub">Ouvre l’atelier et choisis ta première étape</p></div>'));
    this.w = g.querySelector('.line'); this.sub = g.querySelector('.sommet-sub');
  },
  render(t) {
    this.back({ t, on: eio(seg(t, .5, 1.6)) });
    const k = eo(seg(t, .3, 1)); this.w.style.opacity = k; this.w.style.transform = 'translateY(' + lerp(24, 0, k) + 'px)'; this.sub.style.opacity = eo(seg(t, 1.1, 1.7));
  },
});
