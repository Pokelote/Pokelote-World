// Frise chronologique d'histoire (programme du cycle 3 / CRPE), demande de Clément du 11/12/2026.
// Produit crpe/histoire-geo/frise-chronologique.pdf (A3 paysage) :
//   page 1 : la frise complète (5 grandes périodes en couleur, repères placés et datés) ;
//   page(s) 2 : « ce que représente chaque repère » (demande du 16/12/2026) : pour chaque date, ce qui se
//   passe, pourquoi c'est important, et le thème du programme où on le retrouve ;
//   dernière page : la même frise « à compléter » (repères numérotés, dates et noms à retrouver) + la liste.
// Échelle : chaque période a sa propre largeur (la Préhistoire, très longue, serait sinon écrasée), et à
// l'intérieur d'une période les repères sont placés proportionnellement à leur date.
// Usage : node outils/frise-chronologique.js   (Playwright doit être disponible)
const fs = require("fs");
const path = require("path");

const PERIODES = [
  { nom: "Préhistoire", de: -3000000, a: -3000, couleur: "#8d6e63", largeur: 11, fin: "−3000 : invention de l'écriture" },
  { nom: "Antiquité", de: -3000, a: 476, couleur: "#e0a526", largeur: 18, fin: "476 : chute de Rome" },
  { nom: "Moyen Âge", de: 476, a: 1492, couleur: "#3f8f5a", largeur: 23, fin: "1492 : Colomb en Amérique" },
  { nom: "Temps modernes", de: 1492, a: 1789, couleur: "#3b6fd1", largeur: 18, fin: "1789 : Révolution" },
  { nom: "Époque contemporaine", de: 1789, a: 2030, couleur: "#c2416b", largeur: 30, fin: "" },
];
// [date, libellé court, détail]. Dates négatives = av. J.-C. Pour la Préhistoire, les dates sont approchées.
const REPERES = [
  [-500000, "Maîtrise du feu", "Homo erectus, vers −500 000"],
  [-35000, "Art pariétal", "Grottes Chauvet (−36 000), Lascaux (−18 000)"],
  [-6000, "Néolithique en Gaule", "Agriculture, élevage, sédentarisation"],
  [-3000, "Invention de l'écriture", "Mésopotamie, Égypte"],
  [-600, "Fondation de Marseille", "Massalia, par des Grecs de Phocée"],
  [-52, "Alésia", "Victoire de César sur Vercingétorix"],
  [212, "Citoyenneté romaine", "Édit de Caracalla : tous les hommes libres de l'Empire"],
  [476, "Chute de Rome", "Fin de l'Empire romain d'Occident"],
  [496, "Baptême de Clovis", "Vers 496-498, roi des Francs"],
  [800, "Charlemagne empereur", "Couronné à Rome par le pape"],
  [987, "Hugues Capet roi", "Début des Capétiens"],
  [1096, "1re croisade", "Appel d'Urbain II (1095)"],
  [1214, "Bouvines", "Victoire de Philippe Auguste"],
  [1337, "Guerre de Cent Ans", "1337-1453 · Jeanne d'Arc meurt en 1431"],
  [1492, "Colomb en Amérique", "Grandes découvertes"],
  [1515, "Marignan", "François Ier · Renaissance"],
  [1539, "Villers-Cotterêts", "Le français dans les actes officiels"],
  [1598, "Édit de Nantes", "Henri IV · fin des guerres de Religion"],
  [1661, "Louis XIV règne seul", "Monarchie absolue · Versailles"],
  [1685, "Révocation de l'édit de Nantes", "Édit de Fontainebleau"],
  [1751, "L'Encyclopédie", "Les Lumières (Diderot, d'Alembert)"],
  [1789, "Révolution française", "14 juillet · DDHC (26 août)"],
  [1792, "Ire République", "21-22 septembre 1792"],
  [1804, "Napoléon empereur", "Code civil (1804)"],
  [1848, "Abolition de l'esclavage", "Suffrage universel masculin"],
  [1870, "IIIe République", "4 septembre 1870"],
  [1882, "Lois Ferry", "École gratuite, laïque, obligatoire (1881-1882)"],
  [1905, "Loi de 1905", "Séparation des Églises et de l'État"],
  [1914, "Première Guerre mondiale", "1914-1918 · armistice le 11 novembre"],
  [1939, "Seconde Guerre mondiale", "1939-1945 · Shoah"],
  [1944, "Vote des femmes", "Ordonnance d'avril 1944, 1er vote en 1945"],
  [1958, "Ve République", "Constitution du 4 octobre 1958"],
  [1957, "Traité de Rome", "Naissance de la CEE"],
  [1989, "Chute du mur de Berlin", "CIDE (ONU) la même année"],
  [2002, "L'euro", "Pièces et billets en circulation"],
];
// Ce que représente chaque repère (clé = date du repère) : [ce qui se passe, pourquoi c'est important, programme].
const DETAILS = {
  [-500000]: ["Des humains (Homo erectus) apprennent à entretenir puis à allumer le feu.", "Le feu permet de cuire les aliments, de se chauffer, de se protéger des animaux et de veiller ensemble : la vie sociale change.", "CM1 · Et avant la France ? · 6e · Débuts de l'humanité"],
  [-35000]: ["Homo sapiens peint et grave des animaux sur les parois des grottes : Chauvet (≈ −36 000), Lascaux (≈ −18 000).", "Premières œuvres d'art connues : elles montrent une pensée symbolique (croyances, rites) chez des chasseurs-cueilleurs nomades.", "CM1 · Et avant la France ? (traces de la Préhistoire)"],
  [-6000]: ["Arrivée en Gaule de l'agriculture et de l'élevage, venus du Proche-Orient par des migrations de paysans.", "Les hommes deviennent sédentaires : villages, poterie, pierre polie, mégalithes (Carnac). C'est la « révolution » néolithique, lente et progressive.", "CM1 · Et avant la France ? · 6e · La « révolution » néolithique"],
  [-3000]: ["Apparition de l'écriture : cunéiforme en Mésopotamie (≈ −3300), hiéroglyphes en Égypte (≈ −3200).", "Fin conventionnelle de la Préhistoire. L'écriture sert d'abord à compter (récoltes, impôts) et accompagne les premiers États (rois, scribes).", "6e · Premiers États, premières écritures"],
  [-600]: ["Des Grecs venus de Phocée fondent Massalia (Marseille).", "Premier contact durable entre Gaulois et monde méditerranéen : commerce du vin, de l'huile, de la céramique ; diffusion de l'écriture grecque.", "CM1 · Celtes, Gaulois, Grecs et Romains"],
  [-52]: ["Vercingétorix, chef arverne qui a réuni des peuples gaulois, est assiégé et vaincu par Jules César à Alésia.", "Fin de la guerre des Gaules (58-51 av. J.-C.) : la Gaule devient romaine. Vercingétorix est devenu au XIXe siècle un héros national (roman national).", "CM1 · Et avant la France ?"],
  [212]: ["L'empereur Caracalla donne la citoyenneté romaine à tous les hommes libres de l'Empire.", "Aboutissement de la romanisation : les Gallo-Romains ont les mêmes droits que les habitants de Rome (droit romain, justice).", "6e · L'Empire romain · CM1 (Gallo-Romains)"],
  [476]: ["Le dernier empereur romain d'Occident, Romulus Augustule, est déposé par un chef germanique (Odoacre).", "Date conventionnelle de la fin de l'Antiquité et du début du Moyen Âge. L'Empire romain d'Orient (Byzance) dure jusqu'en 1453.", "CM1 · grands mouvements de populations · 6e"],
  [496]: ["Clovis, roi des Francs (dynastie mérovingienne), se fait baptiser à Reims par l'évêque Remi (date discutée : 496-508).", "Il obtient le soutien de l'Église et des Gallo-Romains chrétiens, ce qui l'aide à unifier une grande partie de la Gaule ; il fait de Paris sa capitale.", "CM1 · Clovis et Charlemagne"],
  [800]: ["Charlemagne, roi des Francs (Carolingiens), est couronné empereur à Rome par le pape le 25 décembre 800.", "Il restaure un empire en Occident, l'administre avec des comtes et des missi dominici, développe les écoles. Son empire est partagé en 843 (traité de Verdun).", "CM1 · Clovis et Charlemagne"],
  [987]: ["Hugues Capet est élu roi des Francs par les grands seigneurs.", "Début de la dynastie capétienne, qui règne (Valois et Bourbons compris) jusqu'en 1792 ; le roi est alors faible face aux seigneurs.", "CM1 · Le temps des rois"],
  [1096]: ["Départ de la première croisade, après l'appel du pape Urbain II à Clermont (1095) ; prise de Jérusalem en 1099.", "Expéditions militaires et religieuses vers la Terre sainte : contacts, échanges et violences entre chrétiens, musulmans et juifs. Louis IX mènera deux croisades au XIIIe s.", "CM1 · Le temps des rois (Louis IX) · 5e"],
  [1214]: ["Philippe Auguste bat à Bouvines une coalition (empereur germanique, comte de Flandre, soutenus par le roi d'Angleterre).", "Le roi capétien s'impose face aux grands seigneurs : le domaine royal s'agrandit et le pouvoir royal se renforce.", "CM1 · Le temps des rois"],
  [1337]: ["Début de la guerre de Cent Ans entre les rois de France et d'Angleterre (1337-1453). Jeanne d'Arc délivre Orléans (1429) et est brûlée à Rouen (1431).", "La guerre renforce le sentiment d'appartenance au royaume et le pouvoir du roi (armée permanente, impôt régulier).", "CM1 · Le temps des rois · 5e"],
  [1492]: ["Christophe Colomb, au service des rois d'Espagne, atteint l'Amérique (12 octobre) en cherchant la route des Indes.", "Début conventionnel des Temps modernes : Grandes découvertes, empires coloniaux, échanges mondiaux, mais aussi effondrement des populations amérindiennes.", "CM1 · Le temps des rois (contexte) · 5e"],
  [1515]: ["François Ier remporte la bataille de Marignan en Italie.", "Le roi découvre la Renaissance italienne ; il invite Léonard de Vinci, fait construire Chambord et protège les arts et les lettres.", "CM1 · François Ier, protecteur des Arts et des Lettres"],
  [1539]: ["François Ier signe l'ordonnance de Villers-Cotterêts.", "Le français remplace le latin dans les actes officiels et de justice ; elle impose aussi aux curés de tenir des registres de baptêmes (ancêtres de l'état civil).", "CM1 · François Ier"],
  [1598]: ["Henri IV, ancien protestant converti, signe l'édit de Nantes.", "Il met fin aux guerres de Religion (1562-1598) en accordant aux protestants une liberté de culte limitée et des places de sûreté : une tolérance, pas une égalité.", "CM1 · Henri IV et l'édit de Nantes"],
  [1661]: ["À la mort de Mazarin, Louis XIV (roi depuis 1643) décide de gouverner seul.", "Monarchie absolue de droit divin : le roi concentre tous les pouvoirs ; il installe la cour à Versailles en 1682 et contrôle la noblesse par l'étiquette.", "CM1 · Louis XIV, le roi Soleil à Versailles"],
  [1685]: ["Louis XIV révoque l'édit de Nantes par l'édit de Fontainebleau. La même année, il promulgue le Code noir.", "Le protestantisme est interdit : des milliers de protestants s'exilent. Le Code noir réglemente l'esclavage dans les colonies.", "CM1 · Louis XIV"],
  [1751]: ["Diderot et d'Alembert publient le premier volume de l'Encyclopédie.", "Symbole des Lumières : diffuser les savoirs, la raison, la tolérance et critiquer l'absolutisme (Montesquieu, Voltaire, Rousseau). Ces idées inspirent la Révolution.", "CM1 · Révolution (causes) · 4e"],
  [1789]: ["États généraux (5 mai), Assemblée nationale (17 juin), prise de la Bastille (14 juillet), abolition des privilèges (4 août), Déclaration des droits de l'homme et du citoyen (26 août).", "Fin de la société d'ordres et de la monarchie absolue : la souveraineté appartient à la nation ; les hommes naissent libres et égaux en droits. Début de l'époque contemporaine.", "CM1 · Le temps de la Révolution et de l'Empire"],
  [1792]: ["Chute de la monarchie (10 août) puis proclamation de la Ire République (21-22 septembre). Louis XVI est guillotiné le 21 janvier 1793.", "Pour la première fois, la France n'a plus de roi. La République se défend en guerre contre l'Europe ; Terreur en 1793-1794.", "CM1 · De 1789 à l'exécution du roi"],
  [1804]: ["Napoléon Bonaparte, Premier consul depuis 1799, promulgue le Code civil puis est sacré empereur à Notre-Dame (2 décembre).", "Il garde des acquis de la Révolution (égalité devant la loi) mais supprime des libertés et rétablit l'esclavage (1802). Préfets, lycées, Légion d'honneur existent encore.", "CM1 · Napoléon Bonaparte, du général à l'Empereur"],
  [1848]: ["Révolution de février : IIe République, suffrage universel masculin, abolition définitive de l'esclavage (27 avril, Victor Schœlcher).", "Tous les hommes votent ; plus personne ne peut être esclave dans les colonies françaises. Le régime devient un empire en 1852 (Napoléon III).", "CM2 · Le temps de la République"],
  [1870]: ["Après la défaite de Sedan contre la Prusse, la IIIe République est proclamée le 4 septembre.", "La République s'installe durablement (jusqu'en 1940) malgré la Commune de Paris (1871) et la perte de l'Alsace-Moselle.", "CM2 · Le temps de la République"],
  [1882]: ["Lois Ferry : école primaire gratuite (1881), obligatoire de 6 à 13 ans et laïque (1882).", "L'école forme des citoyens républicains dans toute la France ; instituteurs « hussards noirs ». La laïcité de l'école précède celle de l'État.", "CM2 · L'école primaire au temps de Jules Ferry"],
  [1905]: ["Loi de séparation des Églises et de l'État.", "La République garantit la liberté de conscience et le libre exercice des cultes, et ne reconnaît ni ne finance aucun culte : fondement de la laïcité.", "CM2 · Le temps de la République · EMC"],
  [1914]: ["Début de la Première Guerre mondiale (1914-1918) : guerre des tranchées, Verdun (1916), armistice le 11 novembre 1918.", "Guerre totale : environ 10 millions de soldats tués, dont 1,4 million de Français ; monuments aux morts dans toutes les communes.", "CM2 · Deux guerres mondiales"],
  [1939]: ["Début de la Seconde Guerre mondiale (1939-1945) : défaite de 1940, Vichy et collaboration, Résistance, Débarquement (6 juin 1944), capitulation allemande (8 mai 1945).", "Guerre d'anéantissement (≈ 60 millions de morts) et génocide des Juifs (Shoah, ≈ 6 millions de victimes).", "CM2 · Deux guerres mondiales · 3e"],
  [1944]: ["Ordonnance du 21 avril 1944 : les femmes obtiennent le droit de vote et d'éligibilité ; premier vote le 29 avril 1945.", "Le suffrage devient vraiment universel, près d'un siècle après 1848.", "CM2 · Des républicains, des républicaines"],
  [1957]: ["Signature des traités de Rome par 6 pays (France, RFA, Italie, Belgique, Pays-Bas, Luxembourg).", "Naissance de la CEE, ancêtre de l'Union européenne : coopérer pour garantir la paix et la prospérité après les guerres.", "CM2 · La construction européenne"],
  [1958]: ["Adoption de la Constitution de la Ve République (4 octobre), voulue par le général de Gaulle.", "Régime actuel de la France : un président aux pouvoirs forts, élu au suffrage universel direct depuis 1962.", "CM2 (repère) · 3e · EMC"],
  [1989]: ["Chute du mur de Berlin (9 novembre). La même année, l'ONU adopte la Convention internationale des droits de l'enfant (20 novembre).", "Fin de la guerre froide et réunification allemande (1990). La CIDE reconnaît des droits à tous les enfants.", "3e · EMC (droits de l'enfant)"],
  [2002]: ["Les pièces et billets en euros entrent en circulation (monnaie créée en 1999).", "Une monnaie commune pour une partie des pays de l'Union européenne (21 aujourd'hui) : symbole concret de la construction européenne.", "CM2 · La construction européenne"],
};
const ecrire = (a) => (a <= -10000 ? `vers ${Math.round(-a / 1000).toLocaleString("fr-FR")} 000 av. J.-C.` : a < 0 ? `${-a} av. J.-C.` : String(a));

