// Fiches à recopier à la main (demande de Clément du 14/12/2026) : toutes les notions des fiches de
// maths (12 RAN), de français (8 fiches) et d'histoire-géo-EMC (14 fiches), chacune au format
//   🔵 À retenir → 🟢 Exemple → 🔴 Piège → 👧 Pour un élève,
// avec, à la fin de chaque fiche, les pièges classiques et un auto-test (réponses en bas de page).
// Contenu : fiches existantes (outils/*-contenu.js) + compléments outils/fiches-a-recopier-ajouts.js.
// Sortie : crpe/fiches-a-recopier/{maths,francais,hg-emc}.pdf
// Usage : node outils/pdf-fiches-a-recopier.js
const fs = require("fs");
const path = require("path");
const { RAN, DEFINITIONS } = require("./ran-maths-contenu");
const { FICHES_FRANCAIS } = require("./fiches-francais-contenu");
const { FICHES_HGEMC } = require("./fiches-hgemc-contenu");
const { QUESTIONS_MATHS, FRANCAIS, HGEMC } = require("./boites-contenu");
const { AJOUTS: AJOUTS_BASE } = require("./fiches-a-recopier-ajouts");
const { ELEVE_HG_THEMES, CARTES_HG_THEMES } = require("./fiches-hg-themes-contenu");
const AJOUTS = { ...AJOUTS_BASE };
for (const [k, eleve] of Object.entries(ELEVE_HG_THEMES)) AJOUTS[k] = { ...(AJOUTS[k] || {}), eleve };
const { CSS, insecables } = require("./fiches-style");

function loadPlaywright() {
  for (const p of ["playwright", "/opt/node22/lib/node_modules/playwright"]) {
    try {
      return require(p);
    } catch {}
  }
  throw new Error("Playwright introuvable");
}

const root = path.join(__dirname, "..");
const OUT = path.join(root, "crpe", "fiches-a-recopier");

// Extrait les blocs <div class="k">…</div> (ils ne contiennent jamais d'autre <div>).
function extraire(html, k) {
  const re = new RegExp(`<div class="${k}">([\\s\\S]*?)</div>`, "g");
  const blocs = [];
  const reste = html.replace(re, (_, c) => {
    blocs.push(c.trim());
    return "";
  });
  return { blocs, reste: reste.trim() };
}

const vide = (h) => !h || !h.replace(/<[^>]+>/g, "").trim();
const ligne = (cls, lab, contenu) => (vide(contenu) ? "" : `<tr class="${cls}"><th>${lab}</th><td>${contenu}</td></tr>`);

function carte(cle, s) {
  const aj = AJOUTS[cle] || {};
  const e = extraire(s.html, "ex");
  const p = extraire(e.reste, "piege");
  const ex = e.blocs.length ? e.blocs.map((b) => `<p>${b}</p>`).join("") : aj.ex ? `<p>${aj.ex}</p>` : "";
  return `<section class="carte">
    <h3><span class="case">☐</span>${s.h}</h3>
    <table class="q">
      ${ligne("r", "🔵 À retenir", p.reste)}
      ${ligne("e", "🟢 Exemple", ex)}
      ${ligne("p", "🔴 Piège", p.blocs.map((b) => `<p>${b}</p>`).join(""))}
      ${ligne("l", "👧 Pour un élève", aj.eleve ? `<p>${aj.eleve}</p>` : "")}
    </table></section>`;
}

function vocabulaire(n) {
  const d = DEFINITIONS.find((x) => x.n === n);
  if (!d) return "";
  return `<section class="carte"><h3><span class="case">☐</span>Vocabulaire de la RAN (définition + exemple)</h3>
    <table class="voc"><tr><th>Notion</th><th>🔵 Définition</th><th>🟢 Exemple</th></tr>
    ${d.items.map(([t, def, ex]) => `<tr><td><b>${t}</b></td><td>${def}</td><td>${ex}</td></tr>`).join("")}</table></section>`;
}

