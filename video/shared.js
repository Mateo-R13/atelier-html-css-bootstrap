window.W ||= {};
W.beat = 60 / 96;
W.plan = { v: 1, palette: ['ground', 'main', 'second', 'accent', 'night', 'dusk', 'day'], scenes: [
  { id: 'sentier', set: 'aube', note: 'Le sentier entier, à l’aube', cam: { zoom: 1 }, things: [] },
  { id: 'lecon', set: 'matin', note: 'La leçon devant la montagne du matin', cam: { zoom: 1 }, things: [] },
  { id: 'code', set: 'matin', note: 'L’éditeur, l’aperçu, les objectifs', cam: { zoom: 1 }, things: [] },
  { id: 'aide', set: 'soir', note: 'L’indice, puis Claude', cam: { zoom: 1 }, things: [] },
  { id: 'quiz', set: 'soir', note: 'La question', cam: { zoom: 1 }, things: [] },
  { id: 'montee', set: 'crepuscule', note: 'Le long du sentier', cam: { zoom: 1 }, things: [] },
  { id: 'ligne', set: 'nuit', note: 'Le terminal et le site publié', cam: { zoom: 1 }, things: [] },
  { id: 'sommet', set: 'sommet', note: 'Le refuge allumé', cam: { zoom: 1 }, things: [] } ] };
