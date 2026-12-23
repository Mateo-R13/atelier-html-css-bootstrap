// Contenu des 25 étapes. Chaque vérification est une fonction exécutée dans la page de l'élève :
// h.q / h.qa (sélecteurs), h.cs (style calculé), h.rule (règle CSS écrite), h.html / h.css (code source), h.bal (balises mal fermées)
const DOC = (head, body) => `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
${head}
</head>
<body>
${body}
</body>
</html>`;
const BS = '  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">';
const BSJS = '  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>';
const VP = '  <meta name="viewport" content="width=device-width, initial-scale=1">';
const MDN = 'https://developer.mozilla.org/fr/docs/Web/';

window.CAMPS = [['HTML', 0, 5], ['CSS', 5, 10], ['Pages complètes', 10, 17], ['Bootstrap', 17, 21], ['Vers la mise en ligne', 21, 25]];

window.LECONS = [
{ id: 'intro-html', t: 'Introduction au HTML', but: 'Créer le squelette d’une page et y afficher un premier titre.',
  points: [
    ['HTML décrit, il ne décore pas', 'Une balise dit ce qu’est un contenu : un titre, un paragraphe, une image. L’apparence vient ensuite, avec le CSS.'],
    ['Deux parties dans chaque page', '<code>&lt;head&gt;</code> parle au navigateur : encodage, titre de l’onglet. <code>&lt;body&gt;</code> contient tout ce que le visiteur voit.'],
    ['Le squelette à connaître', 'Il est identique sur toutes tes pages.', `<!DOCTYPE html>        ← page en HTML moderne
<html lang="fr">       ← racine et langue
<head>
  <meta charset="utf-8">   ← accents corrects
  <title>Onglet</title>
</head>
<body> contenu visible </body>
</html>`]],
  mission: 'Le refuge des Isards n’a encore aucun site. Pose la première page.',
  html: DOC('  <title></title>', '  <!-- Écris ici -->\n'),
  sol: { html: DOC('  <title>Refuge des Isards</title>', '  <h1>Refuge des Isards</h1>\n  <p>Un toit, une soupe et des étoiles à 2 140 mètres.</p>') },
  checks: [
    ['Le titre de l’onglet est rempli', h => document.title.trim().length > 2],
    ['Un seul titre principal h1, avec du texte', h => h.qa('h1').length === 1 && h.txt('h1').length > 2],
    ['Un paragraphe p d’au moins 4 mots', h => h.txt('p').split(/\s+/).length >= 4]],
  hint: 'Le texte de l’onglet va entre <title> et </title>. Le h1 et le p vont dans le body, l’un sous l’autre.',
  quiz: [
    ['Où place-t-on un paragraphe que le visiteur doit lire ?', ['Dans head', 'Dans body', 'Dans title'], 1, 'Seul body contient ce qui s’affiche dans la page.'],
    ['À quoi sert <meta charset="utf-8"> ?', ['À afficher correctement les accents', 'À traduire la page', 'À choisir la police'], 0, 'Sans lui, « é » peut devenir « Ã© ».']],
  doc: [['Commencer avec le HTML, sur MDN', MDN + 'HTML']] },

{ id: 'syntaxe-html', t: 'Syntaxe générale de HTML', but: 'Lire une balise et repérer les erreurs d’écriture classiques.',
  points: [
    ['Anatomie d’un élément', 'Une balise ouvrante, des attributs entre guillemets, un contenu, une balise fermante.', `<a href="tarifs.html" class="bouton">Voir les tarifs</a>
 │  └ attribut=valeur               │              └ fermante
 └ nom de la balise                 └ contenu`],
    ['Dernière ouverte, première fermée', 'Les éléments s’emboîtent sans jamais se croiser.', `<p>Vue <strong>superbe</strong></p>   correct
<p>Vue <strong>superbe</p></strong>   croisé, à éviter`],
    ['Certaines balises n’ont pas de contenu', '<code>&lt;img&gt;</code>, <code>&lt;br&gt;</code>, <code>&lt;hr&gt;</code>, <code>&lt;meta&gt;</code>, <code>&lt;input&gt;</code> et <code>&lt;link&gt;</code> ne se ferment pas.'],
    ['Le navigateur ne signale rien', 'Il répare tant bien que mal une page mal écrite. C’est donc à toi de vérifier.']],
  mission: 'Ce code contient quatre erreurs. Le navigateur l’affiche quand même : trouve-les.',
  html: `<h1>Le refuge<h1>
<p>Ouvert de <strong>juin à septembre</p></strong>
<p class=info>Altitude : 2 140 m</p>
<ul>
  <li>18 couchages
  <li>Repas chaud</li>
</ul>`,
  sol: { html: `<h1>Le refuge</h1>
<p>Ouvert de <strong>juin à septembre</strong></p>
<p class="info">Altitude : 2 140 m</p>
<ul>
  <li>18 couchages</li>
  <li>Repas chaud</li>
</ul>` },
  checks: [
    ['Le titre h1 est bien refermé', h => /<h1>[^<]+<\/h1>/i.test(h.html) && h.qa('h1').length === 1],
    ['strong se ferme avant p', h => /<\/strong>\s*[^<]*<\/p>/i.test(h.html)],
    ['La valeur de class est entre guillemets', h => /class\s*=\s*["']info["']/.test(h.html)],
    ['Les deux li sont fermés, plus aucune balise bancale', h => (h.html.match(/<\/li>/g) || []).length === 2 && h.bal().length === 0]],
  hint: 'Regarde la fin de chaque ligne : une balise fermante commence toujours par </. Compte les <li> et les </li>.',
  quiz: [
    ['Quelle écriture est correcte ?', ['<em><p>Texte</em></p>', '<p><em>Texte</em></p>', '<p><em>Texte</p></em>'], 1, 'em s’ouvre en dernier, il se ferme en premier.'],
    ['Quel élément ne prend pas de balise fermante ?', ['li', 'strong', 'img'], 2, 'img est un élément vide : tout passe par ses attributs.']],
  doc: [['Éléments vides, sur MDN', 'https://developer.mozilla.org/fr/docs/Glossary/Void_element'], ['Validateur du W3C', 'https://validator.w3.org/']] },

{ id: 'texte-html', t: 'L’organisation du texte', but: 'Hiérarchiser un texte avec titres, listes et mises en valeur.',
  points: [
    ['Les titres forment un plan', 'De <code>h1</code> à <code>h6</code>, sans sauter de niveau. On choisit un niveau pour sa place dans le plan, jamais pour sa taille.'],
    ['Deux sortes de listes', '<code>ul</code> quand l’ordre est indifférent, <code>ol</code> quand il compte. Leurs enfants directs sont des <code>li</code>.', `<ol>
  <li>Se garer au parking</li>
  <li>Suivre les balises rouges</li>
</ol>`],
    ['Donner du poids aux mots', '<code>strong</code> marque l’importance, <code>em</code> l’emphase. <code>blockquote</code> encadre une citation longue.']],
  mission: 'Structure cette fiche pratique, livrée en vrac par le gardien.',
  html: `<h1>Préparer sa montée</h1>

À emporter
Des chaussures de marche
Une lampe frontale
Un drap de sac

L'itinéraire
Se garer au parking du lac
Suivre les balises rouges et blanches
Traverser la passerelle

Attention, la passerelle est fermée par vent fort.`,
  sol: { html: `<h1>Préparer sa montée</h1>

<h2>À emporter</h2>
<ul>
  <li>Des chaussures de marche</li>
  <li>Une lampe frontale</li>
  <li>Un drap de sac</li>
</ul>

<h2>L'itinéraire</h2>
<ol>
  <li>Se garer au parking du lac</li>
  <li>Suivre les balises rouges et blanches</li>
  <li>Traverser la passerelle</li>
</ol>

<p><strong>Attention</strong>, la passerelle est fermée par vent fort.</p>` },
  checks: [
    ['Deux sous-titres h2', h => h.qa('h2').length === 2],
    ['Le matériel est dans une liste ul de 3 éléments', h => h.qa('ul > li').length === 3],
    ['L’itinéraire est dans une liste ordonnée ol', h => h.qa('ol > li').length === 3],
    ['L’avertissement est un paragraphe avec un mot important en strong', h => !!h.q('p strong')]],
  hint: 'L’ordre du matériel n’a pas d’importance, celui de l’itinéraire si. Pense à entourer chaque ligne de la liste avec li.',
  quiz: [
    ['Tu veux un titre plus petit. Que fais-tu ?', ['Je passe de h2 à h4', 'Je garde h2 et je change sa taille en CSS', 'J’utilise p avec strong'], 1, 'Le niveau suit le plan de la page ; la taille est l’affaire du CSS.'],
    ['Pour une recette étape par étape, on choisit…', ['ol', 'ul', 'blockquote'], 0, 'L’ordre compte, donc une liste ordonnée.']],
  doc: [['Titres h1 à h6, sur MDN', MDN + 'HTML/Element/Heading_Elements']] },

{ id: 'liens', t: 'Un langage hypertexte', but: 'Relier des pages, des sections et des adresses.',
  points: [
    ['L’attribut href dit où aller', 'Une adresse complète pour un autre site, un chemin relatif pour une page du tien.', `<a href="https://meteofrance.com">un autre site</a>
<a href="tarifs.html">une page du même dossier</a>
<a href="../index.html">un dossier plus haut</a>
<a href="#acces">un endroit de cette page</a>
<a href="mailto:bonjour@exemple.fr">écrire</a>`],
    ['Une ancre a deux moitiés', 'Le lien <code>href="#acces"</code> et la cible <code>id="acces"</code>. Un <code>id</code> n’existe qu’une fois par page.'],
    ['Un texte de lien se comprend seul', '« Consulter les tarifs » plutôt que « Cliquez ici » : les lecteurs d’écran listent les liens hors contexte.']],
  mission: 'Transforme ce menu mort en vraie navigation.',
  html: `<nav>
  Accès
  Tarifs
  Météo
  Nous écrire
</nav>

<h1>Refuge des Isards</h1>
<p>Bienvenue au refuge.</p>

<h2>Accès</h2>
<p>Deux heures de marche depuis le parking du lac.</p>`,
  sol: { html: `<nav>
  <a href="#acces">Accès</a>
  <a href="tarifs.html">Tarifs</a>
  <a href="https://meteofrance.com" target="_blank" rel="noopener">Météo</a>
  <a href="mailto:bonjour@refuge.example">Nous écrire</a>
</nav>

<h1>Refuge des Isards</h1>
<p>Bienvenue au refuge.</p>

<h2 id="acces">Accès</h2>
<p>Deux heures de marche depuis le parking du lac.</p>` },
  checks: [
    ['« Accès » mène à la section du même nom dans la page', h => h.qa('nav a[href^="#"]').some(a => a.getAttribute('href').length > 1 && document.getElementById(a.getAttribute('href').slice(1)))],
    ['« Tarifs » mène au fichier tarifs.html', h => !!h.q('nav a[href="tarifs.html"], nav a[href="./tarifs.html"]')],
    ['« Météo » ouvre un site externe dans un nouvel onglet', h => !!h.q('nav a[href^="http"][target="_blank"]')],
    ['« Nous écrire » ouvre la messagerie', h => !!h.q('nav a[href^="mailto:"]')]],
  hint: 'Pour l’ancre, il faut deux choses : href="#acces" sur le lien et id="acces" sur le h2. Pour le nouvel onglet : target="_blank".',
  quiz: [
    ['Depuis pages/tarifs.html, comment revenir à index.html, à la racine ?', ['href="index.html"', 'href="../index.html"', 'href="#index"'], 1, '../ remonte d’un dossier.'],
    ['Quel texte de lien est le meilleur ?', ['Cliquez ici', 'En savoir plus', 'Consulter les tarifs 2027'], 2, 'Il annonce sa destination, même lu tout seul.']],
  doc: [['L’élément a, sur MDN', MDN + 'HTML/Element/a']] },

{ id: 'multimedia', t: 'Le multimédia en HTML', but: 'Intégrer image, son et vidéo de façon accessible.',
  points: [
    ['Une image a toujours un alt', 'Il décrit l’image à ceux qui ne la voient pas. Si elle est purement décorative, on écrit <code>alt=""</code>.', `<img src="images/lac.svg" alt="Le lac au lever du jour"
     width="800" height="500">`],
    ['Image et légende vont ensemble', '<code>figure</code> regroupe, <code>figcaption</code> légende.'],
    ['Son et vidéo demandent des commandes', 'Sans <code>controls</code>, le visiteur n’a aucun bouton. <code>poster</code> donne l’image affichée avant la lecture.', `<video src="videos/sentier.mp4" controls
       poster="images/lac.svg"></video>`],
    ['Indique largeur et hauteur', 'Le navigateur réserve la place et la page ne saute pas pendant le chargement.']],
  mission: 'Monte la galerie. Fichiers disponibles : images/refuge.svg, images/lac.svg, images/isard.svg, images/crete.svg, sons/cloches.wav, videos/sentier.mp4.',
  html: `<h1>Le refuge en images</h1>

<img src="images/refuge.svg">

<h2>Les cloches du soir</h2>

<h2>Le sentier</h2>
`,
  sol: { html: `<h1>Le refuge en images</h1>

<figure>
  <img src="images/refuge.svg" alt="Le refuge en pierre, au pied de la crête" width="480" height="300">
  <figcaption>Le refuge, un soir de juillet</figcaption>
</figure>

<h2>Les cloches du soir</h2>
<audio src="sons/cloches.wav" controls></audio>

<h2>Le sentier</h2>
<video src="videos/sentier.mp4" controls width="480" poster="images/lac.svg"></video>` },
  checks: [
    ['L’image a un texte alternatif utile', h => (h.q('img')?.getAttribute('alt') || '').trim().length > 5],
    ['Elle est dans une figure avec une légende', h => !!h.q('figure img') && h.txt('figure figcaption').length > 2],
    ['Le son des cloches se lit avec des commandes', h => !!h.q('audio[controls]') && /sons\/cloches\.wav/.test(h.html)],
    ['La vidéo a des commandes et une image d’attente', h => !!h.q('video[controls][poster]') && /videos\/sentier\.mp4/.test(h.html)]],
  hint: 'controls s’écrit seul, sans valeur. poster attend un chemin d’image.',
  quiz: [
    ['Que mettre dans alt pour un simple trait décoratif ?', ['alt="trait"', 'Rien : on retire l’attribut', 'alt=""'], 2, 'Un alt vide dit au lecteur d’écran d’ignorer l’image. Sans attribut, il risque de lire le nom du fichier.'],
    ['Pourquoi préciser width et height ?', ['Pour alléger le fichier', 'Pour réserver la place avant le chargement', 'C’est obligatoire'], 1, 'Cela évite les sauts de mise en page.']],
  doc: [['Images responsives, sur MDN', MDN + 'HTML/Element/img'], ['L’élément video', MDN + 'HTML/Element/video']] },

{ id: 'intro-css', t: 'Introduction au CSS', but: 'Relier une feuille de style et écrire ses premières règles.',
  points: [
    ['Une règle, c’est qui et quoi', 'Le sélecteur désigne les éléments, les déclarations disent quoi changer.', `h1 {                ← sélecteur
  color: crimson;   ← propriété : valeur ;
}`],
    ['Un fichier à part', 'Une seule feuille sert toutes les pages. On la relie dans <code>head</code>.', '<link rel="stylesheet" href="style.css">'],
    ['Réutiliser avec une classe', 'On la pose dans le HTML avec <code>class="info"</code>, on la vise en CSS avec un point : <code>.info</code>.'],
    ['La cascade', 'Quand deux règles se contredisent, la plus précise gagne. À égalité, c’est la dernière écrite.']],
  mission: 'La feuille style.css existe, mais la page l’ignore. Relie-la, puis donne-lui des couleurs.',
  html: DOC('  <title>Refuge des Isards</title>', '  <h1>Refuge des Isards</h1>\n  <p>Ouvert de juin à septembre.</p>\n  <p>Chiens acceptés en laisse.</p>'),
  css: `body {
  background-color: #fff3ec;
}
`,
  sol: { html: DOC('  <title>Refuge des Isards</title>\n  <link rel="stylesheet" href="style.css">', '  <h1>Refuge des Isards</h1>\n  <p class="info">Ouvert de juin à septembre.</p>\n  <p>Chiens acceptés en laisse.</p>'),
    css: `body {
  background-color: #fff3ec;
}

h1 {
  color: #b3202c;
}

.info {
  background-color: #ffd9c7;
}` },
  checks: [
    ['style.css est relié dans head', h => /<head[\s\S]*<link[^>]+href=["'](\.\/)?style\.css["'][\s\S]*<\/head>/i.test(h.html) && /rel=["']?stylesheet/i.test(h.html)],
    ['Le h1 a une couleur choisie', h => !!h.q('h1') && h.cs('h1', 'color') !== 'rgb(0, 0, 0)'],
    ['Un seul des deux paragraphes porte la classe info', h => h.qa('p.info').length === 1],
    ['.info a sa propre couleur de fond', h => !!h.q('.info') && h.cs('.info', 'background-color') !== 'rgba(0, 0, 0, 0)']],
  hint: 'Le link se place dans head, sous title. Dans le HTML : class="info", sans point. Dans le CSS : .info, avec un point.',
  quiz: [
    ['Comment viser les éléments class="note" ?', ['note { }', '#note { }', '.note { }'], 2, 'Le point vise une classe, le dièse un id.'],
    ['p { color: red } puis p { color: blue } : quelle couleur ?', ['Bleu', 'Rouge', 'Noir'], 0, 'Même précision, donc la dernière règle l’emporte.']],
  doc: [['Premiers pas en CSS, sur MDN', MDN + 'CSS']] },

{ id: 'texte-css', t: 'CSS3 : Le stylage du texte', but: 'Rendre un texte agréable à lire.',
  points: [
    ['La police et ses secours', 'On liste plusieurs polices et on finit par une famille générique.', 'font-family: Georgia, "Times New Roman", serif;'],
    ['Des tailles en rem', '<code>1rem</code> vaut la taille de base choisie par le visiteur, 16 px en général. Si quelqu’un agrandit ses textes, ta page suit.'],
    ['Trois réglages pour bien lire', 'Un interligne <code>line-height</code> autour de 1.5, des lignes de moins de 70 caractères avec <code>max-width: 65ch</code>, et un contraste franc.'],
    ['À connaître aussi', '<code>text-align</code>, <code>font-weight</code>, <code>letter-spacing</code>, <code>text-transform</code>, <code>text-decoration</code>, <code>text-shadow</code>.']],
  mission: 'Ce récit est pénible à lire. Règle la typographie, sans toucher au HTML.',
  html: `<h1>Une nuit au refuge</h1>
<p class="chapo">Le vent tombe vers vingt heures, et tout devient silencieux.</p>
<p>On dîne tôt, à la même table. Le gardien raconte la dernière neige, quelqu'un sort un jeu de cartes, et la lampe frontale fait office de lustre. Dehors, la crête garde encore un peu de rose. À cinq heures, les premiers partent vers le col sans faire grincer l'escalier.</p>`,
  css: `body {

}

h1 {

}

p {

}

.chapo {

}`,
  sol: { css: `body {
  font-family: Georgia, "Times New Roman", serif;
}

h1 {
  font-size: 2.5rem;
  text-align: center;
}

p {
  line-height: 1.6;
  max-width: 65ch;
}

.chapo {
  font-style: italic;
  font-weight: bold;
}` },
  checks: [
    ['body a une police avec une famille générique en secours', h => /(serif|sans-serif|system-ui|monospace|cursive)\s*$/.test(h.rule(/^body$/, 'font-family') || '')],
    ['Le h1 est centré et sa taille est en rem', h => h.cs('h1', 'text-align') === 'center' && /rem/.test(h.rule(/^h1$/, 'font-size') || '')],
    ['Les paragraphes ont un interligne entre 1.4 et 1.8', h => { const r = parseFloat(h.cs('p', 'line-height')) / parseFloat(h.cs('p', 'font-size')); return r >= 1.39 && r <= 1.81; }],
    ['Leurs lignes sont limitées en largeur', h => h.cs('p', 'max-width') !== 'none'],
    ['Le chapô se distingue : italique ou gras', h => h.cs('.chapo', 'font-style') === 'italic' || +h.cs('.chapo', 'font-weight') >= 600]],
  hint: 'line-height s’écrit sans unité : 1.6. Pour la largeur, essaie max-width: 65ch, soit environ 65 caractères.',
  quiz: [
    ['Pourquoi préférer rem à px pour les textes ?', ['C’est plus rapide à charger', 'La taille respecte le réglage du visiteur', 'px ne marche pas sur mobile'], 1, 'rem part de la taille de base du navigateur.'],
    ['Dans font-family: Lato, Arial, sans-serif, quand Arial sert-elle ?', ['Si Lato est indisponible', 'Toujours, pour les titres', 'Jamais'], 0, 'Le navigateur prend la première police disponible.']],
  doc: [['font-family, sur MDN', MDN + 'CSS/font-family'], ['Google Fonts', 'https://fonts.google.com/']] },

{ id: 'structure-boites', t: 'La structuration logique en HTML5 et le modèle de boîtes en CSS3', but: 'Découper une page en zones et maîtriser les espacements.',
  points: [
    ['Des zones qui ont un sens', '<code>header</code>, <code>nav</code>, <code>main</code>, <code>section</code>, <code>article</code>, <code>aside</code>, <code>footer</code>. Un <code>div</code> n’a aucun sens propre : on le garde pour les besoins de style.'],
    ['Tout élément est une boîte', 'De l’intérieur vers l’extérieur : contenu, <code>padding</code>, <code>border</code>, <code>margin</code>.', '@boite'],
    ['Que mesure width ?', 'Par défaut, le contenu seul : padding et bordure s’ajoutent. Avec <code>border-box</code>, la largeur annoncée est la largeur finale.', `* { box-sizing: border-box; }`]],
  mission: 'Remplace les div par les bonnes balises, puis donne de l’air à la carte.',
  html: `<div>
  <h1>Refuge des Isards</h1>
</div>

<div>
  <div class="carte">
    <h2>Dortoir</h2>
    <p>18 couchages, couvertures fournies.</p>
  </div>
</div>

<div>
  <p>Refuge des Isards, 2 140 m</p>
</div>`,
  css: `.carte {
  width: 300px;
  background: #ffd9c7;
}`,
  sol: { html: `<header>
  <h1>Refuge des Isards</h1>
</header>

<main>
  <article class="carte">
    <h2>Dortoir</h2>
    <p>18 couchages, couvertures fournies.</p>
  </article>
</main>

<footer>
  <p>Refuge des Isards, 2 140 m</p>
</footer>`, css: `* {
  box-sizing: border-box;
}

.carte {
  width: 300px;
  background: #ffd9c7;
  padding: 24px;
  border: 2px solid #b3202c;
  margin: 32px 0;
}` },
  checks: [
    ['La page a un header, un main et un footer', h => h.qa('header').length > 0 && h.qa('main').length === 1 && h.qa('footer').length > 0],
    ['La carte est un article dans main', h => !!h.q('main article.carte')],
    ['La carte a un padding d’au moins 16px et une bordure', h => !!h.q('.carte') && parseFloat(h.cs('.carte', 'padding-left')) >= 16 && parseFloat(h.cs('.carte', 'border-left-width')) > 0],
    ['Elle mesure toujours 300px de large, bordure comprise', h => !!h.q('.carte') && Math.round(h.q('.carte').getBoundingClientRect().width) === 300 && h.cs('.carte', 'box-sizing') === 'border-box']],
  hint: 'Change aussi les balises fermantes. Si la carte dépasse 300px, il manque box-sizing: border-box.',
  quiz: [
    ['width: 200px, padding: 20px, border: 5px, sans border-box. Largeur affichée ?', ['200px', '225px', '250px'], 2, '200 + 2 × 20 + 2 × 5 = 250px.'],
    ['Quel espace prend la couleur de fond de l’élément ?', ['margin', 'padding', 'Les deux'], 1, 'La marge est à l’extérieur : elle reste transparente.']],
  doc: [['Le modèle de boîtes, sur MDN', MDN + 'CSS/CSS_box_model/Introduction_to_the_CSS_box_model']] },

{ id: 'selecteurs', t: 'Les sélecteurs CSS', but: 'Viser exactement les bons éléments sans toucher au HTML.',
  points: [
    ['Viser selon la place', '', `nav a          tous les liens dans nav
ul > li        enfants directs seulement
h2 + p         le p juste après un h2
li:first-child le premier
tr:nth-child(even) une ligne sur deux`],
    ['Viser selon l’état ou l’attribut', '', `a:hover               survolé
input:focus           actif au clavier
a[href^="https"]      href commence par https
p::before             contenu ajouté avant`],
    ['Le poids d’un sélecteur', 'On compare d’abord les id, puis les classes, attributs et pseudo-classes, puis les balises. <code>#menu a</code> bat <code>.menu .lien</code>.'],
    ['Reste simple', 'Une classe bien nommée vaut mieux qu’une longue chaîne de sélecteurs.']],
  mission: 'Le HTML est verrouillé. Tout doit passer par les bons sélecteurs.',
  lock: true,
  html: `<nav>
  <a href="#">Accueil</a>
  <a href="#">Tarifs</a>
  <a href="https://meteofrance.com">Météo</a>
</nav>

<h2>Menu du soir</h2>
<ul>
  <li>Soupe de légumes</li>
  <li>Polenta au fromage</li>
  <li>Tarte aux myrtilles</li>
  <li>Tisane du jardin</li>
</ul>
<p>Servi à 19 h.</p>
<p>Sur réservation.</p>`,
  css: `/* 1. Retire le soulignement des liens de nav */

/* 2. Colore le fond d'une ligne du menu sur deux */

/* 3. Change la couleur du lien vers un site externe */

/* 4. Mets en gras uniquement le p qui suit la liste */

/* 5. Change la couleur des liens au survol */
`,
  sol: { css: `nav a {
  text-decoration: none;
}

li:nth-child(even) {
  background: #ffd9c7;
}

a[href^="https"] {
  color: #b3202c;
}

ul + p {
  font-weight: bold;
}

nav a:hover {
  color: #3b2140;
}` },
  checks: [
    ['Les liens de nav ne sont plus soulignés', h => h.qa('nav a').every(a => getComputedStyle(a).textDecorationLine === 'none')],
    ['Une ligne du menu sur deux a un fond', h => { const b = h.qa('li').map(l => getComputedStyle(l).backgroundColor); return b[0] !== b[1] && b[0] === b[2] && b[1] === b[3]; }],
    ['Le lien externe se distingue des autres', h => { const a = h.qa('nav a').map(x => getComputedStyle(x).color); return a[0] === a[1] && a[2] !== a[0]; }],
    ['Seul le premier p est en gras', h => { const w = h.qa('p').map(x => +getComputedStyle(x).fontWeight); return w[0] >= 600 && w[1] < 600; }],
    ['Une règle :hover change la couleur des liens', h => !!h.rule(/a[^,]*:hover/, 'color')]],
  hint: 'Dans l’ordre : descendant (nav a), :nth-child(even), attribut [href^="https"], voisin direct (ul + p), :hover.',
  quiz: [
    ['Que vise ul > li ?', ['Les li enfants directs d’un ul', 'Tous les li de la page', 'Le premier li'], 0, 'Le chevron limite aux enfants directs.'],
    ['Lequel a le plus de poids ?', ['nav ul li a', '.menu a', '#menu'], 2, 'Un id l’emporte sur n’importe quel nombre de classes ou de balises.']],
  doc: [['Tous les sélecteurs, sur MDN', MDN + 'CSS/CSS_selectors'], ['S’entraîner : CSS Diner', 'https://flukeout.github.io/']] },

{ id: 'mise-en-page', t: 'La mise en page avec CSS', but: 'Aligner avec Flexbox et superposer avec position.',
  points: [
    ['Flexbox range sur un axe', 'On le pose sur le parent ; ce sont ses enfants directs qui bougent.', `display: flex;
justify-content: space-between;  axe principal
align-items: center;             axe secondaire
gap: 16px;                       espace entre enfants
flex-wrap: wrap;                 retour à la ligne`],
    ['Superposer avec position', 'Un enfant <code>absolute</code> se place par rapport à son plus proche ancêtre positionné, en général un parent <code>relative</code>.'],
    ['Coller en haut', '<code>position: sticky; top: 0</code> garde un menu visible pendant le défilement.']],
  mission: 'Aligne l’en-tête, mets les cartes côte à côte et pose la pastille dans le coin.',
  html: `<header>
  <strong>Refuge des Isards</strong>
  <nav><a href="#">Accueil</a> <a href="#">Tarifs</a></nav>
</header>

<div class="cartes">
  <article>
    <span class="pastille">Complet</span>
    <h2>Dortoir</h2>
    <p>18 couchages</p>
  </article>
  <article>
    <h2>Chambre</h2>
    <p>4 couchages</p>
  </article>
  <article>
    <h2>Bivouac</h2>
    <p>10 tentes</p>
  </article>
</div>`,
  css: `body { font-family: system-ui, sans-serif; }
header { background: #ffd9c7; padding: 16px; }
article { background: #fff3ec; padding: 24px; }
.pastille { background: #b3202c; color: white; padding: 4px 8px; }

header {

}

.cartes {

}

.pastille {

}
`,
  sol: { css: `body { font-family: system-ui, sans-serif; }
header { background: #ffd9c7; padding: 16px; }
article { background: #fff3ec; padding: 24px; }
.pastille { background: #b3202c; color: white; padding: 4px 8px; }

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.cartes {
  display: flex;
  gap: 16px;
  margin-top: 16px;
}

article {
  flex: 1;
  position: relative;
}

.pastille {
  position: absolute;
  top: 8px;
  right: 8px;
}` },
  checks: [
    ['Le nom est à gauche, le menu à droite', h => { const H = h.q('header').getBoundingClientRect(), n = h.q('header nav').getBoundingClientRect(); return h.cs('header', 'display') === 'flex' && H.right - n.right < 40; }],
    ['Les trois cartes sont sur la même ligne', h => { const t = h.qa('article').map(a => Math.round(a.getBoundingClientRect().top)); return t.length === 3 && t[0] === t[1] && t[1] === t[2]; }],
    ['Un gap sépare les cartes', h => parseFloat(h.cs('.cartes', 'column-gap')) >= 8],
    ['La pastille est dans le coin haut droit de sa carte', h => { const a = h.q('article').getBoundingClientRect(), p = h.q('.pastille').getBoundingClientRect(); return h.cs('.pastille', 'position') === 'absolute' && Math.abs(a.right - p.right) < 30 && Math.abs(p.top - a.top) < 30; }]],
  hint: 'La pastille s’envole en haut de la page ? Il manque position: relative sur article.',
  quiz: [
    ['Où écrit-on display: flex ?', ['Sur chaque enfant', 'Sur le parent', 'Sur body uniquement'], 1, 'Le parent organise ses enfants directs.'],
    ['Un élément absolute se place par rapport à…', ['son ancêtre positionné le plus proche', 'son voisin précédent', 'toujours la fenêtre'], 0, 'Sans ancêtre positionné, il se cale sur la page.']],
  doc: [['Flexbox, sur MDN', MDN + 'CSS/CSS_flexible_box_layout'], ['S’entraîner : Flexbox Froggy', 'https://flexboxfroggy.com/#fr']] },

{ id: 'tableaux', t: 'La création de tableaux', but: 'Présenter des données en lignes et colonnes, lisibles par tous.',
  points: [
    ['Des lignes, puis des cellules', '<code>tr</code> fait une ligne, <code>td</code> une donnée, <code>th</code> un en-tête.', `<table>
  <caption>Tarifs par nuit</caption>
  <thead>
    <tr><th scope="col">Formule</th><th scope="col">Prix</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Nuitée</th><td>19 €</td></tr>
  </tbody>
</table>`],
    ['scope relie en-têtes et données', '<code>col</code> pour une colonne, <code>row</code> pour une ligne. Un lecteur d’écran peut alors annoncer « Nuitée, Prix, 19 € ».'],
    ['Fusionner des cellules', '<code>colspan="2"</code> occupe deux colonnes, <code>rowspan="2"</code> deux lignes.'],
    ['Pour des données, pas pour la mise en page', 'Les colonnes d’une page se font avec Grid ou Flexbox.']],
  mission: 'Mets les tarifs du gardien en tableau : Nuitée 19 € (réduit 12 €), Demi-pension 46 € (réduit 34 €). Le bivouac est gratuit pour tous.',
  html: `<table>
  <tr>
    <td>Formule</td>
    <td>Adulte</td>
    <td>Réduit</td>
  </tr>
  <tr>
    <td>Nuitée</td>
    <td>19 €</td>
    <td>12 €</td>
  </tr>

</table>`,
  css: `th, td {
  border: 1px solid #b3202c;
  padding: 8px 16px;
}`,
  sol: { html: `<table>
  <caption>Tarifs par nuit</caption>
  <thead>
    <tr>
      <th scope="col">Formule</th>
      <th scope="col">Adulte</th>
      <th scope="col">Réduit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Nuitée</th>
      <td>19 €</td>
      <td>12 €</td>
    </tr>
    <tr>
      <th scope="row">Demi-pension</th>
      <td>46 €</td>
      <td>34 €</td>
    </tr>
    <tr>
      <th scope="row">Bivouac</th>
      <td colspan="2">Gratuit</td>
    </tr>
  </tbody>
</table>`, css: `table {
  border-collapse: collapse;
}

th, td {
  border: 1px solid #b3202c;
  padding: 8px 16px;
}` },
  checks: [
    ['Le tableau a un titre caption', h => h.txt('table caption').length > 2],
    ['Les en-têtes sont dans thead, en th scope="col"', h => h.qa('thead th[scope="col"]').length === 3],
    ['tbody contient les 3 formules', h => h.html.includes('<tbody') && h.qa('tbody tr').length === 3 && /46/.test(h.txt('tbody'))],
    ['« Gratuit » occupe deux colonnes', h => h.qa('td[colspan="2"]').some(c => /gratuit/i.test(c.textContent))],
    ['Les bordures sont fusionnées en CSS', h => h.cs('table', 'border-collapse') === 'collapse']],
  hint: 'caption se place juste après <table>. Pour fusionner les bordures : table { border-collapse: collapse; }.',
  quiz: [
    ['Que signifie rowspan="2" ?', ['La cellule occupe deux colonnes', 'La cellule occupe deux lignes', 'La ligne est doublée'], 1, 'row = ligne, col = colonne.'],
    ['Quand utiliser un tableau ?', ['Pour placer un menu à côté du texte', 'Pour centrer une image', 'Pour comparer des tarifs'], 2, 'Ce sont des données à deux entrées.']],
  doc: [['Tableaux accessibles, sur MDN', MDN + 'HTML/Element/table']] },

{ id: 'formulaires', t: 'La création de formulaires', but: 'Construire un formulaire clair que le navigateur vérifie seul.',
  points: [
    ['Un champ, une étiquette', '<code>for</code> du label = <code>id</code> du champ. Un clic sur le texte active alors le champ.', `<label for="email">E-mail</label>
<input type="email" id="email" name="email" required>`],
    ['name nomme la donnée envoyée', 'Un champ sans <code>name</code> n’est pas transmis.'],
    ['Le bon type aide tout le monde', '<code>email</code>, <code>tel</code>, <code>date</code>, <code>number</code>, <code>password</code>, <code>checkbox</code>, <code>radio</code> : clavier adapté sur mobile et contrôle automatique.'],
    ['Contrôler sans JavaScript', '<code>required</code>, <code>min</code>, <code>max</code>, <code>minlength</code>, <code>pattern</code>. Cela aide le visiteur, mais le serveur doit toujours revérifier.'],
    ['Où partent les données', '<code>&lt;form action="/reserver" method="post"&gt;</code>. <code>get</code> les met dans l’adresse, <code>post</code> dans le corps de la requête.']],
  mission: 'Crée le formulaire de réservation. Essaie ensuite de l’envoyer vide dans l’aperçu.',
  html: `<h1>Réserver une nuit</h1>

<form action="/reserver" method="post">
  Nom
  <input>

  <!-- E-mail, date d'arrivée, nombre de personnes (1 à 6), formule -->

</form>`,
  css: `form { display: grid; gap: 8px; max-width: 360px; }
input, select, button { font: inherit; padding: 8px; }`,
  sol: { html: `<h1>Réserver une nuit</h1>

<form action="/reserver" method="post">
  <label for="nom">Nom</label>
  <input type="text" id="nom" name="nom" required>

  <label for="email">E-mail</label>
  <input type="email" id="email" name="email" required>

  <label for="arrivee">Date d'arrivée</label>
  <input type="date" id="arrivee" name="arrivee" required>

  <label for="personnes">Nombre de personnes</label>
  <input type="number" id="personnes" name="personnes" min="1" max="6" value="2">

  <label for="formule">Formule</label>
  <select id="formule" name="formule">
    <option value="nuitee">Nuitée</option>
    <option value="demi">Demi-pension</option>
  </select>

  <button type="submit">Réserver</button>
</form>` },
  checks: [
    ['Il y a au moins 5 champs, tous avec un name', h => { const c = h.qa('form input, form select, form textarea'); return c.length >= 5 && c.every(x => x.name); }],
    ['Chaque champ a son label relié', h => { const c = h.qa('form input, form select, form textarea'); return c.length > 1 && c.every(x => x.labels && x.labels.length); }],
    ['L’e-mail et la date utilisent le bon type et sont obligatoires', h => !!h.q('input[type=email][required]') && !!h.q('input[type=date][required]')],
    ['Le nombre de personnes va de 1 à 6', h => !!h.q('input[type=number][min="1"][max="6"]')],
    ['La formule se choisit dans un select d’au moins 2 options', h => h.qa('select option').length >= 2],
    ['Un bouton envoie le formulaire', h => h.qa('form button, form input[type=submit]').some(b => b.type === 'submit')]],
  hint: 'Recopie le modèle label + input et change for, id, name et type. Les options d’un select s’écrivent <option value="…">Texte</option>.',
  quiz: [
    ['Que relie l’attribut for d’un label ?', ['Le name du champ', 'L’id du champ', 'La class du champ'], 1, 'for et id doivent être identiques.'],
    ['Un champ n’arrive pas au serveur. Cause probable ?', ['Il manque name', 'Il manque id', 'Il manque placeholder'], 0, 'name est la clé de la donnée envoyée.']],
  doc: [['L’élément input, sur MDN', MDN + 'HTML/Element/input']] },

{ id: 'grid', t: 'Layout avec CSS Grid', but: 'Organiser une page en lignes et en colonnes à la fois.',
  points: [
    ['Définir la grille', '<code>fr</code> est une part de l’espace libre. <code>repeat</code> évite de se répéter.', `.galerie {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}`],
    ['Étendre un élément', '<code>grid-column: span 2</code> occupe deux colonnes, <code>grid-row: span 2</code> deux lignes.'],
    ['Une grille qui s’adapte seule', 'Autant de colonnes de 200 px minimum que la place le permet.', 'grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));'],
    ['Grid ou Flexbox ?', 'Grid pour deux dimensions, Flexbox pour une seule rangée. On les combine souvent.'],
    ['Dessiner avec des zones', '', `grid-template-areas:
  "entete entete"
  "menu   contenu";`]],
  mission: 'Compose la galerie : 4 colonnes, et la première photo en grand sur 2 colonnes et 2 lignes.',
  html: `<div class="galerie">
  <img class="grande" src="images/refuge.svg" alt="Le refuge">
  <img src="images/lac.svg" alt="Le lac">
  <img src="images/isard.svg" alt="Un isard">
  <img src="images/crete.svg" alt="La crête">
  <img src="images/lac.svg" alt="Le lac le soir">
</div>`,
  css: `img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.galerie {

}

.grande {

}`,
  sol: { css: `img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.galerie {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.grande {
  grid-column: span 2;
  grid-row: span 2;
}` },
  checks: [
    ['La galerie est une grille', h => h.cs('.galerie', 'display') === 'grid'],
    ['Elle a 4 colonnes égales', h => { const c = h.cs('.galerie', 'grid-template-columns').split(' ').map(parseFloat); return c.length === 4 && Math.abs(c[0] - c[3]) < 2; }],
    ['Un gap d’au moins 8px', h => parseFloat(h.cs('.galerie', 'column-gap')) >= 8 && parseFloat(h.cs('.galerie', 'row-gap')) >= 8],
    ['La grande photo couvre 2 colonnes et 2 lignes', h => { const g = h.q('.grande').getBoundingClientRect(), i = h.qa('img')[1].getBoundingClientRect(); return g.width > i.width * 1.9 && g.height > i.height * 1.9; }]],
  hint: 'La grille se pose sur .galerie, l’étendue sur .grande. Il faut grid-column et grid-row.',
  quiz: [
    ['grid-template-columns: 1fr 2fr donne…', ['deux colonnes, la seconde deux fois plus large', 'trois colonnes', 'une colonne et deux lignes'], 0, 'L’espace est partagé en 3 parts : 1 et 2.'],
    ['Pour une barre d’icônes sur une seule ligne, le plus simple est…', ['un tableau', 'position: absolute', 'Flexbox'], 2, 'Une seule dimension : Flexbox suffit.']],
  doc: [['CSS Grid, sur MDN', MDN + 'CSS/CSS_grid_layout'], ['S’entraîner : Grid Garden', 'https://cssgridgarden.com/#fr']] },

{ id: 'effets-css', t: 'Les effets avancés de CSS', but: 'Ajouter mouvement et profondeur sans alourdir la page.',
  points: [
    ['Transition : entre deux états', 'On la pose sur l’état de départ, pour qu’elle joue à l’aller et au retour.', `.carte { transition: transform .3s ease; }
.carte:hover { transform: translateY(-6px); }`],
    ['Animation : un scénario', '', `@keyframes flotter {
  50% { transform: translateY(-8px); }
}
.nuage { animation: flotter 3s infinite; }`],
    ['Lumière et matière', '<code>linear-gradient()</code> pour un dégradé, <code>box-shadow: 0 8px 24px rgb(0 0 0 / .2)</code> pour l’ombre, <code>border-radius</code> pour les coins.'],
    ['Fluide et respectueux', 'Anime plutôt <code>transform</code> et <code>opacity</code>. Coupe le mouvement avec <code>@media (prefers-reduced-motion: reduce)</code>.']],
  mission: 'Donne vie à la carte du refuge. Survole-la dans l’aperçu pour voir le résultat.',
  html: `<div class="ciel">
  <span class="soleil"></span>
  <article class="carte">
    <h2>Lever de soleil</h2>
    <p>Réveil à 5 h, café offert.</p>
  </article>
</div>`,
  css: `body { margin: 0; font-family: system-ui, sans-serif; }
.ciel { min-height: 100vh; padding: 48px; box-sizing: border-box; }
.carte { background: white; padding: 24px; max-width: 260px; }
.soleil { display: block; width: 64px; height: 64px; background: #ffc46b; }

/* À toi */
`,
  sol: { css: `body { margin: 0; font-family: system-ui, sans-serif; }
.ciel { min-height: 100vh; padding: 48px; box-sizing: border-box; }
.carte { background: white; padding: 24px; max-width: 260px; }
.soleil { display: block; width: 64px; height: 64px; background: #ffc46b; }

.ciel {
  background: linear-gradient(#6b3f73, #f7a58b);
}

.soleil {
  border-radius: 50%;
  animation: monter 4s infinite alternate;
}

@keyframes monter {
  from { transform: translateY(20px); }
  to { transform: translateY(-20px); }
}

.carte {
  border-radius: 12px;
  box-shadow: 0 8px 24px rgb(0 0 0 / .25);
  transition: transform .3s ease;
}

.carte:hover {
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .soleil { animation: none; }
}` },
  checks: [
    ['Le ciel est un dégradé', h => /gradient/.test(h.cs('.ciel', 'background-image'))],
    ['Le soleil est rond', h => { const r = h.cs('.soleil', 'border-top-left-radius'); return r === '50%' || parseFloat(r) >= 32 && !/%/.test(r); }],
    ['Le soleil bouge grâce à @keyframes', h => /@keyframes/.test(h.css) && !!h.rule(/\.soleil/, 'animation-name')],
    ['La carte a une ombre', h => h.cs('.carte', 'box-shadow') !== 'none'],
    ['Au survol, la carte se transforme avec une transition', h => !!h.rule(/\.carte:hover/, 'transform') && parseFloat(h.cs('.carte', 'transition-duration')) > 0],
    ['Le mouvement est coupé si le visiteur le demande', h => /prefers-reduced-motion/.test(h.css)]],
  hint: 'Un cercle : border-radius: 50%. L’animation a besoin de deux morceaux : @keyframes nom { … } et animation: nom 4s infinite.',
  quiz: [
    ['Où placer transition pour un effet doux à l’aller et au retour ?', ['Dans :hover', 'Sur l’élément lui-même', 'Dans @keyframes'], 1, 'Dans :hover, le retour serait brutal.'],
    ['Quelle propriété est la plus fluide à animer ?', ['width', 'margin-top', 'transform'], 2, 'Elle ne force pas le navigateur à recalculer la mise en page.']],
  doc: [['Animations CSS, sur MDN', MDN + 'CSS/CSS_animations/Using_CSS_animations'], ['Easings', 'https://easings.net/fr']] },

{ id: 'documentation-css', t: 'Utiliser des documentations CSS', but: 'Trouver soi-même la bonne propriété et vérifier sa compatibilité.',
  points: [
    ['MDN, la référence', 'Chaque fiche suit le même plan : un exemple à manipuler, la syntaxe, les valeurs possibles, la compatibilité en bas.'],
    ['Lire une syntaxe', '', `object-fit: fill | contain | cover | none | scale-down
            |  = une valeur au choix
            ?  = facultatif      *  = zéro, une ou plusieurs fois`],
    ['Can I use, pour la compatibilité', 'Le site indique quels navigateurs acceptent une propriété, version par version.'],
    ['Prévoir un repli', 'Une propriété inconnue est ignorée. Écris d’abord la valeur sûre, puis la moderne. <code>@supports</code> teste avant d’appliquer.'],
    ['L’inspecteur du navigateur', 'Touche F12 : tu vois les règles appliquées, celles qui sont barrées, et tu essaies en direct.']],
  mission: 'Le cours ne te donne pas les réponses. Cherche dans la documentation (liens sous l’exercice) la propriété pour chaque besoin.',
  html: `<img src="images/isard.svg" alt="Un isard sur un rocher">

<h1>Observer les isards sans les déranger pendant la saison des naissances</h1>

<label><input type="checkbox" checked> Je reste sur le sentier</label>`,
  css: `img {
  width: 300px;
  /* Besoin 1 : un format carré, quelle que soit la largeur */

  /* Besoin 2 : remplir ce carré sans déformer l'image */

}

h1 {
  max-width: 500px;
  /* Besoin 3 : des lignes de longueur équilibrée */

}

input {
  /* Besoin 4 : une case cochée en rouge #b3202c */

}`,
  sol: { css: `img {
  width: 300px;
  aspect-ratio: 1;
  object-fit: cover;
}

h1 {
  max-width: 500px;
  text-wrap: balance;
}

input {
  accent-color: #b3202c;
}` },
  checks: [
    ['L’image est carrée grâce à une propriété de format', h => { const r = h.q('img').getBoundingClientRect(); return Math.abs(r.width - r.height) < 2 && !/height\s*:/.test(h.css.replace(/line-height/g, '')); }],
    ['L’image remplit le carré sans être déformée', h => h.cs('img', 'object-fit') === 'cover'],
    ['Les lignes du titre sont équilibrées', h => /balance/.test(h.rule(/h1/, 'text-wrap') || h.rule(/h1/, 'text-wrap-style') || (/text-wrap\s*:\s*balance/.test(h.css) ? 'balance' : ''))],
    ['La case prend la couleur du refuge', h => h.cs('input', 'accent-color') === 'rgb(179, 32, 44)']],
  hint: 'Sur MDN, cherche ces mots : aspect-ratio, object-fit, text-wrap, accent-color. Lis surtout la liste des valeurs.',
  quiz: [
    ['Une propriété est inconnue du navigateur. Que se passe-t-il ?', ['La page plante', 'La déclaration est ignorée', 'Toute la feuille est ignorée'], 1, 'C’est ce qui rend les replis possibles.'],
    ['Où vérifier qu’une propriété marche sur Safari ?', ['Dans le validateur HTML', 'Sur Google Fonts', 'Sur Can I use ou en bas de la fiche MDN'], 2, 'Les deux donnent les versions compatibles.']],
  doc: [['Référence CSS, sur MDN', MDN + 'CSS/Reference'], ['Can I use', 'https://caniuse.com/']] },

{ id: 'responsive', t: 'Le responsive design', but: 'Une même page, confortable du téléphone au grand écran.',
  points: [
    ['La ligne indispensable', 'Sans elle, le téléphone affiche une page de bureau rétrécie.', '<meta name="viewport" content="width=device-width, initial-scale=1">'],
    ['Commencer par le mobile', 'Le CSS de base vaut pour le petit écran. On enrichit quand la place augmente.', `.cartes { display: grid; gap: 16px; }

@media (min-width: 700px) {
  .cartes { grid-template-columns: repeat(3, 1fr); }
}`],
    ['Des images souples', '<code>img { max-width: 100%; height: auto; }</code> : elles ne débordent plus.'],
    ['Des tailles fluides', '<code>font-size: clamp(1.75rem, 5vw, 3rem)</code> : un minimum, une valeur souple, un maximum.']],
  mission: 'Rends la page souple. Change la largeur de l’aperçu avec les boutons Téléphone, Tablette et Ordinateur.',
  html: DOC('  <title>Refuge des Isards</title>\n  <link rel="stylesheet" href="style.css">', `  <h1>Refuge des Isards</h1>
  <img src="images/refuge.svg" alt="Le refuge" width="800" height="500">
  <div class="cartes">
    <article>Dortoir</article>
    <article>Chambre</article>
    <article>Bivouac</article>
  </div>`),
  css: `body { font-family: system-ui, sans-serif; margin: 16px; }
article { background: #ffd9c7; padding: 24px; }

.cartes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}`,
  sol: { html: DOC(VP + '\n  <title>Refuge des Isards</title>\n  <link rel="stylesheet" href="style.css">', `  <h1>Refuge des Isards</h1>
  <img src="images/refuge.svg" alt="Le refuge" width="800" height="500">
  <div class="cartes">
    <article>Dortoir</article>
    <article>Chambre</article>
    <article>Bivouac</article>
  </div>`), css: `body { font-family: system-ui, sans-serif; margin: 16px; }
article { background: #ffd9c7; padding: 24px; }
img { max-width: 100%; height: auto; }
h1 { font-size: clamp(1.75rem, 5vw, 3rem); }

.cartes {
  display: grid;
  gap: 16px;
}

@media (min-width: 700px) {
  .cartes {
    grid-template-columns: repeat(3, 1fr);
  }
}` },
  checks: [
    ['La balise meta viewport est présente', h => /width=device-width/.test(h.q('meta[name=viewport]')?.content || '')],
    ['Sur téléphone, les cartes sont empilées', h => { const t = h.qa('article').map(a => a.getBoundingClientRect().top); return t[0] < t[1] && t[1] < t[2]; }, 375],
    ['Sur téléphone, rien ne déborde', h => document.documentElement.scrollWidth <= innerWidth + 1, 375],
    ['Sur ordinateur, les cartes sont côte à côte', h => { const t = h.qa('article').map(a => a.getBoundingClientRect().top); return t.length === 3 && t[0] === t[2]; }],
    ['Le titre a une taille fluide avec clamp()', h => /clamp\(/.test(h.rule(/h1/, 'font-size') || '')]],
  hint: 'Déplace grid-template-columns à l’intérieur d’un @media (min-width: 700px). L’image qui déborde demande max-width: 100%.',
  quiz: [
    ['Que veut dire « mobile first » ?', ['On écrit le CSS de base pour le petit écran', 'On crée deux sites', 'On interdit le grand écran'], 0, 'Les min-width ajoutent ensuite ce que la place permet.'],
    ['clamp(1rem, 4vw, 2rem) ne descend jamais sous…', ['4vw', '2rem', '1rem'], 2, 'Dans l’ordre : minimum, valeur souple, maximum.']],
  doc: [['Media queries, sur MDN', MDN + 'CSS/CSS_media_queries/Using_media_queries']] },

{ id: 'qualite', t: 'Valider la qualité de son site', but: 'Contrôler le code, l’accessibilité et les performances.',
  points: [
    ['Trois outils, trois questions', '<strong>Le validateur W3C</strong> : mon code est-il correct ? <strong>Lighthouse</strong>, dans Chrome : est-ce rapide, accessible, bien référencé ? <strong>WAVE</strong> : qu’est-ce qui bloque une personne handicapée ?'],
    ['Les fautes les plus courantes', 'Image sans <code>alt</code>, champ sans <code>label</code>, langue absente, <code>id</code> en double, niveaux de titre sautés, contraste trop faible.'],
    ['Le contraste se mesure', 'Au moins 4,5 pour 1 pour un texte normal, 3 pour 1 pour un grand texte (règles WCAG, niveau AA).'],
    ['Le test le plus simple', 'Débranche la souris. Peux-tu tout faire avec Tab et Entrée, et voir où tu es ?']],
  mission: 'Un audit a relevé six problèmes sur cette page. Corrige-les tous.',
  html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Contact - Refuge des Isards</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Contact</h1>
  <img src="images/refuge.svg" width="320">

  <h4>Par téléphone</h4>
  <p id="texte">Tous les jours de 9 h à 18 h.</p>

  <h4>Par message</h4>
  <p id="texte">Réponse sous deux jours.</p>

  <form>
    <input type="email" name="email" placeholder="Ton e-mail">
    <button>Envoyer</button>
  </form>
</body>
</html>`,
  css: `body { font-family: system-ui, sans-serif; background: #ffffff; }
p { color: #c9b8b8; }`,
  sol: { html: `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Contact - Refuge des Isards</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <h1>Contact</h1>
  <img src="images/refuge.svg" alt="La façade du refuge" width="320">

  <h2>Par téléphone</h2>
  <p>Tous les jours de 9 h à 18 h.</p>

  <h2>Par message</h2>
  <p>Réponse sous deux jours.</p>

  <form>
    <label for="email">Ton e-mail</label>
    <input type="email" id="email" name="email">
    <button>Envoyer</button>
  </form>
</body>
</html>`, css: `body { font-family: system-ui, sans-serif; background: #ffffff; }
p { color: #3b2140; }` },
  checks: [
    ['La langue de la page est déclarée', h => /^fr/i.test(document.documentElement.lang)],
    ['L’image a un texte alternatif', h => h.q('img')?.hasAttribute('alt') && h.q('img').alt.trim().length > 3],
    ['Aucun niveau de titre n’est sauté', h => { const n = h.qa('h1,h2,h3,h4,h5,h6').map(x => +x.tagName[1]); return n.length >= 3 && n[0] === 1 && n.every((v, i) => !i || v <= n[i - 1] + 1); }],
    ['Chaque id est unique', h => { const i = h.qa('[id]').map(x => x.id); return new Set(i).size === i.length; }],
    ['Le champ e-mail a un vrai label', h => !!h.q('input[type=email]')?.labels?.length],
    ['Le texte atteint un contraste de 4,5 pour 1', h => h.contrast('p') >= 4.5]],
  hint: 'Un placeholder ne remplace pas un label. Après h1 vient h2. Pour le contraste, fonce la couleur des p.',
  quiz: [
    ['Contraste minimal pour un texte courant, niveau AA ?', ['3 pour 1', '4,5 pour 1', '10 pour 1'], 1, '3 pour 1 suffit seulement pour les grands textes.'],
    ['Lighthouse affiche 100 en accessibilité. Conclusion ?', ['Un bon départ, à compléter par un test au clavier', 'Le site est parfait', 'Le W3C l’a certifié'], 0, 'Un outil automatique ne détecte qu’une partie des problèmes.']],
  doc: [['Validateur du W3C', 'https://validator.w3.org/'], ['WAVE', 'https://wave.webaim.org/'], ['Vérifier un contraste', 'https://webaim.org/resources/contrastchecker/']] },

{ id: 'bootstrap-installation', t: 'L’installation et la prise en main du framework Bootstrap : Hello world', but: 'Ajouter Bootstrap à une page et utiliser ses premières classes.',
  points: [
    ['Un framework CSS, c’est quoi ?', 'Une grande feuille de style déjà écrite. Tu ne rédiges plus de règles, tu poses des classes dans le HTML.'],
    ['Deux fichiers à relier', 'Le CSS dans <code>head</code>. Le JavaScript juste avant <code>&lt;/body&gt;</code>, utile aux menus, fenêtres et accordéons.', `<link rel="stylesheet"
  href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">

<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>`],
    ['CDN ou npm', 'Le CDN, ce sont ces deux adresses : parfait pour débuter. <code>npm install bootstrap</code> l’ajoute au projet et permet de le personnaliser avec Sass.'],
    ['Premiers réflexes', '<code>container</code> centre la page, <code>btn btn-primary</code> fait un bouton, <code>mt-4</code> une marge, <code>text-center</code> centre le texte.']],
  mission: 'Installe Bootstrap et affiche ton Hello world. Les deux adresses sont dans la leçon.',
  html: DOC(VP + '\n  <title>Hello Bootstrap</title>', '  <div>\n    <h1>Hello world</h1>\n    <a href="#">Réserver</a>\n  </div>\n'),
  sol: { html: DOC(VP + '\n  <title>Hello Bootstrap</title>\n' + BS, '  <div class="container text-center mt-5">\n    <h1>Hello world</h1>\n    <a href="#" class="btn btn-primary">Réserver</a>\n  </div>\n' + BSJS) },
  checks: [
    ['La feuille de Bootstrap est chargée depuis head', h => /<head[\s\S]*<link[^>]+bootstrap(\.min)?\.css[\s\S]*<\/head>/i.test(h.html) && getComputedStyle(document.documentElement).getPropertyValue('--bs-primary').trim() !== ''],
    ['Le script bundle est placé à la fin de body', h => /bootstrap\.bundle(\.min)?\.js["'][^>]*>\s*<\/script>\s*<\/body>/i.test(h.html)],
    ['Le contenu est dans un container', h => !!h.q('.container h1, .container-fluid h1')],
    ['Le lien ressemble à un bouton', h => !!h.q('a.btn') && [...h.q('a.btn').classList].some(c => /^btn-/.test(c))],
    ['Le titre est centré par une classe', h => h.cs('h1', 'text-align') === 'center' && !!h.q('.text-center')]],
  hint: 'Copie les deux adresses de la leçon. Un bouton demande deux classes : btn pour la forme, btn-primary pour la couleur.',
  quiz: [
    ['Pourquoi btn et btn-primary ensemble ?', ['btn donne la forme, btn-primary la couleur', 'L’une est pour mobile', 'btn est l’ancien nom'], 0, 'Une classe de base et une variante : c’est le principe de tout Bootstrap.'],
    ['Quel composant a besoin du JavaScript de Bootstrap ?', ['Le bouton', 'La grille', 'La fenêtre modale'], 2, 'Grille et boutons ne sont que du CSS.']],
  doc: [['Bootstrap 5.3 : démarrer', 'https://getbootstrap.com/docs/5.3/getting-started/introduction/']] },

{ id: 'bootstrap-grille', t: 'La grille bootstrap', but: 'Composer en 12 colonnes qui changent selon l’écran.',
  points: [
    ['Trois étages', 'Un <code>container</code>, des <code>row</code>, des <code>col</code>. Une rangée compte 12 colonnes.', `<div class="container">
  <div class="row">
    <div class="col-8">8 sur 12</div>
    <div class="col-4">4 sur 12</div>
  </div>
</div>`],
    ['Les points de rupture', 'Chaque préfixe vaut à partir de sa largeur et au-delà.', '@ruptures'],
    ['Les combiner', '<code>col-12 col-md-6 col-lg-4</code> : pleine largeur sur téléphone, 2 par ligne sur tablette, 3 sur ordinateur.'],
    ['Les gouttières', '<code>g-3</code> sur la <code>row</code> règle l’espace entre colonnes.']],
  mission: 'Trois hébergements : 1 par ligne sur téléphone, 2 sur tablette, 3 sur ordinateur.',
  html: DOC(VP + '\n' + BS, `  <div class="container py-4">
    <div class="row">
      <div>
        <div class="p-4 bg-warning-subtle">Dortoir</div>
      </div>
      <div>
        <div class="p-4 bg-warning-subtle">Chambre</div>
      </div>
      <div>
        <div class="p-4 bg-warning-subtle">Bivouac</div>
      </div>
    </div>
  </div>`),
  sol: { html: DOC(VP + '\n' + BS, `  <div class="container py-4">
    <div class="row g-3">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="p-4 bg-warning-subtle">Dortoir</div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="p-4 bg-warning-subtle">Chambre</div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="p-4 bg-warning-subtle">Bivouac</div>
      </div>
    </div>
  </div>`) },
  checks: [
    ['Téléphone : une colonne par ligne', h => { const t = h.qa('.row > *').map(x => x.getBoundingClientRect()); return t.length === 3 && t[0].top < t[1].top && t[1].top < t[2].top && /\bcol/.test(h.html); }, 375],
    ['Tablette : deux par ligne', h => { const t = h.qa('.row > *').map(x => x.getBoundingClientRect()); return t.length === 3 && t[0].top === t[1].top && t[2].top > t[0].top; }, 800],
    ['Ordinateur : trois par ligne', h => { const t = h.qa('.row > *').map(x => x.getBoundingClientRect()); return t.length === 3 && t[0].top === t[2].top; }],
    ['Une gouttière règle les espaces', h => /\bg[xy]?-[1-5]\b/.test(h.q('.row')?.className || '')]],
  hint: 'Divise 12 par le nombre d’éléments voulus : 1 par ligne = col-12, 2 = col-md-6, 3 = col-lg-4.',
  quiz: [
    ['Pour 4 cartes par ligne à partir de lg ?', ['col-lg-4', 'col-lg-3', 'col-4-lg'], 1, '12 ÷ 4 = 3.'],
    ['Avec seulement col-md-6, que se passe-t-il sur téléphone ?', ['Pleine largeur', 'Deux par ligne', 'Rien ne s’affiche'], 0, 'Sous 768px la règle ne s’applique pas : la colonne prend toute la rangée.']],
  doc: [['La grille Bootstrap', 'https://getbootstrap.com/docs/5.3/layout/grid/']] },

{ id: 'bootstrap-elements', t: 'Les éléments bootstrap', but: 'Habiller textes, tableaux, images et champs avec des classes.',
  points: [
    ['Les éléments de base', '', `table table-striped table-hover   tableau
img-fluid rounded                  image souple, coins ronds
form-label, form-control           étiquette et champ
form-select                        liste déroulante
btn btn-outline-danger btn-lg      bouton contour, grand
display-4, lead                    grand titre, chapô`],
    ['Les espacements', 'Une lettre, un côté, une taille de 0 à 5. <code>mt-3</code> : marge en haut. <code>px-4</code> : padding à gauche et à droite. <code>mb-0</code> : aucune marge en bas.'],
    ['Côtés : s et e', '<em>start</em> et <em>end</em>, le début et la fin de la ligne : gauche et droite en français.'],
    ['Les couleurs ont un rôle', '<code>primary</code>, <code>success</code>, <code>danger</code>, <code>warning</code>… se déclinent en <code>text-</code>, <code>bg-</code>, <code>btn-</code>.']],
  mission: 'Habille cette page sans écrire une ligne de CSS.',
  html: DOC(VP + '\n' + BS, `  <main class="container py-4">
    <h1>Tarifs</h1>
    <p>Une nuit en altitude à partir de 12 €.</p>
    <img src="images/lac.svg" alt="Le lac">

    <table>
      <thead><tr><th>Formule</th><th>Adulte</th></tr></thead>
      <tbody>
        <tr><td>Nuitée</td><td>19 €</td></tr>
        <tr><td>Demi-pension</td><td>46 €</td></tr>
      </tbody>
    </table>

    <label for="email">Recevoir la grille complète</label>
    <input type="email" id="email">
    <button>Envoyer</button>
  </main>`),
  sol: { html: DOC(VP + '\n' + BS, `  <main class="container py-4">
    <h1 class="display-4">Tarifs</h1>
    <p class="lead">Une nuit en altitude à partir de 12 €.</p>
    <img src="images/lac.svg" alt="Le lac" class="img-fluid rounded">

    <table class="table table-striped mt-4">
      <thead><tr><th>Formule</th><th>Adulte</th></tr></thead>
      <tbody>
        <tr><td>Nuitée</td><td>19 €</td></tr>
        <tr><td>Demi-pension</td><td>46 €</td></tr>
      </tbody>
    </table>

    <label for="email" class="form-label">Recevoir la grille complète</label>
    <input type="email" id="email" class="form-control">
    <button class="btn btn-danger mt-3">Envoyer</button>
  </main>`) },
  checks: [
    ['Le paragraphe d’introduction est un chapô', h => !!h.q('p.lead')],
    ['L’image est souple et arrondie', h => !!h.q('img.img-fluid') && /\brounded/.test(h.q('img').className)],
    ['Le tableau a des lignes alternées', h => !!h.q('table.table.table-striped')],
    ['Le champ et son étiquette sont habillés', h => !!h.q('input.form-control') && !!h.q('label.form-label')],
    ['Le bouton a une variante et une marge en haut', h => /\bbtn-/.test(h.q('button.btn')?.className || '') && /\bm[ty]-[1-5]\b/.test(h.q('button.btn')?.className || '')]],
  hint: 'Toutes les classes sont dans la leçon. table-striped ne marche que si table est aussi présente.',
  quiz: [
    ['Que fait px-4 ?', ['Une marge de 4 pixels', 'Un padding à gauche et à droite', 'Un padding en haut'], 1, 'p = padding, x = axe horizontal, 4 = taille.'],
    ['Pour une marge à gauche en français ?', ['ml-3', 'mg-3', 'ms-3'], 2, 's pour start. ml- était l’écriture de Bootstrap 4.']],
  doc: [['Utilitaires d’espacement', 'https://getbootstrap.com/docs/5.3/utilities/spacing/'], ['Formulaires', 'https://getbootstrap.com/docs/5.3/forms/overview/']] },

{ id: 'bootstrap-composants', t: 'Les composants bootstrap', but: 'Assembler carte, menu et fenêtre modale.',
  points: [
    ['Un composant, une structure', 'Il faut respecter l’emboîtement donné par la documentation.', `<div class="card">
  <img class="card-img-top" src="…" alt="…">
  <div class="card-body">
    <h5 class="card-title">Titre</h5>
    <p class="card-text">Texte</p>
  </div>
</div>`],
    ['Déclencher sans écrire de JavaScript', 'Deux attributs : quoi faire, et sur quel élément.', `<button data-bs-toggle="modal" data-bs-target="#infos">Ouvrir</button>
<div class="modal fade" id="infos" tabindex="-1"> … </div>`],
    ['Les plus utilisés', '<code>navbar</code>, <code>card</code>, <code>modal</code>, <code>accordion</code>, <code>carousel</code>, <code>alert</code>, <code>badge</code>, <code>toast</code>.'],
    ['La bonne méthode', 'Copie l’exemple de la documentation, fais-le marcher, puis adapte le contenu.']],
  mission: 'Transforme le bloc en carte, puis relie le bouton à la fenêtre. Clique dans l’aperçu pour l’ouvrir.',
  html: DOC(VP + '\n' + BS, `  <main class="container py-4">
    <div style="max-width: 320px">
      <img src="images/refuge.svg" alt="Le refuge">
      <div>
        <h2>Dortoir</h2>
        <p>18 couchages, couvertures fournies.</p>
        <button class="btn btn-danger">Voir le règlement</button>
      </div>
    </div>

    <div class="modal fade" id="reglement" tabindex="-1" aria-labelledby="titre-reglement">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title fs-5" id="titre-reglement">Règlement</h2>
            <!-- bouton de fermeture ici -->
          </div>
          <div class="modal-body">Extinction des feux à 22 h.</div>
        </div>
      </div>
    </div>
  </main>
` + BSJS),
  sol: { html: DOC(VP + '\n' + BS, `  <main class="container py-4">
    <div class="card" style="max-width: 320px">
      <img src="images/refuge.svg" alt="Le refuge" class="card-img-top">
      <div class="card-body">
        <h2 class="card-title">Dortoir</h2>
        <p class="card-text">18 couchages, couvertures fournies.</p>
        <button class="btn btn-danger" data-bs-toggle="modal" data-bs-target="#reglement">Voir le règlement</button>
      </div>
    </div>

    <div class="modal fade" id="reglement" tabindex="-1" aria-labelledby="titre-reglement">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title fs-5" id="titre-reglement">Règlement</h2>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>
          </div>
          <div class="modal-body">Extinction des feux à 22 h.</div>
        </div>
      </div>
    </div>
  </main>
` + BSJS) },
  checks: [
    ['Le bloc est une card avec son image en haut', h => !!h.q('.card > img.card-img-top')],
    ['Titre et texte sont dans card-body', h => !!h.q('.card > .card-body .card-title') && !!h.q('.card-body .card-text')],
    ['Le bouton ouvre la fenêtre #reglement', h => !!h.q('button[data-bs-toggle="modal"][data-bs-target="#reglement"]')],
    ['Une croix nommée « Fermer » la referme', h => !!h.q('.modal .btn-close[data-bs-dismiss="modal"][aria-label]')]],
  hint: 'La croix : <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Fermer"></button>. data-bs-target commence par #.',
  quiz: [
    ['La fenêtre modale ne s’ouvre pas. Que vérifier d’abord ?', ['Que le script bundle est chargé', 'La couleur du bouton', 'La version de HTML'], 0, 'Puis que data-bs-target correspond à l’id, dièse compris.'],
    ['Dans quoi placer le texte d’une carte ?', ['card-text directement dans card', 'Un div row', 'card-body, à l’intérieur de card'], 2, 'card-body apporte les espacements.']],
  doc: [['Tous les composants', 'https://getbootstrap.com/docs/5.3/components/accordion/']] },

{ id: 'autres-frameworks', t: 'Ouverture vers d’autres framework CSS', todo: true, but: 'Situer Bootstrap parmi les autres et passer de l’un à l’autre.',
  points: [
    ['Deux grandes familles', '<strong>Par composants</strong> (Bootstrap, Bulma, Foundation) : une classe donne un bouton fini. <strong>Par utilitaires</strong> (Tailwind) : chaque classe règle un détail, tu composes le bouton toi-même.'],
    ['Le même bouton, quatre écritures', '', `Bootstrap  <button class="btn btn-primary">OK</button>
Bulma      <button class="button is-primary">OK</button>
Tailwind   <button class="px-4 py-2 rounded bg-blue-600 text-white">OK</button>
Pico       <button>OK</button>`],
    ['Lequel choisir ?', 'Bootstrap pour aller vite avec JavaScript inclus. Bulma pour un CSS lisible, sans JavaScript. Tailwind pour un design sur mesure. Pico pour une page simple, presque sans classe.'],
    ['Le vocabulaire de Bulma', '', `columns / column       rangée et colonnes
is-half-tablet         moitié à partir de la tablette
box, title, subtitle   encadré, titre, sous-titre
button is-danger       bouton et sa variante
notification is-warning  message`]],
  mission: 'Cette page utilise des classes Bootstrap, mais c’est Bulma qui est chargé. Traduis-la.',
  html: DOC(VP + '\n  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css">', `  <main class="container p-5">
    <h1 class="display-4">Refuge des Isards</h1>

    <div class="row">
      <div class="col-md-6">
        <div class="card p-3">Dortoir</div>
      </div>
      <div class="col-md-6">
        <div class="card p-3">Chambre</div>
      </div>
    </div>

    <div class="alert alert-warning">Passerelle fermée par vent fort.</div>
    <button class="btn btn-danger">Réserver</button>
  </main>`),
  sol: { html: DOC(VP + '\n  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.2/css/bulma.min.css">', `  <main class="container p-5">
    <h1 class="title">Refuge des Isards</h1>

    <div class="columns">
      <div class="column is-half-tablet">
        <div class="box">Dortoir</div>
      </div>
      <div class="column is-half-tablet">
        <div class="box">Chambre</div>
      </div>
    </div>

    <div class="notification is-warning">Passerelle fermée par vent fort.</div>
    <button class="button is-danger">Réserver</button>
  </main>`) },
  checks: [
    ['Le titre utilise la classe title', h => !!h.q('h1.title')],
    ['Les hébergements sont en columns et column', h => h.qa('.columns > .column').length === 2],
    ['Chaque hébergement est dans une box', h => h.qa('.column .box').length === 2],
    ['L’alerte est devenue une notification', h => !!h.q('.notification.is-warning')],
    ['Le bouton est un button is-danger, sans reste de Bootstrap', h => !!h.q('button.button.is-danger') && !h.q('.btn, .row, .alert, [class*="col-md"]')]],
  hint: 'Correspondances : row → columns, col → column, card → box, alert alert-warning → notification is-warning, btn → button.',
  quiz: [
    ['class="flex gap-4 p-6 bg-white rounded-lg" fait penser à…', ['Bulma', 'Tailwind', 'Pico'], 1, 'Une classe par réglage : c’est l’approche par utilitaires.'],
    ['Quel framework n’inclut aucun JavaScript ?', ['Bulma', 'Bootstrap', 'Aucun'], 0, 'Avec Bulma, tu écris toi-même l’ouverture d’un menu.'],
    ['Maquette très personnelle, dessinée par un designer. Le plus adapté ?', ['Pico', 'Bootstrap sans personnalisation', 'Tailwind'], 2, 'On compose le style sans avoir à défaire celui de composants tout faits.']],
  doc: [['Bulma', 'https://bulma.io/documentation/'], ['Tailwind CSS', 'https://tailwindcss.com/docs'], ['Pico CSS', 'https://picocss.com/']] },

{ id: 'sass', t: 'SASS', todo: true, mode: 'sass', but: 'Écrire moins de CSS grâce aux variables, à l’imbrication et aux mixins.',
  points: [
    ['Un langage qui devient du CSS', 'Le navigateur ne lit pas le Sass. Un compilateur transforme <code>style.scss</code> en <code>style.css</code>. Ici, il tourne dans la page : regarde l’onglet « CSS généré ».'],
    ['Variables et imbrication', '<code>&amp;</code> représente le sélecteur parent.', `$rouge: #b3202c;

.carte {
  border: 1px solid $rouge;
  h2 { color: $rouge; }        → .carte h2
  &:hover { opacity: .9; }     → .carte:hover
}`],
    ['Mixins : un bloc réutilisable', '', `@mixin arrondi($r: 8px) {
  border-radius: $r;
}
.carte { @include arrondi(12px); }`],
    ['Boucles et fonctions', '', `@each $nom, $c in (info: blue, alerte: red) {
  .badge-#{$nom} { background: $c; }
}`],
    ['Découper en fichiers', 'Un fichier <code>_couleurs.scss</code> se charge avec <code>@use "couleurs"</code>, puis <code>couleurs.$rouge</code>. L’ancien <code>@import</code> est déprécié.'],
    ['Sur ton ordinateur', '<code>npm install -g sass</code>, puis <code>sass --watch style.scss style.css</code>.']],
  mission: 'Ce CSS se répète. Remets-le au propre en SCSS, sans changer le résultat dans l’aperçu.',
  lock: true,
  html: `<article class="carte">
  <h2>Dortoir</h2>
  <p>18 couchages</p>
</article>
<article class="carte">
  <h2>Bivouac</h2>
  <p>10 tentes</p>
</article>
<a class="bouton" href="#">Réserver</a>`,
  css: `.carte {
  border: 2px solid #b3202c;
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
}

.carte h2 {
  color: #b3202c;
}

.carte:hover {
  background: #fff3ec;
}

.bouton {
  display: inline-block;
  border-radius: 12px;
  background: #b3202c;
  color: white;
  padding: 8px 16px;
}`,
  sol: { css: `$rouge: #b3202c;

@mixin arrondi($rayon: 12px) {
  border-radius: $rayon;
}

.carte {
  border: 2px solid $rouge;
  @include arrondi;
  padding: 16px;
  margin-bottom: 16px;

  h2 {
    color: $rouge;
  }

  &:hover {
    background: #fff3ec;
  }
}

.bouton {
  display: inline-block;
  @include arrondi;
  background: $rouge;
  color: white;
  padding: 8px 16px;
}` },
  checks: [
    ['Le rouge est écrit une seule fois, dans une variable', h => /\$[\w-]+\s*:\s*#b3202c/i.test(h.scss) && (h.scss.match(/#b3202c/gi) || []).length === 1],
    ['h2 et :hover sont imbriqués dans .carte', h => !/^\s*\.carte\s+h2/m.test(h.scss) && !/^\s*\.carte:hover/m.test(h.scss) && /&:hover/.test(h.scss) && !!h.rule(/^\.carte h2$/, 'color') && !!h.rule(/^\.carte:hover$/, 'background-color')],
    ['Un mixin est défini et inclus deux fois', h => /@mixin\s/.test(h.scss) && (h.scss.match(/@include\s/g) || []).length >= 2],
    ['Le rendu est resté le même', h => h.cs('.carte h2', 'color') === 'rgb(179, 32, 44)' && h.cs('.carte', 'border-top-left-radius') === '12px' && h.cs('.bouton', 'border-top-left-radius') === '12px' && h.cs('.bouton', 'background-color') === 'rgb(179, 32, 44)']],
  hint: 'Commence par $rouge: #b3202c; en première ligne, puis remplace chaque #b3202c par $rouge. Vérifie à chaque étape que l’aperçu ne bouge pas.',
  quiz: [
    ['Dans .bouton { &-grand { … } }, quel sélecteur est produit ?', ['.bouton -grand', '.bouton .grand', '.bouton-grand'], 2, '& est remplacé par le parent, tel quel.'],
    ['Pourquoi le navigateur n’affiche-t-il pas style.scss ?', ['Il faut d’abord le compiler en CSS', 'Il manque un point-virgule', 'Sass est réservé à Bootstrap'], 0, 'On relie toujours le .css produit, jamais le .scss.'],
    ['Que recommande Sass aujourd’hui pour charger un fichier ?', ['@import', '@use', '<link>'], 1, '@use évite les conflits de noms ; @import est déprécié.']],
  doc: [['Guide officiel de Sass', 'https://sass-lang.com/guide/'], ['@use, dans la documentation', 'https://sass-lang.com/documentation/at-rules/use/']] },

{ id: 'referencement', t: 'Le référencement des sites Web', todo: true, mode: 'serp', but: 'Aider les moteurs à comprendre la page et donner envie de cliquer.',
  points: [
    ['Explorer, indexer, classer', 'Un robot suit les liens, enregistre la page, puis le moteur la classe selon la question posée. Une page sans lien vers elle est difficile à trouver.'],
    ['Ce qui s’affiche dans les résultats', '<code>title</code> : unique, vers 60 caractères au plus pour ne pas être coupé. <code>meta description</code> : une ou deux phrases, vers 155 caractères. Le moteur peut choisir un autre extrait.'],
    ['Le balisage aide', 'Un <code>h1</code> clair, des titres en ordre, des <code>alt</code>, des textes de lien parlants, des adresses lisibles : <code>/tarifs</code> plutôt que <code>/page?id=12</code>.'],
    ['Partage sur les réseaux', 'Les balises Open Graph fabriquent la vignette.', `<meta property="og:title" content="…">
<meta property="og:description" content="…">
<meta property="og:image" content="https://…/photo.jpg">`],
    ['Le côté technique', '<code>sitemap.xml</code> liste tes pages, <code>robots.txt</code> dit aux robots où ne pas aller, <code>&lt;link rel="canonical"&gt;</code> désigne la bonne adresse d’une page en double. HTTPS, vitesse et version mobile comptent aussi.'],
    ['Mesurer', 'Google Search Console montre les recherches qui mènent à ton site et les erreurs d’indexation.']],
  mission: 'La page existe, mais son résultat de recherche ne donne pas envie. L’aperçu montre le résultat de recherche et la vignette de partage.',
  html: `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>Accueil</title>

</head>
<body>
  <div class="gros-titre">Refuge des Isards</div>
  <img src="images/refuge.svg">
  <p>Dortoir, chambre et bivouac à 2 140 mètres.</p>
  <a href="tarifs.html">Cliquez ici</a>
</body>
</html>`,
  sol: { html: `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <title>Refuge des Isards : dormir en montagne à 2 140 m</title>
  <meta name="description" content="Passez la nuit au refuge des Isards, à deux heures de marche du lac : dortoir, chambre ou bivouac, repas chaud et lever de soleil sur la crête.">
  <link rel="canonical" href="https://refuge-des-isards.example/">
  <meta property="og:title" content="Une nuit au refuge des Isards">
  <meta property="og:description" content="Dortoir, chambre ou bivouac à 2 140 mètres.">
  <meta property="og:image" content="images/refuge.svg">
</head>
<body>
  <h1>Refuge des Isards</h1>
  <img src="images/refuge.svg" alt="Le refuge en pierre au pied de la crête">
  <p>Dortoir, chambre et bivouac à 2 140 mètres.</p>
  <a href="tarifs.html">Consulter les tarifs du refuge</a>
</body>
</html>` },
  checks: [
    ['Le title est précis, entre 25 et 60 caractères', h => { const n = document.title.trim().length; return n >= 25 && n <= 60; }],
    ['La meta description fait entre 70 et 160 caractères', h => { const n = (h.q('meta[name=description]')?.content || '').trim().length; return n >= 70 && n <= 160; }],
    ['La langue et l’adresse canonique sont déclarées', h => !!document.documentElement.lang && /^https:\/\//.test(h.q('link[rel=canonical]')?.getAttribute('href') || '')],
    ['La vignette a un og:title et une og:image', h => !!h.q('meta[property="og:title"]')?.content && !!h.q('meta[property="og:image"]')?.content],
    ['Le grand titre est un vrai h1 et l’image a un alt', h => h.qa('h1').length === 1 && (h.q('img')?.alt || '').length > 3],
    ['Le lien annonce sa destination', h => !!h.q('a') && !/cliqu|ici/i.test(h.txt('a')) && h.txt('a').length > 5]],
  hint: 'Modèle : <meta name="description" content="…">. Pour og:image, tu peux utiliser images/refuge.svg dans l’exercice ; en vrai, une adresse complète en https vers un JPG ou un PNG.',
  quiz: [
    ['Deux pages du site ont le même title. Est-ce un problème ?', ['Oui, chacune doit décrire son propre contenu', 'Non, c’est recommandé', 'Seulement sur mobile'], 0, 'Moteurs et visiteurs doivent pouvoir les distinguer.'],
    ['À quoi sert sitemap.xml ?', ['À styler les titres', 'À lister les pages à explorer', 'À bloquer les robots'], 1, 'robots.txt donne les consignes d’accès, le sitemap la liste.'],
    ['La meta description garantit-elle le texte affiché ?', ['Oui, toujours', 'Oui, si elle fait 155 caractères', 'Non, le moteur peut choisir un autre extrait'], 2, 'Elle reste utile : bien écrite, elle est souvent reprise.']],
  doc: [['Guide SEO de Google pour débuter', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide?hl=fr'], ['Search Console', 'https://search.google.com/search-console/about?hl=fr'], ['Open Graph', 'https://ogp.me/']] },

{ id: 'deploiement', t: 'Déployer son site sur le Web', todo: true, mode: 'term', but: 'Passer de ton ordinateur à une adresse publique.',
  points: [
    ['Trois ingrédients', '<strong>L’hébergement</strong> garde les fichiers sur un serveur. <strong>Le nom de domaine</strong> est l’adresse. <strong>Le DNS</strong> relie l’un à l’autre.'],
    ['Quelle méthode choisir ?', '<strong>GitHub Pages, Netlify, Cloudflare Pages</strong> : gratuits pour un site statique, mise à jour à chaque envoi Git. <strong>Hébergeur classique</strong> : tu déposes les fichiers par SFTP, souvent dans un dossier <code>www</code>.'],
    ['Avant d’envoyer', 'La page d’accueil s’appelle <code>index.html</code>, à la racine. Chemins relatifs, noms de fichiers en minuscules, sans espace ni accent : <code>Photo.JPG</code> et <code>photo.jpg</code> diffèrent sur un serveur Linux.'],
    ['Les commandes Git', '', `git init                     suivre le dossier
git add .                    préparer tous les fichiers
git commit -m "Message"      enregistrer une version
git branch -M main           nommer la branche
git remote add origin URL    indiquer le dépôt distant
git push -u origin main      envoyer`],
    ['Activer GitHub Pages', 'Sur le dépôt : Settings, Pages, « Deploy from a branch », branche <code>main</code>, dossier <code>/ (root)</code>. Le site apparaît vers <code>https://compte.github.io/depot/</code>.'],
    ['Après la mise en ligne', 'Teste en navigation privée et sur téléphone, vérifie le HTTPS et passe Lighthouse sur la vraie adresse.']],
  mission: 'Mets le site du refuge en ligne dans ce terminal d’entraînement. Rien n’est envoyé pour de vrai. Adresse du dépôt : https://github.com/refuge/site.git',
  term: true,
  checks: [
    ['Renommer accueil.html en index.html'],
    ['Suivre le dossier avec Git'],
    ['Préparer tous les fichiers'],
    ['Enregistrer une version avec un message'],
    ['Nommer la branche main'],
    ['Relier le dépôt distant'],
    ['Envoyer les fichiers'],
    ['Activer GitHub Pages']],
  hint: 'Commence par ls pour voir les fichiers. Pour renommer : mv ancien nouveau. Les commandes suivantes sont dans la leçon, dans l’ordre.',
  sol: { term: ['mv accueil.html index.html', 'git init', 'git add .', 'git commit -m "Première version"', 'git branch -M main', 'git remote add origin https://github.com/refuge/site.git', 'git push -u origin main'] },
  quiz: [
    ['Le site marche chez toi, mais l’image Lac.JPG manque en ligne. Cause probable ?', ['Le DNS', 'Le code appelle lac.jpg, en minuscules', 'L’image est trop belle'], 1, 'Les serveurs Linux distinguent majuscules et minuscules.'],
    ['Quel est le rôle du DNS ?', ['Associer le nom de domaine au serveur', 'Compresser les images', 'Chiffrer les données'], 0, 'Le chiffrement, c’est HTTPS.'],
    ['Tu as corrigé une faute. Comment mettre à jour le site sur GitHub Pages ?', ['Recréer un dépôt', 'Attendre une semaine', 'git add, git commit, git push'], 2, 'Chaque envoi sur main republie le site.']],
  doc: [['GitHub Pages : démarrer', 'https://docs.github.com/fr/pages/quickstart'], ['Netlify Drop', 'https://app.netlify.com/drop'], ['Lighthouse', 'https://developer.chrome.com/docs/lighthouse/overview?hl=fr']] }
];
