kit.score(function (S, T) {
S.tempo(96);
const play = (id, f) => S.scene(T[id], n => {
  const V = Object.values(T), i = Object.keys(T).indexOf(id), a = Math.round(S.toBeat(V[i])), z = Math.round(S.toBeat(V[i + 1]));
  for (let b = Math.max(0, a >> 2); b * 4 < z; b++) { const put = (tr, s, ...r) => b * 4 + s / 4 >= a && b * 4 + s / 4 < z && n(tr, b * 4 + s / 4 - a, ...r);
    f(b, (tr, ins, list, v, sw = 0) => list.forEach(([s, m, d = 1, k = 1]) => put(tr, s + s % 2 * sw * 4, d / 4, m, v * k, ins)),
      (ins, pat, v, sw = 0) => [...pat].forEach((c, s) => c !== '.' && put('drums', s + s % 2 * sw * 4, .25, null, v * (c === 'X' ? 1 : c === 'x' ? .7 : .25), ins))); }
});
const CH = [[57, 60, 65], [55, 60, 64], [57, 62, 65], [58, 62, 65]], C7 = [[57, 60, 65, 67], [55, 60, 64, 67], [57, 60, 62, 65], [58, 62, 65, 69]], R = [41, 36, 38, 34];
const chop = (p, b, v) => p('keys', 'mute', [[0, C7[b % 4], 2], [3, C7[b % 4], 1, .7], [6, C7[b % 4], 2, .9], [10, C7[b % 4], 1, .7], [12, C7[b % 4], 2, .8], [15, C7[b % 4], 1, .5]], v, .06);
const held = (p, b, v) => p('pad', 'organ', [[0, CH[b % 4], 15.5]], v);
const bass = (p, b, v) => p('bass', 'ebass', [[0, R[b % 4], 3], [6, R[b % 4], 2, .8], [8, R[b % 4], 2, .9], [11, R[b % 4] + 7, 1.5, .7], [14, R[(b + 1) % 4], 2, .7]], v, .06);
const groove = (hit, v) => { hit('kick', 'X.....x.X.x.....', .8 * v, .06); hit('snare', '....X.......X..o', .6 * v, .06); hit('snap', '....x.......x...', .5 * v, .06); hit('hat', 'x.x.x.x.x.x.x.xo', .3 * v, .06); };
play('sentier', (b, p, hit) => { held(p, b, .32); chop(p, b, .42); if (b % 2) hit('hat', 'x.x.x.x.x.x.x.xx', .22, .06); });
play('lecon', (b, p, hit) => { held(p, b, .28); chop(p, b, .4); bass(p, b, .5); hit('kick', 'X.......X.......', .6); hit('shaker', 'x.o.x.o.x.o.x.o.', .3, .06); });
play('code', (b, p, hit) => { held(p, b, .24); chop(p, b, .4); bass(p, b, .58); groove(hit, 1); });
play('aide', (b, p, hit) => { held(p, b, .3); p('keys', 'mute', [[0, C7[b % 4], 3], [8, C7[b % 4], 3, .8]], .38); bass(p, b, .45); hit('kick', 'X.......X.......', .6); hit('rim', '....x.......x...', .4); hit('shaker', 'x.o.x.o.x.o.x.o.', .3, .06); });
play('quiz', (b, p, hit) => { held(p, b, .24); chop(p, b, .4); bass(p, b, .56); groove(hit, .95); });
play('montee', (b, p, hit) => { held(p, b, .3); p('keys', 'supersaw', [[0, C7[b % 4], 3], [6, C7[b % 4], 3, .8], [12, C7[b % 4], 3, .9]], .3); bass(p, b, .6); groove(hit, 1.05); hit('tamb', '..x...x...x...x.', .35, .06); });
play('ligne', (b, p, hit) => { held(p, b, .28); chop(p, b, .42); bass(p, b, .56); groove(hit, 1); });
const fx = (id, f) => S.scene(T[id], f);
fx('sommet', (n, at) => { n('pad', 0, 7, [53, 57, 60, 65], .34, 'organ'); n('keys', 0, 6, [53, 57, 60, 65], .42, 'eguitar'); n('bass', 0, 6, 29, .55, 'ebass'); n('drums', 0, .5, null, .5, 'kick'); n('air', 0, 8, null, .12, 'night'); });
fx('lecon', (n, at) => n('fx', at(4.25), .25, null, .3, 'click'));
fx('code', (n, at) => { n('fx', at(.7), 1.4, null, .42, 'typing'); n('fx', at(2.1), 1.9, null, .42, 'typing'); n('fx', at(3.9), 2.5, null, .42, 'typing'); n('fx', at(5.9), 1, 77, .3, 'success'); });
fx('aide', (n, at) => { n('fx', at(1.25), .25, null, .3, 'click'); n('fx', at(3.75), .25, null, .3, 'click'); });
fx('quiz', (n, at) => { n('fx', at(1.875), .25, null, .4, 'click'); n('fx', at(3.75), 1, 77, .7, 'success'); });
fx('ligne', (n, at) => { n('fx', at(.8), 1.6, null, .42, 'typing'); n('fx', at(2.5), 1, 77, .3, 'success'); });
S.master({ fadeOut: 1.2, loudness: -16 });
});
