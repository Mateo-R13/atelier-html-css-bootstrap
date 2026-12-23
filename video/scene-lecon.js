const { seg, eo, lerp } = kit;
kit.scene('lecon', {
  init(kit) {
    this.s = W.stage(kit, 'matin', 'D’abord, l’essentiel de la leçon', false,
      '<div class="ui" style="background:var(--paper);padding:52px 60px"><div style="display:flex;justify-content:space-between;align-items:end;gap:40px"><div><h2 style="font-size:56px;font-weight:800;line-height:1.1">Introduction au HTML</h2><p style="color:var(--mute);margin-top:12px">Créer le squelette d’une page et y afficher un premier titre.</p></div><span class="btn red lecon-go">Passer à l’exercice</span></div>'
      + '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:64px;margin-top:50px"><div><div class="lecon-p"><h3 style="font-size:32px;font-weight:800">HTML décrit, il ne décore pas</h3><p style="margin-top:10px;font-size:29px">Une balise dit ce qu’est un contenu : un titre, un paragraphe, une image.</p></div><div class="lecon-p" style="margin-top:44px"><h3 style="font-size:32px;font-weight:800">Deux parties dans chaque page</h3><p style="margin-top:10px;font-size:29px">La partie head parle au navigateur. La partie body contient ce que le visiteur voit.</p></div></div>'
      + '<div class="lecon-p"><h3 style="font-size:32px;font-weight:800">Le squelette à connaître</h3><pre style="margin-top:18px;background:var(--second);color:var(--peach);border-radius:12px;padding:28px 32px;font-size:27px;line-height:1.6">&lt;html lang="fr"&gt;\n&lt;head&gt;\n  &lt;title&gt;Onglet&lt;/title&gt;\n&lt;/head&gt;\n&lt;body&gt;\n  contenu visible\n&lt;/body&gt;\n&lt;/html&gt;</pre></div></div></div>');
    this.p = [...this.s.g.querySelectorAll('.lecon-p')]; this.go = this.s.q('.lecon-go');
    this.cur = kit.cursor(); this.cur.keys = [{ t: 2.6, at: [1500, 1000] }, { t: 4, at: kit.center(this.go) }]; this.cur.clicks = [4.25]; this.cur.visible = t => seg(t, 2.4, 2.7);
  },
  render(t) {
    this.s.paint(t);
    this.p.forEach((e, i) => { const k = eo(seg(t, .3 + i * .55, .9 + i * .55)); e.style.opacity = k; e.style.transform = 'translateY(' + lerp(18, 0, k) + 'px)'; });
    this.go.style.filter = t > 3.9 ? 'brightness(1.12)' : 'none';
    this.cur.render(t);
  },
});
