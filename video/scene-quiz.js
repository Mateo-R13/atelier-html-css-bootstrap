const { seg, eo, lerp } = kit;
kit.scene('quiz', {
  init(kit) {
    const o = x => '<div class="quiz-o mono" style="background:var(--ground);border-radius:12px;padding:24px 32px;font-size:38px;line-height:1.3">' + x + '</div>';
    this.s = W.stage(kit, 'soir', 'Un quiz fixe ce que tu as compris', false,
      '<div class="ui" style="background:var(--paper);padding:60px 70px"><h2 style="font-size:50px;font-weight:800;line-height:1.2">Comment viser les éléments de classe « note » ?</h2><div style="display:grid;gap:22px;margin-top:44px">' + o('note { }') + o('#note { }') + o('.note { }') + '</div><div style="position:relative;margin-top:40px;height:110px;font-size:36px;font-weight:600"><p class="quiz-n" style="position:absolute;left:0;top:0">Pas celle-ci. Essaie encore.</p><p class="quiz-y" style="position:absolute;left:0;top:0">Le point vise une classe, le dièse un id.</p></div></div>');
    this.o = [...this.s.g.querySelectorAll('.quiz-o')]; this.n = this.s.q('.quiz-n'); this.y = this.s.q('.quiz-y');
    this.cur = kit.cursor(); this.cur.keys = [{ t: .8, at: [1250, 950] }, { t: 1.75, at: kit.center(this.o[1]) }, { t: 3, at: kit.center(this.o[1]) }, { t: 3.6, at: kit.center(this.o[2]) }]; this.cur.clicks = [1.875, 3.75];
  },
  render(t) {
    this.s.paint(t);
    const mix = (c, k) => 'color-mix(in srgb, ' + c + ' ' + Math.round(k * 100) + '%, color-mix(in srgb, var(--ground) 30%, var(--paper)))';
    this.o[0].style.background = mix('var(--ground)', 0); this.o[1].style.background = mix('var(--ground)', eo(seg(t, 1.875, 2.07))); this.o[2].style.background = mix('var(--mint)', eo(seg(t, 3.75, 3.95)));
    this.n.style.opacity = eo(seg(t, 1.9, 2.1)) * (1 - seg(t, 3.6, 3.75)); const k = eo(seg(t, 3.8, 4.15)); this.y.style.opacity = k; this.y.style.transform = 'translateY(' + lerp(14, 0, k) + 'px)';
    this.cur.render(t);
  },
});