function loadPlaywright() {
  for (const p of ["playwright", "/opt/node22/lib/node_modules/playwright"]) { try { return require(p); } catch {} }
  throw new Error("Playwright introuvable");
}

// Position (en % de la largeur) d'une date : période trouvée, puis interpolation dans sa largeur.
// La Préhistoire est en échelle logarithmique (de −3 000 000 à −3 000).
function x(date) {
  let gauche = 0;
  for (const p of PERIODES) {
    if (date >= p.de && date <= p.a) {
      const t = p.nom === "Préhistoire" ? (Math.log10(-p.de) - Math.log10(-date)) / (Math.log10(-p.de) - Math.log10(-p.a)) : (date - p.de) / (p.a - p.de);
      return gauche + t * p.largeur;
    }
    gauche += p.largeur;
  }
  return 100;
}

function frise(aCompleter) {
  const W = 1500, H = 680, Y = 340, marge = 40, larg = W - 2 * marge;
  const X = (d) => marge + (x(d) / 100) * larg;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" font-family="DejaVu Sans, Arial, sans-serif">`;
  // bandes des périodes
  let g = 0;
  PERIODES.forEach((p) => {
    const x0 = marge + (g / 100) * larg, w = (p.largeur / 100) * larg;
    svg += `<rect x="${x0}" y="${Y - 22}" width="${w}" height="44" fill="${p.couleur}"/>`;
    svg += `<text x="${x0 + w / 2}" y="${Y + 6}" fill="#fff" font-size="17" font-weight="700" text-anchor="middle">${p.nom}</text>`;
    svg += `<rect x="${x0}" y="40" width="${w}" height="${H - 80}" fill="${p.couleur}" opacity="0.06"/>`;
    g += p.largeur;
  });
  // bornes entre périodes
  [-3000, 476, 1492, 1789].forEach((d) => {
    svg += `<line x1="${X(d)}" y1="${Y - 30}" x2="${X(d)}" y2="${Y + 30}" stroke="#222" stroke-width="2"/>`;
    svg += `<text x="${X(d)}" y="${Y + 46}" font-size="13" font-weight="700" text-anchor="middle" fill="#222">${aCompleter ? "…" : d < 0 ? "−" + -d : d}</text>`;
  });
  // flèche du temps
  svg += `<polygon points="${W - marge},${Y - 22} ${W - marge + 22},${Y} ${W - marge},${Y + 22}" fill="${PERIODES[4].couleur}"/>`;
  // repères, alternés haut / bas sur 4 hauteurs pour éviter les chevauchements
  const tri = REPERES.slice().sort((a, b) => a[0] - b[0]);
  const niveaux = [60, 120, 180, 240];
  tri.forEach((r, i) => {
    const cx = X(r[0]), haut = i % 2 === 0, niv = niveaux[Math.floor(i / 2) % 4];
    const ty = haut ? Y - 22 - niv : Y + 22 + niv;
    const coul = PERIODES.find((p) => r[0] >= p.de && r[0] <= p.a).couleur;
    svg += `<line x1="${cx}" y1="${haut ? Y - 22 : Y + 22}" x2="${cx}" y2="${haut ? ty + 12 : ty - 26}" stroke="${coul}" stroke-width="1.5"/>`;
    svg += `<circle cx="${cx}" cy="${haut ? Y - 22 : Y + 22}" r="4" fill="#222"/>`;
    if (aCompleter) {
      svg += `<circle cx="${cx}" cy="${haut ? ty : ty - 12}" r="12" fill="#fff" stroke="${coul}" stroke-width="2"/><text x="${cx}" y="${(haut ? ty : ty - 12) + 5}" font-size="13" font-weight="700" text-anchor="middle">${i + 1}</text>`;
    } else {
      svg += `<text x="${cx}" y="${haut ? ty - 4 : ty - 10}" font-size="12.5" font-weight="700" text-anchor="middle" fill="${coul}">${ecrire(r[0])}</text>`;
      svg += `<text x="${cx}" y="${haut ? ty + 11 : ty + 5}" font-size="12" text-anchor="middle" fill="#222">${r[1]}</text>`;
    }
  });
  return svg + "</svg>";
}