// Trois questions réparties dans le paquet (début, milieu, fin).
const trois = (l) => (l.length <= 3 ? l : [l[0], l[Math.floor(l.length / 2)], l[l.length - 1]]);
function autotest(qs) {
  if (!qs.length) return "";
  return `<section class="carte test"><h3><span class="case">☐</span>✅ Auto-test (cache la fiche, réponds de tête)</h3>
    <ol>${qs.map((q) => `<li>${q.q}</li>`).join("")}</ol>
    <div class="rep"><b>Réponses :</b> ${qs.map((q, i) => `${i + 1}. ${q.r}`).join(" · ")}</div></section>`;
}

function questions(cle, f) {
  if (cle === "m") {
    const d = DEFINITIONS.find((x) => x.n === f.n);
    return d ? trois(d.items.filter(([t]) => QUESTIONS_MATHS[t])).map(([t, def]) => ({ q: QUESTIONS_MATHS[t], r: def })) : [];
  }
  // Fiches des thèmes d'histoire (HG-EMC 6 à 14) : auto-test tiré des cartes du thème.
  if (cle === "h" && f.groupe) return trois(CARTES_HG_THEMES.filter(([g]) => g === f.groupe)).map(([, , q, r]) => ({ q, r }));
  const groupes = cle === "f"
    ? { 1: ["Classes de mots"], 2: ["Fonctions"], 3: ["Phrase"], 4: ["Verbe"], 5: ["Verbe"], 6: ["Accords"], 7: ["Lexique"], 8: ["Orthographe"] }
    : { 1: ["Histoire — démarche"], 2: ["Histoire — repères"], 3: ["Géographie"], 4: ["EMC"], 5: ["Histoire — démarche", "Histoire — repères"] };
  let l = (cle === "f" ? FRANCAIS : HGEMC).filter(([g]) => (groupes[f.n] || []).includes(g));
  if (cle === "f" && (f.n === 4 || f.n === 5)) {
    const moitie = Math.ceil(l.length / 2);
    l = f.n === 4 ? l.slice(0, moitie) : l.slice(moitie);
  }
  return trois(l).map(([, q, r]) => ({ q, r }));
}

function fiche(m, f) {
  const sections = f.sections.map((s, i) => ({ s, i }));
  const normales = sections.filter(({ s }) => !/^Pièges classiques/.test(s.h));
  const pieges = sections.filter(({ s }) => /^Pièges classiques/.test(s.h));
  return `<article class="fiche">
    <header>
      <h1>${m.court} ${f.n} — ${f.titre}</h1>
      <div class="sous">Recopiée le : ……………… &nbsp; ☐ Exemples faits &nbsp; ☐ Auto-test réussi &nbsp; ☐ À revoir</div>
    </header>
    ${m.cle === "m" ? vocabulaire(f.n) : ""}
    ${normales.map(({ s, i }) => carte(`${m.cle}${f.n}-${i}`, s)).join("")}
    ${pieges.map(({ s }) => `<section class="carte pieges"><h3><span class="case">☐</span>🔴 Les pièges classiques de la fiche</h3>${s.html}</section>`).join("")}
    ${autotest(questions(m.cle, f))}
  </article>`;
}

function couverture(m) {
  return `<article class="fiche couv">
    <h1>Fiches à recopier — ${m.nom}</h1>
    <p class="sous">CRPE 2027 · ${m.fiches.length} fiches · toutes les notions, au même format</p>
    <h2>Comment recopier</h2>
    <ol>
      <li>Une notion = une carte. Recopie-la <b>dans l'ordre</b> : à retenir → exemple → piège → pour un élève.</li>
      <li>Écris <b>avec tes mots</b>, sans tout recopier mot pour mot : garde l'essentiel.</li>
      <li>Code couleur sur ta feuille : <span class="pastille r">définitions en bleu</span> <span class="pastille e">exemples en vert</span> <span class="pastille p">pièges en rouge</span>.</li>
      <li>Change l'exemple par le tien quand tu peux : prends-le sur la page Exemples (pokelote.github.io/Pokelote-World/crpe/exemples/).</li>
      <li>Coche ☐ chaque carte recopiée. À la fin de la fiche, fais l'auto-test <b>en cachant tout</b> (réponses en bas).</li>
    </ol>
    <h2>Sommaire</h2>
    <ol>${m.fiches.map((f) => `<li>${m.court} ${f.n} — ${f.titre}</li>`).join("")}</ol>
  </article>`;
}

