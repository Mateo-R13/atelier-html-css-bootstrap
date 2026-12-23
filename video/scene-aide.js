const { seg, eo, lerp } = kit;
const R = 'Ton lien est bien fermé, bravo. Quel signe désigne un endroit de la même page ?';
kit.scene('aide', {
  init(kit) {
    this.s = W.stage(kit, 'soir', 'Bloqué ? Tu as deux coups de pouce', false,
      '<div class="ui" style="background:var(--night);color:var(--paper);padding:44px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:40px"><div class="pan"><div class="tabs"><span class="on">index.html</span></div><div class="ed" style="font-size:32px"><b>&lt;nav&gt;</b>\n  <span style="background:var(--peach);border-radius:6px"><b>&lt;a</b> <u>href</u>=<i>"acces"</i><b>&gt;</b>Accès<b>&lt;/a&gt;</b></span>\n<b>&lt;/nav&gt;</b>\n\n<b>&lt;h1&gt;</b>Refuge des Isards<b>&lt;/h1&gt;</b>\n\n<b>&lt;h2</b> <u>id</u>=<i>"acces"</i><b>&gt;</b>Accès<b>&lt;/h2&gt;</b>\n<b>&lt;p&gt;</b>Deux heures de marche.<b>&lt;/p&gt;</b></div></div>'
      + '<div><div style="display:flex;gap:20px;flex-wrap:wrap"><span class="btn aide-a">Un indice</span><span class="btn aide-b">Faire relire à Claude</span></div>'
      + '<div class="aide-n" style="margin-top:36px;background:var(--peach);color:var(--second);border-radius:14px;padding:26px 30px;font-size:38px;line-height:1.35">Pour une ancre, href commence par un dièse.</div>'
      + '<div class="aide-r" style="margin-top:26px;background:var(--paper);color:var(--second);border-radius:14px;padding:26px 30px;font-size:38px;line-height:1.35"><p style="font-weight:800">L’avis de Claude</p><p class="aide-t" style="margin-top:8px;min-height:135px">Ton lien est bien fermé, bravo. Quel signe désigne un endroit de la même page ?</p></div></div></div>');
    const q = this.s.q; this.a = q('.aide-a'); this.b = q('.aide-b'); this.n = q('.aide-n'); this.r = q('.aide-r'); this.x = q('.aide-t');
    this.cur = kit.cursor(); this.cur.keys = [{ t: .5, at: [1300, 900] }, { t: 1.1, at: kit.center(this.a) }, { t: 2.9, at: kit.center(this.a) }, { t: 3.6, at: kit.center(this.b) }]; this.cur.clicks = [1.25, 3.75]; this.cur.visible = t => seg(t, .4, .7);
  },
  render(t) {
    this.s.paint(t);
    const u = (e, a) => { const k = eo(seg(t, a, a + .4)); e.style.opacity = k; e.style.transform = 'translateY(' + lerp(20, 0, k) + 'px)'; };
    u(this.n, 1.3); u(this.r, 3.85); W.typed(this.x, R, t, 4, 5.4);
    this.a.style.background = t > 1 && t < 3 ? 'rgb(255 255 255 / .16)' : 'transparent'; this.b.style.background = t > 3.5 ? 'rgb(255 255 255 / .16)' : 'transparent';
    this.cur.render(t);
  },
});
