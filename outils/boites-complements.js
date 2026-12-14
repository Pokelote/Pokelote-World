// Cartes ajoutées aux boîtes à questions (demande de Clément du 14/12/2026 : « dans le même principe que
// les fiches à recopier, mettre à jour les quiz et les boîtes à questions pour qu'elles soient bien
// complètes »). Elles couvrent les notions des fiches (outils/*-contenu.js) qui n'avaient pas encore de
// carte, et une carte « Piège » par fiche. Lues par outils/boites-a-questions.js.
// Maths : [ran, type, question, réponse, exemple] ; français et HG-EMC : [groupe, type, question, réponse, exemple].

const COMPLEMENTS_MATHS = [
  // RAN 1
  [1, "Définition", "Qu'est-ce qu'un angle aigu, droit, obtus, plat ?", "Aigu : entre 0° et 90° ; droit : 90° ; obtus : entre 90° et 180° ; plat : 180°.", "130° est obtus ; 45° est aigu."],
  [1, "Propriété", "Que peut-on dire de deux angles opposés par le sommet ? des angles alternes-internes ?", "Deux angles opposés par le sommet ont la même mesure. Deux droites coupées par une sécante forment des angles alternes-internes égaux si et seulement si elles sont parallèles.", "Si (d) // (d'), les angles alternes-internes formés avec une sécante sont égaux."],
  [1, "Propriété", "Quels sont les points de concours des droites remarquables d'un triangle ?", "Médiatrices → centre du cercle circonscrit ; hauteurs → orthocentre ; médianes → centre de gravité (aux 2/3 de chaque médiane depuis le sommet) ; bissectrices → centre du cercle inscrit.", "Le cercle passant par les 3 sommets a pour centre le point de concours des médiatrices."],
  [1, "Méthode", "Comment rédiger une démonstration en géométrie ?", "En trois temps : On sait que (données) · Or (propriété énoncée en entier) · Donc (conclusion).", "On sait que (d1) ⊥ (d) et (d2) ⊥ (d). Or deux droites perpendiculaires à une même droite sont parallèles. Donc (d1) // (d2)."],
  [1, "Piège", "Quels sont les pièges classiques en géométrie plane ?", "Écrire (AB) = 5 cm (une droite n'a pas de longueur : AB = 5 cm) ; justifier par « on voit sur la figure » ; croire que les angles alternes-internes sont toujours égaux (seulement si les droites sont parallèles).", "Une figure sert à conjecturer ; les codages et les propriétés servent à démontrer."],
  // RAN 2
  [2, "Propriété", "Que conserve une symétrie (axiale ou centrale) ?", "Les longueurs, les angles, les aires et l'alignement : le symétrique d'une figure est une figure superposable.", "Le symétrique d'un segment de 4 cm est un segment de 4 cm."],
  [2, "Piège", "Un quadrilatère dont les diagonales sont perpendiculaires est-il un losange ?", "Pas forcément (ex. : un cerf-volant). Il faut aussi que les diagonales se coupent en leur milieu (parallélogramme).", "Le carré est à la fois un rectangle et un losange."],
  // RAN 3
  [3, "Méthode", "Que traduit la retenue dans une soustraction posée ?", "Un échange : on casse 1 dizaine en 10 unités (méthode par emprunt), ou on ajoute 10 aux deux termes (conservation des écarts, méthode « traditionnelle »).", "52 − 27 : 12 − 7 = 5, puis 4 − 2 = 2 → 25."],
  [3, "Méthode", "Donne des astuces de calcul mental pour × 5, × 25, × 0,5 et ÷ 0,25.", "× 5 = × 10 puis ÷ 2 ; × 25 = × 100 puis ÷ 4 ; × 0,5 = ÷ 2 ; ÷ 0,25 = × 4.", "48 × 25 = 4 800 ÷ 4 = 1 200."],
  [3, "Piège", "« Multiplier par 10, c'est ajouter un zéro » et « multiplier agrandit » : vrai ou faux ?", "Faux pour les décimaux (2,5 × 10 = 25, pas 2,50) et faux avec un nombre inférieur à 1 (8 × 0,5 = 4).", "Multiplier par 10, c'est décaler chaque chiffre d'un rang vers la gauche."],
  // RAN 4
  [4, "Piège", "51 et 91 sont-ils premiers ?", "Non : 51 = 3 × 17 et 91 = 7 × 13. Il faut tester les diviseurs premiers jusqu'à √n.", "97 est premier : ni 2, ni 3, ni 5, ni 7 ne le divisent et 11² > 97."],
  // RAN 5
  [5, "Définition", "Range les ensembles de nombres ℕ, ℤ, 𝔻, ℚ, ℝ.", "ℕ ⊂ ℤ ⊂ 𝔻 ⊂ ℚ ⊂ ℝ : entiers naturels, relatifs, décimaux, rationnels, réels.", "−3 ∈ ℤ ; 0,25 ∈ 𝔻 ; 1/3 ∈ ℚ mais pas 𝔻 ; √2 ∈ ℝ mais pas ℚ."],
  [5, "Définition", "Quels sont les sens de la fraction 3/4 ?", "Partage (3 parts d'un tout coupé en 4), quotient (le nombre qui multiplié par 4 donne 3, soit 0,75), opérateur (3/4 de 20 = 15), proportion (3 sur 4).", "3/4 d'une tablette de 20 carrés : 15 carrés."],
  [5, "Méthode", "Comment additionne-t-on deux fractions ?", "On les met au même dénominateur, puis on additionne les numérateurs.", "2/3 + 1/4 = 8/12 + 3/12 = 11/12."],
  [5, "Propriété", "Quelle est la règle des signes pour un produit ?", "Même signe → positif ; signes contraires → négatif. Un produit est négatif s'il a un nombre impair de facteurs négatifs.", "(−3) × (−4) = 12 ; (−2)³ = −8."],
  [5, "Piège", "0,25 est-il plus grand que 0,3 ?", "Non : on compare rang par rang (2 dixièmes < 3 dixièmes), pas les « nombres après la virgule ». Et 1/2 + 1/3 ≠ 2/5 (= 5/6).", "0,3 = 0,30 > 0,25."],
  // RAN 6
  [6, "Propriété", "Donne les formules d'aire du triangle, du parallélogramme, du trapèze et du disque.", "Triangle : b × h ÷ 2 ; parallélogramme : b × h ; trapèze : (B + b) × h ÷ 2 ; disque : πr².", "Triangle de base 6 cm et de hauteur 4 cm : 12 cm²."],
  [6, "Méthode", "Comment convertit-on les unités d'aire ?", "De 100 en 100 (2 colonnes par unité) : 1 m² = 100 dm² = 10 000 cm².", "3,5 m² = 350 dm²."],
  [6, "Propriété", "Aire et périmètre varient-ils ensemble ?", "Non, ils sont indépendants : deux figures peuvent avoir la même aire et des périmètres différents, et inversement.", "Rectangles 1 × 9 et 3 × 3 : même aire 9, périmètres 20 et 12."],
  [6, "Piège", "Quels sont les pièges classiques sur les aires ?", "Convertir de 10 en 10 (1 m² = 100 dm²) ; utiliser le diamètre dans πr² ; prendre un côté oblique comme hauteur.", "Disque de diamètre 10 : aire = π × 5² ≈ 78,5."],
  // RAN 7
  [7, "Méthode", "Quelles procédures peut-on nommer pour résoudre un problème de proportionnalité ?", "Retour à l'unité ; coefficient de proportionnalité ; linéarité additive ; linéarité multiplicative ; produit en croix (quatrième proportionnelle).", "3 kg → 7,50 € ; 1 kg → 2,50 € (retour à l'unité) ; 5 kg → 12,50 €."],
  [7, "Méthode", "Comment passer des km/h aux m/s ?", "On divise par 3,6 (1 m/s = 3,6 km/h).", "90 km/h = 90 000 m ÷ 3 600 s = 25 m/s."],
  [7, "Propriété", "Comment reconnaître une situation de proportionnalité sur un graphique ?", "Les points sont alignés sur une droite qui passe par l'origine.", "Une droite qui ne passe pas par l'origine (prix avec frais fixes) n'est pas une proportionnalité."],
  [7, "Piège", "1 h 20 min, est-ce 1,2 h ?", "Non : les durées sont en base 60. 20 min = 1/3 h, donc 1 h 20 = 1,333… h.", "1,2 h = 1 h 12 min."],
  // RAN 8
  [8, "Propriété", "Énonce la double distributivité.", "(a + b)(c + d) = ac + ad + bc + bd.", "(x + 3)(x − 2) = x² − 2x + 3x − 6 = x² + x − 6."],
  [8, "Méthode", "Comment prouve-t-on qu'une propriété est toujours vraie ? fausse ?", "Toujours vraie : on la démontre avec des lettres (des exemples ne suffisent pas). Fausse : un seul contre-exemple suffit.", "n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1) : la somme de 3 entiers consécutifs est un multiple de 3."],
  [8, "Piège", "(a + b)² = a² + b² ?", "Non : (a + b)² = a² + 2ab + b². Autres pièges : 3x + 2 ≠ 5x ; 2x² ≠ (2x)² ; −(x − 3) = −x + 3.", "(x + 5)² = x² + 10x + 25."],
  // RAN 9
  [9, "Propriété", "Donne les formules de volume du prisme, du cylindre, du cône et de la boule.", "Prisme, cylindre : aire de la base × h (cylindre : πr²h) ; pyramide, cône : aire de la base × h ÷ 3 ; boule : 4/3 πr³.", "Cylindre r = 3 cm, h = 10 cm : 90π ≈ 282,7 cm³."],
  [9, "Définition", "Qu'est-ce que la perspective cavalière ?", "Représentation où les faces avant sont en vraie grandeur, les fuyantes tracées selon un angle (30° ou 45°) et réduites (souvent × 0,5), le parallélisme conservé, les arêtes cachées en pointillés.", "Un cube dessiné avec la face avant carrée et les arêtes fuyantes à 45°."],
  [9, "Propriété", "Quelle section obtient-on en coupant un pavé ou un cylindre par un plan parallèle à une face ou à la base ?", "Pavé : un rectangle de mêmes dimensions que la face. Cylindre parallèlement à la base : un disque de même rayon.", "Une tranche de saucisson coupée droit : un disque."],
  [9, "Piège", "1 m³, combien de litres ?", "1 000 L (pas 100) : 1 L = 1 dm³ = 1 000 cm³. Autre piège : oublier le ÷ 3 pour la pyramide ou le cône.", "2,5 dm³ = 2,5 L = 2 500 cm³."],
  // RAN 10
  [10, "Méthode", "Quelles sont les étapes pour mettre un problème en équation ?", "Choisir l'inconnue (dire ce qu'elle représente), traduire l'énoncé par une équation, résoudre, vérifier et conclure par une phrase.", "3x − 7 = 11 → 3x = 18 → x = 6 ; vérification : 3 × 6 − 7 = 11."],
  [10, "Méthode", "Comment lit-on une image et un antécédent sur un graphique ?", "Image de a : on part de a sur l'axe des abscisses et on lit l'ordonnée. Antécédent(s) de b : on part de b sur l'axe des ordonnées et on lit la ou les abscisses.", "f(2) se lit en partant de 2 en abscisse."],
  [10, "Piège", "Que se passe-t-il quand on divise une inéquation par un nombre négatif ?", "On change le sens de l'inégalité. Autre piège : dire « l'antécédent » alors qu'il peut y en avoir plusieurs.", "−2x < 6 ⇔ x > −3."],
  // RAN 11
  [11, "Méthode", "Comment exprime-t-on une part en pourcentage ?", "On divise la part par le total, puis on multiplie par 100.", "18 élèves sur 24 : 18 ÷ 24 = 0,75 = 75 %."],
  [11, "Piège", "Après une baisse de 20 %, une hausse de 20 % ramène-t-elle au prix de départ ?", "Non : × 0,8 × 1,2 = × 0,96 (−4 %). Pour revenir au départ, il faut + 25 % (1 ÷ 0,8 = 1,25). On n'additionne pas des pourcentages successifs.", "100 € → 80 € → 96 €."],
  // RAN 12
  [12, "Méthode", "Comment exécute-t-on un programme de calcul à la main ?", "On applique chaque étape dans l'ordre, d'abord avec un nombre, puis avec x pour généraliser.", "×3, +5, ×2, −10 avec 4 : 12 → 17 → 34 → 24 ; avec x : 2(3x + 5) − 10 = 6x."],
  [12, "Propriété", "De combien le lutin doit-il tourner pour tracer un polygone régulier à n côtés ?", "De 360/n degrés (l'angle extérieur) : répéter n fois [avancer de L ; tourner de 360/n].", "Triangle équilatéral : 120° (pas 60°) ; carré : 90° ; hexagone : 60°."],
  [12, "Piège", "Quels sont les pièges classiques en tableur et en Scratch ?", "Oublier les $ pour une cellule qui doit rester fixe lors de la recopie ; tourner de l'angle intérieur au lieu de l'angle extérieur ; confondre « répéter n fois » et « répéter jusqu'à ».", "=B2*$C$1 recopiée vers le bas garde C1."],
];

