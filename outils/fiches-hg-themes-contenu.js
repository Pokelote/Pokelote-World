// Fiches de cours d'histoire par thème du cycle 3 (demande de Clément du 15/12/2026 : « Ne me manque-t-il
// pas des cours sur ces sujets ? »). La fiche HG-EMC 5 ne donnait que les titres des thèmes ; ces 9 fiches
// donnent le contenu de chacun (CM1 : 3 thèmes, CM2 : 3 thèmes, 6e : 3 thèmes), au même format que les
// autres fiches (.def, .prop, .ex, .piege ; « essentiel » en fin de fiche).
// - FICHES_HG_THEMES : ajoutées à la suite de FICHES_HGEMC (outils/fiches-hgemc-contenu.js), n° 6 à 14 ;
// - ELEVE_HG_THEMES : « pour un élève » des fiches à recopier (clé h<n>-<section>) ;
// - CARTES_HG_THEMES : cartes des boîtes à questions [groupe, type, question, réponse, exemple] ;
//   chaque groupe devient une partie du quiz d'histoire-géo (entrainement/index.html, PARTIES.hgemc).

const FICHES_HG_THEMES = [
  // ------------------------------------------------------------------ CM1 · 1
  {
    n: 6,
    slug: "cm1-et-avant-la-france",
    etape: "p-a-hg-themes",
    groupe: "CM1 · Avant la France",
    titre: "CM1 · Thème 1 — Et avant la France ?",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Trois sous-thèmes : <b>Quelles traces d'une occupation ancienne du territoire français ?</b> · <b>Celtes, Gaulois, Grecs et Romains : quels héritages des mondes anciens ?</b> · <b>Les grands mouvements et déplacements de populations (IVe-Xe s.) ; Clovis et Charlemagne, Mérovingiens et Carolingiens dans la continuité de l'Empire romain.</b></div>
<div class="prop">Idée directrice : le territoire de la France actuelle a été habité bien avant que « la France » existe, par des peuples successifs qui se sont mélangés et nous ont laissé des <b>traces</b> (grottes ornées, mégalithes, villes, routes, langue).</div>
<div class="ex">Question de départ possible : « Qui vivait là où nous vivons, avant la France ? » → on cherche des traces près de l'école (musée, monument, nom de ville).</div>`,
      },
      {
        h: "La Préhistoire sur le territoire",
        html: `
<div class="def"><b>Paléolithique</b> (« pierre ancienne ») : hommes <b>nomades</b>, chasseurs-cueilleurs, outils de pierre taillée, maîtrise du feu (il y a environ 400 000 ans). En France : l'homme de Tautavel (environ 450 000 ans), Néandertal, puis <b>Homo sapiens</b> (il y a environ 45 000 ans).</div>
<div class="def"><b>Néolithique</b> (« pierre nouvelle ») : arrivée en France vers 6000 à 5000 av. J.-C. de l'<b>agriculture</b> et de l'<b>élevage</b> ; les hommes deviennent <b>sédentaires</b>, vivent en villages, font de la poterie, polissent la pierre, dressent des <b>mégalithes</b> (menhirs, dolmens).</div>
<div class="ex">Grotte Chauvet (Ardèche, environ 36 000 ans) et grotte de Lascaux (Dordogne, environ 20 000 ans) : peintures d'animaux. Alignements de Carnac (Bretagne, Néolithique) : près de 3 000 menhirs.</div>`,
      },
      {
        h: "Gaulois, Grecs et Romains",
        html: `
<div class="def"><b>Gaulois</b> : nom donné par les Romains aux peuples <b>celtes</b> qui vivent en Gaule. Une soixantaine de peuples (Arvernes, Éduens, Parisii…), souvent rivaux ; agriculteurs, artisans réputés (travail du fer, de l'or), villes fortifiées appelées <b>oppida</b>, religion polythéiste avec les <b>druides</b>.</div>
<div class="prop">Vers <b>600 av. J.-C.</b>, des Grecs venus de Phocée fondent <b>Massalia</b> (Marseille) : commerce (vin, huile) avec les Gaulois. De <b>58 à 51 av. J.-C.</b>, <b>Jules César</b> conquiert la Gaule ; en <b>52 av. J.-C.</b>, <b>Vercingétorix</b>, chef arverne, est vaincu à <b>Alésia</b>.</div>
<div class="def"><b>Gallo-romains</b> / <b>romanisation</b> : les Gaulois adoptent peu à peu la langue (latin), les villes, les lois et les dieux des Romains ; en 212, l'édit de Caracalla donne la citoyenneté romaine à tous les hommes libres de l'Empire.</div>
<div class="ex">Traces gallo-romaines : le pont du Gard (aqueduc), les arènes de Nîmes, le théâtre d'Orange, les voies romaines ; <b>Lugdunum</b> (Lyon) est la capitale des Gaules. Le français vient en grande partie du latin.</div>`,
      },
      {
        h: "Les Francs : Clovis et Charlemagne",
        html: `
<div class="def"><b>Grandes migrations</b> (IVe-Xe s.) : des peuples (Francs, Wisigoths, Burgondes, plus tard Vikings) entrent dans l'Empire romain ; on parlait autrefois d'« invasions barbares », les historiens parlent aujourd'hui de <b>migrations</b> et d'installations souvent négociées. En <b>476</b>, l'Empire romain d'Occident disparaît (début conventionnel du Moyen Âge).</div>
<div class="prop"><b>Clovis</b> (roi de 481 à 511), roi des <b>Francs</b>, dynastie des <b>Mérovingiens</b> : il unifie une grande partie de la Gaule, se fait <b>baptiser</b> à Reims (vers 496-508, date discutée) et s'appuie sur l'Église ; il fait de Paris sa capitale. Le nom « France » vient des Francs.</div>
<div class="prop"><b>Charlemagne</b>, dynastie des <b>Carolingiens</b> : roi des Francs en 768, il agrandit le royaume par la guerre et est couronné <b>empereur à Rome le 25 décembre 800</b> par le pape ; il administre l'empire avec des comtes et des <i>missi dominici</i>, développe les écoles près des monastères et des cathédrales.</div>
<div class="ex">Le vase de Soissons (récit de Grégoire de Tours, VIe s.) montre Clovis imposant son autorité ; la statue équestre de Charlemagne (IXe s., Louvre) le représente en empereur, avec le globe.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : photographie de Lascaux, carte de la Gaule (peuples, Alésia, Marseille), extrait de la <i>Guerre des Gaules</i> de César, plan d'une ville gallo-romaine, tableau <i>Vercingétorix jette ses armes aux pieds de César</i> (Lionel Royer, 1899), récit du baptême de Clovis.</div>
<div class="ex">Séance « Que nous ont laissé les Romains ? » : en groupes, chaque groupe étudie une trace (pont du Gard, arènes, voie, mot latin) → mise en commun dans un tableau « héritage / exemple » → trace écrite : « Les Gaulois deviennent gallo-romains : ils adoptent les villes, les routes, la langue latine des Romains. »</div>
<div class="piege">Le tableau de Royer (1899) n'est pas une source sur 52 av. J.-C. : il montre comment le XIXe siècle imaginait Vercingétorix (héros national).</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">« Nos ancêtres les Gaulois » : formule du roman national du XIXe siècle. La population de la France est issue de nombreux peuples et migrations.</div>
<div class="piege">Présenter les Gaulois comme des « sauvages » : c'étaient des agriculteurs et artisans habiles, avec des villes (oppida) et du commerce. Ils ne portaient pas de casques à ailes (image du XIXe s.).</div>
<div class="piege">Confondre Préhistoire et dinosaures : les dinosaures ont disparu il y a 66 millions d'années, bien avant les premiers humains.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Paléolithique : nomades, chasse-cueillette, Lascaux (≈ 20 000 ans) · Néolithique (≈ 6000-5000 av. J.-C. en France) : agriculture, élevage, villages, menhirs.</li>
  <li>Gaulois = peuples celtes ; Marseille grecque vers 600 av. J.-C. ; conquête de César 58-51 ; Alésia 52 av. J.-C.</li>
  <li>Gallo-romains : villes, routes, aqueducs, latin (romanisation).</li>
  <li>476 : fin de l'Empire romain d'Occident · Clovis (481-511), roi franc baptisé · Charlemagne empereur en 800.</li>
  <li>Piège : « nos ancêtres les Gaulois », Gaulois « sauvages ».</li>
</ul>`,
  },
  // ------------------------------------------------------------------ CM1 · 2
  {
    n: 7,
    slug: "cm1-le-temps-des-rois",
    etape: "p-a-hg-themes",
    groupe: "CM1 · Temps des rois",
    titre: "CM1 · Thème 2 — Le temps des rois",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Quatre rois : <b>Louis IX, le « roi chrétien » au XIIIe siècle</b> · <b>François Ier, un protecteur des Arts et des Lettres à la Renaissance</b> · <b>Henri IV et l'édit de Nantes</b> · <b>Louis XIV, le roi Soleil à Versailles</b>.</div>
<div class="prop">Idée directrice : du XIIIe au XVIIe siècle, le pouvoir du roi se <b>renforce</b> jusqu'à la <b>monarchie absolue</b>, le royaume s'agrandit et s'unifie (langue, administration).</div>
<div class="ex">Problématique : « Comment le pouvoir des rois de France devient-il de plus en plus fort ? » → Louis IX (justice et religion), François Ier (arts et langue), Henri IV (paix religieuse), Louis XIV (pouvoir absolu).</div>`,
      },
      {
        h: "Le cadre : monarchie et société d'ordres",
        html: `
<div class="def"><b>Monarchie de droit divin</b> : le roi tient son pouvoir de Dieu ; il est <b>sacré</b> à Reims (onction). Le pouvoir est héréditaire. En <b>987</b>, <b>Hugues Capet</b> devient roi : début des <b>Capétiens</b> (Valois et Bourbons en sont des branches).</div>
<div class="def"><b>Féodalité</b> : un seigneur (suzerain) donne une terre, le <b>fief</b>, à un <b>vassal</b> qui lui doit fidélité et aide militaire (cérémonie de l'hommage). Les paysans travaillent la terre du seigneur et lui paient des taxes.</div>
<div class="def"><b>Société d'ordres</b> : ceux qui prient (<b>clergé</b>), ceux qui combattent (<b>noblesse</b>), ceux qui travaillent (<b>tiers état</b>, la grande majorité). Clergé et noblesse ont des <b>privilèges</b>.</div>
<div class="ex">Le château fort (donjon, remparts, douves) est la demeure et le symbole du pouvoir du seigneur au Moyen Âge.</div>`,
      },
      {
        h: "Louis IX et François Ier",
        html: `
<div class="prop"><b>Louis IX</b> (règne 1226-1270), dit <b>Saint Louis</b> : roi très pieux ; il rend la justice (récit de Joinville : sous un chêne à Vincennes), fait construire la <b>Sainte-Chapelle</b> (1248) pour abriter la couronne d'épines, part en <b>croisade</b> deux fois et meurt devant Tunis en 1270 ; il est canonisé (fait saint) en 1297.</div>
<div class="prop"><b>François Ier</b> (règne 1515-1547) : victoire de <b>Marignan (1515)</b> ; roi de la <b>Renaissance</b>, il fait venir <b>Léonard de Vinci</b> en France (mort en 1519 à Amboise), fait construire <b>Chambord</b> ; l'<b>ordonnance de Villers-Cotterêts (1539)</b> impose le français dans les actes officiels ; il crée les lecteurs royaux (futur Collège de France, 1530). Il soutient Jacques Cartier (Canada, 1534).</div>
<div class="def"><b>Renaissance</b> (XVe-XVIe s.) : renouveau des arts et des savoirs, inspiré de l'Antiquité, né en Italie ; favorisé par l'<b>imprimerie</b> (Gutenberg, vers 1450) et les <b>humanistes</b>. Contexte des <b>Grandes découvertes</b> (1492, Christophe Colomb).</div>
<div class="ex">La <i>Joconde</i>, apportée par Léonard de Vinci, est achetée par François Ier : c'est pour cela qu'elle est au Louvre.</div>`,
      },
      {
        h: "Henri IV et Louis XIV",
        html: `
<div class="prop"><b>Henri IV</b> (règne 1589-1610), premier roi Bourbon, d'abord protestant. Contexte : la <b>Réforme</b> protestante (Luther, 1517 ; Calvin) divise les chrétiens ; <b>guerres de Religion</b> en France (1562-1598), massacre de la <b>Saint-Barthélemy</b> (24 août 1572). Henri IV se convertit au catholicisme (1593) et signe l'<b>édit de Nantes (1598)</b> : les protestants obtiennent la liberté de culte (limitée) et des places de sûreté. Il est assassiné par Ravaillac en 1610.</div>
<div class="def"><b>Monarchie absolue</b> : le roi concentre tous les pouvoirs (faire les lois, gouverner, juger, lever les impôts, faire la guerre) sans les partager, mais il reste soumis à Dieu et aux lois fondamentales du royaume.</div>
<div class="prop"><b>Louis XIV</b> (règne 1643-1715, le plus long de l'histoire de France) : roi à 4 ans, il gouverne seul à partir de 1661 ; il installe la cour à <b>Versailles (1682)</b> et contrôle la noblesse par l'<b>étiquette</b> ; symbole du <b>Soleil</b> ; ministres comme Colbert (économie) ; nombreuses guerres ; <b>révocation de l'édit de Nantes (1685)</b> : le protestantisme est interdit ; la même année, le <b>Code noir</b> réglemente l'esclavage dans les colonies.</div>
<div class="ex">Portrait de Louis XIV en costume de sacre par <b>Hyacinthe Rigaud (1701)</b> : manteau fleurdelisé, couronne, sceptre, main de justice, épée → tous les pouvoirs réunis.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : portrait de Rigaud, plan et vue du château de Versailles, extrait de Joinville sur Saint Louis, vue de Chambord, texte de l'édit de Nantes, gravure du massacre de la Saint-Barthélemy, enluminure d'un sacre.</div>
<div class="ex">Séance « Comment Louis XIV montre-t-il sa puissance ? » : décrire le portrait de Rigaud (objets, posture) et le plan de Versailles (chambre du roi au centre) → hypothèses → trace écrite : « Louis XIV est un roi absolu : il a tous les pouvoirs et se met en scène à Versailles, entouré des nobles qu'il surveille. »</div>
<div class="piege">Lire le portrait comme une photographie : c'est une image de <b>propagande</b> commandée pour glorifier le roi.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">« L'État, c'est moi » : phrase attribuée à Louis XIV mais jamais prouvée. Même chose pour « Paris vaut bien une messe » (Henri IV) et la « poule au pot ».</div>
<div class="piege">Absolu ne veut pas dire tyran sans limites : le roi doit respecter la religion et les lois fondamentales (succession au trône, etc.).</div>
<div class="piege">Croire que l'édit de Nantes instaure l'égalité religieuse : le catholicisme reste la religion du roi ; c'est une tolérance limitée, révoquée en 1685.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>987 : Hugues Capet · roi de droit divin, sacré à Reims · société d'ordres (clergé, noblesse, tiers état) · féodalité (seigneur, vassal, fief).</li>
  <li>Louis IX (1226-1270) : roi chrétien, justice, Sainte-Chapelle, croisades, saint.</li>
  <li>François Ier (1515-1547) : Marignan 1515, Renaissance, Léonard de Vinci, Chambord, Villers-Cotterêts 1539 (français).</li>
  <li>Henri IV (1589-1610) : guerres de Religion, Saint-Barthélemy 1572, édit de Nantes 1598.</li>
  <li>Louis XIV (1643-1715) : monarchie absolue, Versailles 1682, révocation 1685, portrait de Rigaud 1701.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ CM1 · 3
  {
    n: 8,
    slug: "cm1-revolution-et-empire",
    etape: "p-a-hg-themes",
    groupe: "CM1 · Révolution et Empire",
    titre: "CM1 · Thème 3 — Le temps de la Révolution et de l'Empire",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Deux sous-thèmes : <b>De l'année 1789 à l'exécution du roi : Louis XVI, la Révolution, la Nation</b> · <b>Napoléon Bonaparte, du général à l'Empereur, de la Révolution à l'Empire</b>.</div>
<div class="prop">Idée directrice : en quelques années, la France passe de la monarchie absolue à une <b>nation</b> de citoyens égaux en droits, puis à un empire ; beaucoup d'héritages durent jusqu'à aujourd'hui.</div>
<div class="ex">Problématique : « Qu'est-ce qui change pour les Français entre 1789 et 1815 ? »</div>`,
      },
      {
        h: "Pourquoi la Révolution ?",
        html: `
<div class="prop">Causes : <b>crise financière</b> (le royaume est endetté), <b>inégalités</b> de la société d'ordres (le tiers état paie l'essentiel des impôts, les privilégiés en sont largement exemptés), mauvaises récoltes et pain cher (1788), diffusion des idées des <b>Lumières</b>.</div>
<div class="def"><b>Lumières</b> (XVIIIe s.) : philosophes qui défendent la <b>raison</b>, la liberté, la tolérance et critiquent l'absolutisme : <b>Montesquieu</b> (séparation des pouvoirs), <b>Voltaire</b> (tolérance), <b>Rousseau</b> (souveraineté du peuple), <b>Diderot</b> et d'Alembert (<i>Encyclopédie</i>).</div>
<div class="def"><b>Cahiers de doléances</b> (1789) : cahiers où les Français écrivent leurs plaintes et leurs souhaits avant la réunion des <b>États généraux</b> (5 mai 1789).</div>
<div class="ex">Caricature de 1789 : un paysan courbé porte sur son dos un noble et un membre du clergé → le tiers état supporte tout le poids de la société.</div>`,
      },
      {
        h: "De 1789 à l'exécution du roi",
        html: `
<div class="prop"><b>17 juin 1789</b> : les députés du tiers état se proclament <b>Assemblée nationale</b> ; <b>20 juin</b> : serment du <b>Jeu de paume</b> (donner une constitution à la France) ; <b>14 juillet 1789</b> : prise de la <b>Bastille</b> ; <b>nuit du 4 août</b> : <b>abolition des privilèges</b> ; <b>26 août</b> : <b>Déclaration des droits de l'homme et du citoyen</b> (DDHC).</div>
<div class="def"><b>Nation</b> : ensemble des citoyens qui partagent les mêmes droits et détiennent la <b>souveraineté</b> (le pouvoir ne vient plus de Dieu, mais de la nation). <b>Monarchie constitutionnelle</b> (1791) : le roi garde un rôle mais doit respecter une constitution.</div>
<div class="prop">Juin 1791 : fuite du roi arrêtée à <b>Varennes</b> ; 1792 : guerre contre l'Autriche, chute de la monarchie (<b>10 août 1792</b>), <b>proclamation de la République</b> (21-22 septembre 1792) ; Louis XVI est jugé et <b>guillotiné le 21 janvier 1793</b>. 1793-1794 : la <b>Terreur</b>. 4 février 1794 : première abolition de l'esclavage.</div>
<div class="ex">Héritages : départements (1790), système métrique, mariage civil, <i>La Marseillaise</i> (1792, Rouget de Lisle), drapeau tricolore, devise « Liberté, Égalité, Fraternité ».</div>`,
      },
      {
        h: "Napoléon Bonaparte",
        html: `
<div class="prop">Né à Ajaccio en 1769, général victorieux (campagne d'Italie, 1796-1797) ; coup d'État du <b>18 brumaire</b> (9 novembre 1799) : il devient <b>Premier consul</b> (le Consulat). Il se fait <b>sacrer empereur</b> des Français à Notre-Dame le <b>2 décembre 1804</b> (Premier Empire).</div>
<div class="prop">Réformes durables : <b>Code civil (1804)</b> (égalité devant la loi, propriété, mais femme soumise au mari), <b>préfets</b> (1800), <b>Banque de France</b> (1800), <b>lycées</b> (1802), <b>Légion d'honneur</b> (1802), <b>Concordat</b> avec le pape (1801). Il <b>rétablit l'esclavage</b> en 1802.</div>
<div class="prop">Guerres en Europe : victoire d'<b>Austerlitz</b> (2 décembre 1805), apogée vers 1811 ; désastre de la campagne de Russie (1812) ; défaite de <b>Waterloo</b> (18 juin 1815) ; exil à Sainte-Hélène, où il meurt en 1821.</div>
<div class="ex"><i>Le Sacre de Napoléon</i> de <b>Jacques-Louis David</b> (1805-1807) : Napoléon couronne lui-même Joséphine, devant le pape → il ne tient pas son pouvoir de l'Église.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : extraits de cahiers de doléances, caricature des trois ordres, <i>Prise de la Bastille</i> (Houël), articles 1 et 6 de la DDHC, <i>Serment du Jeu de paume</i> (David), récit de l'exécution du roi, <i>Le Sacre</i> (David), extrait du Code civil.</div>
<div class="ex">Séance « Qu'est-ce qui change en 1789 ? » : comparer la caricature des trois ordres et l'article 1 de la DDHC (« Les hommes naissent et demeurent libres et égaux en droits ») → trace écrite : « En 1789, les privilèges sont abolis ; tous les hommes deviennent égaux en droits. »</div>
<div class="piege">Faire de la DDHC une déclaration pour tous : elle oublie les femmes (Olympe de Gouges répond en 1791 avec la <i>Déclaration des droits de la femme et de la citoyenne</i>) et ne touche pas tout de suite l'esclavage.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">Croire que la République naît en 1789 : de 1789 à 1792, la France reste une monarchie (constitutionnelle à partir de 1791). La République est proclamée en septembre 1792.</div>
<div class="piege">La prise de la Bastille ne libère que 7 prisonniers : son importance est <b>symbolique</b> (fin de l'arbitraire royal). Le 14 juillet est fête nationale depuis 1880.</div>
<div class="piege">Présenter Napoléon seulement comme un héros ou seulement comme un tyran : il garde des acquis de la Révolution (égalité civile) mais supprime des libertés (censure, pouvoir personnel) et rétablit l'esclavage.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Causes : dette, inégalités des ordres, pain cher, Lumières (Montesquieu, Voltaire, Rousseau).</li>
  <li>1789 : États généraux (5 mai), Assemblée nationale (17 juin), Bastille (14 juillet), abolition des privilèges (4 août), DDHC (26 août).</li>
  <li>1791 monarchie constitutionnelle · 1792 République (21-22 sept.) · 21 janvier 1793 Louis XVI guillotiné · Terreur 1793-1794.</li>
  <li>Napoléon : 18 brumaire 1799, Code civil 1804, sacre 2 décembre 1804, Austerlitz 1805, Waterloo 1815 ; rétablit l'esclavage en 1802.</li>
  <li>Héritages : départements, système métrique, Marseillaise, préfets, lycées, Légion d'honneur.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ CM2 · 1
  {
    n: 9,
    slug: "cm2-le-temps-de-la-republique",
    etape: "p-a-hg-themes",
    groupe: "CM2 · République",
    titre: "CM2 · Thème 1 — Le temps de la République",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Trois sous-thèmes : <b>1892 : la République fête ses cent ans</b> · <b>L'école primaire au temps de Jules Ferry</b> · <b>Des républicains, des républicaines : quelles évolutions ?</b> Repères : <b>1848, 1870, 1880-1905</b>.</div>
<div class="prop">Idée directrice : la République s'installe durablement après 1870 et se construit autour de <b>symboles</b>, de <b>libertés</b> et de l'<b>école</b> ; les droits s'étendent ensuite, en particulier aux femmes.</div>
<div class="ex">Problématique : « Comment la République s'installe-t-elle durablement en France ? »</div>`,
      },
      {
        h: "1848 et 1870 : deux naissances de la République",
        html: `
<div class="prop"><b>1848</b> : révolution de février, <b>IIe République</b> ; <b>suffrage universel masculin</b> (tous les hommes de 21 ans et plus votent) ; <b>abolition définitive de l'esclavage</b> (décret du 27 avril 1848, porté par <b>Victor Schœlcher</b>). En décembre 1848, Louis-Napoléon Bonaparte est élu président ; coup d'État le 2 décembre 1851, puis <b>Second Empire</b> (Napoléon III, 1852-1870).</div>
<div class="prop"><b>1870</b> : défaite de <b>Sedan</b> contre la Prusse (2 septembre) ; la <b>République est proclamée le 4 septembre 1870</b> (IIIe République, Gambetta). 1871 : la <b>Commune de Paris</b> (mars-mai) est écrasée ; l'<b>Alsace et la Moselle</b> sont annexées par l'Allemagne. Lois constitutionnelles de 1875.</div>
<div class="def"><b>Suffrage universel</b> : droit de vote accordé à tous les citoyens adultes. En 1848 il est seulement <b>masculin</b> ; il devient réellement universel en 1944 (vote des femmes).</div>
<div class="ex">Le tableau de Lamartine devant l'Hôtel de Ville (1848) refusant le drapeau rouge montre l'attachement de la IIe République au drapeau tricolore.</div>`,
      },
      {
        h: "1880-1905 : la République s'enracine",
        html: `
<div class="prop"><b>Symboles</b> : <i>La Marseillaise</i> devient l'hymne national (1879), le <b>14 Juillet</b> la fête nationale (1880), la devise est inscrite sur les frontons, les bustes de <b>Marianne</b> entrent dans les mairies. <b>1892</b> : la République fête son centenaire (22 septembre 1792 → 1892).</div>
<div class="prop"><b>Libertés</b> : liberté de réunion et liberté de la presse (<b>1881</b>), liberté syndicale (<b>1884</b>), liberté d'association (<b>1901</b>), <b>séparation des Églises et de l'État (1905)</b> : la République garantit la liberté de conscience et ne reconnaît ni ne finance aucun culte.</div>
<div class="def"><b>Lois Ferry</b> : <b>1881</b>, école primaire publique <b>gratuite</b> ; <b>1882</b>, instruction <b>obligatoire</b> de 6 à 13 ans et enseignement public <b>laïque</b> (instruction morale et civique au lieu du catéchisme). Les instituteurs, formés dans les écoles normales, sont surnommés les « <b>hussards noirs</b> de la République ».</div>
<div class="ex">Une salle de classe vers 1900 : estrade, pupitres en bois, carte de France avec l'Alsace-Moselle en violet, leçon de morale au tableau, certificat d'études à 12 ans.</div>`,
      },
      {
        h: "Des républicains, des républicaines",
        html: `
<div class="prop">Les femmes sont longtemps exclues de la citoyenneté politique. Des militantes réclament le vote : <b>Hubertine Auclert</b> (fin XIXe), les <b>suffragettes</b>, Louise Weiss (années 1930).</div>
<div class="prop">Étapes : <b>ordonnance du 21 avril 1944</b> : droit de vote et d'éligibilité des femmes ; premier vote le <b>29 avril 1945</b> (municipales) ; 1946 : égalité hommes-femmes inscrite dans le préambule de la Constitution ; 1965 : une femme peut travailler et ouvrir un compte en banque sans l'accord de son mari ; 1975 : loi Veil (IVG) ; 2000 : loi sur la <b>parité</b>.</div>
<div class="def"><b>Parité</b> : égal accès des femmes et des hommes aux mandats électoraux (par exemple, listes alternant une femme et un homme).</div>
<div class="ex">Comparer une affiche électorale de 1881 (candidats uniquement masculins) et une photographie d'électrices en 1945.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : affiche de la fête du 14 juillet 1880, buste de Marianne, photographie de classe vers 1900, extraits des lois Ferry, lettre de Jules Ferry aux instituteurs (1883), texte de la loi de 1905 (articles 1 et 2), affiche suffragiste, photographie du premier vote des femmes.</div>
<div class="ex">Séance « L'école de Jules Ferry » : comparer une photographie de classe de 1900 et la classe d'aujourd'hui (tableau à deux colonnes : ce qui a changé / ce qui est resté) → trace écrite : « Depuis 1881-1882, l'école est gratuite, obligatoire et laïque. »</div>
<div class="piege">Idéaliser l'école de Ferry : punitions corporelles encore pratiquées, filles et garçons séparés, langues régionales interdites, et Jules Ferry défendait aussi la colonisation.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">« Suffrage universel » en 1848 : il est masculin ; les femmes votent seulement à partir de 1944-1945.</div>
<div class="piege">Confondre l'école laïque (1882) et la loi de séparation des Églises et de l'État (1905) : la laïcité scolaire précède la laïcité de l'État.</div>
<div class="piege">Oublier qu'entre 1848 et 1870 la France redevient un empire (Second Empire de Napoléon III).</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>1848 : IIe République, suffrage universel masculin, abolition de l'esclavage (Schœlcher) · 1852-1870 : Second Empire.</li>
  <li>4 septembre 1870 : IIIe République (après Sedan) · 1871 : Commune, perte de l'Alsace-Moselle.</li>
  <li>Symboles : Marseillaise 1879, 14 Juillet 1880, Marianne, devise · 1892 : centenaire de la République.</li>
  <li>Lois Ferry : 1881 gratuité, 1882 obligation (6-13 ans) et laïcité · libertés 1881, 1884, 1901 · séparation 1905.</li>
  <li>Femmes : droit de vote 21 avril 1944, premier vote 29 avril 1945 · parité 2000.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ CM2 · 2
  {
    n: 10,
    slug: "cm2-l-age-industriel",
    etape: "p-a-hg-themes",
    groupe: "CM2 · Âge industriel",
    titre: "CM2 · Thème 2 — L'âge industriel en France",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Quatre sous-thèmes : <b>Énergies et machines</b> · <b>Le travail à la mine, à l'usine, à l'atelier, au grand magasin</b> · <b>La ville industrielle</b> · <b>Le monde rural</b>.</div>
<div class="prop">Idée directrice : au XIXe siècle, de nouvelles <b>énergies</b> et de nouvelles <b>machines</b> transforment le travail, les villes et les campagnes ; une nouvelle classe sociale apparaît, les <b>ouvriers</b>.</div>
<div class="ex">Problématique : « Comment l'industrie transforme-t-elle la vie des Français au XIXe siècle ? » → on part d'un lieu proche (ancienne usine, mine, gare, grand magasin) quand c'est possible.</div>`,
      },
      {
        h: "Énergies et machines",
        html: `
<div class="def"><b>Révolution industrielle</b> : passage d'une économie surtout agricole et artisanale à une économie dominée par l'<b>industrie</b> (production en grande quantité dans des usines, avec des machines). Elle commence en Angleterre à la fin du XVIIIe s. et se développe en France surtout à partir des années 1830-1850.</div>
<div class="prop"><b>Première industrialisation</b> : <b>charbon</b> et <b>machine à vapeur</b> (améliorée par James Watt, 1769) ; textile, métallurgie (fer, acier), <b>chemin de fer</b> (première ligne de voyageurs au départ de Paris en 1837 ; réseau en étoile autour de Paris). <b>Seconde industrialisation</b> (fin XIXe) : <b>électricité</b>, <b>pétrole</b>, moteur à explosion, automobile, chimie.</div>
<div class="ex">Le Creusot (Bourgogne), avec les usines Schneider : mines de charbon, hauts-fourneaux, fabrication de locomotives. La tour Eiffel (Exposition universelle de 1889) est un symbole de l'âge du fer.</div>`,
      },
      {
        h: "Le travail",
        html: `
<div class="prop"><b>À la mine et à l'usine</b> : journées de 12 à 15 heures, 6 jours sur 7, salaires bas, accidents (coups de grisou), travail des femmes et des <b>enfants</b>. À l'<b>atelier</b> : artisans et petites entreprises restent très nombreux. Au <b>grand magasin</b> : vendeurs et vendeuses (Le Bon Marché, ouvert par Aristide Boucicaut en 1852).</div>
<div class="prop">Lois sociales : <b>1841</b>, interdiction du travail des enfants de moins de 8 ans dans les manufactures ; <b>1864</b>, droit de grève ; <b>1874</b> puis <b>1892</b>, travail interdit avant 12 ans (puis 13 ans) ; <b>1884</b>, syndicats autorisés ; <b>1906</b>, repos hebdomadaire ; <b>1919</b>, journée de 8 heures.</div>
<div class="def"><b>Ouvrier</b> : travailleur salarié de l'industrie, qui vend sa force de travail contre un salaire. <b>Syndicat</b> : association de travailleurs qui défend leurs intérêts. <b>Paternalisme</b> : patron qui loge, soigne et éduque ses ouvriers (cités ouvrières), pour les attacher à l'entreprise.</div>
<div class="ex"><i>Germinal</i> d'Émile Zola (1885) raconte la vie des mineurs du Nord et une grève ; <i>Au Bonheur des Dames</i> (1883) décrit un grand magasin parisien.</div>`,
      },
      {
        h: "La ville industrielle et le monde rural",
        html: `
<div class="def"><b>Exode rural</b> : départ des habitants des campagnes vers les villes pour y trouver du travail. <b>Urbanisation</b> : croissance de la population des villes.</div>
<div class="prop"><b>Ville industrielle</b> : usines, cheminées, gares, quartiers ouvriers insalubres et pollués, à côté de beaux quartiers bourgeois. À Paris, le préfet <b>Haussmann</b> (1853-1870) perce de grands boulevards, construit des égouts, des parcs, des immeubles alignés.</div>
<div class="prop"><b>Monde rural</b> : la France reste longtemps <b>majoritairement rurale</b> (la population urbaine ne dépasse la population rurale qu'en <b>1931</b>). Les campagnes se modernisent lentement (engrais, machines agricoles, chemin de fer pour vendre les produits) mais se vident peu à peu.</div>
<div class="ex">Comparer une photographie d'une rue de Roubaix (usines textiles, courées) et un tableau de Millet (<i>Des glaneuses</i>, 1857) sur le travail des champs.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : photographie d'enfants mineurs, règlement d'atelier, carte du réseau ferré en 1850 et 1900, gravure d'une usine, affiche d'un grand magasin, extrait de <i>Germinal</i>, graphique population urbaine / rurale, tableau de Monet <i>La Gare Saint-Lazare</i> (1877).</div>
<div class="ex">Séance « Travailler à l'usine au XIXe siècle » : lire un règlement d'usine (horaires, amendes) et une photographie d'enfants au travail → relever les conditions de travail → trace écrite : « Au XIXe siècle, les ouvriers, même les enfants, travaillent longtemps pour un faible salaire ; des lois améliorent peu à peu leur sort. »</div>
<div class="piege">Ne voir que la misère : l'industrie apporte aussi des progrès (train, éclairage, produits moins chers) ; c'est l'ambivalence qu'on fait construire aux élèves.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">Croire que tout le monde travaille à l'usine au XIXe siècle : la France reste rurale jusqu'en 1931 et l'artisanat reste très important.</div>
<div class="piege">Dater la révolution industrielle française comme l'anglaise : elle est plus tardive (surtout à partir de 1830-1850) et plus progressive.</div>
<div class="piege">Oublier que les grands magasins et les loisirs (bains de mer en train) font aussi partie de l'âge industriel : il n'y a pas que la mine.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Révolution industrielle : charbon + machine à vapeur (Watt, 1769), textile, métallurgie, chemin de fer (1837) ; puis électricité, pétrole, automobile.</li>
  <li>Travail : longues journées, enfants (loi de 1841 : pas avant 8 ans), grève 1864, syndicats 1884, repos hebdomadaire 1906, 8 h en 1919.</li>
  <li>Grands magasins (Le Bon Marché, 1852) · Zola : <i>Germinal</i> (1885), <i>Au Bonheur des Dames</i> (1883).</li>
  <li>Exode rural, urbanisation, Haussmann à Paris (1853-1870) · population urbaine > rurale en 1931.</li>
  <li>Piège : la France reste longtemps rurale et artisanale.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ CM2 · 3
  {
    n: 11,
    slug: "cm2-guerres-mondiales-et-union-europeenne",
    etape: "p-a-hg-themes",
    groupe: "CM2 · Guerres mondiales et UE",
    titre: "CM2 · Thème 3 — La France, des guerres mondiales à l'Union européenne",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Deux sous-thèmes : <b>Deux guerres mondiales au vingtième siècle</b> · <b>La construction européenne</b>.</div>
<div class="prop">Idée directrice : après deux guerres d'une violence inédite qui opposent notamment la France et l'Allemagne, les pays européens choisissent de <b>coopérer</b> pour garantir la <b>paix</b>.</div>
<div class="ex">Problématique : « Comment la France et l'Allemagne passent-elles de la guerre à l'amitié ? » → on part souvent du monument aux morts de la commune.</div>`,
      },
      {
        h: "La Première Guerre mondiale (1914-1918)",
        html: `
<div class="prop">Déclenchement : assassinat de l'archiduc François-Ferdinand à <b>Sarajevo</b> (28 juin 1914) ; jeu des alliances ; l'Allemagne déclare la guerre à la France le <b>3 août 1914</b>. Après la bataille de la <b>Marne</b> (septembre 1914), le front se fige : <b>guerre des tranchées</b>.</div>
<div class="def"><b>Poilu</b> : surnom du soldat français de 14-18. <b>Guerre totale</b> : toute la société est mobilisée (soldats, économie, femmes à l'usine – les « munitionnettes » –, propagande, colonies).</div>
<div class="prop"><b>Verdun</b> (février-décembre 1916) : symbole de la violence de la guerre (environ 300 000 morts au total). Fin : <b>armistice du 11 novembre 1918</b> ; <b>traité de Versailles</b> (28 juin 1919) ; l'Alsace-Moselle redevient française. Bilan : environ <b>1,4 million</b> de soldats français tués, 10 millions de morts militaires au total.</div>
<div class="ex">Les <b>monuments aux morts</b>, présents dans presque toutes les communes, et les lettres de poilus sont des documents de départ très utilisés en classe.</div>`,
      },
      {
        h: "La Seconde Guerre mondiale (1939-1945)",
        html: `
<div class="prop">L'Allemagne nazie d'<b>Hitler</b> (au pouvoir en 1933) envahit la Pologne le <b>1er septembre 1939</b> ; la France et le Royaume-Uni déclarent la guerre. <b>Défaite de la France</b> en mai-juin 1940 ; <b>armistice du 22 juin 1940</b> ; le maréchal <b>Pétain</b> dirige le <b>régime de Vichy</b>, qui collabore avec l'occupant. Le <b>18 juin 1940</b>, <b>de Gaulle</b> appelle depuis Londres à continuer le combat.</div>
<div class="def"><b>Collaboration</b> : politique de coopération du régime de Vichy avec l'Allemagne nazie. <b>Résistance</b> : action de ceux qui luttent contre l'occupant et Vichy (renseignement, sabotage, journaux clandestins, maquis) ; <b>Jean Moulin</b> unifie la Résistance intérieure (CNR, 1943).</div>
<div class="def"><b>Shoah</b> (génocide des Juifs) : extermination organisée d'environ <b>6 millions</b> de Juifs d'Europe par les nazis. En France, rafle du <b>Vél' d'Hiv</b> (16-17 juillet 1942) ; environ 75 000 Juifs déportés de France ; enfants d'<b>Izieu</b> (6 avril 1944).</div>
<div class="prop">Libération : <b>Débarquement en Normandie le 6 juin 1944</b>, libération de Paris (25 août 1944) ; capitulation de l'Allemagne le <b>8 mai 1945</b>. Environ 60 millions de morts dans le monde, en majorité civils.</div>
<div class="ex">L'affiche de l'appel du 18 juin (« La France a perdu une bataille ! Mais la France n'a pas perdu la guerre ! ») et le journal d'Anne Frank sont des documents fréquents.</div>`,
      },
      {
        h: "La construction européenne",
        html: `
<div class="prop"><b>Déclaration Schuman</b> (9 mai 1950, journée de l'Europe) → <b>CECA</b> (1951, charbon et acier mis en commun) → <b>traités de Rome</b> (<b>1957</b>) créant la <b>CEE</b> à <b>6 pays</b> : France, RFA, Italie, Belgique, Pays-Bas, Luxembourg. 1963 : traité de l'Élysée (amitié franco-allemande, de Gaulle et Adenauer).</div>
<div class="prop">Étapes suivantes : élection du <b>Parlement européen</b> au suffrage universel (<b>1979</b>), accords de <b>Schengen</b> (1985, libre circulation), traité de <b>Maastricht</b> (<b>1992</b>, naissance de l'<b>Union européenne</b>), <b>euro</b> (1999 ; pièces et billets en 2002). <b>27 États membres</b> depuis la sortie du Royaume-Uni (2020).</div>
<div class="def"><b>Union européenne</b> : association de pays européens qui partagent des institutions (Parlement, Commission, Conseil), des politiques communes et, pour 21 d'entre eux, une monnaie (l'euro). Symboles : drapeau aux 12 étoiles, hymne (<i>Ode à la joie</i>), devise « Unie dans la diversité ».</div>
<div class="ex">Photographie de François Mitterrand et Helmut Kohl main dans la main à Verdun (1984) : symbole de la réconciliation franco-allemande.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : monument aux morts de la commune, lettre de poilu, photographie de tranchée, affiche de propagande, appel du 18 juin, carte de la France occupée (ligne de démarcation), étoile jaune, photographie du 6 juin 1944, carte de l'UE avec les dates d'adhésion, billet en euros.</div>
<div class="ex">Séance « Le monument aux morts de notre commune » : sortie, relevé des noms et des dates, comptage des morts → lien avec la carte du front et une lettre de poilu → trace écrite : « De 1914 à 1918, la Première Guerre mondiale a tué des millions de soldats ; chaque commune a construit un monument pour s'en souvenir. »</div>
<div class="piege">Montrer des images trop violentes sans préparation : on choisit des documents adaptés à l'âge (lettres, objets, témoignages) et on travaille la <b>mémoire</b> (commémorations du 11 novembre, du 8 mai).</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">Le 11 novembre 1918 est un <b>armistice</b> (fin des combats), pas le traité de paix (Versailles, 1919).</div>
<div class="piege">Confondre la France de Vichy et toute la France : il y a la collaboration, mais aussi la Résistance et la France libre ; et inversement, ne pas en faire un pays de résistants unanimes.</div>
<div class="piege">Confondre l'Union européenne (27 États), la zone euro (21 États depuis l'entrée de la Bulgarie en 2026) et l'espace Schengen (qui inclut aussi des pays hors UE comme la Suisse).</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>14-18 : Sarajevo, guerre des tranchées, poilus, Verdun 1916, guerre totale, armistice du 11 novembre 1918, ≈ 1,4 million de soldats français tués.</li>
  <li>39-45 : défaite de 1940, Vichy (Pétain) et collaboration, appel du 18 juin (de Gaulle), Résistance (Jean Moulin), Shoah (≈ 6 millions), Vél' d'Hiv 1942.</li>
  <li>6 juin 1944 Débarquement · 25 août 1944 libération de Paris · 8 mai 1945 capitulation allemande.</li>
  <li>Europe : Schuman 1950, CECA 1951, traités de Rome 1957 (6 pays), Parlement élu 1979, Maastricht 1992 (UE), euro 1999-2002, 27 États.</li>
  <li>Piège : armistice ≠ traité ; UE ≠ zone euro ≠ Schengen.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ 6e · 1
  {
    n: 12,
    slug: "6e-histoire-de-l-humanite-et-migrations",
    etape: "p-a-hg-themes",
    groupe: "6e · Humanité et migrations",
    titre: "6e · Thème 1 — La longue histoire de l'humanité et des migrations",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Trois sous-thèmes : <b>Les débuts de l'humanité</b> · <b>La « révolution » néolithique</b> · <b>Premiers États, premières écritures</b>.</div>
<div class="prop">Idée directrice : l'humanité est née en <b>Afrique</b> et a peuplé toute la Terre par des <b>migrations</b> ; en devenant agriculteurs puis en inventant l'écriture et l'État, les hommes transforment profondément leurs sociétés.</div>
<div class="ex">Problématique : « Comment les hommes ont-ils peuplé la Terre et transformé leur façon de vivre ? »</div>`,
      },
      {
        h: "Les débuts de l'humanité",
        html: `
<div class="def"><b>Hominidés / genre <i>Homo</i></b> : le genre humain apparaît en <b>Afrique</b> il y a environ <b>2,5 à 3 millions d'années</b> (<i>Homo habilis</i>). <i>Homo erectus</i> sort d'Afrique il y a environ 2 millions d'années. <b>Néandertal</b> vit en Europe (de -400 000 à -40 000 ans environ).</div>
<div class="prop"><b>Homo sapiens</b> (notre espèce) apparaît en Afrique il y a environ <b>300 000 ans</b> (fossiles de Jebel Irhoud, Maroc) ; il peuple ensuite tous les continents : Asie, Australie (il y a environ 50 000 à 65 000 ans), Europe (environ 45 000 ans), Amérique (il y a au moins 15 000 à 20 000 ans).</div>
<div class="def"><b>Paléolithique</b> : longue période où les hommes sont <b>nomades</b>, chasseurs-cueilleurs, taillent la pierre, maîtrisent le <b>feu</b> (vers -400 000) et réalisent les premières œuvres d'art (grottes ornées).</div>
<div class="ex">Lucy (Éthiopie, 3,2 millions d'années) est une <b>australopithèque</b> : un cousin ancien, pas une ancêtre directe certaine de l'homme.</div>`,
      },
      {
        h: "La « révolution » néolithique",
        html: `
<div class="def"><b>Néolithique</b> : période où les hommes deviennent <b>agriculteurs</b> et <b>éleveurs</b>, donc <b>sédentaires</b> ; ils vivent en villages, inventent la poterie, polissent la pierre, stockent les récoltes.</div>
<div class="prop">Elle commence vers <b>-10 000 / -9000</b> dans le <b>Croissant fertile</b> (Proche-Orient), puis apparaît de façon indépendante dans d'autres foyers (Chine, Amérique, Afrique, Nouvelle-Guinée). Elle se diffuse en Europe par des <b>migrations</b> de paysans (en France vers -6000 / -5000).</div>
<div class="prop">Conséquences : augmentation de la population, premières inégalités (richesses stockées), échanges, guerres pour les terres, nouvelles croyances.</div>
<div class="ex">Çatal Höyük (Turquie, vers -7000) : gros village aux maisons collées, accessibles par le toit.</div>`,
      },
      {
        h: "Premiers États, premières écritures",
        html: `
<div class="def"><b>État</b> : organisation politique qui exerce son autorité sur un territoire et une population, avec un chef (roi), des fonctionnaires, des lois, des impôts et une armée.</div>
<div class="prop">En <b>Mésopotamie</b> (entre le Tigre et l'Euphrate), des <b>cités-États</b> comme <b>Uruk</b> (Sumer) se développent ; l'écriture <b>cunéiforme</b> (signes en forme de clous sur des tablettes d'argile) y apparaît vers <b>-3300</b>. En <b>Égypte</b>, les <b>hiéroglyphes</b> apparaissent vers -3200 ; le pays est unifié vers -3100 sous l'autorité d'un <b>pharaon</b>.</div>
<div class="def"><b>Scribe</b> : personne qui sait lire et écrire, au service du roi ou des temples ; l'écriture sert d'abord à <b>compter</b> (récoltes, impôts, troupeaux), puis à écrire des lois et des récits.</div>
<div class="ex">Le <b>code de Hammurabi</b> (Babylone, vers -1750), gravé sur une stèle, est l'un des plus anciens recueils de lois connus.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : carte des migrations d'Homo sapiens, frise de la Préhistoire (en millions puis en milliers d'années), photographies d'outils, plan de village néolithique, tablette cunéiforme, statue de scribe égyptien, stèle de Hammurabi.</div>
<div class="ex">Séance « D'où venons-nous ? » : à partir d'une carte des migrations, tracer les flèches et dater l'arrivée sur chaque continent → trace écrite : « Homo sapiens est né en Afrique il y a environ 300 000 ans, puis a migré sur tous les continents. »</div>
<div class="piege">La frise de la Préhistoire nécessite un <b>changement d'échelle</b> : sur une même frise régulière, toute l'histoire depuis l'écriture tiendrait dans un minuscule segment.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">« L'homme descend du singe » : l'homme et les grands singes actuels (chimpanzés) ont un <b>ancêtre commun</b> ; nous ne descendons pas du chimpanzé.</div>
<div class="piege">La « révolution » néolithique n'est pas rapide : elle s'étale sur des millénaires (d'où les guillemets du programme).</div>
<div class="piege">Croire que la Préhistoire finit partout en même temps : elle s'arrête avec l'écriture, qui apparaît à des dates très différentes selon les régions.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Genre <i>Homo</i> né en Afrique (≈ 2,5-3 millions d'années) · Homo sapiens ≈ 300 000 ans, en Afrique, puis migrations sur tous les continents.</li>
  <li>Paléolithique : nomades, chasseurs-cueilleurs, feu (≈ -400 000), art des grottes.</li>
  <li>Néolithique : agriculture, élevage, sédentarité ; Croissant fertile vers -10 000 / -9000 ; plusieurs foyers.</li>
  <li>Premières écritures : cunéiforme (Mésopotamie, ≈ -3300), hiéroglyphes (Égypte, ≈ -3200) ; premiers États : cités-États, pharaon.</li>
  <li>Piège : ancêtre commun avec les singes, pas « descendant du singe ».</li>
</ul>`,
  },
  // ------------------------------------------------------------------ 6e · 2
  {
    n: 13,
    slug: "6e-recits-fondateurs-mediterranee-antique",
    etape: "p-a-hg-themes",
    groupe: "6e · Méditerranée antique",
    titre: "6e · Thème 2 — Récits fondateurs, croyances et citoyenneté dans la Méditerranée antique",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Trois sous-thèmes (Ier millénaire av. J.-C.) : <b>Le monde des cités grecques</b> · <b>Rome du mythe à l'histoire</b> · <b>La naissance du monothéisme juif dans un monde polythéiste</b>.</div>
<div class="prop">Idée directrice : autour de la Méditerranée, des peuples se donnent des <b>récits fondateurs</b> qui expliquent leurs origines, leurs croyances et leur organisation politique ; l'historien confronte ces récits aux <b>sources archéologiques</b>.</div>
<div class="ex">Problématique : « Que nous apprennent les récits des Grecs, des Romains et des Hébreux sur leurs croyances et leur façon de vivre ensemble ? »</div>`,
      },
      {
        h: "Le monde des cités grecques",
        html: `
<div class="def"><b>Cité</b> (<i>polis</i>) : communauté de citoyens indépendante, avec une ville, un territoire, ses lois et ses dieux protecteurs. Les Grecs vivent dans des centaines de cités (Athènes, Sparte, Corinthe…), parfois rivales, et fondent des colonies (Marseille vers -600).</div>
<div class="prop">Ce qui unit les Grecs : la <b>langue</b>, les <b>dieux</b> (religion <b>polythéiste</b> : Zeus, Athéna, Apollon… sur l'Olympe), les <b>sanctuaires</b> (Delphes, Olympie), les <b>Jeux olympiques</b> (à partir de -776), les récits d'<b>Homère</b> (<i>Iliade</i>, <i>Odyssée</i>, VIIIe s. av. J.-C.).</div>
<div class="def"><b>Démocratie athénienne</b> (réformes de Clisthène, -508/-507 ; apogée avec Périclès au Ve s.) : le pouvoir appartient aux <b>citoyens</b> réunis à l'<b>Ecclésia</b> (assemblée) sur la colline de la Pnyx ; certaines charges sont tirées au sort. Seuls sont citoyens les <b>hommes libres</b> nés de parents athéniens ; femmes, <b>métèques</b> (étrangers) et <b>esclaves</b> sont exclus.</div>
<div class="ex">Le Parthénon, sur l'Acropole d'Athènes, est le temple de la déesse Athéna, protectrice de la cité.</div>`,
      },
      {
        h: "Rome, du mythe à l'histoire",
        html: `
<div class="def"><b>Mythe fondateur</b> : récit légendaire qui raconte l'origine d'un peuple ou d'une cité. Selon la légende, Rome est fondée en <b>753 av. J.-C.</b> par <b>Romulus</b>, qui tue son jumeau Rémus ; les jumeaux, abandonnés, auraient été nourris par une <b>louve</b>. Virgile (<i>Énéide</i>, Ier s. av. J.-C.) fait descendre les Romains du Troyen <b>Énée</b>.</div>
<div class="prop">Ce que dit l'archéologie : des <b>villages</b> de cabanes existent sur le Palatin au VIIIe s. av. J.-C. ; ils se regroupent progressivement en une ville, dominée un temps par des rois étrusques.</div>
<div class="prop">Rome est d'abord une <b>monarchie</b>, puis une <b>République</b> à partir de <b>-509</b> (consuls élus, Sénat), qui conquiert peu à peu la Méditerranée.</div>
<div class="ex">La statue de la <b>Louve du Capitole</b> : la louve date probablement du Moyen Âge et les jumeaux ont été ajoutés à la Renaissance → un même objet raconte le mythe mais doit lui-même être critiqué.</div>`,
      },
      {
        h: "La naissance du monothéisme juif",
        html: `
<div class="def"><b>Polythéisme</b> : croyance en plusieurs dieux (Grecs, Romains, Égyptiens, Mésopotamiens). <b>Monothéisme</b> : croyance en un <b>dieu unique</b>.</div>
<div class="prop">Les <b>Hébreux</b> vivent en Palestine (royaumes d'Israël et de Juda). Leurs textes, rassemblés dans la <b>Bible hébraïque</b>, sont mis par écrit progressivement (à partir des VIIIe-VIIe s. av. J.-C., surtout après l'Exil). Ils racontent l'alliance entre Dieu (<b>Yahvé</b>) et son peuple : <b>Abraham</b>, <b>Moïse</b> et les <b>Dix Commandements</b>.</div>
<div class="prop">Repère : en <b>-587/-586</b>, le roi de Babylone Nabuchodonosor détruit le <b>Temple de Jérusalem</b> et déporte une partie des habitants (<b>Exil</b> à Babylone) ; c'est dans ce contexte que le monothéisme s'affirme pleinement.</div>
<div class="ex">La Bible est à la fois un texte <b>religieux</b> et une <b>source historique</b> à confronter à l'archéologie (inscriptions, ruines) : un récit n'est pas une preuve à lui seul.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : carte des cités et colonies grecques, extrait de l'<i>Odyssée</i>, vase grec (scène mythologique), schéma de la démocratie athénienne, extrait de Tite-Live sur Romulus et Rémus, photo de la Louve du Capitole, plan du Palatin, extrait de la Bible (Abraham, Moïse).</div>
<div class="ex">Séance « Rome : légende ou histoire ? » : lire le récit de Romulus et Rémus, puis observer le plan des fouilles du Palatin → tableau « ce que dit la légende / ce que montrent les archéologues » → trace écrite : « Selon la légende, Rome a été fondée en 753 av. J.-C. par Romulus ; les archéologues ont trouvé des villages de cette époque. »</div>
<div class="piege">Présenter un mythe comme un fait (« Rome a été fondée par Romulus ») : on écrit « selon la légende ».</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">Croire que la démocratie athénienne était ouverte à tous : les citoyens n'étaient qu'une minorité des habitants (souvent estimée à 10-15 %).</div>
<div class="piege">Faire de la Grèce un pays unifié : il s'agit de cités indépendantes qui partagent une culture.</div>
<div class="piege">Utiliser la Bible comme un simple manuel d'histoire, ou au contraire l'ignorer : c'est un texte religieux qui est aussi une source historique à croiser.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Cités grecques : <i>polis</i> indépendantes ; unies par la langue, les dieux (polythéisme), Olympie (Jeux, -776), Homère.</li>
  <li>Démocratie athénienne (Clisthène -508, Périclès Ve s.) : Ecclésia ; citoyens = hommes libres nés de parents athéniens ; exclus : femmes, métèques, esclaves.</li>
  <li>Rome : mythe de Romulus et Rémus (753 av. J.-C.), Énée (Virgile) ; archéologie : villages du Palatin ; République en -509.</li>
  <li>Hébreux : monothéisme (Yahvé), Abraham, Moïse, Bible hébraïque ; Temple détruit et Exil (-587/-586).</li>
  <li>Méthode : distinguer mythe, récit religieux et sources archéologiques.</li>
</ul>`,
  },
  // ------------------------------------------------------------------ 6e · 3
  {
    n: 14,
    slug: "6e-l-empire-romain",
    etape: "p-a-hg-themes",
    groupe: "6e · Empire romain",
    titre: "6e · Thème 3 — L'Empire romain dans le monde antique",
    illustrations: [],
    sections: [
      {
        h: "Ce que dit le programme",
        html: `
<div class="prop">Trois sous-thèmes : <b>Conquêtes, paix romaine et romanisation</b> · <b>Des chrétiens dans l'Empire</b> · <b>Les relations de l'Empire romain avec les autres mondes anciens : l'ancienne route de la soie et la Chine des Han</b>.</div>
<div class="prop">Idée directrice : Rome bâtit un immense empire autour de la Méditerranée, y impose une paix durable et une culture commune ; une nouvelle religion, le christianisme, s'y diffuse ; l'Empire n'est pas seul au monde et échange avec la Chine.</div>
<div class="ex">Problématique : « Comment Rome contrôle-t-elle un empire aussi immense ? »</div>`,
      },
      {
        h: "Conquêtes, paix romaine et romanisation",
        html: `
<div class="prop">Par ses <b>conquêtes</b> (légions), Rome domine toute la Méditerranée, qu'elle appelle <i>Mare nostrum</i> (« notre mer »). En <b>27 av. J.-C.</b>, <b>Auguste</b> devient le premier <b>empereur</b> : il concentre les pouvoirs tout en gardant les apparences de la République.</div>
<div class="def"><b>Paix romaine</b> (<i>pax romana</i>, Ier-IIe s.) : longue période de paix relative à l'intérieur de l'Empire, protégée aux frontières par le <b>limes</b> (fortifications, camps de légions, comme le mur d'Hadrien).</div>
<div class="def"><b>Romanisation</b> : diffusion du mode de vie romain dans les provinces : villes sur le modèle de Rome (forum, temples, thermes, amphithéâtre, aqueduc), routes, <b>latin</b>, droit, culte de l'empereur. <b>Citoyenneté romaine</b> : d'abord réservée à une minorité, elle est étendue à tous les hommes libres de l'Empire par l'<b>édit de Caracalla (212)</b>.</div>
<div class="ex">Nîmes (<i>Nemausus</i>) : Maison carrée (temple), arènes (amphithéâtre), pont du Gard (aqueduc) → une ville romaine en Gaule.</div>`,
      },
      {
        h: "Des chrétiens dans l'Empire",
        html: `
<div class="prop"><b>Jésus</b>, juif de Palestine (province romaine), prêche au début du Ier s. ; il est crucifié vers 30 à Jérusalem sur ordre du gouverneur romain Ponce Pilate. Ses disciples (dont <b>Paul</b>) diffusent son message : Jésus serait le <b>Christ</b> (le Messie), fils de Dieu, ressuscité. Les textes : les <b>Évangiles</b> (Nouveau Testament).</div>
<div class="prop">Les chrétiens refusent le culte de l'empereur : ils sont <b>persécutés</b> par moments (Néron en 64 ; Blandine martyre à Lyon en 177 ; grande persécution sous Dioclétien au début du IVe s.).</div>
<div class="prop">Tournant : <b>édit de Milan (313)</b>, l'empereur <b>Constantin</b> accorde la liberté de culte aux chrétiens ; en <b>380</b> (Théodose), le christianisme devient <b>religion officielle</b> de l'Empire ; en 392, les cultes païens sont interdits.</div>
<div class="ex">Les catacombes de Rome, cimetières souterrains décorés de symboles chrétiens (poisson, chrisme), sont des traces des premiers chrétiens.</div>`,
      },
      {
        h: "Rome et la Chine des Han",
        html: `
<div class="def"><b>Route de la soie</b> : ensemble de routes terrestres (et maritimes) reliant la Chine à la Méditerranée, par lesquelles circulent la <b>soie</b>, les épices, les métaux, les idées ; les marchandises passent d'intermédiaire en intermédiaire (Parthes, Kouchans…).</div>
<div class="prop">La <b>Chine des Han</b> (-206 à 220) est un empire aussi vaste et peuplé que l'Empire romain : empereur, fonctionnaires recrutés pour leurs connaissances, Grande Muraille prolongée, invention du papier. Romains et Chinois se connaissent mal ; une ambassade venue « de Rome » est mentionnée en Chine en <b>166</b>.</div>
<div class="ex">Comparer deux empires à la même époque (carte) : Rome et Han ont chacun un empereur, une armée aux frontières (limes / Grande Muraille), des routes et une administration.</div>`,
      },
      {
        h: "Documents et séance types",
        html: `
<div class="prop">Documents fréquents : carte de l'Empire romain au IIe s., statue d'Auguste de Prima Porta, plan d'une ville romaine, photographie du pont du Gard ou du mur d'Hadrien, édit de Caracalla, lettre de Pline le Jeune à Trajan sur les chrétiens (vers 112), mosaïque chrétienne, carte de la route de la soie.</div>
<div class="ex">Séance « Une ville romaine en Gaule » : sur le plan de Nîmes ou d'Arles, repérer forum, temple, thermes, amphithéâtre, aqueduc et associer chaque bâtiment à une activité → trace écrite : « Dans tout l'Empire, les villes sont construites sur le modèle de Rome : c'est la romanisation. »</div>
<div class="piege">Croire que les provinces sont « vides » avant Rome : la romanisation s'appuie sur des villes et des élites locales qui adoptent volontiers le mode de vie romain.</div>`,
      },
      {
        h: "Pièges classiques",
        html: `
<div class="piege">Paix romaine ne veut pas dire absence de guerre : les frontières sont défendues et il y a des révoltes ; c'est la paix <b>à l'intérieur</b> de l'Empire.</div>
<div class="piege">Croire que les chrétiens ont été persécutés sans interruption pendant trois siècles : les persécutions sont ponctuelles et localisées, sauf quelques grandes vagues.</div>
<div class="piege">Confondre République romaine (jusqu'en 27 av. J.-C.) et Empire : Auguste est le premier empereur.</div>`,
      },
    ],
    essentiel: `
<ul>
  <li>Auguste, premier empereur en 27 av. J.-C. · <i>Mare nostrum</i> · <i>pax romana</i> (Ier-IIe s.), limes.</li>
  <li>Romanisation : villes (forum, thermes, amphithéâtre, aqueduc), routes, latin · édit de Caracalla (212) : citoyenneté à tous les hommes libres.</li>
  <li>Christianisme : Jésus (crucifié vers 30), Paul, persécutions (Néron 64, Blandine 177), édit de Milan 313 (Constantin), religion officielle 380.</li>
  <li>Chine des Han (-206 à 220), route de la soie, ambassade de 166.</li>
  <li>476 : fin de l'Empire romain d'Occident.</li>
</ul>`,
  },
];

// « Pour un élève » (fiches à recopier). Clé : h<n>-<n° de section>.
const ELEVE_HG_THEMES = {
  "h6-0": "(Pour toi.) « Avant la France, d'autres peuples ont vécu ici ; on retrouve leurs traces autour de nous. »",
  "h6-1": "« Les premiers hommes se déplaçaient pour chasser et cueillir ; plus tard ils ont planté, élevé des animaux et sont restés au même endroit. »",
  "h6-2": "« Les Romains ont gagné la guerre contre les Gaulois ; ensuite les Gaulois ont vécu comme des Romains : on les appelle les Gallo-Romains. »",
  "h6-3": "« Les Francs sont un peuple venu de l'est ; leur roi Clovis a donné son nom à… la France ! Charlemagne, lui, est devenu empereur en 800. »",
  "h6-4": "(Pour toi.) « Une trace, un objet, une question : qu'est-ce que cela nous apprend sur les gens d'avant ? »",
  "h7-0": "(Pour toi.) « Quatre rois, quatre façons de montrer son pouvoir : la religion, les arts, la paix, Versailles. »",
  "h7-1": "« Au Moyen Âge, il y a ceux qui prient, ceux qui se battent et ceux qui travaillent ; les deux premiers ont des avantages. »",
  "h7-2": "« Saint Louis voulait être un roi juste et très chrétien ; François Ier aimait les artistes et a fait venir Léonard de Vinci. »",
  "h7-3": "« Henri IV a fait la paix entre catholiques et protestants ; Louis XIV décidait de tout, seul, comme un soleil autour duquel tout tourne. »",
  "h7-4": "« Ce tableau a été commandé par le roi : il veut qu'on le trouve puissant. Cherchons tous les objets qui montrent son pouvoir. »",
  "h8-0": "(Pour toi.) « Avant 1789 un roi et des privilégiés ; après, des citoyens égaux en droits. »",
  "h8-1": "« En 1789, le peuple paie beaucoup d'impôts, le pain coûte cher et des philosophes disent que tous les hommes devraient être égaux. »",
  "h8-2": "« En 1789, les privilèges disparaissent et on écrit que tous les hommes sont libres et égaux en droits ; en 1792 le roi est remplacé par la République. »",
  "h8-3": "« Napoléon était un général qui a pris le pouvoir puis s'est fait empereur ; il a créé des choses qui existent encore, comme les lycées. »",
  "h8-4": "« Sur cette caricature, qui porte qui ? Qu'est-ce que le dessinateur veut dénoncer ? »",
  "h9-0": "(Pour toi.) « La République s'installe : des symboles, des libertés, une école pour tous. »",
  "h9-1": "« En 1848 les hommes votent et l'esclavage est aboli ; en 1870 la République revient pour de bon. »",
  "h9-2": "« Grâce à Jules Ferry, tous les enfants doivent aller à l'école, elle est gratuite et on n'y apprend pas de religion. »",
  "h9-3": "« Pendant longtemps, seuls les hommes votaient ; les femmes ont voté pour la première fois en 1945. »",
  "h9-4": "« Comparons cette photo de classe d'il y a 120 ans et notre classe : qu'est-ce qui est pareil, qu'est-ce qui a changé ? »",
  "h10-0": "(Pour toi.) « De nouvelles machines et de nouvelles énergies changent le travail, les villes et les campagnes. »",
  "h10-1": "« Avec le charbon, on fait chauffer de l'eau et la vapeur fait tourner des machines et avancer les trains. »",
  "h10-2": "« Il y a 150 ans, des enfants de ton âge travaillaient dans les mines ; des lois ont peu à peu interdit cela. »",
  "h10-3": "« Beaucoup de gens quittent la campagne pour aller travailler en ville, à l'usine : les villes grandissent très vite. »",
  "h10-4": "« Lisons ce règlement d'usine : à quelle heure commence-t-on ? Que se passe-t-il si on arrive en retard ? »",
  "h11-0": "(Pour toi.) « Deux guerres terribles, puis des pays qui choisissent de travailler ensemble pour la paix. »",
  "h11-1": "« De 1914 à 1918, les soldats, appelés poilus, vivaient dans des tranchées ; le 11 novembre, on se souvient d'eux. »",
  "h11-2": "« De 1939 à 1945, la France a été occupée par l'Allemagne nazie ; certains ont résisté ; les Juifs ont été persécutés et beaucoup ont été tués. »",
  "h11-3": "« Après ces guerres, la France et l'Allemagne sont devenues amies et ont construit l'Europe pour ne plus se faire la guerre. »",
  "h11-4": "« Relevons les noms et les dates sur le monument aux morts : que nous apprennent-ils ? »",
  "h12-0": "(Pour toi.) « Né en Afrique, l'homme a peuplé la Terre, est devenu agriculteur, puis a inventé l'écriture. »",
  "h12-1": "« Les tout premiers humains sont apparus en Afrique ; puis ils ont marché, très lentement, jusqu'aux autres continents. »",
  "h12-2": "« Quand les hommes ont appris à cultiver et à élever des animaux, ils ont pu rester au même endroit et construire des villages. »",
  "h12-3": "« Les premières écritures servaient surtout à compter : combien de sacs de blé, combien de moutons. »",
  "h12-4": "« Plaçons sur la carte d'où part l'homme et où il arrive, avec les dates. »",
  "h13-0": "(Pour toi.) « Grecs, Romains, Hébreux : des récits pour expliquer leurs origines et leurs croyances. »",
  "h13-1": "« Les Grecs vivaient dans des cités indépendantes ; à Athènes, les citoyens votaient eux-mêmes les lois, mais pas les femmes ni les esclaves. »",
  "h13-2": "« La légende dit que Romulus a fondé Rome ; les archéologues, eux, cherchent des traces pour savoir ce qui s'est vraiment passé. »",
  "h13-3": "« Les Grecs et les Romains croyaient en plusieurs dieux ; les Hébreux, eux, croyaient en un seul Dieu. »",
  "h13-4": "« Légende ou histoire ? On cherche ce qui est raconté et ce qui est prouvé par les fouilles. »",
  "h14-0": "(Pour toi.) « Un immense empire, une paix intérieure, une culture commune, une nouvelle religion. »",
  "h14-1": "« Partout dans l'Empire, on construit des villes comme Rome, avec des thermes, des arènes et des aqueducs, et on parle latin. »",
  "h14-2": "« Les chrétiens suivent l'enseignement de Jésus ; d'abord parfois persécutés, ils deviennent ensuite la religion officielle de l'Empire. »",
  "h14-3": "« Au même moment, très loin, il y avait un autre grand empire, la Chine, qui vendait de la soie jusqu'à Rome. »",
  "h14-4": "« Sur le plan de la ville, retrouvons les bâtiments : où se lave-t-on ? où voit-on les combats ? d'où vient l'eau ? »",
};

// Cartes des boîtes à questions : [groupe, type, question, réponse, exemple].
const G1 = "CM1 · Avant la France", G2 = "CM1 · Temps des rois", G3 = "CM1 · Révolution et Empire";
const G4 = "CM2 · République", G5 = "CM2 · Âge industriel", G6 = "CM2 · Guerres mondiales et UE";
const G7 = "6e · Humanité et migrations", G8 = "6e · Méditerranée antique", G9 = "6e · Empire romain";
const CARTES_HG_THEMES = [
  // CM1 · 1
  [G1, "Notion", "Qu'est-ce qui distingue le Paléolithique du Néolithique ?", "Paléolithique : hommes nomades, chasseurs-cueilleurs, pierre taillée. Néolithique : agriculture, élevage, sédentarité (villages), poterie, pierre polie.", "Lascaux (Paléolithique) ; menhirs de Carnac (Néolithique)."],
  [G1, "Repère", "Quand le Néolithique arrive-t-il sur le territoire de la France actuelle ?", "Vers 6000 à 5000 av. J.-C., par des migrations de paysans venus du Proche-Orient par la Méditerranée et le Danube.", "Les alignements de Carnac (Bretagne) datent du Néolithique."],
  [G1, "Notion", "Qui sont les Gaulois ?", "Nom donné par les Romains aux peuples celtes de la Gaule : une soixantaine de peuples (Arvernes, Éduens, Parisii…), agriculteurs et artisans habiles, vivant parfois dans des villes fortifiées (oppida), avec des druides.", "Vercingétorix est un chef arverne."],
  [G1, "Repère", "Quand et par qui Marseille est-elle fondée ?", "Vers 600 av. J.-C., par des Grecs venus de Phocée (Asie Mineure) : c'est Massalia, comptoir de commerce.", "Les Gaulois y achètent du vin et de l'huile."],
  [G1, "Repère", "Quelles sont les dates de la conquête de la Gaule par César ?", "De 58 à 51 av. J.-C. ; victoire décisive à Alésia en 52 av. J.-C. contre Vercingétorix.", "Source : la <i>Guerre des Gaules</i>, écrite par César lui-même."],
  [G1, "Notion", "Qu'est-ce que la romanisation de la Gaule ?", "Adoption progressive par les Gaulois du mode de vie romain : villes, routes, aqueducs, latin, lois, dieux romains ; on parle alors de Gallo-Romains.", "Pont du Gard, arènes de Nîmes, Lugdunum (Lyon) capitale des Gaules."],
  [G1, "Repère", "Qui est Charlemagne et que se passe-t-il en 800 ?", "Roi des Francs (dynastie carolingienne) depuis 768, il est couronné empereur à Rome par le pape le 25 décembre 800.", "Il administre son empire grâce aux comtes et aux <i>missi dominici</i>."],
  [G1, "Piège", "Pourquoi éviter « nos ancêtres les Gaulois » en classe ?", "C'est une formule du roman national du XIXe siècle : la population de la France est issue de nombreux peuples et migrations (Celtes, Grecs, Romains, Francs, etc.).", "Préférer : « des peuples successifs ont vécu sur ce territoire »."],
  // CM1 · 2
  [G2, "Notion", "Qu'est-ce que la société d'ordres ?", "Organisation de la société en trois ordres : clergé (ceux qui prient), noblesse (ceux qui combattent), tiers état (ceux qui travaillent). Clergé et noblesse ont des privilèges.", "Le tiers état représente plus de 95 % de la population."],
  [G2, "Notion", "Qu'est-ce qu'une monarchie de droit divin ?", "Le roi tient son pouvoir de Dieu ; il est sacré à Reims ; le pouvoir se transmet par héritage.", "Le sacre de Louis XIV à Reims en 1654."],
  [G2, "Repère", "Pourquoi Louis IX est-il appelé « le roi chrétien » ?", "Roi très pieux (1226-1270) : il rend la justice, fait bâtir la Sainte-Chapelle, part deux fois en croisade et est canonisé en 1297 (Saint Louis).", "Récit de Joinville : la justice sous le chêne de Vincennes."],
  [G2, "Repère", "Pourquoi François Ier est-il associé à la Renaissance ?", "Roi de 1515 à 1547, il protège les artistes (Léonard de Vinci), fait bâtir Chambord et impose le français dans les actes officiels (Villers-Cotterêts, 1539).", "La <i>Joconde</i> est au Louvre parce qu'il l'a achetée."],
  [G2, "Repère", "Qu'est-ce que la Saint-Barthélemy ?", "Massacre de protestants à Paris le 24 août 1572, puis en province, pendant les guerres de Religion (1562-1598).", "Ces guerres prennent fin avec l'édit de Nantes (1598)."],
  [G2, "Notion", "Qu'est-ce que la monarchie absolue ?", "Le roi concentre tous les pouvoirs (lois, gouvernement, justice, impôts, guerre) sans les partager ; il reste soumis à Dieu et aux lois fondamentales du royaume.", "Louis XIV gouverne seul à partir de 1661."],
  [G2, "Document", "Que montre le portrait de Louis XIV par Rigaud (1701) ?", "Le roi en costume de sacre avec ses attributs (couronne, sceptre, main de justice, épée, manteau fleurdelisé) : une image de propagande qui affiche la monarchie absolue.", "On le fait décrire aux élèves avant de l'interpréter."],
  [G2, "Repère", "Que se passe-t-il en 1682 et en 1685 sous Louis XIV ?", "1682 : la cour s'installe à Versailles. 1685 : révocation de l'édit de Nantes (le protestantisme est interdit) et promulgation du Code noir.", "Des milliers de protestants s'exilent après 1685."],
  [G2, "Piège", "Louis XIV a-t-il dit « L'État, c'est moi » ?", "Rien ne le prouve : c'est une phrase attribuée, comme « Paris vaut bien une messe » (Henri IV). On ne la présente pas comme une citation authentique.", "Préférer des sources sûres : les <i>Mémoires</i> de Louis XIV, le portrait de Rigaud."],
  // CM1 · 3
  [G3, "Notion", "Qui sont les philosophes des Lumières et que défendent-ils ?", "Montesquieu (séparation des pouvoirs), Voltaire (tolérance), Rousseau (souveraineté du peuple), Diderot (<i>Encyclopédie</i>) : ils défendent la raison, la liberté, l'égalité, et critiquent l'absolutisme.", "Leurs idées inspirent la DDHC de 1789."],
  [G3, "Notion", "Que sont les cahiers de doléances ?", "Cahiers rédigés en 1789 dans tout le royaume, où les Français écrivent leurs plaintes et leurs vœux avant la réunion des États généraux.", "« Que le tiers état ne paie plus seul la taille »."],
  [G3, "Repère", "Que se passe-t-il le 20 juin 1789 ?", "Serment du Jeu de paume : les députés du tiers état jurent de ne pas se séparer avant d'avoir donné une constitution à la France.", "Tableau (inachevé) de Jacques-Louis David."],
  [G3, "Repère", "Que se passe-t-il la nuit du 4 août 1789 ?", "L'Assemblée nationale abolit les privilèges (droits seigneuriaux, privilèges fiscaux) : fin de la société d'ordres.", "Tous les Français deviennent égaux devant l'impôt."],
  [G3, "Repère", "Quand Louis XVI est-il exécuté ?", "Le 21 janvier 1793, guillotiné place de la Révolution (actuelle place de la Concorde), après un procès devant la Convention.", "La République avait été proclamée en septembre 1792."],
  [G3, "Repère", "Quelles réformes durables Napoléon Bonaparte met-il en place ?", "Préfets (1800), Banque de France (1800), Concordat (1801), lycées et Légion d'honneur (1802), Code civil (1804).", "Le Code civil garantit l'égalité devant la loi mais soumet la femme à son mari."],
  [G3, "Document", "Que montre <i>Le Sacre de Napoléon</i> de David ?", "Le 2 décembre 1804 à Notre-Dame, Napoléon couronne lui-même Joséphine devant le pape : il montre qu'il ne doit pas son pouvoir à l'Église.", "Tableau de propagande commandé par Napoléon."],
  [G3, "Piège", "La France devient-elle une République en 1789 ?", "Non : de 1789 à 1792 elle reste une monarchie (constitutionnelle à partir de 1791). La République est proclamée les 21-22 septembre 1792.", "Louis XVI reste roi jusqu'au 10 août 1792."],
  // CM2 · 1
  [G4, "Repère", "Que se passe-t-il en 1848 ?", "Révolution de février et IIe République : suffrage universel masculin ; abolition définitive de l'esclavage (décret du 27 avril 1848, Victor Schœlcher).", "Fin de la monarchie de Juillet (Louis-Philippe)."],
  [G4, "Repère", "Quand et dans quelles circonstances la IIIe République est-elle proclamée ?", "Le 4 septembre 1870, après la défaite de Sedan contre la Prusse et la capture de Napoléon III.", "Gambetta la proclame à l'Hôtel de Ville de Paris."],
  [G4, "Repère", "Quelles sont les conséquences de la défaite de 1870-1871 ?", "Fin du Second Empire, Commune de Paris (mars-mai 1871) réprimée, annexion de l'Alsace et de la Moselle par l'Allemagne.", "Sur les cartes de classe vers 1900, l'Alsace-Moselle est en violet."],
  [G4, "Repère", "Quand la Marseillaise et le 14 Juillet deviennent-ils des symboles officiels ?", "La Marseillaise devient hymne national en 1879, le 14 Juillet fête nationale en 1880.", "1892 : la République fête ses cent ans."],
  [G4, "Notion", "Pourquoi appelle-t-on les instituteurs les « hussards noirs de la République » ?", "Formés dans les écoles normales et vêtus de noir, ils diffusent les valeurs républicaines dans toute la France (expression de Charles Péguy).", "Ils enseignent la morale et l'instruction civique."],
  [G4, "Repère", "Quelles grandes libertés la IIIe République accorde-t-elle ?", "Liberté de réunion et de la presse (1881), liberté syndicale (1884), liberté d'association (1901), séparation des Églises et de l'État (1905).", "La loi sur la presse du 29 juillet 1881 est toujours en vigueur."],
  [G4, "Repère", "Quand les femmes votent-elles pour la première fois en France ?", "Droit accordé par l'ordonnance du 21 avril 1944 ; premier vote aux municipales du 29 avril 1945.", "Hubertine Auclert militait pour ce droit dès la fin du XIXe siècle."],
  [G4, "Piège", "Le suffrage de 1848 est-il vraiment universel ?", "Non : il est seulement masculin. Le suffrage ne devient réellement universel qu'avec le vote des femmes (1944).", "On dit « suffrage universel masculin »."],
  // CM2 · 2
  [G5, "Notion", "Qu'est-ce que la révolution industrielle ?", "Passage d'une économie agricole et artisanale à une économie dominée par l'industrie (usines, machines, production de masse), grâce à de nouvelles énergies.", "En France, surtout à partir des années 1830-1850."],
  [G5, "Notion", "Quelles énergies et machines caractérisent les deux âges de l'industrie ?", "Première industrialisation : charbon et machine à vapeur (textile, métallurgie, chemin de fer). Seconde (fin XIXe) : électricité, pétrole, moteur à explosion.", "Le Creusot (charbon, acier) ; l'automobile au début du XXe s."],
  [G5, "Repère", "Que dit la loi de 1841 ?", "Elle interdit le travail des enfants de moins de 8 ans dans les manufactures (et limite la durée de travail des 8-12 ans).", "Les lois de 1874 et 1892 relèvent l'âge à 12 puis 13 ans."],
  [G5, "Repère", "Quelles lois améliorent la condition ouvrière entre 1864 et 1919 ?", "Droit de grève (1864), syndicats autorisés (1884), repos hebdomadaire (1906), journée de 8 heures (1919).", "La loi Waldeck-Rousseau de 1884 autorise les syndicats."],
  [G5, "Notion", "Qu'est-ce que l'exode rural ?", "Départ des habitants des campagnes vers les villes pour y trouver du travail, notamment dans l'industrie.", "Il fait grandir les villes industrielles (urbanisation)."],
  [G5, "Notion", "Qu'est-ce qu'un grand magasin et pourquoi est-ce un symbole de l'âge industriel ?", "Magasin de grande taille qui vend en masse des produits fabriqués en série, à prix affichés, avec de nombreux employés.", "Le Bon Marché (Boucicaut, 1852) ; <i>Au Bonheur des Dames</i> de Zola (1883)."],
  [G5, "Repère", "Quand la population urbaine dépasse-t-elle la population rurale en France ?", "En 1931 : la France est restée longtemps un pays majoritairement rural.", "Le monde rural fait partie du thème au programme."],
  [G5, "Piège", "Au XIXe siècle, la plupart des Français travaillent-ils à l'usine ?", "Non : la France reste longtemps rurale et l'artisanat (ateliers) reste très important ; l'industrialisation française est plus lente que celle de l'Angleterre.", "Population urbaine majoritaire seulement en 1931."],
  // CM2 · 3
  [G6, "Notion", "Qu'est-ce qu'une guerre totale ?", "Guerre qui mobilise toute la société : soldats, économie (usines d'armement), femmes, enfants, colonies, propagande.", "Les « munitionnettes » fabriquent des obus en 1914-1918."],
  [G6, "Repère", "Qu'est-ce que la bataille de Verdun ?", "Bataille de février à décembre 1916 entre Français et Allemands, symbole de la violence de la Première Guerre mondiale (environ 300 000 morts).", "Mitterrand et Kohl s'y donnent la main en 1984."],
  [G6, "Repère", "Que se passe-t-il le 11 novembre 1918 ?", "Signature de l'armistice : fin des combats de la Première Guerre mondiale. La paix est signée au traité de Versailles (28 juin 1919).", "Environ 1,4 million de soldats français sont morts."],
  [G6, "Notion", "Qu'est-ce que le régime de Vichy ?", "Régime autoritaire dirigé par le maréchal Pétain après la défaite de 1940 ; il collabore avec l'Allemagne nazie et participe à la persécution des Juifs.", "Rafle du Vél' d'Hiv (16-17 juillet 1942)."],
  [G6, "Repère", "Qu'est-ce que l'appel du 18 juin 1940 ?", "Appel lancé par le général de Gaulle depuis Londres, à la BBC, pour continuer le combat contre l'Allemagne : début de la France libre.", "« La France a perdu une bataille ! Mais la France n'a pas perdu la guerre ! » (affiche)."],
  [G6, "Notion", "Qu'est-ce que la Shoah ?", "Génocide des Juifs d'Europe organisé par les nazis pendant la Seconde Guerre mondiale : environ 6 millions de morts.", "Les enfants d'Izieu, déportés le 6 avril 1944."],
  [G6, "Repère", "Quelles sont les grandes étapes de la construction européenne ?", "Déclaration Schuman (1950), CECA (1951), traités de Rome (1957, CEE à 6), Parlement élu (1979), Maastricht (1992, UE), euro (1999-2002).", "27 États membres aujourd'hui."],
  [G6, "Piège", "Union européenne, zone euro et espace Schengen, est-ce la même chose ?", "Non : l'UE compte 27 États ; la zone euro 21 (Bulgarie en 2026) ; l'espace Schengen inclut aussi des pays hors UE (Suisse, Norvège).", "La Suisse est dans Schengen mais pas dans l'UE."],
  // 6e · 1
  [G7, "Repère", "Où et quand apparaît Homo sapiens ?", "En Afrique, il y a environ 300 000 ans (fossiles de Jebel Irhoud, au Maroc) ; il peuple ensuite tous les continents.", "Arrivée en Europe il y a environ 45 000 ans."],
  [G7, "Notion", "Qu'est-ce que la « révolution » néolithique ?", "Passage de la chasse-cueillette à l'agriculture et à l'élevage, qui rend les hommes sédentaires ; elle commence vers -10 000 / -9000 dans le Croissant fertile.", "Çatal Höyük (Turquie), village néolithique."],
  [G7, "Notion", "Pourquoi le programme met-il « révolution » néolithique entre guillemets ?", "Parce que ce changement ne fut pas brutal : il s'est étalé sur des millénaires et s'est produit dans plusieurs foyers indépendants.", "Chine, Amérique, Afrique, Nouvelle-Guinée."],
  [G7, "Notion", "Qu'est-ce que le Croissant fertile ?", "Région du Proche-Orient en forme d'arc (de l'Égypte à la Mésopotamie) où apparaissent très tôt l'agriculture, l'élevage, les villes et l'écriture.", "Blé et orge y sont domestiqués."],
  [G7, "Repère", "Où et quand apparaissent les premières écritures ?", "En Mésopotamie (cunéiforme, sur tablettes d'argile, vers -3300) et en Égypte (hiéroglyphes, vers -3200).", "Uruk, cité-État de Sumer."],
  [G7, "Notion", "Qu'est-ce qu'un État dans l'Antiquité ?", "Organisation politique qui exerce son autorité sur un territoire et une population : un roi, des fonctionnaires (scribes), des lois, des impôts, une armée.", "L'Égypte unifiée sous un pharaon vers -3100."],
  [G7, "Document", "Qu'est-ce que le code de Hammurabi ?", "Recueil de lois gravé sur une stèle par le roi de Babylone Hammurabi, vers -1750 : l'un des plus anciens textes de lois connus.", "Conservé au Louvre."],
  [G7, "Piège", "L'homme descend-il du singe ?", "Non : l'homme et les grands singes actuels (chimpanzés) ont un ancêtre commun ; ce sont des cousins, pas des ancêtres.", "Lucy (australopithèque) est une cousine éloignée."],
  // 6e · 2
  [G8, "Notion", "Qu'est-ce qu'une cité grecque ?", "Communauté de citoyens indépendante (polis), avec une ville, un territoire, ses lois et ses dieux protecteurs.", "Athènes, Sparte, Corinthe."],
  [G8, "Notion", "Qu'est-ce qui unit les Grecs malgré leurs cités indépendantes ?", "La langue, les dieux (polythéisme), les sanctuaires (Delphes, Olympie), les Jeux olympiques et les récits d'Homère.", "Les premiers Jeux olympiques datent de -776."],
  [G8, "Notion", "Qui est citoyen dans la démocratie athénienne ?", "Les hommes libres nés de parents athéniens. Sont exclus : les femmes, les métèques (étrangers) et les esclaves.", "Ils votent les lois à l'Ecclésia, sur la Pnyx."],
  [G8, "Repère", "Qui sont Clisthène et Périclès ?", "Clisthène fonde la démocratie athénienne par ses réformes (-508/-507) ; Périclès la dirige à son apogée au Ve siècle av. J.-C.", "Construction du Parthénon sous Périclès."],
  [G8, "Notion", "Que raconte le mythe de la fondation de Rome ?", "Les jumeaux Romulus et Rémus, nourris par une louve, fondent Rome ; Romulus tue Rémus et devient le premier roi, en 753 av. J.-C. selon la tradition.", "L'archéologie montre des villages sur le Palatin au VIIIe s. av. J.-C."],
  [G8, "Notion", "Quelle différence entre polythéisme et monothéisme ?", "Polythéisme : croyance en plusieurs dieux (Grecs, Romains). Monothéisme : croyance en un dieu unique (Hébreux, puis chrétiens et musulmans).", "Zeus et Athéna (polythéisme) ; Yahvé (monothéisme)."],
  [G8, "Repère", "Que se passe-t-il en -587/-586 pour les Hébreux ?", "Le roi de Babylone Nabuchodonosor détruit le Temple de Jérusalem et déporte une partie des habitants : c'est l'Exil à Babylone.", "Le monothéisme juif s'affirme dans ce contexte."],
  [G8, "Piège", "Peut-on écrire « Rome a été fondée par Romulus » ?", "Non, pas comme un fait : c'est un mythe. On écrit « selon la légende » et on le confronte aux sources archéologiques.", "Tableau « légende / ce que montrent les fouilles »."],
  // 6e · 3
  [G9, "Repère", "Qui est le premier empereur romain et quand ?", "Auguste, en 27 av. J.-C. : il concentre les pouvoirs tout en conservant les apparences de la République.", "Statue d'Auguste de Prima Porta."],
  [G9, "Notion", "Qu'est-ce que la paix romaine (pax romana) ?", "Longue période de paix relative à l'intérieur de l'Empire (Ier-IIe s.), protégée aux frontières par le limes.", "Le mur d'Hadrien en Bretagne (Grande-Bretagne actuelle)."],
  [G9, "Notion", "Qu'est-ce que le limes ?", "Ensemble des fortifications, camps et routes qui protègent les frontières de l'Empire romain.", "Mur d'Hadrien ; camps de légions sur le Rhin."],
  [G9, "Repère", "Qu'est-ce que l'édit de Caracalla (212) ?", "Décision de l'empereur Caracalla d'accorder la citoyenneté romaine à tous les hommes libres de l'Empire.", "Avant 212, beaucoup d'habitants des provinces n'étaient pas citoyens."],
  [G9, "Notion", "Quels bâtiments trouve-t-on dans une ville romaine ?", "Forum (place publique), temples, thermes (bains), amphithéâtre (combats), théâtre, aqueduc, rues en damier.", "Nîmes : Maison carrée, arènes, pont du Gard."],
  [G9, "Repère", "Que décident l'édit de Milan (313) et l'année 380 pour les chrétiens ?", "313 : Constantin accorde la liberté de culte aux chrétiens. 380 : Théodose fait du christianisme la religion officielle de l'Empire.", "Avant, persécutions ponctuelles (Néron en 64, Blandine à Lyon en 177)."],
  [G9, "Notion", "Qu'est-ce que la route de la soie ?", "Ensemble de routes reliant la Chine des Han à la Méditerranée, par lesquelles circulent soie, épices et idées, d'intermédiaire en intermédiaire.", "Une ambassade « romaine » est mentionnée en Chine en 166."],
  [G9, "Piège", "La paix romaine signifie-t-elle qu'il n'y a plus de guerre ?", "Non : c'est la paix à l'intérieur de l'Empire ; les frontières sont défendues et il y a des révoltes.", "Grande révolte de Judée (66-73), Temple de Jérusalem détruit en 70."],
];

module.exports = { FICHES_HG_THEMES, ELEVE_HG_THEMES, CARTES_HG_THEMES };
