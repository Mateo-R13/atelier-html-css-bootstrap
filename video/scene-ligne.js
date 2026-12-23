const { seg, eo, lerp } = kit;
const CMD = 'git push -u origin main';
kit.scene('ligne', {
  init(kit) {
    this.s = W.stage(kit, 'nuit', 'Au bout du sentier, tu publies ton site', true,
      '<div class="ui" style="background:var(--night);color:var(--paper);padding:44px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:36px"><div class="pan"><div class="tabs"><span class="on">Terminal d’entraînement</span></div><div class="mono" style="flex:1;padding:26px 30px;color:var(--peach);font-size:28px;line-height:1.7;white-space:pre-wrap">$ git add .\nFichiers préparés.\n$ git commit -m "Mon site"\nVersion enregistrée.\n$ <span class="ligne-c" style="color:var(--accent)"></span><span class="ligne-o">\nEnvoi terminé.</span></div></div>'
      + '<div class="pan" style="background:var(--paper);color:var(--second)"><div style="padding:20px 24px;background:var(--peach)"><div class="mono" style="background:var(--paper);border-radius:30px;padding:10px 26px;font-size:25px">refuge.github.io/site</div></div><div style="position:relative;flex:1"><p class="ligne-v" style="position:absolute;left:30px;right:30px;top:180px;text-align:center;color:var(--mute);font-size:32px">Rien à cette adresse pour l’instant</p><div class="ligne-p" style="position:absolute;inset:0;padding:28px 34px;background:var(--paper)"><h3 style="font-size:46px;font-weight:800;color:var(--main);margin-bottom:18px;line-height:1.1">Refuge des Isards</h3>' + W.refuge + '<p style="margin-top:16px;font-size:27px">Un toit, une soupe et des étoiles.</p></div></div></div></div>');
    this.c = this.s.q('.ligne-c'); this.o = this.s.q('.ligne-o'); this.p = this.s.q('.ligne-p');
  },
  render(t) {
    this.s.paint(t); W.typed(this.c, CMD, t, .8, 1.8);
    this.o.style.opacity = t > 2.1 ? 1 : 0; const k = eo(seg(t, 2.5, 3.1)); this.p.style.opacity = k; this.p.style.transform = 'translateY(' + lerp(30, 0, k) + 'px)';
  },
});