const COMPLEMENTS_FRANCAIS = [
  // Classes de mots
  ["Classes de mots", "Méthode", "Comment identifier la classe d'un mot par des manipulations ?", "Substitution (remplacer par un mot de classe connue), variation (le mettre au pluriel ou au féminin), suppression, déplacement.", "« un » ↔ « le » ↔ « ce » → déterminant."],
  ["Classes de mots", "Classes de mots", "Qu'est-ce qu'une interjection ?", "Mot invariable qui exprime une émotion ou un appel et forme à lui seul une phrase.", "« Aïe ! », « Chut ! », « Hélas ! »"],
  ["Classes de mots", "Piège", "« le, la, les » sont-ils toujours des déterminants ?", "Non : devant un nom, ce sont des déterminants ; devant un verbe, des pronoms. De même, « que » peut être pronom relatif ou conjonction. Et ne pas confondre classe et fonction.", "« Je les vois » (pronom) / « les enfants » (déterminant)."],
  // Fonctions
  ["Fonctions", "Fonctions", "Quelle différence entre COD et COI ? Comment les pronominaliser ?", "COD : sans préposition (le, la, les, en). COI : introduit par une préposition (lui, leur, y, en).", "« Elle lit un roman » → elle le lit ; « Il parle à sa sœur » → il lui parle."],
  ["Fonctions", "Fonctions", "Qu'est-ce que le prédicat ?", "Ce qu'on dit du sujet : le verbe et ses compléments (phrase de base = sujet + prédicat + éventuel complément de phrase).", "« Le chat | dort sur le canapé »."],
  ["Fonctions", "Fonctions", "Qu'est-ce qu'une épithète détachée (apposée) ?", "Adjectif ou groupe séparé du nom par une virgule, qui le caractérise.", "« Fatigué, le coureur s'arrête. »"],
  ["Fonctions", "Piège", "« Il est médecin » : « médecin » est-il COD ?", "Non : c'est un attribut du sujet (verbe attributif être). Autre piège : tout groupe de lieu ou de temps n'est pas complément de phrase (« Je vais à Paris » : complément du verbe, non supprimable).", "Verbes attributifs : être, sembler, devenir, paraître, rester, demeurer."],
  // Phrase
  ["Phrase", "Phrase", "Qu'est-ce qu'une subordonnée complétive ? Comment la reconnaître ?", "Introduite par « que » (ou « si » pour l'interrogative indirecte), elle complète le verbe (souvent COD). Test : on la remplace par « cela ».", "« Je pense qu'il viendra » → je pense cela."],
  ["Phrase", "Phrase", "Qu'est-ce qu'une subordonnée circonstancielle ? Quelles nuances peut-elle exprimer ?", "Introduite par une conjonction de subordination (quand, parce que, si, bien que, pour que…), elle est complément de phrase : temps, cause, condition, but, concession…", "« Bien qu'il pleuve, il sort » → concession."],
  ["Phrase", "Phrase", "Qu'est-ce qu'une phrase non verbale ?", "Phrase sans verbe conjugué.", "« Quelle belle journée ! » ; « Sortie de secours »."],
  ["Phrase", "Piège", "Comment compter les propositions d'une phrase ?", "On compte les verbes conjugués, pas les infinitifs ni les participes. Et « que » relatif a un antécédent, « que » conjonction non.", "« Je veux partir » : 1 seule proposition."],
  // Verbe
  ["Verbe", "Verbe", "Quelles sont les terminaisons de l'imparfait et du futur ?", "Imparfait (tous les verbes) : -ais, -ais, -ait, -ions, -iez, -aient. Futur : -rai, -ras, -ra, -rons, -rez, -ront.", "je chantais / je chanterai."],
  ["Verbe", "Verbe", "Comment forme-t-on la voix passive ?", "Auxiliaire être (au temps de la phrase active) + participe passé ; le COD devient sujet, l'ancien sujet devient complément d'agent (par…).", "« Le chat mange la souris » → « La souris est mangée par le chat »."],
  ["Verbe", "Verbe", "Quelles sont les valeurs du conditionnel ?", "Hypothèse, futur dans le passé, politesse, information non vérifiée.", "« S'il pleuvait, je resterais » ; « Il disait qu'il viendrait » ; « Je voudrais… »"],
  ["Verbe", "Verbe", "Quand emploie-t-on le subjonctif ?", "Pour une action envisagée ou souhaitée, après certains verbes (il faut que, vouloir que) et conjonctions (bien que, pour que).", "« Il faut que tu viennes » ; « bien qu'il pleuve »."],
  ["Verbe", "Verbe", "Quelle différence entre système du récit et système du discours ?", "Récit (coupé de la situation d'énonciation) : passé simple, imparfait, plus-que-parfait. Discours (je, ici, maintenant) : présent, passé composé, futur.", "« Il partit le lendemain » / « Je pars demain »."],
  ["Verbe", "Piège", "« Si j'aurais su » : correct ?", "Non : après « si » d'hypothèse, jamais de conditionnel (« Si j'avais su »). Autres pièges : « il a été mangé » est un passé composé passif ; je ferai (futur) ≠ je ferais (conditionnel).", "Test : remplacer par « nous » (nous ferons / nous ferions)."],
  // Accords
  ["Accords", "Accords", "Comment s'accorde un adjectif qui qualifie plusieurs noms de genres différents ?", "Au masculin pluriel.", "« une veste et un pantalon noirs »."],
  ["Accords", "Accords", "Comment s'accordent les adjectifs de couleur ?", "Un adjectif simple s'accorde ; un nom employé comme adjectif (marron, orange) et un adjectif composé (bleu clair) restent invariables. Exceptions : rose, mauve, fauve s'accordent.", "des robes vertes ; des yeux marron ; des chemises bleu clair."],
  ["Accords", "Accords", "Avec quoi s'accorde le verbe quand le sujet est « qui » ? quand il y a plusieurs sujets ?", "« qui » : avec l'antécédent. Plusieurs sujets : pluriel.", "« C'est moi qui suis venu » ; « Toi et moi partirons »."],
  ["Accords", "Piège", "« Le bruit des voitures m'empêchent » : correct ?", "Non : le verbe s'accorde avec le vrai sujet (« le bruit »), pas avec le mot le plus proche → m'empêche. Autre piège : accorder le participe passé avec avoir au sujet.", "« Elles ont mangé » (pas mangées)."],
  // Lexique
  ["Lexique", "Lexique", "Quelle différence entre homonymes et mot polysémique ?", "Homonymes : deux mots différents de même forme (un livre / une livre). Polysémique : un seul mot qui a plusieurs sens (le pied de la table / le pied de Paul).", "vert / verre / ver : homophones."],
  ["Lexique", "Lexique", "Quels sont les registres de langue ?", "Familier, courant, soutenu.", "une bagnole / une voiture / une automobile."],
  ["Lexique", "Lexique", "Définis la comparaison, la métaphore, la personnification, l'hyperbole et l'anaphore.", "Comparaison : rapprochement avec un outil (comme) ; métaphore : sans outil ; personnification : prêter des traits humains à une chose ; hyperbole : exagération ; anaphore : répétition en début de vers ou de phrase.", "« fort comme un lion » / « Cet homme est un lion » / « Le vent hurle » / « Je meurs de faim »."],
  ["Lexique", "Lexique", "Qu'est-ce qu'un emprunt ?", "Mot venu d'une autre langue.", "week-end (anglais), pizza (italien), algèbre (arabe)."],
  ["Lexique", "Piège", "Champ lexical et famille de mots, est-ce pareil ?", "Non : le champ lexical regroupe des mots liés à un même thème (mer : vague, sable, bateau) ; la famille de mots partage un même radical (terre, terrain, enterrer).", "« vague, sable, bateau » (champ lexical de la mer) ≠ « terre, terrain, enterrer » (famille de terre)."],
  // Orthographe
  ["Orthographe", "Orthographe", "Comment distinguer « on » et « ont », « son » et « sont » ?", "ont = avaient ; on = il. sont = étaient ; son = le sien.", "« Ils ont faim » ; « On mange » ; « Ils sont là » ; « son livre »."],
  ["Orthographe", "Orthographe", "Comment distinguer « ou » et « où » ?", "ou = ou bien ; où indique le lieu ou le temps.", "« Thé ou café ? » ; « Où vas-tu ? »"],
  ["Orthographe", "Orthographe", "Comment choisir entre -é et -er à la fin d'un verbe ?", "On remplace par un verbe du 3e groupe comme « vendre » : vendu → -é ; vendre → -er.", "« Il a mangé » (il a vendu) ; « Il va manger » (il va vendre)."],
  ["Orthographe", "Piège", "« leur » prend-il un -s devant un verbe ?", "Jamais : devant un verbe, « leur » est un pronom invariable (je leur parle). Devant un nom, c'est un déterminant qui s'accorde (leurs livres).", "« Je leur donne leurs cahiers. »"],
];