const css = `@page { size: A3 landscape; margin: 10mm; }
  body { font-family: "DejaVu Sans", Arial, sans-serif; color: #222; margin: 0; }
  h1 { font-size: 22px; margin: 0 0 2px; } p { margin: 0 0 6px; font-size: 13px; color: #555; }
  .page { page-break-after: always; } .page:last-child { page-break-after: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; margin-top: 6px; columns: 2; }
  td { border-bottom: 1px solid #ddd; padding: 3px 6px; vertical-align: top; }
  .liste { columns: 4; column-gap: 18px; font-size: 10.5px; margin-top: 4px; }
  .liste div { break-inside: avoid; padding: 2px 0; border-bottom: 1px dotted #bbb; }
  .details { columns: 3; column-gap: 16px; font-size: 11px; line-height: 1.35; margin-top: 6px; }
  .det { break-inside: avoid; border-left: 4px solid var(--c); background: #fafafa; padding: 5px 8px; margin: 0 0 7px; }
  .det h3 { margin: 0 0 2px; font-size: 12.5px; } .det h3 b { color: var(--c); }
  .det .p { margin: 2px 0 0; color: #333; } .det .prog { margin: 3px 0 0; font-size: 10px; color: #777; font-style: italic; }
  .periode { column-span: all; font-size: 14px; margin: 6px 0 4px; padding: 2px 8px; color: #fff; background: var(--c); border-radius: 3px; }
  .leg { display: flex; gap: 16px; font-size: 12px; margin: 4px 0; } .leg span::before { content: ""; display: inline-block; width: 12px; height: 12px; margin-right: 5px; vertical-align: -1px; background: var(--c); }`;
