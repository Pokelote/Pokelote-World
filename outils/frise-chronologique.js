// Frise chronologique d'histoire (programme du cycle 3 / CRPE), demande de Clément du 11/12/2026.
// Produit crpe/histoire-geo/frise-chronologique.pdf (A3 paysage) :
//   page 1 : la frise complète (5 grandes périodes en couleur, repères placés et datés) ;
//   page 2 : la même frise « à compléter » (repères numérotés, dates et noms à retrouver) + la liste.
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
  .leg { display: flex; gap: 16px; font-size: 12px; margin: 4px 0; } .leg span::before { content: ""; display: inline-block; width: 12px; height: 12px; margin-right: 5px; vertical-align: -1px; background: var(--c); }`;
const tri = REPERES.slice().sort((a, b) => a[0] - b[0]);
const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${css}</style></head><body>
  <div class="page"><h1>Frise chronologique — les grands repères (cycle 3 · CRPE)</h1>
    <p>Chaque période a sa propre échelle (la Préhistoire est compressée). Les bornes entre périodes sont les dates à connaître absolument.</p>
    <div class="leg">${PERIODES.map((p) => `<span style="--c:${p.couleur}">${p.nom}${p.fin ? " → " + p.fin : ""}</span>`).join("")}</div>
    ${frise(false)}
    <div class="liste">${tri.map((r) => `<div><b>${ecrire(r[0])}</b> · ${r[1]} — <span style="color:#666">${r[2]}</span></div>`).join("")}</div>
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