const STYLE = `${CSS}
  .fiche { break-before: page; }
  .couv { break-before: auto; }
  .couv h1 { font-size: 22pt; margin-top: 40px; }
  .couv ol li { margin: 6px 0; }
  .carte { border: 1px solid #c9d6e3; border-radius: 5px; margin: 0 0 9px; break-inside: avoid; overflow: hidden; }
  .carte h3 { background: #e8eef5; margin: 0; padding: 4px 8px; font-size: 11pt; }
  .case { font-weight: normal; margin-right: 6px; color: #1f4e79; }
  .carte > :not(h3) { margin-left: 8px; margin-right: 8px; }
  table.q { width: 100%; margin: 0; border: 0; font-size: 10pt; }
  table.q th { width: 92px; border: 0; border-top: 1px solid #e3e3e3; background: none; font-size: 9pt; padding: 5px 6px; white-space: nowrap; }
  table.q td { border: 0; border-top: 1px solid #e3e3e3; padding: 4px 8px; }
  table.q td p { margin: 2px 0; }
  table.q td table { font-size: 9pt; }
  tr.r th { color: #1f4e79; } tr.e th { color: #2e7d32; } tr.p th { color: #c0392b; } tr.l th { color: #8a5a00; }
  tr.e td { background: #f6fbf6; } tr.p td { background: #fdf5f3; } tr.l td { background: #fffaf0; font-style: italic; }
  table.voc { margin: 6px 8px; width: calc(100% - 16px); font-size: 9pt; }
  .pieges ul { margin: 6px 8px 6px 22px; }
  .test ol { margin: 6px 8px 4px 28px; }
  .rep { font-size: 8pt; color: #666; border-top: 1px dashed #bbb; padding: 4px 8px; margin: 6px 0 0 !important; }
  .pastille { display: inline-block; padding: 0 6px; border-radius: 3px; font-size: 9pt; }
  .pastille.r { background: #eef4fb; color: #1f4e79; } .pastille.e { background: #f4faf4; color: #2e7d32; } .pastille.p { background: #fdf3f0; color: #c0392b; }
`;

const MATIERES = [
  { cle: "m", fichier: "maths.pdf", nom: "Mathématiques (RAN 1 à 12)", court: "RAN", fiches: RAN },
  { cle: "f", fichier: "francais.pdf", nom: "Français", court: "Français", fiches: FICHES_FRANCAIS },
  { cle: "h", fichier: "hg-emc.pdf", nom: "Histoire-géographie-EMC", court: "HG-EMC", fiches: FICHES_HGEMC },
];

(async () => {
  // Contrôle : chaque section (hors pièges) a un « pour un élève » et un exemple.
  for (const m of MATIERES)
    for (const f of m.fiches)
      f.sections.forEach((s, i) => {
        if (/^Pièges classiques/.test(s.h)) return;
        const k = `${m.cle}${f.n}-${i}`;
        if (!AJOUTS[k]?.eleve) console.warn("sans « pour un élève » :", k, s.h);
        if (!s.html.includes('class="ex"') && !AJOUTS[k]?.ex) console.warn("sans exemple :", k, s.h);
      });
  fs.mkdirSync(OUT, { recursive: true });
  const { chromium } = loadPlaywright();
  const exe = fs.existsSync("/opt/pw-browsers/chromium") ? "/opt/pw-browsers/chromium" : undefined;
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  for (const m of MATIERES) {
    const html = `<!doctype html><html lang="fr"><head><meta charset="utf-8"><style>${STYLE}</style></head><body>${insecables(
      couverture(m) + m.fiches.map((f) => fiche(m, f)).join(""),
    )}</body></html>`;
    if (process.env.HTML) fs.writeFileSync(path.join(OUT, m.fichier.replace(".pdf", ".html")), html);
    const p = await browser.newPage();
    await p.setContent(html, { waitUntil: "load" });
    const file = path.join(OUT, m.fichier);
    await p.pdf({
      path: file,
      format: "A4",
      margin: { top: "12mm", bottom: "14mm", left: "12mm", right: "12mm" },
      printBackground: true,
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="font-size:7pt;color:#888;width:100%;text-align:center">${m.nom} · fiches à recopier · <span class="pageNumber"></span>/<span class="totalPages"></span></div>`,
    });
    console.log(path.relative(root, file));
  }
  await browser.close();
})();