const tri = REPERES.slice().sort((a, b) => a[0] - b[0]);
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="page"><h1>Frise chronologique — les grands repères (cycle 3 · CRPE)</h1>
    <p>Chaque période a sa propre échelle (la Préhistoire est compressée). Les bornes entre périodes sont les dates à connaître absolument.</p>
    <div class="leg">${PERIODES.map((p) => `<span style="--c:${p.couleur}">${p.nom}${p.fin ? " → " + p.fin : ""}</span>`).join("")}</div>
    ${frise(false)}
    <div class="liste">${tri.map((r) => `<div><b>${ecrire(r[0])}</b> · ${r[1]} — <span style="color:#666">${r[2]}</span></div>`).join("")}</div>
  </div>
  <div class="page"><h1>Ce que représente chaque repère</h1>
    <p>Pour chaque date de la frise : ce qui se passe, pourquoi c'est important, et le thème du programme où on la retrouve.</p>
    <div class="details">${PERIODES.map((pe) => { const l = tri.filter((r) => r[0] >= pe.de && r[0] <= pe.a && !(pe.nom === "Antiquité" && r[0] === -3000) && !(pe.nom === "Moyen Âge" && r[0] === 476) && !(pe.nom === "Temps modernes" && r[0] === 1492) && !(pe.nom === "Époque contemporaine" && r[0] === 1789)); return l.length ? `<div class="periode" style="--c:${pe.couleur}">${pe.nom}</div>` + l.map((r) => { const d = DETAILS[r[0]]; return `<div class="det" style="--c:${pe.couleur}"><h3><b>${ecrire(r[0])}</b> · ${r[1]}</h3>${d ? `<div class="p">📍 ${d[0]}</div><div class="p">💡 ${d[1]}</div><div class="prog">Programme : ${d[2]}</div>` : `<div class="p">${r[2]}</div>`}</div>`; }).join("") : ""; }).join("")}</div>
  </div>
  <div class="page"><h1>Frise à compléter</h1>
    <p>Retrouve la date et le nom de chaque repère numéroté, puis les dates des bornes (…). Correction : page 1.</p>
    ${frise(true)}
    <div class="liste">${tri.map((r, i) => `<div><b>${i + 1}.</b> ………………………… · ………………………………………………</div>`).join("")}</div>
  </div></body></html>`;

(async () => {
  const sortie = path.join(__dirname, "..", "crpe", "histoire-geo", "frise-chronologique.pdf");
  const { chromium } = loadPlaywright();
  const exe = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;
  const b = await chromium.launch(exe ? { executablePath: exe } : {});
  const p = await b.newPage();
  await p.setContent(html, { waitUntil: "load" });
  await p.pdf({ path: sortie, format: "A3", landscape: true, printBackground: true, margin: { top: "10mm", bottom: "10mm", left: "10mm", right: "10mm" } });
  await b.close();
  fs.writeFileSync(sortie.replace(/\.pdf$/, ".html"), html);
  console.log("Écrit :", path.relative(process.cwd(), sortie));
})();