const COMPLEMENTS_HGEMC = [
  // Démarche
  ["Histoire — démarche", "Histoire — démarche", "Qu'attend le jury à l'épreuve d'application en histoire-géographie ?", "Maîtriser les savoirs en jeu, concevoir ou analyser une séance ou une séquence à partir d'un dossier, et justifier ses choix.", "« Proposez une séance de CM1 sur le temps des rois à partir des documents 2 et 3. »"],
  ["Histoire — démarche", "Histoire — démarche", "Quelles sont les étapes de la démarche historique ?", "Partir d'une question (problématique), chercher des réponses dans des sources, les critiquer et les confronter, construire un récit argumenté.", "« Pourquoi les châteaux forts sont-ils construits sur des hauteurs ? »"],
  ["Histoire — démarche", "Histoire — démarche", "Quelle différence entre histoire et mémoire ?", "Histoire : connaissance du passé construite selon une méthode (sources, critique). Mémoire : souvenir qu'un groupe garde du passé, affectif et sélectif.", "Les commémorations du 11 novembre relèvent de la mémoire."],
  ["Histoire — démarche", "Histoire — démarche", "Comment construit-on le temps au cycle 2 ?", "D'abord le temps court (journée, semaine, calendrier), puis le temps long (générations, frise de la classe).", "Placer les grands-parents et les parents sur une frise."],
  ["Histoire — démarche", "Histoire — démarche", "Comment construire une séquence en histoire-géographie ?", "Une problématique, 3 à 5 séances, chacune avec un objectif, des documents, une activité des élèves, une mise en commun et une trace écrite.", "Séquence « Louis XIV et Versailles » à partir du portrait de Rigaud."],
  ["Histoire — démarche", "Histoire — démarche", "Quels sont les thèmes d'histoire du CM1, du CM2 et de la 6e ?", "CM1 : Et avant la France ? ; le temps des rois ; la Révolution et l'Empire. CM2 : le temps de la République ; l'âge industriel ; des guerres mondiales à l'Union européenne. 6e : la longue histoire de l'humanité, récits fondateurs, l'Empire romain.", "Louis IX, François Ier, Henri IV, Louis XIV : CM1."],
  ["Histoire — démarche", "Piège", "Quels sont les pièges classiques dans une séance d'histoire-géographie ?", "Une séance où l'enseignant raconte tout (les élèves doivent travailler sur des documents) ; oublier la trace écrite et le lien avec la problématique.", "Toujours : question → documents → mise en commun → trace écrite."],
  // Repères
  ["Histoire — repères", "Histoire — repères", "Quelles dates bornent l'Antiquité, le Moyen Âge et les Temps modernes ?", "Antiquité : vers −3000 (écriture) à 476 (chute de Rome) ; Moyen Âge : 476 à 1492 ; Temps modernes : 1492 à 1789 ; époque contemporaine : depuis 1789.", "1492 : Christophe Colomb atteint l'Amérique."],
  // Géographie
  ["Géographie", "Géographie", "Qu'est-ce qu'une carte ? Quels éléments doit-elle comporter ?", "Représentation réduite, simplifiée et codée d'un espace vu de dessus, avec un titre, une légende, une échelle et une orientation.", "Échelle 1/25 000 : 1 cm sur la carte = 250 m en réalité."],
  ["Géographie", "Géographie", "Comment lit-on un paysage ?", "On le décrit par plans (premier plan, second plan, arrière-plan), on repère éléments naturels et aménagements humains, puis on explique.", "Au premier plan des champs, au second plan un village, à l'arrière-plan des montagnes."],
  ["Géographie", "Géographie", "Quelle est la notion clé de la géographie au cycle 3 ?", "« Habiter » : se loger, travailler, se déplacer, consommer, avoir des loisirs, du lieu où j'habite jusqu'au monde.", "CM1 : « Découvrir le(s) lieu(x) où j'habite »."],
  ["Géographie", "Géographie", "Comment apprend-on à se repérer dans l'espace au cycle 2 ?", "Du proche au lointain : la classe et l'école (plan), le quartier (photographie aérienne), puis le globe et le planisphère.", "CP : plan de la classe."],
  ["Géographie", "Piège", "Une carte au 1/10 000, est-ce une grande ou une petite échelle ?", "Grande échelle : espace petit et détaillé (1/10 000). Petite échelle : espace vaste, peu détaillé (1/1 000 000). Autre piège : un croquis sans légende organisée.", "Le plan d'un quartier est à grande échelle."],
  // EMC
  ["EMC", "EMC", "Quelles sont les finalités et les quatre dimensions de l'EMC ?", "Respecter autrui, acquérir et partager les valeurs de la République, construire une culture civique : sensibilité, règle et droit, jugement, engagement.", "Un conseil d'élèves qui décide d'une règle de la cour."],
  ["EMC", "EMC", "Qui vote les lois, qui les fait appliquer, qui juge ?", "Pouvoir législatif : le Parlement (Assemblée nationale et Sénat) vote les lois. Exécutif : le Président, le Premier ministre et le gouvernement les font appliquer. Judiciaire : les juges.", "Les députés siègent à l'Assemblée nationale."],
  ["EMC", "EMC", "Qui élit le maire et quelles sont les compétences de la commune ?", "Le conseil municipal, élu par les citoyens, élit le maire. La commune gère les compétences de proximité : écoles maternelles et élémentaires, état civil.", "Inscrire son enfant à l'école se fait en mairie."],
  ["EMC", "Piège", "La laïcité interdit-elle les religions ?", "Non : elle garantit la liberté de croire ou de ne pas croire et la neutralité de l'État. Autre piège : réduire l'EMC à un cours sur les institutions (elle se vit aussi par des débats et des conseils).", "Loi de 1905 : séparation des Églises et de l'État."],
];

module.exports = { COMPLEMENTS_MATHS, COMPLEMENTS_FRANCAIS, COMPLEMENTS_HGEMC };
