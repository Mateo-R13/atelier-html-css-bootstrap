const { seg, eo, eob, lerp } = kit;
const TI = 'Refuge des Isards', H1 = '<h1>Refuge des Isards</h1>', PA = '<p>Un toit, une soupe et des étoiles.</p>';
kit.scene('code', {
  init(kit) {
    const goal = x => '<div class="goal code-goal"><span class="dot">✓</span><span>' + x + '</span></div>';
    this.s = W.stage(kit, 'matin', 'Puis tu codes, et ta page se construit', false,
      '<div class="ui" style="background:var(--night);color:var(--paper);padding:44px 44px;display:grid;grid-template-columns:330px minmax(0,1fr) 500px;gap:30px"><div><h2 style="font-size:42px;font-weight:800;line-height:1.1">À toi de coder</h2><div style="display:grid;gap:30px;margin-top:40px">'
      + goal('Le titre de l’onglet est rempli') + goal('Un titre principal h1') + goal('Un paragraphe')
      + '</div><div class="code-ok" style="margin-top:48px;background:var(--mint);color:var(--second);border-radius:12px;padding:18px 22px;font-weight:800;font-size:30px">Exercice réussi</div></div>'
      + '<div class="pan"><div class="tabs"><span class="on">index.html</span></div><div class="ed" style="font-size:25px"><b>&lt;html</b> <u>lang</u>=<i>"fr"</i><b>&gt;</b>\n<b>&lt;head&gt;</b>\n  <b>&lt;title&gt;</b><span class="code-a"></span><b>&lt;/title&gt;</b>\n<b>&lt;/head&gt;</b>\n<b>&lt;body&gt;</b>\n  <b class="code-b"></b>\n  <b class="code-c"></b>\n<b>&lt;/body&gt;</b>\n<b>&lt;/html&gt;</b></div></div>'
      + '<div class="pan"><div class="tabs"><span class="on code-tab"></span></div><div style="flex:1;background:var(--paper);color:var(--second);padding:34px 30px"><h3 class="code-h" style="font-size:46px;font-weight:800;line-height:1.1">Refuge des Isards</h3><p class="code-t" style="margin-top:22px;font-size:29px">Un toit, une soupe et des étoiles.</p></div></div></div>');
    const q = this.s.q; this.goals = [...this.s.g.querySelectorAll('.code-goal')]; this.a = q('.code-a'); this.b = q('.code-b'); this.c = q('.code-c'); this.tab = q('.code-tab'); this.h = q('.code-h'); this.t = q('.code-t'); this.ok = q('.code-ok');
    this.car = kit.el('span', { class: 'car' });
  },
  render(t) {
    this.s.paint(t);
    W.typed(this.a, TI, t, .7, 1.6); W.typed(this.b, H1, t, 2.1, 3.3); W.typed(this.c, PA, t, 3.9, 5.5);
    const at = t < 1.9 ? this.a : t < 3.7 ? this.b : this.c; at.after(this.car); this.car.style.opacity = Math.floor(t / .53) % 2 ? .15 : 1;
    this.tab.textContent = t > .8 ? this.a.textContent : 'Aperçu';
    const n = this.b.textContent.length - 4, m = this.c.textContent.length - 3;
    this.h.style.opacity = n > 0 ? 1 : 0; this.h.textContent = TI.slice(0, Math.max(0, n));
    this.t.style.opacity = m > 0 ? 1 : 0; this.t.textContent = PA.slice(3, -4).slice(0, Math.max(0, m));
    this.goals.forEach((g, i) => { const k = seg(t, [1.75, 3.45, 5.625][i], [2, 3.7, 5.875][i]), d = g.firstChild; g.style.color = k > .5 ? 'var(--mint)' : 'var(--paper)'; d.style.background = k > 0 ? 'var(--mint)' : 'transparent'; d.style.borderColor = k > 0 ? 'var(--mint)' : 'rgb(255 255 255 / .6)'; d.style.color = k > 0 ? 'var(--second)' : 'transparent'; d.style.transform = 'scale(' + (k > 0 ? lerp(.6, 1, eob(k)) : 1) + ')'; });
    const k = seg(t, 5.9, 6.25); this.ok.style.opacity = eo(k); this.ok.style.transform = 'translateY(' + lerp(20, 0, eo(k)) + 'px)';
  },
});
