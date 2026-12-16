// Générateurs de QCM aléatoires pour le CRPE (demande de Clément du 10/12/2026 : « les questions ne
// changent pas assez, on peut avoir 15/15 en répétant »). Chaque appel fabrique une question nouvelle :
// nombres tirés au hasard (maths), phrases, verbes, dates, lieux tirés dans de grandes listes (français,
// histoire-géo-EMC). Les mauvaises réponses viennent des erreurs typiques des élèves.
// Format rendu : { id, matiere, theme, question, choix: [bonne, ...3 distracteurs], bonne: 0, explication }
// Les thèmes (« c-… ») sont ceux de banque-complet.json : la fiche de cours et la pédagogie viennent de là.
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const P = (l) => l[Math.floor(Math.random() * l.length)];
  const melange = (l) => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const arr = (x, d = 4) => Math.round(x * 10 ** d) / 10 ** d;
  const f = (x) => { const s = String(arr(x)).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " "); return s.join(","); };
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const frac = (n, d) => { const g = pgcd(n, d); n /= g; d /= g; return d === 1 ? String(n) : `${n}/${d}`; };
  // Garantit 4 choix distincts : la bonne réponse d'abord, puis les distracteurs, complétés si besoin.
  function Q(matiere, theme, question, bonne, faux, explication, secours) {
    const choix = [String(bonne)];
    [...faux, ...(secours || [])].map(String).forEach((x) => { if (choix.length < 4 && !choix.includes(x)) choix.push(x); });
    // Complément : on fait varier un nombre de la bonne réponse (± 1, ± 2…), sinon on modifie la fin du mot.
    let k = 1;
    while (choix.length < 4 && k < 40) {
      const d = k % 2 ? Math.ceil(k / 2) : -Math.ceil(k / 2), b = String(bonne);
      let x = /\d/.test(b) ? b.replace(/\d+/, (m) => String(Math.max(0, +m + d))) : [b + "s", b.replace(/s$/, "t"), b.replace(/.$/, "e"), b + "nt", b.replace(/.$/, "")][k % 5];
      if (x && !choix.includes(x)) choix.push(x);
      k++;
    }
    return { matiere, theme, question, choix, bonne: 0, explication };
  }
  const M = (theme, ...a) => Q("Maths", "c-m-" + theme, ...a);
  const F = (theme, ...a) => Q("Français", "c-f-" + theme, ...a);
  const H = (theme, ...a) => Q("Histoire-géo-EMC", "c-h-" + theme, ...a);
  const D = (...a) => Q("Didactique", "c-d-general", ...a);
  const n = (x) => f(x); // affichage

  // ===================================== MATHS =====================================
  const UL = ["km", "hm", "dam", "m", "dm", "cm", "mm"];
  const maths = [
    function convLongueur() {
      let i = R(0, 6), j = R(0, 6); while (j === i) j = R(0, 6);
      const v = P([R(2, 95) / 10, R(1, 999), R(11, 99) / 100, R(2, 40)]);
      const r = v * 10 ** (j - i);
      return M("grandeurs", `${n(v)} ${UL[i]} = … ${UL[j]}`, n(r), [n(r * 10), n(r / 10), n(r * 100), n(r / 100)], `Chaque unité vaut 10 fois la suivante : de ${UL[i]} à ${UL[j]}, on ${j > i ? "multiplie" : "divise"} par ${n(10 ** Math.abs(j - i))}.`);
    },
    function convAire() {
      const U = ["km²", "hm²", "dam²", "m²", "dm²", "cm²", "mm²"];
      let i = R(2, 5), j = Math.min(6, i + P([1, 2, -1]));
      const v = P([R(2, 95) / 10, R(3, 450)]);
      const r = v * 100 ** (j - i);
      return M("grandeurs", `${n(v)} ${U[i]} = … ${U[j]}`, n(r), [n(v * 10 ** (j - i)), n(r * 10), n(r / 10)], `Pour les aires, chaque unité vaut 100 fois la suivante  : on décale de deux rangs par unité. Erreur classique : décaler d'un seul rang comme pour les longueurs.`);
    },
    function convVolume() {
      const c = P([["cm³", "L", 0.001], ["dm³", "L", 1], ["m³", "L", 1000], ["L", "mL", 1000], ["cL", "L", 0.01], ["L", "cm³", 1000]]);
      const v = P([R(2, 900), R(15, 95) / 10]);
      const r = v * c[2];
      return M("grandeurs", `${n(v)} ${c[0]} = … ${c[1]}`, n(r), [n(r * 10), n(r / 10), n(r * 100)], `Repères : 1 L = 1 dm³ = 1 000 cm³ = 1 000 mL ; 1 m³ = 1 000 L ; 1 cL = 0,01 L.`);
    },
    function aire() {
      const t = R(0, 3);
      if (t === 0) { const a = R(3, 15), b = R(2, 12); return M("grandeurs", `Aire d'un rectangle de ${a} cm sur ${b} cm :`, `${a * b} cm²`, [`${2 * (a + b)} cm²`, `${a + b} cm²`, `${2 * (a + b)} cm`], `A = L × l = ${a} × ${b}. ${2 * (a + b)} est le périmètre (erreur fréquente).`); }
      if (t === 1) { const b = R(2, 9) * 2, h = R(3, 12); return M("grandeurs", `Aire d'un triangle de base ${b} cm et de hauteur ${h} cm :`, `${(b * h) / 2} cm²`, [`${b * h} cm²`, `${b + h} cm²`, `${(b * h) / 4} cm²`], `A = base × hauteur ÷ 2 = ${b} × ${h} ÷ 2. Oubli du ÷ 2 : ${b * h}.`); }
      if (t === 2) { const r = R(2, 10), d = P([true, false]); return M("grandeurs", `Aire d'un disque de ${d ? "diamètre " + 2 * r : "rayon " + r} cm :`, `${r * r}π cm²`, [`${2 * r}π cm²`, `${4 * r * r}π cm²`, `${r}π cm²`], `A = π × r² avec r = ${r} cm${d ? " (la moitié du diamètre)" : ""}. ${2 * r}π est le périmètre.`); }
      const B = R(6, 14), b = R(2, B - 2), h = R(2, 8) * 2; return M("grandeurs", `Aire d'un trapèze de bases ${B} cm et ${b} cm, de hauteur ${h} cm :`, `${((B + b) * h) / 2} cm²`, [`${(B + b) * h} cm²`, `${B * b * h} cm²`, `${(B * b) / 2} cm²`], `A = (B + b) × h ÷ 2 = ${B + b} × ${h} ÷ 2.`);
    },
    function volume() {
      if (Math.random() < 0.5) { const a = R(2, 9), b = R(2, 8), c = R(2, 10); return M("grandeurs", `Volume d'un pavé droit de ${a} cm × ${b} cm × ${c} cm :`, `${a * b * c} cm³`, [`${a + b + c} cm³`, `${2 * (a * b + b * c + a * c)} cm³`, `${a * b} cm³`], `V = L × l × h. ${2 * (a * b + b * c + a * c)} serait l'aire totale des faces.`); }
      const r = R(1, 6), h = R(2, 12); return M("grandeurs", `Volume d'un cylindre de rayon ${r} cm et de hauteur ${h} cm :`, `${r * r * h}π cm³`, [`${2 * r * h}π cm³`, `${r * h}π cm³`, `${4 * r * r * h}π cm³`], `V = π × r² × h = π × ${r * r} × ${h}.`);
    },
    function durees() {
      const m = R(75, 400);
      if (Math.random() < 0.5) return M("grandeurs", `${m} min = ?`, `${Math.floor(m / 60)} h ${m % 60} min`, [`${f(m / 100)} h`, `${Math.floor(m / 100)} h ${m % 100} min`, `${Math.floor(m / 60)} h ${(m % 60) + 10} min`], `Une heure = 60 min (base 60, pas 100) : ${m} = 60 × ${Math.floor(m / 60)} + ${m % 60}.`);
      const h = R(1, 4), q = P([15, 30, 45, 6, 12, 36]);
      return M("grandeurs", `${h} h ${q} min = ? h (en écriture décimale)`, f(h + q / 60), [`${h},${q}`, f(h + q / 100), f(h + q / 60 + 0.1)], `${q} min = ${q}/60 h = ${f(q / 60)} h. Piège : ${h} h ${q} ≠ ${h},${q} h.`);
    },
    function fractionsAddition() {
      const d1 = P([2, 3, 4, 5, 6, 8]), d2 = P([3, 4, 6, 10, 12].filter((x) => x !== d1));
      const n1 = R(1, d1 - 1), n2 = R(1, d2 - 1);
      return M("fractions", `${n1}/${d1} + ${n2}/${d2} =`, frac(n1 * d2 + n2 * d1, d1 * d2), [`${n1 + n2}/${d1 + d2}`, frac(n1 * n2, d1 * d2), `${n1 + n2}/${d1 * d2}`], `On met au même dénominateur : ${n1 * d2}/${d1 * d2} + ${n2 * d1}/${d1 * d2}. On n'ajoute jamais les dénominateurs entre eux.`);
    },
    function fractionQuantite() {
      const d = P([3, 4, 5, 6, 8]), k = R(1, d - 1), q = d * R(3, 15);
      return M("fractions", `${k}/${d} de ${q} =`, String((q / d) * k), [String(q / d), String(q * k), f((q * d) / k)], `On partage en ${d} (${q} ÷ ${d} = ${q / d}) puis on prend ${k} parts.`);
    },
    function fractionsComparer() {
      const l = melange([[1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [4, 9], [7, 10], [5, 8], [2, 5], [7, 12]]).slice(0, 4);
      const best = l.reduce((a, b) => (a[0] / a[1] > b[0] / b[1] ? a : b));
      return M("fractions", `Quelle fraction est la plus grande ?`, `${best[0]}/${best[1]}`, l.filter((x) => x !== best).map((x) => `${x[0]}/${x[1]}`), `En décimal : ${l.map((x) => `${x[0]}/${x[1]} ≈ ${f(arr(x[0] / x[1], 2))}`).join(" ; ")}. Un grand dénominateur ne veut pas dire une grande fraction.`);
    },
    function decimauxPuissances() {
      const v = R(12, 9999) / 100, p = P([10, 100, 1000]), mul = Math.random() < 0.5;
      const r = mul ? v * p : v / p;
      return M("decimaux", `${n(v)} ${mul ? "×" : "÷"} ${n(p)} =`, n(r), [n(mul ? v / p : v * p), n(mul ? r / 10 : r * 10), mul ? `${n(v)}${"0".repeat(String(p).length - 1)}` : n(r * 100)], `${mul ? "Multiplier" : "Diviser"} par ${n(p)} : chaque chiffre prend une valeur ${n(p)} fois plus ${mul ? "grande" : "petite"}. « Ajouter des zéros » ne marche pas avec les décimaux.`);
    },
    function decimauxRanger() {
      const e = R(1, 9), l = melange([`${e},${R(1, 9)}`, `${e},${R(11, 99)}`, `${e},0${R(1, 9)}`, `${e},${R(101, 999)}`]);
      const val = (x) => parseFloat(x.replace(",", "."));
      const tri = l.slice().sort((a, b) => val(a) - val(b));
      if (new Set(l.map(val)).size < 4) return decimauxRanger();
      return M("decimaux", `Le plus petit nombre est :`, tri[0], tri.slice(1), `On compare chiffre par chiffre : dixièmes, puis centièmes… (${tri.join(" < ")}). Le nombre de chiffres après la virgule ne dit rien.`);
    },
    function notationScientifique() {
      const m = R(11, 98) / 10, e = P([-4, -3, -2, 3, 4, 5, 6]);
      const v = m * 10 ** e;
      return M("decimaux", `Écriture scientifique de ${n(v)} :`, `${n(m)} × 10^${e}`, [`${n(m * 10)} × 10^${e - 1}`, `${n(m)} × 10^${e + 1}`, `${n(m)} × 10^${-e}`], `Un seul chiffre non nul avant la virgule (1 ≤ a < 10), puis la puissance de 10 qui convient.`);
    },
    function pourcentageDe() {
      const p = P([5, 10, 15, 20, 25, 30, 40, 75, 12, 8]), v = R(2, 40) * 10;
      return M("pourcentages", `${p} % de ${v} =`, n((p * v) / 100), [n(v / p), n((p * v) / 10), n(v - p)], `${p} % = ${p}/100 : ${v} × ${n(p / 100)}.`);
    },
    function evolution() {
      const p = P([5, 10, 15, 20, 25, 30, 40]), v = R(4, 30) * 10, h = Math.random() < 0.5;
      const r = v * (1 + (h ? p : -p) / 100);
      return M("pourcentages", `Un prix de ${v} € ${h ? "augmente" : "baisse"} de ${p} %. Nouveau prix :`, `${n(r)} €`, [`${n(v + (h ? p : -p))} €`, `${n((v * p) / 100)} €`, `${n(v * (1 + (h ? -p : p) / 100))} €`], `${h ? "Augmenter" : "Baisser"} de ${p} % = multiplier par ${n(1 + (h ? p : -p) / 100)}.`);
    },
    function tauxEvolution() {
      const a = R(4, 20) * 10, p = P([10, 20, 25, 30, 40, 50, -10, -20, -25, -40]), b = (a * (100 + p)) / 100;
      return M("pourcentages", `Une quantité passe de ${a} à ${n(b)}. Taux d'évolution :`, `${p > 0 ? "+" : ""}${p} %`, [`${p > 0 ? "+" : ""}${n(b - a)} %`, `${p > 0 ? "-" : "+"}${Math.abs(p)} %`, `${p > 0 ? "+" : ""}${n(arr(((b - a) / b) * 100, 1))} %`], `(arrivée − départ) ÷ départ = ${n(b - a)} ÷ ${a} = ${n(p / 100)}. On divise par la valeur de départ.`);
    },
    function quatriemeProp() {
      const u = R(2, 9), a = R(2, 8), obj = P(["cahiers", "stylos", "billets", "kg de pommes", "baguettes"]);
      let q2 = a * R(2, 5) + P([0, a, 1]); if (q2 === a) q2 = 2 * a;
      return M("proportion", `${a} ${obj} coûtent ${n(a * u)} €. Combien coûtent ${q2} ${obj} ?`, `${n(u * q2)} €`, [`${n(a * u + (q2 - a))} €`, `${n(u * q2 + u)} €`, `${n(a * u * q2)} €`], `Prix unitaire : ${n(a * u)} ÷ ${a} = ${u} €, puis × ${q2}. Erreur « additive » : ajouter ${q2 - a} au prix.`);
    },
    function vitesse() {
      const v = P([30, 40, 45, 60, 72, 80, 90, 100, 120]), m = P([10, 15, 20, 30, 40, 45, 90].filter((x) => (v * x) % 60 === 0));
      const t = Math.random();
      if (t < 0.5) return M("proportion", `À ${v} km/h, quelle distance parcourt-on en ${m} min ?`, `${n((v * m) / 60)} km`, [`${n(arr((v * m) / 100, 2))} km`, `${n(v * m)} km`, `${n(arr(v / m, 2))} km`], `${m} min = ${m}/60 h ; d = v × t = ${v} × ${n(arr(m / 60, 3))}.`);
      const d = (v * m) / 60;
      return M("proportion", `On parcourt ${n(d)} km en ${m} min. Vitesse moyenne :`, `${v} km/h`, [`${n(arr(d / m, 2))} km/h`, `${n(arr((d * 100) / m, 1))} km/h`, `${n(d * m)} km/h`], `v = d ÷ t avec t en heures : ${n(d)} ÷ (${m}/60) = ${v}.`);
    },
    function echelle() {
      const e = P([10000, 20000, 25000, 50000, 100000, 200000]), c = R(2, 12);
      const km = (c * e) / 100000;
      return M("proportion", `Sur une carte au 1/${n(e)}, ${c} cm représentent :`, km >= 1 ? `${n(km)} km` : `${n(km * 1000)} m`, [km >= 1 ? `${n(km * 10)} km` : `${n(km * 100)} m`, km >= 1 ? `${n(km / 10)} km` : `${n(km * 10000)} m`, `${n(c * e)} km`], `${c} × ${n(e)} = ${n(c * e)} cm réels, soit ${n(km)} km (1 km = 100 000 cm).`);
    },
    function equation() {
      const x = R(-6, 9), a = P([2, 3, 4, 5, -2, -3]), b = R(-9, 9), c = a * x + b;
      return M("litteral", `Résous ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${c}`, `x = ${x}`, [`x = ${n(arr((c + b) / a, 2))}`, `x = ${c - b - a}`, `x = ${-x}`], `On isole x : ${a}x = ${c} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = ${c - b}, puis x = ${c - b} ÷ ${a} = ${x}.`);
    },
    function developper() {
      const a = R(1, 7); let b = R(-7, 7); if (b === 0 || b === -a || a + b === 1 || a + b === -1) b = a + 1;
      const s = (k) => (k < 0 ? `− ${-k}` : `+ ${k}`);
      return M("litteral", `Développe (x + ${a})(x ${s(b)})`, `x² ${s(a + b)}x ${s(a * b)}`.replace("+ 0x ", ""), [`x² ${s(a * b)}`, `x² ${s(a + b)}x ${s(a + b)}`, `x² ${s(a * b)}x ${s(a + b)}`], `Double distributivité : x² ${s(b)}x ${s(a)}x ${s(a * b)}.`);
    },
    function fonctionImage() {
      const a = P([-3, -2, 2, 3, 4, 0.5]), b = R(-6, 6), x = R(-4, 5);
      return M("fonctions", `f(x) = ${n(a)}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}. f(${x}) =`, n(a * x + b), [n(a + x + b), n(a * (x + b)), n(-a * x + b)], `On remplace x par ${x} : ${n(a)} × (${x}) ${b < 0 ? "−" : "+"} ${Math.abs(b)}. La multiplication d'abord.`);
    },
    function fonctionAntecedent() {
      const a = P([2, 3, 4, 5]), b = R(-5, 8), x = R(-3, 7), y = a * x + b;
      return M("fonctions", `f(x) = ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)}. L'antécédent de ${y} est :`, String(x), [String(a * y + b), n(arr(y / a, 2)), String(x + 1)], `On résout ${a}x ${b < 0 ? "−" : "+"} ${Math.abs(b)} = ${y}. Image = sortie, antécédent = entrée.`);
    },
    function coefficientDirecteur() {
      const a = P([-3, -2, -1, 1, 2, 3, 4]), b = R(-4, 5), x1 = R(-3, 1), x2 = x1 + R(1, 4);
      return M("fonctions", `Une droite passe par (${x1} ; ${a * x1 + b}) et (${x2} ; ${a * x2 + b}). Son coefficient directeur :`, String(a), [n(arr(1 / a, 2)), String(-a), String(b)], `a = (y₂ − y₁) ÷ (x₂ − x₁) = ${a * (x2 - x1)} ÷ ${x2 - x1}.`);
    },
    function pythagore() {
      const k = P([1, 1, 2]), t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15]]);
      // Un seul coefficient pour les trois côtés (sinon le triangle n'est plus rectangle) ; côté connu au hasard.
      const [p, q] = Math.random() < 0.5 ? [t[0] * k, t[1] * k] : [t[1] * k, t[0] * k], h = t[2] * k;
      if (Math.random() < 0.5) return M("triangle", `Triangle rectangle : côtés de l'angle droit ${p} cm et ${q} cm. Hypoténuse :`, `${h} cm`, [`${p + q} cm`, `${p * p + q * q} cm`, `√${Math.abs(q * q - p * p)} cm`], `h² = ${p}² + ${q}² = ${p * p + q * q}, donc h = ${h}.`);
      return M("triangle", `Triangle rectangle d'hypoténuse ${h} cm, un côté mesure ${p} cm. L'autre côté :`, `${q} cm`, [`√${h * h + p * p} cm`, `${h - p} cm`, `${h + p} cm`], `${h}² − ${p}² = ${h * h - p * p} = ${q}². On soustrait car l'hypoténuse est le plus grand côté.`);
    },
    function reciproque() {
      const ok = Math.random() < 0.5;
      const [a, b, c] = ok ? P([[6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17]]) : P([[5, 7, 9], [6, 7, 10], [4, 6, 7], [7, 8, 11]]);
      return M("triangle", `Un triangle a pour côtés ${a}, ${b} et ${c} cm. Est-il rectangle ?`, ok ? `Oui : ${c}² = ${a}² + ${b}² = ${c * c}` : `Non : ${c}² = ${c * c} et ${a}² + ${b}² = ${a * a + b * b}`, [ok ? `Non : ${a} + ${b} ≠ ${c}` : `Oui : ${a} + ${b} > ${c}`, `On ne peut pas savoir sans les angles`, ok ? `Non, il faudrait un angle de 90° mesuré` : `Oui, c'est presque égal`], `Réciproque de Pythagore : on compare le carré du plus grand côté à la somme des carrés des deux autres.`);
    },
    function thales() {
      const k = P([2, 3, 4, 5]), d = P([2, 3, 4, 5, 6].filter((x) => x > k)), BC = R(2, 6) * d;
      return M("triangle", `(MN) // (BC), M sur [AB], N sur [AC], AM/AB = ${k}/${d} et BC = ${BC} cm. MN =`, `${n((BC * k) / d)} cm`, [`${n((BC * d) / k)} cm`, `${n(BC - k)} cm`, `${n(BC / k)} cm`], `Thalès : MN/BC = AM/AB, donc MN = ${BC} × ${k}/${d}.`);
    },
    function anglesTriangle() {
      const a = R(25, 80), b = R(20, 150 - a);
      return M("geo-plane", `Dans un triangle, deux angles mesurent ${a}° et ${b}°. Le troisième :`, `${180 - a - b}°`, [`${360 - a - b}°`, `${90 - Math.min(a, b) > 0 ? 90 - Math.min(a, b) : 1}°`, `${Math.abs(a - b) || 5}°`], `La somme des angles d'un triangle vaut 180° : 180 − ${a} − ${b}.`);
    },
    function anglesPolygone() {
      const c = P([5, 6, 8, 10, 12]), noms = { 5: "pentagone", 6: "hexagone", 8: "octogone", 10: "décagone", 12: "dodécagone" };
      return M("algo", `Avec Scratch, pour tracer un ${noms[c]} régulier (${c} côtés), on répète ${c} fois « avancer, tourner de … » :`, `${n(360 / c)}°`, [`${n(180 - 360 / c)}°`, `${n(180 / c)}°`, `90°`], `Le lutin fait un tour complet (360°) en ${c} virages : 360 ÷ ${c}. ${n(180 - 360 / c)}° est l'angle intérieur.`);
    },
    function quadrilateres() {
      const it = P([["Un parallélogramme avec deux côtés consécutifs égaux est", "un losange", ["un rectangle", "un trapèze", "toujours un carré"]], ["Un parallélogramme dont les diagonales ont même longueur est", "un rectangle", ["un losange", "un trapèze", "un cerf-volant"]], ["Un quadrilatère dont les diagonales se coupent en leur milieu est", "un parallélogramme", ["un trapèze", "un cerf-volant", "toujours un carré"]], ["Un losange qui a un angle droit est", "un carré", ["un rectangle quelconque", "un trapèze", "un parallélogramme non particulier"]], ["Un rectangle dont les diagonales sont perpendiculaires est", "un carré", ["un losange quelconque", "un trapèze", "un parallélogramme quelconque"]], ["Le point de concours des hauteurs d'un triangle s'appelle", "l'orthocentre", ["le centre de gravité", "le centre du cercle circonscrit", "le centre du cercle inscrit"]], ["Le point de concours des médianes d'un triangle s'appelle", "le centre de gravité", ["l'orthocentre", "le centre du cercle circonscrit", "le milieu"]]]);
      return M("geo-plane", it[0] + " :", it[1], it[2], `Propriété caractéristique : « ${it[0]} ${it[1]} ».`);
    },
    function agrandissement() {
      const k = P([2, 3, 4, 0.5, 1.5]), g = P(["aires", "volumes", "longueurs", "angles"]);
      const r = { aires: k * k, volumes: k ** 3, longueurs: k, angles: 1 }[g];
      return M("transfo", `Un ${k < 1 ? "réduction" : "agrandissement"} de rapport ${n(k)} multiplie les ${g} par :`.replace("Un réduction", "Une réduction"), n(r), [n(k), n(k * k === r ? k ** 3 : k * k), n(2 * k)], `Longueurs × k, aires × k², volumes × k³, angles inchangés (k = ${n(k)}).`, ["1"]);
    },
    function symetries() {
      const it = P([["carré", "4"], ["rectangle (non carré)", "2"], ["losange (non carré)", "2"], ["triangle équilatéral", "3"], ["triangle isocèle (non équilatéral)", "1"], ["parallélogramme quelconque", "0"], ["cercle", "une infinité"], ["hexagone régulier", "6"], ["trapèze isocèle", "1"]]);
      return M("transfo", `Nombre d'axes de symétrie d'un ${it[0]} :`, it[1], ["0", "1", "2", "4", "3", "6"].filter((x) => x !== it[1]).slice(0, 3), `Un axe de symétrie : en pliant le long de cet axe, les deux moitiés se superposent. Les diagonales d'un rectangle ne sont pas des axes.`);
    },
    function pgcdQ() {
      const g = P([2, 3, 4, 5, 6, 8, 9, 12, 15]), a = g * P([2, 3, 5, 7]), b = g * P([4, 9, 11, 13].filter((x) => pgcd(x, a / g) === 1));
      return M("arith", `PGCD(${a} ; ${b}) =`, String(g), [String((a * b) / g), String(g * 2), String(pgcd(a, b) === 1 ? 2 : Math.min(a, b))], `Plus grand nombre qui divise à la fois ${a} et ${b}. Le PPCM, lui, vaut ${(a * b) / g}.`);
    },
    function premier() {
      const pr = [23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113];
      const comp = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93, 99, 111, 117, 119];
      const p = P(pr), c = melange(comp).slice(0, 3);
      return M("arith", `Lequel est un nombre premier ?`, String(p), c.map(String), `${c.map((x) => { for (let d = 2; d < x; d++) if (x % d === 0) return `${x} = ${d} × ${x / d}`; }).join(" ; ")}. Piège : un nombre impair n'est pas forcément premier.`);
    },
    function divisibilite() {
      const d = P([3, 4, 5, 9, 6]), x = d * R(112, 2222), regle = { 3: "la somme de ses chiffres est divisible par 3", 9: "la somme de ses chiffres est divisible par 9", 4: "le nombre formé par ses deux derniers chiffres est divisible par 4", 5: "il se termine par 0 ou 5", 6: "il est divisible par 2 et par 3" }[d];
      const faux = melange([1, 2, 4, 5, -1, -2, 7].map((k) => x + k).filter((y) => y % d !== 0)).slice(0, 3);
      return M("arith", `Lequel est divisible par ${d} ?`, String(x), faux.map(String), `Critère : ${regle}.`);
    },
    function divisionEuclidienne() {
      const b = R(3, 12), q = R(5, 40), r = R(0, b - 1), a = b * q + r;
      return M("operations", `Division euclidienne de ${a} par ${b} :`, `quotient ${q}, reste ${r}`, [`quotient ${q - 1}, reste ${r + b}`, `quotient ${q}, reste ${r + 1}`, `quotient ${n(arr(a / b, 2))}`], `${a} = ${b} × ${q} + ${r}, avec un reste strictement inférieur à ${b}.`);
    },
    function priorites() {
      const a = R(2, 9), b = R(2, 9), c = R(2, 9), t = R(0, 1);
      if (t) return M("operations", `${a} + ${b} × ${c} =`, String(a + b * c), [String((a + b) * c), String(a * b + c), String(a + b + c)], `La multiplication est prioritaire : ${b} × ${c} = ${b * c}, puis + ${a}.`);
      return M("operations", `${a * c + b * c} − ${b} × ${c} =`, String(a * c), [String((a * c + b * c - b) * c), String(a * c + b * c - b - c), String(a)], `On calcule d'abord ${b} × ${c} = ${b * c}.`);
    },
    function numeration() {
      const x = R(10234, 987654), s = String(x), rang = P([["centaines", 3], ["dizaines", 2], ["unités de mille", 4], ["dizaines de mille", 5]]);
      const ch = s[s.length - rang[1]], nb = Math.floor(x / 10 ** (rang[1] - 1));
      if (Math.random() < 0.5) return M("numeration", `Dans ${n(x)}, le chiffre des ${rang[0]} est :`, ch, [s[s.length - rang[1] - 1] || "0", s[s.length - rang[1] + 1], String(nb)], `On compte les rangs depuis les unités. Ne pas confondre le chiffre des ${rang[0]} (${ch}) et le nombre de ${rang[0]} (${nb}).`, ["0", "9"]);
      return M("numeration", `Dans ${n(x)}, le nombre de ${rang[0]} est :`, String(nb), [ch, String(Math.floor(x / 10 ** rang[1])), String(nb * 10)], `Le nombre de ${rang[0]}, c'est tout ce qui est à gauche du rang, chiffre du rang compris : ${nb}.`);
    },
    function stats() {
      const k = R(5, 7), l = Array.from({ length: k }, () => R(2, 20)), t = R(0, 2), s = l.slice().sort((a, b) => a - b);
      const med = k % 2 ? s[(k - 1) / 2] : (s[k / 2 - 1] + s[k / 2]) / 2, moy = l.reduce((a, b) => a + b) / k;
      if (t === 0) return M("stats-probas", `Médiane de la série ${l.join(" ; ")} :`, n(med), [n(l[Math.floor(k / 2)]), n(arr(moy, 2)), n(s[k - 1] - s[0])], `On range d'abord : ${s.join(" ; ")}. ${k % 2 ? "Valeur du milieu." : "Effectif pair : moyenne des deux valeurs centrales."}`);
      if (t === 1) return M("stats-probas", `Moyenne de la série ${l.join(" ; ")} (arrondie au dixième) :`, n(arr(moy, 1)), [n(med), n(arr(moy + 1, 1)), n(arr(l.reduce((a, b) => a + b) / (k - 1), 1))], `Somme ${l.reduce((a, b) => a + b)} ÷ effectif ${k}.`);
      return M("stats-probas", `Étendue de la série ${l.join(" ; ")} :`, n(s[k - 1] - s[0]), [n(s[k - 1]), n(med), n(Math.abs(l[k - 1] - l[0]) || 1)], `Étendue = plus grande − plus petite valeur = ${s[k - 1]} − ${s[0]}.`);
    },
    function probas() {
      const r = R(1, 6), v = R(1, 6), j = R(0, 5), tot = r + v + j, c = P([["rouge", r], ["verte", v], ...(j ? [["jaune", j]] : [])]);
      return M("stats-probas", `Une urne contient ${r} boule${r > 1 ? "s" : ""} rouge${r > 1 ? "s" : ""}, ${v} verte${v > 1 ? "s" : ""}${j ? ` et ${j} jaune${j > 1 ? "s" : ""}` : ""}. Probabilité de tirer une boule ${c[0]} :`, frac(c[1], tot), [`${c[1]}/${tot - c[1] || 1}`, `1/${j ? 3 : 2}`, frac(tot - c[1], tot)], `Issues favorables ÷ issues possibles = ${c[1]}/${tot}. ${c[1]}/${tot - c[1]} serait un rapport « favorables sur défavorables ».`, [`${c[1]}/${tot + 1}`]);
    },
    function tableur() {
      const c = P(["B", "C", "D"]), l = R(2, 9), op = P([["*", "multiplie"], ["+", "additionne"], ["/", "divise"]]);
      return M("algo", `Dans un tableur, que fait la formule =A${l}${op[0]}${c}${l} ?`, `Elle ${op[1]} les contenus des cellules A${l} et ${c}${l}`, [`Elle affiche le texte A${l}${op[0]}${c}${l}`, `Elle copie A${l} dans ${c}${l}`, `Elle ${op[1]} les colonnes A et ${c} entières`], `Une formule commence par « = » et utilise les adresses des cellules (colonne + ligne).`);
    },
    function didacErreur() {
      const it = P([
        () => { const c = R(3, 9); return [`Un élève trouve ${4 * c} cm² pour l'aire d'un carré de ${c} cm de côté. Son erreur :`, "il calcule le périmètre au lieu de l'aire", ["il oublie de mettre au carré l'unité", "il multiplie par 2 au lieu de 4", "il n'a pas fait d'erreur"], `Aire = ${c} × ${c} = ${c * c} cm² ; ${4 * c} cm est le périmètre. Faire paver le carré avec des carreaux d'1 cm² aide à distinguer les deux grandeurs.`]; },
        () => { const a = R(2, 8), b = R(11, 49); return [`Un élève affirme que ${a},${b} > ${a},${R(5, 9)}. Il :`, "compare les parties décimales comme des entiers", ["confond dizaines et dixièmes", "a raison", "arrondit au mauvais rang"], `Il pense « ${b} > 5 ». Remède : écrire ${a},50 ou utiliser le tableau de numération et la droite graduée.`]; },
        () => { const a = R(3, 7) * 10 + R(1, 4), b = R(1, 2) * 10 + R(5, 9); const u = Math.abs((a % 10) - (b % 10)); return [`Un élève pose ${a + 0} − ${b} et écrit ${Math.floor(a / 10) - Math.floor(b / 10)}${u} au résultat. Il :`, "soustrait le plus petit chiffre du plus grand dans chaque colonne", ["oublie une retenue en addition", "a raison", "confond addition et soustraction"], `Erreur classique quand le chiffre des unités du haut est plus petit : il fait ${Math.max(a % 10, b % 10)} − ${Math.min(a % 10, b % 10)}. Résultat correct : ${a - b}. Revenir au sens (échange d'une dizaine contre 10 unités).`]; },
        () => [`« Léa a 7 billes. Elle en a 3 de plus que Tom. Combien Tom a-t-il de billes ? » Un élève répond 10. Il :`, "se laisse guider par le mot « plus » et additionne", ["fait une erreur de calcul", "a raison", "confond billes et points"], `C'est un problème de comparaison : Tom a 7 − 3 = 4 billes. Le schéma en barres aide à ne pas réagir aux mots-inducteurs.`],
        () => { const n1 = R(1, 4), d1 = R(2, 5), n2 = R(1, 4), d2 = R(2, 5); return [`Un élève écrit ${n1}/${d1} + ${n2}/${d2} = ${n1 + n2}/${d1 + d2}. Il :`, "additionne numérateurs et dénominateurs comme des entiers", ["a simplifié trop tôt", "a raison", "s'est trompé de signe"], `Remède : bandes de fraction ou contre-exemple 1/2 + 1/2 = 2/4 = 1/2 ?! Il faut le même dénominateur.`]; },
      ])();
      return M("didac", it[0], it[1], it[2], it[3]);
    },
  ];

  // ===================================== FRANÇAIS =====================================
  const PERS = ["je", "tu", "il", "nous", "vous", "ils"];
  const ER = ["chanter", "parler", "marcher", "aimer", "jouer", "donner", "regarder", "chercher", "trouver", "porter", "tomber", "écouter", "arriver", "penser", "rêver", "danser"];
  const IR = ["finir", "choisir", "grandir", "réussir", "obéir", "remplir", "rougir", "bâtir", "agir", "réfléchir"];
  const IRREG = {
    être: { pr: ["suis", "es", "est", "sommes", "êtes", "sont"], ps: ["fus", "fus", "fut", "fûmes", "fûtes", "furent"], fu: "ser", im: "ét", pp: "été", aux: "avoir" },
    avoir: { pr: ["ai", "as", "a", "avons", "avez", "ont"], ps: ["eus", "eus", "eut", "eûmes", "eûtes", "eurent"], fu: "aur", im: "av", pp: "eu", aux: "avoir" },
    aller: { pr: ["vais", "vas", "va", "allons", "allez", "vont"], ps: ["allai", "allas", "alla", "allâmes", "allâtes", "allèrent"], fu: "ir", im: "all", pp: "allé", aux: "être" },
    faire: { pr: ["fais", "fais", "fait", "faisons", "faites", "font"], ps: ["fis", "fis", "fit", "fîmes", "fîtes", "firent"], fu: "fer", im: "fais", pp: "fait", aux: "avoir" },
    prendre: { pr: ["prends", "prends", "prend", "prenons", "prenez", "prennent"], ps: ["pris", "pris", "prit", "prîmes", "prîtes", "prirent"], fu: "prendr", im: "pren", pp: "pris", aux: "avoir" },
    venir: { pr: ["viens", "viens", "vient", "venons", "venez", "viennent"], ps: ["vins", "vins", "vint", "vînmes", "vîntes", "vinrent"], fu: "viendr", im: "ven", pp: "venu", aux: "être" },
    pouvoir: { pr: ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"], ps: ["pus", "pus", "put", "pûmes", "pûtes", "purent"], fu: "pourr", im: "pouv", pp: "pu", aux: "avoir" },
    vouloir: { pr: ["veux", "veux", "veut", "voulons", "voulez", "veulent"], ps: ["voulus", "voulus", "voulut", "voulûmes", "voulûtes", "voulurent"], fu: "voudr", im: "voul", pp: "voulu", aux: "avoir" },
    voir: { pr: ["vois", "vois", "voit", "voyons", "voyez", "voient"], ps: ["vis", "vis", "vit", "vîmes", "vîtes", "virent"], fu: "verr", im: "voy", pp: "vu", aux: "avoir" },
    dire: { pr: ["dis", "dis", "dit", "disons", "dites", "disent"], ps: ["dis", "dis", "dit", "dîmes", "dîtes", "dirent"], fu: "dir", im: "dis", pp: "dit", aux: "avoir" },
    savoir: { pr: ["sais", "sais", "sait", "savons", "savez", "savent"], ps: ["sus", "sus", "sut", "sûmes", "sûtes", "surent"], fu: "saur", im: "sav", pp: "su", aux: "avoir" },
    devoir: { pr: ["dois", "dois", "doit", "devons", "devez", "doivent"], ps: ["dus", "dus", "dut", "dûmes", "dûtes", "durent"], fu: "devr", im: "dev", pp: "dû", aux: "avoir" },
    mettre: { pr: ["mets", "mets", "met", "mettons", "mettez", "mettent"], ps: ["mis", "mis", "mit", "mîmes", "mîtes", "mirent"], fu: "mettr", im: "mett", pp: "mis", aux: "avoir" },
    partir: { pr: ["pars", "pars", "part", "partons", "partez", "partent"], ps: ["partis", "partis", "partit", "partîmes", "partîtes", "partirent"], fu: "partir", im: "part", pp: "parti", aux: "être" },
  };
  const T_IM = ["ais", "ais", "ait", "ions", "iez", "aient"], T_FU = ["ai", "as", "a", "ons", "ez", "ont"], T_CO = T_IM;
  function conj(v, temps, p) {
    if (IRREG[v]) { const d = IRREG[v]; return { pr: d.pr[p], ps: d.ps[p], fu: d.fu + T_FU[p], im: d.im + T_IM[p], co: d.fu + T_CO[p] }[temps]; }
    const r = v.slice(0, -2);
    if (v.endsWith("er")) { const rr = (e) => r + (v.endsWith("ger") && /^[aoâ]/.test(e) ? "e" : "") + e; return { pr: rr(["e", "es", "e", "ons", "ez", "ent"][p]), ps: rr(["ai", "as", "a", "âmes", "âtes", "èrent"][p]), fu: v + T_FU[p], im: rr(T_IM[p]), co: v + T_CO[p] }[temps]; }
    return { pr: r + ["is", "is", "it", "issons", "issez", "issent"][p], ps: r + ["is", "is", "it", "îmes", "îtes", "irent"][p], fu: v + T_FU[p], im: r + "iss" + T_IM[p], co: v + T_CO[p] }[temps];
  }
  const NOM_T = { pr: "présent de l'indicatif", im: "imparfait", fu: "futur simple", ps: "passé simple", co: "conditionnel présent" };
  const elide = (p, forme) => (p === 0 && /^[aeéèêiouhâ]/i.test(forme) ? "j'" : PERS[p] + " ");
  const NOMS = [["la fille", "f", "s"], ["les garçons", "m", "p"], ["les voisines", "f", "p"], ["le chat", "m", "s"], ["ma sœur", "f", "s"], ["les enfants", "m", "p"], ["les fleurs", "f", "p"], ["mon frère", "m", "s"], ["la lettre", "f", "s"], ["les livres", "m", "p"]];
  // Le « s » du pluriel se décide après le « e » du féminin : pris → prise → prises (bug signalé le 16/12/2026).
  const acc = (pp, g, nb) => { const b = pp + (g === "f" ? "e" : ""); return b + (nb === "p" && !b.endsWith("s") ? "s" : ""); };
  const francais = [
    function conjugaison() {
      const v = Math.random() < 0.5 ? P(Object.keys(IRREG)) : P([...ER, ...IR]), t = P(["pr", "im", "fu", "ps", "co"]), p = R(0, 5);
      const bon = conj(v, t, p), autres = ["pr", "im", "fu", "ps", "co"].filter((x) => x !== t).map((x) => conj(v, x, p));
      const autrePers = conj(v, t, p === 2 ? 5 : p === 5 ? 2 : (p + 1) % 6);
      const fautes = [bon.replace(/s$/, "t"), bon.replace(/t$/, "s"), bon.replace(/ent$/, "es"), bon + "s", bon.replace(/ai$/, "ais"), bon.replace(/ais$/, "ai")].filter((x) => x !== bon);
      return F("conjugaison", `« ${v} » ${t === "im" ? "à l'" : "au "}${NOM_T[t]}, ${PERS[p]} :`, elide(p, bon) + bon, [elide(p, autrePers) + autrePers, ...melange(autres).slice(0, 2).map((x) => elide(p, x) + x), ...fautes.map((x) => elide(p, x) + x)], `${NOM_T[t]} : ${PERS.map((x, i) => elide(i, conj(v, t, i)) + conj(v, t, i)).join(", ")}.`);
    },
    function tempsReconnaitre() {
      const v = P([...Object.keys(IRREG), ...ER]), t = P(["pr", "im", "fu", "ps", "co"]), p = R(0, 5);
      const forme = conj(v, t, p);
      // Forme ambiguë (ex. « je dis » : présent et passé simple) : on retire.
      if (["pr", "im", "fu", "ps", "co"].some((x) => x !== t && conj(v, x, p) === forme)) return tempsReconnaitre();
      const NT = { pr: "au présent de l'indicatif", im: "à l'imparfait", fu: "au futur simple", ps: "au passé simple", co: "au conditionnel présent" };
      return F("conjugaison", `« ${elide(p, forme)}${forme} » (${v}) est conjugué :`, NT[t], Object.values(NT).filter((x) => x !== NT[t]), `Repères : futur = infinitif + -ai, -as… ; conditionnel = radical du futur + terminaisons de l'imparfait ; passé simple : -a, -it, -ut, -èrent, -irent…`);
    },
    function passeCompose() {
      const v = P(Object.keys(IRREG).filter((x) => IRREG[x].aux === "être").concat(["arriver", "tomber"])), s = P(NOMS.filter((x) => !/chat|lettre|livres|fleurs/.test(x[0])));
      const pp = IRREG[v] ? IRREG[v].pp : v.slice(0, -2) + "é", aux = s[2] === "p" ? "sont" : "est";
      const bon = `${s[0]} ${aux} ${acc(pp, s[1], s[2])}`;
      return F("accords", `Passé composé de « ${v} » avec le sujet « ${s[0]} » :`, bon, [`${s[0]} ${aux} ${pp}`, `${s[0]} ${s[2] === "p" ? "ont" : "a"} ${pp}`, `${s[0]} ${aux} ${acc(pp, s[1] === "f" ? "m" : "f", s[2])}`], `Avec l'auxiliaire être, le participe passé s'accorde avec le sujet (${s[1] === "f" ? "féminin" : "masculin"} ${s[2] === "p" ? "pluriel" : "singulier"}).`);
    },
    function accordAvoir() {
      const cod = P([["les pommes", "f", "p", "mangé"], ["la chanson", "f", "s", "chanté"], ["les gâteaux", "m", "p", "préparé"], ["la lettre", "f", "s", "écrit"], ["les fleurs", "f", "p", "cueilli"], ["le film", "m", "s", "vu"], ["les photos", "f", "p", "pris"], ["les exercices", "m", "p", "fini"], ["la porte", "f", "s", "ouvert"]]);
      const avant = Math.random() < 0.6, pp = cod[3];
      const bon = avant ? acc(pp, cod[1], cod[2]) : pp;
      const phrase = avant ? `« ${cod[0][0].toUpperCase() + cod[0].slice(1)} que j'ai … ${cod[2] === "p" ? "étaient" : "était"} super. » (${pp.replace(/é$/, "er").replace(/it$/, "ire").replace(/is$/, "endre").replace(/vu$/, "voir").replace(/ert$/, "rir").replace(/i$/, "ir")})` : `« J'ai … ${cod[0]} hier. » (participe de ${pp})`;
      return F("accords", `Complète : ${phrase}`, bon, [acc(pp, "f", "p"), acc(pp, "m", "p"), acc(pp, "f", "s"), pp], avant ? `Avec avoir, le participe s'accorde avec le COD placé AVANT le verbe : « que » reprend « ${cod[0]} ».` : `Avec avoir, pas d'accord avec le sujet, ni avec un COD placé après le verbe.`);
    },
    function homophones() {
      const it = P([
        ["Il … parti à la plage.", "est", ["et", "ait", "es"], "« était » marche : verbe être."], ["Le chat … le chien jouent.", "et", ["est", "ait", "es"], "« et puis » marche : conjonction."],
        ["Elle … un vélo rouge.", "a", ["à", "as", "ah"], "« avait » marche : verbe avoir."], ["Il va … Paris.", "à", ["a", "as", "ah"], "« avait » ne marche pas : préposition."],
        ["Ils … partis tôt.", "sont", ["son", "sons", "sonts"], "« étaient » marche : verbe être."], ["Il range … cartable.", "son", ["sont", "sons", "s'ont"], "« mon » marche : déterminant possessif."],
        ["… dit que tu as raison.", "On", ["Ont", "Ont-ils", "Om"], "« il » marche : pronom."], ["Ils … gagné le match.", "ont", ["on", "onts", "om"], "« avaient » marche : verbe avoir."],
        ["Regarde … nuages là-bas !", "ces", ["ses", "c'est", "s'est"], "On montre : « ces » démonstratif (« ce nuage »)."], ["Il cherche … lunettes.", "ses", ["ces", "c'est", "s'est"], "« les siennes » : possessif."],
        ["… ma maison.", "C'est", ["S'est", "Ses", "Ces"], "« cela est » : c'est."], ["Il … blessé en tombant.", "s'est", ["c'est", "ses", "ces"], "Verbe pronominal « se blesser »."],
        ["Tu veux du thé … du café ?", "ou", ["où", "oû", "houx"], "« ou bien » marche."], ["… vas-tu ?", "Où", ["Ou", "Oû", "Houx"], "Question de lieu : où."],
        ["Il … lave les mains.", "se", ["ce", "ceux", "sa"], "Verbe pronominal : « je me lave »."], ["… livre est à moi.", "Ce", ["Se", "Ceux", "Sa"], "Devant un nom : déterminant démonstratif."],
        ["Je … ai donné un conseil.", "leur", ["leurs", "leures", "l'heure"], "Devant un verbe : pronom invariable."], ["Ils promènent … chiens.", "leurs", ["leur", "l'heure", "leures"], "Devant un nom pluriel : déterminant, s'accorde."],
        ["Il … peut pas venir.", "ne", ["n'", "nœud", "nez"], "Négation : ne … pas."], ["Il … faire mieux.", "peut", ["peu", "peux", "peut-être"], "« pouvait » marche : verbe pouvoir."],
        ["Il mange très … .", "peu", ["peut", "peux", "peue"], "« beaucoup » (contraire) : adverbe."], ["Pose-le … , sur la table.", "là", ["la", "l'a", "lah"], "« ici » marche : adverbe de lieu."],
        ["Il … vue hier.", "l'a", ["la", "là", "l'as"], "« l'avait » marche."], ["Il pense … ses vacances.", "à", ["a", "as", "ah"], "Préposition."],
        ["Quel… belle journée !", "Quelle", ["Quel", "Qu'elle", "Quels"], "Déterminant exclamatif accordé avec « journée »."], ["Je crois … viendra.", "qu'elle", ["quelle", "quel", "qu'el"], "« qu'il » marche : que + elle."],
        ["Il faut … la vérité.", "dire", ["dit", "dis", "dîtes"], "Après « il faut » : infinitif (remplace par « prendre »)."], ["Il a … la porte.", "fermé", ["fermer", "fermait", "fermez"], "Après « a » : participe passé (remplace par « pris »)."],
      ]);
      return F("orthographe", `Complète : « ${it[0]} »`, it[1], it[2], `${it[3]} Astuce : remplacer par un autre mot pour vérifier.`);
    },
    function classes() {
      const it = P([
        ["Il marche lentement.", "lentement", "adverbe"], ["Une grande maison.", "grande", "adjectif qualificatif"], ["Leurs amis sont là.", "Leurs", "déterminant possessif"], ["Je les vois.", "les", "pronom personnel"],
        ["Il part car il pleut.", "car", "conjonction de coordination"], ["Il part quand il pleut.", "quand", "conjonction de subordination"], ["Il vient avec moi.", "avec", "préposition"],
        ["Le livre que je lis.", "que", "pronom relatif"], ["Je sais que tu viens.", "que", "conjonction de subordination"], ["Cette idée est bonne.", "Cette", "déterminant démonstratif"],
        ["Celle-ci est bonne.", "Celle-ci", "pronom démonstratif"], ["Plusieurs élèves rient.", "Plusieurs", "déterminant indéfini"], ["Personne n'est venu.", "Personne", "pronom indéfini"],
        ["Il est très gentil.", "très", "adverbe"], ["Quelle heure est-il ?", "Quelle", "déterminant interrogatif"], ["La course fut longue.", "course", "nom commun"],
        ["Il court vite.", "court", "verbe"], ["Un pantalon court.", "court", "adjectif qualificatif"], ["Le mien est rouge.", "Le mien", "pronom possessif"], ["Deux enfants jouent.", "Deux", "déterminant numéral"],
        ["Elle chante bien.", "bien", "adverbe"], ["Le bien et le mal.", "bien", "nom commun"], ["Il a lu ce livre.", "ce", "déterminant démonstratif"], ["Donne-le-moi.", "moi", "pronom personnel"],
      ]);
      const classesL = ["adverbe", "adjectif qualificatif", "déterminant possessif", "pronom personnel", "conjonction de coordination", "conjonction de subordination", "préposition", "pronom relatif", "déterminant démonstratif", "pronom démonstratif", "déterminant indéfini", "pronom indéfini", "nom commun", "verbe", "pronom possessif", "déterminant numéral", "déterminant interrogatif"];
      const proches = classesL.filter((c) => c !== it[2] && c.split(" ")[0] !== it[2].split(" ")[0]);
      const meme = classesL.filter((c) => c !== it[2] && c.split(" ")[0] === it[2].split(" ")[0]);
      return F("classes", `« ${it[0]} » — classe grammaticale de « ${it[1]} » :`, it[2], [...melange(meme).slice(0, 1), ...melange(proches)].slice(0, 3), `La classe (nature) se trouve avec des manipulations : un déterminant accompagne un nom, un pronom le remplace, un adverbe est invariable…`);
    },
    function fonctions() {
      const it = P([
        ["Le chien de Paul aboie.", "Le chien de Paul", "sujet"], ["Il mange une pomme.", "une pomme", "COD"], ["Il parle à sa mère.", "à sa mère", "COI"], ["Il semble fatigué.", "fatigué", "attribut du sujet"],
        ["Chaque matin, il court.", "Chaque matin", "complément de phrase (circonstanciel)"], ["Un pull en laine.", "en laine", "complément du nom"], ["Une belle robe.", "belle", "épithète"],
        ["Je le trouve drôle.", "drôle", "attribut du COD"], ["Il offre des fleurs à Julie.", "à Julie", "COS (second complément)"], ["Elle reste calme.", "calme", "attribut du sujet"],
        ["Le gâteau a été mangé par Léo.", "par Léo", "complément d'agent"], ["Il va à l'école.", "à l'école", "complément du verbe (lieu)"], ["Dans la forêt, les oiseaux chantent.", "Dans la forêt", "complément de phrase (circonstanciel)"],
        ["Ils ont élu Marie déléguée.", "déléguée", "attribut du COD"], ["Il pense à ses vacances.", "à ses vacances", "COI"], ["Paul, mon voisin, est boulanger.", "mon voisin", "apposition"],
      ]);
      const L = ["sujet", "COD", "COI", "attribut du sujet", "complément de phrase (circonstanciel)", "complément du nom", "épithète", "attribut du COD", "COS (second complément)", "complément d'agent", "apposition", "complément du verbe (lieu)"];
      return F("fonctions", `« ${it[0]} » — fonction de « ${it[1]} » :`, it[2], melange(L.filter((x) => x !== it[2])), `Tests : un complément de phrase se supprime et se déplace ; un COD répond à « quoi ? » sans préposition ; un attribut suit un verbe d'état (être, sembler, paraître, rester, devenir…).`);
    },
    function subordonnees() {
      const it = P([
        ["Le garçon qui rit est mon frère.", "relative"], ["Je pense que tu as raison.", "complétive"], ["Je me demande s'il viendra.", "interrogative indirecte"], ["Quand il pleut, je lis.", "circonstancielle de temps"],
        ["Il reste parce qu'il est malade.", "circonstancielle de cause"], ["Je parle fort pour qu'il entende.", "circonstancielle de but"], ["Si tu viens, on jouera.", "circonstancielle de condition"],
        ["Bien qu'il soit tard, il travaille.", "circonstancielle de concession"], ["Il crie si fort qu'il réveille tout le monde.", "circonstancielle de conséquence"], ["La ville où je suis né est belle.", "relative"],
        ["Il veut que tu partes.", "complétive"], ["Dis-moi pourquoi tu pleures.", "interrogative indirecte"], ["Il sortit dès que la pluie cessa.", "circonstancielle de temps"], ["Le livre dont je parle est rare.", "relative"],
      ]);
      const L = ["relative", "complétive", "interrogative indirecte", "circonstancielle de temps", "circonstancielle de cause", "circonstancielle de but", "circonstancielle de condition", "circonstancielle de concession", "circonstancielle de conséquence"];
      return F("phrase", `« ${it[0]} » — la subordonnée est :`, it[1], melange(L.filter((x) => x !== it[1])), `Relative : pronom relatif (qui, que, dont, où), complète un nom. Complétive : « que » conjonction, souvent COD. Interrogative indirecte : question rapportée (si, pourquoi, quand…).`);
    },
    function phraseTypes() {
      const it = P([["Range ta chambre.", "injonctive"], ["Quel beau temps !", "exclamative"], ["Viendras-tu demain ?", "interrogative"], ["Il fait beau.", "déclarative"], ["Que tout le monde se taise !", "injonctive"], ["Est-ce que tu as faim ?", "interrogative"], ["Comme il est grand !", "exclamative"], ["Ne touche pas à ça.", "injonctive"]]);
      return F("phrase", `« ${it[0]} » est une phrase de type :`, it[1], ["déclarative", "interrogative", "injonctive", "exclamative"].filter((x) => x !== it[1]), `Quatre types : déclarative, interrogative, injonctive (ordre, conseil), exclamative. Les formes (négative, passive, emphatique…) se combinent avec les types.`);
    },
    function figures() {
      const it = P([
        ["Il est rusé comme un renard.", "comparaison"], ["Cette femme est une perle.", "métaphore"], ["Le vent hurle dans la nuit.", "personnification"], ["Je meurs de faim.", "hyperbole"], ["Ce n'est pas mauvais.", "litote"],
        ["Il nous a quittés (il est mort).", "euphémisme"], ["Une obscure clarté.", "oxymore"], ["Boire un verre.", "métonymie"], ["Paris est grand, Paris est beau, Paris est vivant.", "anaphore"], ["Il fait chaud l'hiver, froid l'été.", "antithèse"],
        ["Ses yeux sont des étoiles.", "métaphore"], ["Les arbres pleurent sous la pluie.", "personnification"], ["Un silence assourdissant.", "oxymore"], ["Je te l'ai dit mille fois.", "hyperbole"], ["Il est blanc comme neige.", "comparaison"],
      ]);
      const L = ["comparaison", "métaphore", "personnification", "hyperbole", "litote", "euphémisme", "oxymore", "métonymie", "anaphore", "antithèse"];
      return F("figures", `« ${it[0]} » est :`, it[1], melange(L.filter((x) => x !== it[1])), `Comparaison = outil (comme, tel…) ; métaphore = sans outil ; litote = dire moins pour suggérer plus ; euphémisme = adoucir ; hyperbole = exagérer ; oxymore = deux mots contraires accolés.`);
    },
    function lexique() {
      const t = R(0, 2);
      if (t === 0) { const it = P([["re-", "répétition", "refaire"], ["dé-", "contraire, séparation", "défaire"], ["in-", "négation", "inutile"], ["pré-", "avant", "prévoir"], ["anti-", "contre", "antivol"], ["sur-", "au-dessus, excès", "surcharger"], ["sous-", "en dessous", "sous-marin"], ["mal-", "mal, mauvais", "malheureux"], ["co-", "avec", "coéquipier"], ["trans-", "à travers", "transporter"]]);
        return F("lexique", `Dans « ${it[2]} », le préfixe « ${it[0]} » exprime :`, it[1], ["répétition", "contraire, séparation", "négation", "avant", "contre", "au-dessus, excès", "en dessous", "avec", "petit"].filter((x) => x !== it[1]).sort(() => Math.random() - 0.5), `Le préfixe se place avant le radical et en modifie le sens ; il ne change pas la classe du mot.`); }
      if (t === 1) { const it = P([["-able", "possibilité", "lavable"], ["-ette", "petit (diminutif)", "fillette"], ["-eur", "celui qui fait l'action", "chanteur"], ["-ment", "manière (adverbe)", "rapidement"], ["-age", "action", "lavage"], ["-ier", "métier ou arbre", "pommier"], ["-té", "qualité (nom)", "beauté"], ["-iser", "rendre, faire devenir", "moderniser"]]);
        return F("lexique", `Dans « ${it[2]} », le suffixe « ${it[0]} » indique :`, it[1], ["possibilité", "petit (diminutif)", "celui qui fait l'action", "manière (adverbe)", "action", "qualité (nom)", "répétition"].filter((x) => x !== it[1]).sort(() => Math.random() - 0.5), `Le suffixe se place après le radical et change souvent la classe du mot (laver → lavable : verbe → adjectif).`); }
      const it = P([["terre", "atterrir, terrain, enterrer", ["sol, planète, monde", "taire, tard, tir", "mer, ciel, air"]], ["dent", "dentiste, dentition, édenté", ["bouche, langue, lèvre", "dans, dense, danse", "mordre, mâcher, croquer"]], ["mer", "marin, maritime, amerrir", ["vague, plage, sable", "mère, maire, mère-grand", "bateau, port, phare"]], ["lait", "laitier, allaiter, laitage", ["vache, crème, beurre", "laid, laie, lai", "fromage, yaourt, fromager"]], ["nuit", "nocturne, nuitée, minuit", ["lune, étoile, sommeil", "nuire, nuance, nu", "soir, obscurité, rêve"]]]);
      return F("lexique", `Lesquels sont de la même famille que « ${it[0]} » ?`, it[1], it[2], `Une famille de mots partage le même radical (parfois modifié : nuit → nocturne). Un champ lexical regroupe des mots d'un même thème sans radical commun.`);
    },
    function valeurs() {
      const it = P([["La Terre tourne autour du Soleil.", "présent de vérité générale"], ["Je t'écris de Lyon.", "présent d'énonciation"], ["En 1789, le peuple prend la Bastille.", "présent de narration"], ["Je pars demain.", "présent à valeur de futur proche"], ["Qui vole un œuf vole un bœuf.", "présent de vérité générale"], ["Tous les matins, il boit un café.", "présent d'habitude"], ["Je viens de finir.", "présent à valeur de passé récent"]]);
      return F("valeurs", `« ${it[0]} » — valeur du présent :`, it[1], ["présent de vérité générale", "présent d'énonciation", "présent de narration", "présent à valeur de futur proche", "présent d'habitude", "présent à valeur de passé récent"].filter((x) => x !== it[1]).sort(() => Math.random() - 0.5), `Le présent n'exprime pas toujours le moment où l'on parle : on regarde le contexte (date, adverbe, proverbe…).`);
    },
    function voixPassive() {
      const s = P([["Le chat", "la souris", "mange", "est mangée", "f"], ["Le vent", "les feuilles", "emporte", "sont emportées", "fp"], ["Les élèves", "le texte", "lisent", "est lu", "m"], ["La maîtresse", "les cahiers", "corrige", "sont corrigés", "mp"]]);
      return F("phrase", `Mets à la voix passive : « ${s[0]} ${s[2]} ${s[1]}. »`, `${s[1][0].toUpperCase() + s[1].slice(1)} ${s[3]} par ${s[0].toLowerCase()}.`, [`${s[1][0].toUpperCase() + s[1].slice(1)} ${s[3].split(" ")[0]} ${s[2]} par ${s[0].toLowerCase()}.`, `${s[0]} ${s[3]} par ${s[1]}.`, `${s[1][0].toUpperCase() + s[1].slice(1)} a été ${s[3].split(" ")[1]} par ${s[0].toLowerCase()}.`], `Le COD devient sujet, le verbe devient « être » (au même temps) + participe accordé, le sujet devient complément d'agent.`);
    },
    function didacLecture() {
      const it = P([["Un élève de CP lit « lac » au lieu de « cal ». Il travaille surtout :", "le décodage (ordre des lettres)", ["la compréhension", "le vocabulaire", "la fluence seule"]], ["Un élève lit bien à voix haute mais ne sait pas raconter l'histoire. Il faut travailler :", "la compréhension (rappel du récit, inférences)", ["le décodage", "l'orthographe", "la conjugaison"]], ["Frapper dans les mains pour chaque syllabe de « papillon » travaille :", "la conscience phonologique", ["la compréhension", "le principe alphabétique écrit", "le lexique"]], ["Un élève écrit « le shat » pour « le chat ». Son écriture est :", "phonétiquement plausible : il connaît le son, pas encore la graphie", ["sans lien avec l'oral", "une erreur de grammaire", "une erreur de lecture"]], ["La lecture à voix haute de l'enseignant (albums) en maternelle développe surtout :", "la compréhension et le vocabulaire", ["le décodage", "l'orthographe", "la calligraphie"]], ["Un élève lit 25 mots par minute en fin de CE1 (attendu ≈ 70). C'est un problème de :", "fluence", ["compréhension seule", "conjugaison", "vocabulaire"]]]);
      return F("didac", it[0], it[1], it[2], `Lire = décoder × comprendre (Gough). On identifie la composante en difficulté pour cibler l'aide.`);
    },
    function didacGenerale() {
      const it = P([["Évaluer en début de séquence pour connaître les acquis s'appelle une évaluation :", "diagnostique", ["sommative", "certificative", "normative"]], ["Évaluer pendant l'apprentissage pour ajuster s'appelle une évaluation :", "formative", ["sommative", "certificative", "diagnostique"]], ["Le CM1, le CM2 et la 6e forment :", "le cycle 3", ["le cycle 2", "le cycle 4", "le cycle 1"]], ["Le CP, le CE1 et le CE2 forment :", "le cycle 2", ["le cycle 3", "le cycle 1", "le cycle 4"]], ["Un PAP (plan d'accompagnement personnalisé) concerne surtout :", "les troubles des apprentissages (dys)", ["les élèves en situation de handicap avec MDPH", "les maladies chroniques (allergies…)", "les élèves allophones"]], ["Un PAI concerne :", "un problème de santé (allergie, asthme, diabète…)", ["un trouble dys", "un handicap reconnu par la MDPH", "un élève précoce"]], ["Le PPS est établi par :", "la MDPH (handicap)", ["le directeur seul", "les parents seuls", "l'enseignant seul"]], ["La « zone proximale de développement » est un concept de :", "Vygotski", ["Piaget", "Montessori", "Freinet"]], ["La pédagogie Freinet est connue pour :", "l'imprimerie, la correspondance, le texte libre", ["le matériel sensoriel", "les cours magistraux", "la dictée quotidienne"]]]);
      return D(it[0], it[1], it[2], `Repère de didactique générale et de système éducatif.`);
    },
  ];

  // ===================================== HISTOIRE-GÉO-EMC =====================================
  const EV = [
    ["la bataille d'Alésia", -52, "antiquite"], ["la chute de l'Empire romain d'Occident", 476, "antiquite"], ["le baptême de Clovis (vers)", 496, "antiquite"], ["le couronnement de Charlemagne", 800, "antiquite"],
    ["l'avènement d'Hugues Capet", 987, "antiquite"], ["la bataille de Hastings", 1066, "antiquite"], ["le début de la première croisade", 1096, "antiquite"], ["la bataille de Bouvines", 1214, "antiquite"],
    ["le début de la guerre de Cent Ans", 1337, "antiquite"], ["la mort de Jeanne d'Arc", 1431, "antiquite"], ["la prise de Constantinople par les Ottomans", 1453, "moderne"], ["l'arrivée de Christophe Colomb en Amérique", 1492, "moderne"],
    ["la bataille de Marignan", 1515, "moderne"], ["l'ordonnance de Villers-Cotterêts", 1539, "moderne"], ["le massacre de la Saint-Barthélemy", 1572, "moderne"], ["l'édit de Nantes", 1598, "moderne"],
    ["l'assassinat d'Henri IV", 1610, "moderne"], ["le début du règne personnel de Louis XIV", 1661, "moderne"], ["la révocation de l'édit de Nantes", 1685, "moderne"], ["la prise de la Bastille", 1789, "contemp"],
    ["la proclamation de la Ire République", 1792, "contemp"], ["l'exécution de Louis XVI", 1793, "contemp"], ["le sacre de Napoléon Ier", 1804, "contemp"], ["la bataille de Waterloo", 1815, "contemp"],
    ["l'abolition définitive de l'esclavage en France", 1848, "contemp"], ["la proclamation de la IIIe République", 1870, "contemp"], ["la loi Ferry sur l'école gratuite, laïque et obligatoire", 1882, "contemp"], ["la loi de séparation des Églises et de l'État", 1905, "contemp"],
    ["le début de la Première Guerre mondiale", 1914, "contemp"], ["l'armistice de la Première Guerre mondiale", 1918, "contemp"], ["le début de la Seconde Guerre mondiale", 1939, "contemp"], ["l'appel du 18 juin du général de Gaulle", 1940, "contemp"],
    ["le débarquement de Normandie", 1944, "contemp"], ["la fin de la Seconde Guerre mondiale en Europe", 1945, "contemp"], ["le premier vote des femmes en France", 1945, "contemp"], ["la Déclaration universelle des droits de l'homme", 1948, "contemp"],
    ["le traité de Rome (CEE)", 1957, "contemp"], ["la naissance de la Ve République", 1958, "contemp"], ["la chute du mur de Berlin", 1989, "contemp"], ["la Convention internationale des droits de l'enfant", 1989, "contemp"],
    ["la mise en circulation des pièces et billets en euros", 2002, "contemp"], ["la bataille de Verdun", 1916, "contemp"], ["le Front populaire", 1936, "contemp"], ["la mort de Louis XIV", 1715, "moderne"],
  ];
  const siecle = (a) => (a < 0 ? `${Math.ceil(-a / 100)}e siècle av. J.-C.` : `${Math.ceil(a / 100) === 1 ? "Ier" : Math.ceil(a / 100) + "e"} siècle`);
  const romains = (k) => { const T = [[10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]]; let s = ""; T.forEach(([v, r]) => { while (k >= v) { s += r; k -= v; } }); return s; };
  const siecleR = (a) => (a < 0 ? `${romains(Math.ceil(-a / 100))}e s. av. J.-C.` : `${romains(Math.ceil(a / 100))}${Math.ceil(a / 100) === 1 ? "er" : "e"} siècle`);
  const REG = [["Auvergne-Rhône-Alpes", "Lyon"], ["Bourgogne-Franche-Comté", "Dijon"], ["Bretagne", "Rennes"], ["Centre-Val de Loire", "Orléans"], ["Corse", "Ajaccio"], ["Grand Est", "Strasbourg"], ["Hauts-de-France", "Lille"], ["Île-de-France", "Paris"], ["Normandie", "Rouen"], ["Nouvelle-Aquitaine", "Bordeaux"], ["Occitanie", "Toulouse"], ["Pays de la Loire", "Nantes"], ["Provence-Alpes-Côte d'Azur", "Marseille"]];
  const PAYS = [["Allemagne", "Berlin"], ["Espagne", "Madrid"], ["Italie", "Rome"], ["Portugal", "Lisbonne"], ["Belgique", "Bruxelles"], ["Pays-Bas", "Amsterdam"], ["Pologne", "Varsovie"], ["Autriche", "Vienne"], ["Suède", "Stockholm"], ["Grèce", "Athènes"], ["Irlande", "Dublin"], ["Danemark", "Copenhague"], ["Hongrie", "Budapest"], ["Roumanie", "Bucarest"], ["Finlande", "Helsinki"], ["Tchéquie", "Prague"]];
  const PERSO = [["Vercingétorix", "chef gaulois vaincu à Alésia", "antiquite"], ["Charlemagne", "empereur couronné en 800", "antiquite"], ["Hugues Capet", "fondateur de la dynastie capétienne", "antiquite"], ["Jeanne d'Arc", "héroïne de la guerre de Cent Ans", "antiquite"], ["Louis IX (Saint Louis)", "roi croisé du XIIIe siècle, réputé pour sa justice", "antiquite"],
    ["François Ier", "roi de la Renaissance, vainqueur à Marignan", "moderne"], ["Henri IV", "roi de l'édit de Nantes", "moderne"], ["Louis XIV", "le Roi-Soleil, monarchie absolue, Versailles", "moderne"], ["Gutenberg", "inventeur de l'imprimerie à caractères mobiles", "moderne"], ["Voltaire", "philosophe des Lumières", "moderne"],
    ["Napoléon Bonaparte", "empereur, auteur du Code civil", "contemp"], ["Victor Schœlcher", "artisan de l'abolition de l'esclavage en 1848", "contemp"], ["Jules Ferry", "ministre des lois scolaires de 1881-1882", "contemp"], ["Jean Jaurès", "socialiste pacifiste assassiné en 1914", "contemp"], ["Charles de Gaulle", "chef de la France libre, fondateur de la Ve République", "contemp"], ["Simone Veil", "ministre de la loi sur l'IVG (1975), présidente du Parlement européen", "contemp"], ["Jean Moulin", "unificateur de la Résistance intérieure", "contemp"]];
  const hg = [
    function dateEvenement() {
      const e = P(EV), faux = melange(EV.filter((x) => Math.abs(x[1] - e[1]) > 4)).slice(0, 3).map((x) => x[1]);
      const ecr = (a) => (a < 0 ? `${-a} av. J.-C.` : String(a));
      return H(e[2], `En quelle année : ${e[0]} ?`, ecr(e[1]), faux.map(ecr), `${e[0][0].toUpperCase() + e[0].slice(1)} : ${ecr(e[1])} (${siecle(e[1])}).`);
    },
    function evenementDate() {
      const e = P(EV), faux = melange(EV.filter((x) => x[1] !== e[1])).slice(0, 3).map((x) => x[0]);
      return H(e[2], `Quel événement date de ${e[1] < 0 ? -e[1] + " av. J.-C." : e[1]} ?`, e[0], faux, `${e[1]} : ${e[0]}.`);
    },
    function plusAncien() {
      const l = melange(EV).slice(0, 4); if (new Set(l.map((x) => x[1])).size < 4) return plusAncien();
      const s = l.slice().sort((a, b) => a[1] - b[1]);
      return H(s[0][2], `Lequel de ces événements est le plus ancien ?`, s[0][0], s.slice(1).map((x) => x[0]), `Ordre : ${s.map((x) => `${x[0]} (${x[1]})`).join(" → ")}.`);
    },
    function siecleQ() {
      const a = P([R(101, 2025), R(1200, 1999)]), c = Math.ceil(a / 100);
      return H(a >= 1789 ? "contemp" : a >= 1492 ? "moderne" : "antiquite", `L'année ${a} appartient au :`, siecleR(a), [siecleR(a + 100), siecleR(a - 100), siecleR(a + 200)], `Siècle = nombre de centaines + 1 (sauf les années « rondes ») : ${a} → ${c}e siècle. Ex. : 1515 → XVIe, 1900 → XIXe, 1901 → XXe.`);
    },
    function personnage() {
      const p = P(PERSO);
      if (Math.random() < 0.5) return H(p[2], `${p[1][0].toUpperCase() + p[1].slice(1)} :`, p[0], melange(PERSO.filter((x) => x !== p)).slice(0, 3).map((x) => x[0]), `${p[0]} : ${p[1]}.`);
      return H(p[2], `Qui était ${p[0]} ?`, p[1], melange(PERSO.filter((x) => x !== p)).slice(0, 3).map((x) => x[1]), `${p[0]} : ${p[1]}.`);
    },
    function regions() {
      const r = P(REG);
      if (Math.random() < 0.5) return H("geo", `Chef-lieu de la région ${r[0]} :`, r[1], melange(REG.filter((x) => x !== r)).slice(0, 3).map((x) => x[1]), `Depuis 2016, 13 régions métropolitaines. ${r[0]} → ${r[1]}.`);
      return H("geo", `${r[1]} est le chef-lieu de :`, r[0], melange(REG.filter((x) => x !== r)).slice(0, 3).map((x) => x[0]), `${r[1]} → ${r[0]}.`);
    },
    function capitales() {
      const p = P(PAYS);
      return H("geo", `${p[0]} — capitale :`, p[1], melange(PAYS.filter((x) => x !== p)).slice(0, 3).map((x) => x[1]), `${p[0]} : ${p[1]} (pays de l'Union européenne).`);
    },
    function geoFrance() {
      const it = P([["Le plus long fleuve de France", "la Loire", ["la Seine", "le Rhône", "la Garonne"]], ["Le fleuve qui traverse Paris", "la Seine", ["la Loire", "le Rhône", "la Garonne"]], ["Le fleuve qui se jette en Méditerranée", "le Rhône", ["la Seine", "la Loire", "la Garonne"]], ["Le fleuve de Bordeaux", "la Garonne", ["la Loire", "le Rhône", "la Seine"]], ["Le massif du mont Blanc", "les Alpes", ["les Pyrénées", "le Massif central", "le Jura"]], ["La chaîne entre la France et l'Espagne", "les Pyrénées", ["les Alpes", "les Vosges", "le Jura"]], ["Les volcans d'Auvergne appartiennent au", "Massif central", ["Jura", "Alpes", "Vosges"]], ["Le climat de Marseille", "méditerranéen", ["océanique", "continental", "montagnard"]], ["Le climat de Brest", "océanique", ["méditerranéen", "continental", "tropical"]], ["Le climat de Strasbourg", "semi-continental", ["méditerranéen", "océanique", "tropical"]], ["Le DROM situé en Amérique du Sud", "la Guyane", ["La Réunion", "Mayotte", "la Martinique"]], ["Le DROM de l'océan Indien proche de Madagascar (à l'est)", "La Réunion", ["la Guyane", "la Guadeloupe", "la Martinique"]]]);
      return H("geo", `${it[0]} :`, it[1], it[2], `Repère de géographie de la France.`);
    },
    function geoMonde() {
      const it = P([["Le continent le plus peuplé", "l'Asie", ["l'Afrique", "l'Europe", "l'Amérique"]], ["Le plus grand océan", "l'océan Pacifique", ["l'océan Atlantique", "l'océan Indien", "l'océan Arctique"]], ["L'océan entre l'Europe et l'Amérique", "l'océan Atlantique", ["l'océan Pacifique", "l'océan Indien", "la mer Méditerranée"]], ["Le pays le plus peuplé du monde (depuis 2023)", "l'Inde", ["la Chine", "les États-Unis", "l'Indonésie"]], ["La ligne qui sépare les hémisphères Nord et Sud", "l'équateur", ["le méridien de Greenwich", "le tropique du Cancer", "le cercle polaire"]], ["Une carte au 1/10 000 par rapport à une carte au 1/1 000 000 est à", "plus grande échelle (plus détaillée)", ["plus petite échelle", "la même échelle", "une échelle impossible"]], ["Les trajets quotidiens domicile-travail s'appellent", "les mobilités pendulaires", ["les migrations", "l'exode rural", "le tourisme"]], ["Une couronne de lotissements autour d'une ville", "l'espace périurbain", ["le centre-ville", "l'espace rural isolé", "la banlieue industrielle portuaire"]]]);
      return H("geo", `${it[0]} :`, it[1], it[2], `Repère de géographie.`);
    },
    function emc() {
      const it = P([["Qui vote les lois ?", "le Parlement (Assemblée nationale + Sénat)", ["le Président", "le Gouvernement", "le Conseil constitutionnel"]], ["Qui élit le maire ?", "le conseil municipal", ["les habitants directement", "le préfet", "le Sénat"]], ["Durée du mandat présidentiel", "5 ans", ["7 ans", "6 ans", "4 ans"]], ["Durée du mandat d'un député", "5 ans", ["6 ans", "7 ans", "3 ans"]], ["Durée du mandat d'un sénateur", "6 ans", ["5 ans", "9 ans", "7 ans"]], ["Âge du droit de vote", "18 ans", ["16 ans", "21 ans", "20 ans"]], ["Les symboles de la République", "drapeau tricolore, Marseillaise, Marianne, devise, 14 Juillet", ["la croix, l'aigle, le lys", "le coq seulement", "la couronne et le sceptre"]], ["La loi sur la laïcité de l'État", "1905", ["1789", "1882", "1958"]], ["La Charte de la laïcité à l'école", "2013", ["1905", "1989", "2004"]], ["Les élèves élus au conseil d'école (ou délégués) apprennent", "la représentation et l'engagement", ["la sanction", "la compétition", "l'obéissance seule"]], ["Le harcèlement se définit par", "la répétition, le rapport de force et l'intention de nuire", ["une dispute isolée", "un désaccord entre amis", "une bagarre unique"]], ["Qui dirige le Gouvernement ?", "le Premier ministre", ["le président du Sénat", "le maire de Paris", "le président de l'Assemblée"]], ["Article 1er de la Constitution : la France est une République", "indivisible, laïque, démocratique et sociale", ["fédérale, religieuse et libérale", "monarchique et sociale", "impériale et laïque"]]]);
      return H("emc", `${it[0]} :`, it[1], it[2], `Repère d'EMC (institutions, valeurs et symboles).`);
    },
    function didacHG() {
      const it = P([["Pour qu'une frise chronologique aide vraiment les élèves, il faut :", "respecter une échelle (une même durée = une même longueur)", ["mettre le plus de dates possible", "l'éviter avant le collège", "ranger les événements par importance"]], ["Partir d'un exemple localisé puis généraliser, en géographie, c'est :", "l'étude de cas", ["le croquis", "la leçon magistrale", "le récit"]], ["Un document « source » en histoire est :", "une trace produite à l'époque étudiée", ["un résumé du manuel", "un texte écrit par l'enseignant", "une carte actuelle"]], ["Face à un document, la première question à faire se poser aux élèves :", "nature, auteur, date (qui ? quand ? pour qui ?)", ["combien de lignes ?", "est-il joli ?", "quelle est la note ?"]], ["Au cycle 2, l'histoire-géo s'enseigne dans :", "« Questionner le monde »", ["« Histoire-géographie » dès le CP", "les mathématiques", "l'EPS"]], ["Une carte mentale ou un croquis de synthèse sert à :", "organiser et mémoriser les notions", ["remplacer la leçon", "noter la présentation", "occuper les élèves rapides"]]]);
      return H("didac", it[0], it[1], it[2], `Didactique de l'histoire-géographie : démarche d'enquête, documents critiqués, repères construits.`);
    },
  ];

  // ============ GÉNÉRATEURS COMBINATOIRES (demande de Clément du 16/12/2026) ============
  // « Trop de répétitions de la même question exactement : je connais des réponses par cœur plutôt que la
  // méthode. » Les phrases sont désormais assemblées à partir de listes (sujets, verbes, compléments,
  // prénoms…) : des centaines à des milliers de variantes par exercice, pour travailler la méthode.
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const voy = (s) => /^[aeéèêiouhâîôœ]/i.test(s);
  const que = (s) => (voy(s) ? "qu'" : "que ") + s;
  const si = (s) => (/^ils?\b/.test(s) ? "s'" : "si ") + s;
  const PRE = [["Léa", "f"], ["Hugo", "m"], ["Inès", "f"], ["Tom", "m"], ["Jade", "f"], ["Noé", "m"], ["Emma", "f"], ["Sami", "m"], ["Lina", "f"], ["Paul", "m"], ["Chloé", "f"], ["Yanis", "m"]];
  const ER2 = ["chanter", "parler", "marcher", "jouer", "danser", "travailler", "nager", "crier", "rêver", "voyager", "pleurer", "sauter", "dessiner", "rentrer", "arriver"];

  // ---------- FRANÇAIS ----------
  const francaisPlus = [
    function accordSujetVerbe() {
      // [sujet, personne, personne qui piège (accord avec le mot le plus proche)]
      const s = P([["Le chien des voisins", 2, 5], ["Les enfants de la classe", 5, 2], ["La maîtresse de mes cousins", 2, 5], ["Les élèves de ma sœur", 5, 2], ["Le bruit des vagues", 2, 5], ["Les amis de Paul", 5, 2],
        ["Mes amis et moi", 3, 5], ["Toi et ta sœur", 4, 1], ["Ton frère et toi", 4, 2], ["Lucas et Inès", 5, 2], ["Chacun des joueurs", 2, 5], ["Le groupe de touristes", 2, 5], ["On", 2, 3],
        ["Les parents d'Emma", 5, 2], ["L'équipe des garçons", 2, 5], ["Les élèves que je connais", 5, 0], ["C'est moi qui", 0, 2], ["C'est toi qui", 1, 2], ["Ce sont eux qui", 5, 2], ["Nous, les enfants,", 3, 5], ["Le directeur des écoles", 2, 5], ["Les feuilles de l'arbre", 5, 2]]);
      const v = P([...ER2.slice(0, 12), "finir", "grandir", "réussir", "réfléchir", "partir", "venir", "aller"]), t = P(["pr", "im", "fu"]), adv = { pr: "aujourd'hui", im: "autrefois", fu: "demain" }[t];
      const bon = conj(v, t, s[1]);
      return F("accords", `Complète avec « ${v} » ${t === "pr" ? "au présent" : t === "im" ? "à l'imparfait" : "au futur"} : « ${s[0]} … ${adv}. »`, bon, [conj(v, t, s[2]), conj(v, t, s[1] === 2 ? 5 : s[1] === 5 ? 2 : (s[1] + 3) % 6), ...melange([0, 1, 2, 3, 4, 5].map((k) => conj(v, t, k)))].filter((x) => x !== bon),
        `Le verbe s'accorde avec le noyau du sujet (« qui est-ce qui ${conj(v, t, 2)} ? »), pas avec le mot le plus proche. Ici, personne : ${PERS[s[1]]} → ${bon}.`);
    },
    function accordAdjectif() {
      // [masc. sing., fém. sing., masc. plur., fém. plur.] + sujets adaptés au sens
      const A = [
        [["heureux", "heureuse", "heureux", "heureuses"], "h"], [["gentil", "gentille", "gentils", "gentilles"], "h"], [["jaloux", "jalouse", "jaloux", "jalouses"], "h"], [["inquiet", "inquiète", "inquiets", "inquiètes"], "h"],
        [["rêveur", "rêveuse", "rêveurs", "rêveuses"], "h"], [["actif", "active", "actifs", "actives"], "h"], [["malin", "maligne", "malins", "malignes"], "h"], [["muet", "muette", "muets", "muettes"], "h"], [["sérieux", "sérieuse", "sérieux", "sérieuses"], "h"],
        [["blanc", "blanche", "blancs", "blanches"], "c"], [["long", "longue", "longs", "longues"], "c"], [["frais", "fraîche", "frais", "fraîches"], "c"], [["sec", "sèche", "secs", "sèches"], "c"], [["ancien", "ancienne", "anciens", "anciennes"], "c"],
        [["complet", "complète", "complets", "complètes"], "c"], [["original", "originale", "originaux", "originales"], "c"], [["nouveau", "nouvelle", "nouveaux", "nouvelles"], "hc"], [["vieux", "vieille", "vieux", "vieilles"], "hc"], [["doux", "douce", "doux", "douces"], "hc"],
        [["orange", "orange", "orange", "orange"], "c"], [["marron", "marron", "marron", "marron"], "c"], [["bleu clair", "bleu clair", "bleu clair", "bleu clair"], "c"], [["génial", "géniale", "géniaux", "géniales"], "hc"], [["gros", "grosse", "gros", "grosses"], "hc"],
      ];
      const SH = [["La petite fille", 1], ["Les garçons", 2], ["Mes cousines", 3], ["Ton frère", 0], ["Les élèves", 2], ["Ma voisine", 1], ["Ces dames", 3], ["Le boulanger", 0]];
      const SC = [["La robe", 1], ["Les rideaux", 2], ["Ces chaussures", 3], ["Le manteau", 0], ["Les écharpes", 3], ["Ce pull", 0], ["Cette valise", 1], ["Les murs", 2], ["La maison", 1], ["Les vélos", 2]];
      const a = P(A), s = P(a[1] === "h" ? SH : a[1] === "c" ? SC : [...SH, ...SC]), k = s[1], pl = k >= 2;
      const verbe = P(pl ? ["sont", "semblent", "paraissent", "restent", "deviennent"] : ["est", "semble", "paraît", "reste", "devient"]);
      const inv = a[0][0] === a[0][3];
      const w = a[0][0];
      return F("accords", `Complète avec « ${w} » : « ${s[0]} ${verbe} … . »`, a[0][k], inv ? [w.replace(/^(\S+)/, "$1s").replace(" clair", " clairs"), w + "s", w.replace(/^(\S+)/, "$1e")].filter((x) => x !== w) : [...a[0], w.replace(/x$/, "s"), a[0][1] + (a[0][1].endsWith("s") ? "" : "s")].filter((x) => x !== a[0][k]),
        inv ? `« ${a[0][0]} » est un nom employé comme adjectif de couleur (ou un adjectif de couleur composé) : il reste invariable.` : `Attribut du sujet : il s'accorde avec « ${s[0].toLowerCase()} » (${k % 2 ? "féminin" : "masculin"} ${pl ? "pluriel" : "singulier"}) → ${a[0][k]}.`);
    },
    function accordParticipe() {
      // [infinitif, participe, COD possibles [GN, genre, nombre]]
      const V = [["lire", "lu", [["les livres", "m", "p"], ["la lettre", "f", "s"], ["les histoires", "f", "p"], ["le journal", "m", "s"]]], ["écrire", "écrit", [["la lettre", "f", "s"], ["les poèmes", "m", "p"], ["les cartes", "f", "p"], ["le message", "m", "s"]]],
        ["prendre", "pris", [["les photos", "f", "p"], ["la décision", "f", "s"], ["les billets", "m", "p"], ["le train", "m", "s"]]], ["mettre", "mis", [["la robe", "f", "s"], ["les chaussures", "f", "p"], ["les gants", "m", "p"]]],
        ["faire", "fait", [["les erreurs", "f", "p"], ["la tarte", "f", "s"], ["les devoirs", "m", "p"], ["le gâteau", "m", "s"]]], ["ouvrir", "ouvert", [["la porte", "f", "s"], ["les fenêtres", "f", "p"], ["les cadeaux", "m", "p"]]],
        ["peindre", "peint", [["la maison", "f", "s"], ["les murs", "m", "p"], ["les chaises", "f", "p"]]], ["construire", "construit", [["la cabane", "f", "s"], ["les maisons", "f", "p"], ["le pont", "m", "s"]]],
        ["voir", "vu", [["les étoiles", "f", "p"], ["la mer", "f", "s"], ["les films", "m", "p"]]], ["offrir", "offert", [["la montre", "f", "s"], ["les fleurs", "f", "p"], ["les jouets", "m", "p"]]],
        ["choisir", "choisi", [["la couleur", "f", "s"], ["les livres", "m", "p"], ["les robes", "f", "p"]]], ["apprendre", "appris", [["la leçon", "f", "s"], ["les poésies", "f", "p"], ["les tables", "f", "p"]]],
        ["perdre", "perdu", [["la clé", "f", "s"], ["les clés", "f", "p"], ["les gants", "m", "p"]]], ["cueillir", "cueilli", [["les fleurs", "f", "p"], ["la rose", "f", "s"], ["les cerises", "f", "p"]]],
        ["manger", "mangé", [["les pommes", "f", "p"], ["la tarte", "f", "s"], ["les gâteaux", "m", "p"]]], ["conduire", "conduit", [["la voiture", "f", "s"], ["les camions", "m", "p"]]],
        ["dire", "dit", [["les mots", "m", "p"], ["la vérité", "f", "s"], ["les phrases", "f", "p"]]], ["recevoir", "reçu", [["la lettre", "f", "s"], ["les cadeaux", "m", "p"], ["les invitations", "f", "p"]]],
        ["vendre", "vendu", [["la maison", "f", "s"], ["les vélos", "m", "p"]]], ["préparer", "préparé", [["la soupe", "f", "s"], ["les crêpes", "f", "p"], ["les sandwichs", "m", "p"]]]];
      const [inf, pp, cods] = P(V), c = P(cods), S = P([["j'", "ai"], ["tu", "as"], ["il", "a"], ["elle", "a"], ["nous", "avons"], ["vous", "avez"], ["ils", "ont"]]);
      const sav = S[0] === "j'" ? "j'ai" : `${S[0]} ${S[1]}`, nom = c[0].replace(/^(le|la|les) /, ""), cadre = R(0, 3);
      const accorde = acc(pp, c[1], c[2]);
      let phrase, bon, ex;
      if (cadre === 0) { phrase = `Voici ${c[0]} ${que(sav)} … .`; bon = accorde; ex = `« que » reprend « ${c[0]} », COD placé avant le verbe : on accorde.`; }
      else if (cadre === 1) { phrase = `${cap(sav)} … ${c[0]} hier.`; bon = pp; ex = `Le COD « ${c[0]} » est placé après le verbe : pas d'accord.`; }
      else if (cadre === 2) { const pro = c[2] === "p" ? "les" : "l'"; phrase = `${cap(c[0])}, ${S[0] === "j'" ? "je" : S[0]} ${pro}${pro === "les" ? " " : ""}${S[1]} … hier.`; bon = accorde; ex = `Le pronom « ${pro} » (= ${c[0]}) est un COD placé avant le verbe : on accorde.`; }
      else { const ql = { ms: "Quel", fs: "Quelle", mp: "Quels", fp: "Quelles" }[c[1] + c[2]], inv = P(["as-tu", "avez-vous", "a-t-il", "a-t-elle", "ont-ils"]); phrase = `${ql} ${nom} ${inv} … ?`; bon = accorde; ex = `« ${ql.toLowerCase()} ${nom} » est le COD, placé avant le verbe : on accorde.`; }
      return F("accords", `Complète avec le participe passé de « ${inf} » : « ${phrase} »`, bon, [acc(pp, "f", "p"), acc(pp, "m", "p"), acc(pp, "f", "s"), pp, inf].filter((x) => x !== bon), `Avec avoir : on cherche le COD (${sav.replace(/^j'ai/, "j'ai")} ${pp} quoi ?) et sa place. ${ex}`);
    },
    function accordEtre() {
      const S = [["Léa", "f", "s", 2], ["Hugo", "m", "s", 2], ["Mes sœurs", "f", "p", 5], ["Les garçons", "m", "p", 5], ["Inès et Paul", "m", "p", 5], ["Nous (des filles)", "f", "p", 3], ["Vous (Madame)", "f", "s", 4], ["Mes tantes", "f", "p", 5], ["Ma grand-mère", "f", "s", 2], ["Mes cousins", "m", "p", 5], ["Ta cousine", "f", "s", 2], ["Les enfants", "m", "p", 5]];
      const V = [["arriver", "arrivé"], ["partir", "parti"], ["tomber", "tombé"], ["venir", "venu"], ["rentrer", "rentré"], ["sortir", "sorti"], ["rester", "resté"], ["naître", "né"], ["monter", "monté"], ["descendre", "descendu"], ["aller", "allé"], ["devenir", "devenu"]];
      const s = P(S), v = P(V), aux = ["suis", "es", "est", "sommes", "êtes", "sont"][s[3]], bon = acc(v[1], s[1], s[2]);
      const sujet = s[0].replace(/ \(.*\)/, "");
      return F("accords", `Passé composé de « ${v[0]} » : « ${sujet} ${aux} … hier. »${s[0].includes("(") ? ` ${s[0].match(/\(.*\)/)[0]}` : ""}`, bon, [v[1], acc(v[1], "f", "p"), acc(v[1], "m", "p"), acc(v[1], "f", "s"), v[0]].filter((x) => x !== bon), `Avec l'auxiliaire être, le participe s'accorde avec le sujet (${s[1] === "f" ? "féminin" : "masculin"} ${s[2] === "p" ? "pluriel" : "singulier"}). Avec « vous » de politesse, on accorde avec la personne réelle.`);
    },
    function homophonesPlus() {
      const p = P(PRE), p2 = P(PRE.filter((x) => x !== p)), v = P(ER2);
      const pp = v.slice(0, -2) + "é";
      const L = [
        () => [`${p[0]} … ${P(["un vélo rouge", "faim", "peur du noir", "une idée", "deux sœurs", "raison"])}.`, "a", ["à", "as", "ah"], "On peut dire « avait » : c'est le verbe avoir."],
        () => [`${p[0]} va … ${P(["la piscine", "Paris", "l'école", "la plage", "Lyon", "la boulangerie"])}.`, "à", ["a", "as", "ah"], "On ne peut pas dire « avait » : c'est la préposition à."],
        () => [`${p[0]} … ${P(["en retard", "ici", "dans le jardin", "malade", "triste", "calme"])}.`, "est", ["et", "ai", "es"], "On peut dire « était » : verbe être."],
        () => [`${p[0]} … ${p2[0]} jouent ensemble.`, "et", ["est", "es", "ai"], "On peut dire « et puis » : conjonction de coordination."],
        () => [`${p[0]} range … ${P(["cartable", "vélo", "manteau", "livre", "bureau"])}.`, "son", ["sont", "sons", "s'ont"], "On peut dire « mon » : déterminant possessif."],
        () => [`Les enfants … ${P(["partis", "contents", "en retard", "dans la cour", "fatigués"])}.`, "sont", ["son", "sons", "s'ont"], "On peut dire « étaient » : verbe être."],
        () => [`… ${P(["joue", "mange", "part", "chante", "lit"])} ${P(["ensemble", "ce soir", "tôt", "dehors"])}.`, "On", ["Ont", "Om", "On n'"], "On peut dire « il » : pronom."],
        () => [`Ils … ${P(["gagné", "fini", "perdu", "commencé"])} la partie.`, "ont", ["on", "onts", "om"], "On peut dire « avaient » : verbe avoir."],
        () => [`${p[0]} cherche … ${P(["lunettes", "clés", "gants", "cahiers", "chaussettes"])}.`, "ses", ["ces", "c'est", "s'est"], "« les siennes » : déterminant possessif."],
        () => [`Regarde … ${P(["nuages", "oiseaux", "bateaux", "étoiles"])} là-bas !`, "ces", ["ses", "c'est", "s'est"], "On montre : déterminant démonstratif (au singulier : « ce nuage »)."],
        () => [`… ${P(["mon livre", "l'heure de partir", "très joli", "ma place"])}.`, "C'est", ["S'est", "Ses", "Ces"], "On peut dire « cela est » : c'est."],
        () => [`Il … ${P(["trompé", "perdu", "blessé", "levé tôt", "caché"])}.`, "s'est", ["c'est", "ses", "ces"], "Verbe pronominal : « je me suis trompé, il s'est trompé »."],
        () => [`Tu préfères ${P(["le thé", "la mer", "le judo", "lire"])} … ${P(["le café", "la montagne", "la danse", "dessiner"])} ?`, "ou", ["où", "oû", "houx"], "On peut dire « ou bien » : choix."],
        () => [`… ${P(["vas-tu ?", "habites-tu ?", "sont mes clés ?", "est le chat ?"])}`, "Où", ["Ou", "Oû", "Houx"], "Question de lieu : où."],
        () => [`${p[0]} … ${P(["lave les mains", "cache derrière le mur", "lève tôt", "prépare pour l'école"])}.`, "se", ["ce", "ceux", "sa"], "Verbe pronominal : « je me lave, il se lave »."],
        () => [`… ${P(["livre", "gâteau", "jardin", "chemin"])} me plaît.`, "Ce", ["Se", "Ceux", "Sa"], "Devant un nom : déterminant démonstratif."],
        () => [`Je … ${P(["donne un conseil", "parle souvent", "prête mon vélo", "écris une lettre"])}.`, "leur", ["leurs", "leures", "l'heure"], "Devant un verbe : pronom personnel, toujours invariable."],
        () => [`Ils rangent … ${P(["jouets", "affaires", "livres", "vêtements"])}.`, "leurs", ["leur", "l'heure", "leures"], "Devant un nom pluriel : déterminant possessif, il prend un s."],
        () => [`Ils ont pris … ${P(["voiture", "temps", "goûter"])}.`, "leur", ["leurs", "l'heure", "leures"], "Devant un nom singulier : déterminant possessif sans s."],
        () => [`${P(["Pose-le", "Reste", "Attends-moi"])} …, ${P(["sur la table", "près de la porte", "sans bouger"])}.`, "là", ["la", "l'a", "las"], "On peut dire « ici » : adverbe de lieu."],
        () => [`Sa sœur ? Il … ${P(["vue", "appelée", "aidée", "attendue"])} hier.`, "l'a", ["la", "là", "l'as"], "On peut dire « l'avait » : pronom + verbe avoir."],
        () => [`${p[0]} ferme … ${P(["porte", "fenêtre", "boîte", "valise"])}.`, "la", ["là", "l'a", "las"], "Devant un nom : déterminant (article)."],
        () => [`Il … ${P(["venir demain", "gagner", "réussir", "nous aider"])}.`, "peut", ["peu", "peux", "peut-être"], "On peut dire « pouvait » : verbe pouvoir (il peut)."],
        () => [`Tu … ${P(["venir demain", "gagner", "réussir", "m'aider"])}.`, "peux", ["peut", "peu", "peue"], "Verbe pouvoir avec tu : tu peux."],
        () => [`Il ${P(["mange", "dort", "parle", "lit"])} très … .`, "peu", ["peut", "peux", "peue"], "Contraire de « beaucoup » : adverbe."],
        () => [`${p[0]} a … ${P(["ce matin", "hier", "longtemps", "avec ses amis"])}. (${v})`, pp, [v, pp.slice(0, -1) + "ait", pp + "s"], "Après l'auxiliaire avoir : participe passé (on remplace par « vendu »)."],
        () => [`${p[0]} va … ${P(["ce soir", "demain", "avec ses amis", "tout à l'heure"])}. (${v})`, v, [pp, pp + "s", v.slice(0, -2) + "ez"], "Après « aller » : infinitif (on remplace par « vendre »)."],
        () => [`Il faut … ${P(["maintenant", "plus souvent", "ensemble"])}. (${v})`, v, [pp, v.slice(0, -2) + "ez", pp + "s"], "Après « il faut » : infinitif (on remplace par « prendre »)."],
        () => [`… ${P(["belle journée", "drôle d'histoire", "bonne idée"])} !`, "Quelle", ["Quel", "Qu'elle", "Quelles"], "Déterminant exclamatif accordé avec le nom féminin singulier."],
        () => [`… ${P(["beau temps", "joli chat", "bon gâteau"])} !`, "Quel", ["Quelle", "Qu'elle", "Quels"], "Déterminant exclamatif accordé avec le nom masculin singulier."],
        () => [`Je crois … ${P(["viendra", "a raison", "est partie", "dort"])}.`, "qu'elle", ["quelle", "quel", "qu'el"], "On peut dire « qu'il » : que + elle."],
        () => [`Il travaille … ${P(["la journée", "la semaine", "la nuit"])}.`, "toute", ["tout", "tous", "toutes"], "Devant un nom féminin singulier : toute."],
        () => [`Il se lève tôt … ${P(["les jours", "les matins", "les dimanches"])}.`, "tous", ["tout", "toute", "toutes"], "Devant un nom masculin pluriel : tous."],
        () => [`${p[0]} arrose … ${P(["les fleurs", "les plantes", "les tomates"])}.`, "toutes", ["tous", "tout", "toute"], "Devant un nom féminin pluriel : toutes."],
        () => [`${p[0]} … ${P(["son manteau", "la table", "ses gants"])}.`, "met", ["mes", "mais", "mets"], "Verbe mettre à la 3e personne : il met."],
        () => [`Il fait froid, … ${p[0]} sort quand même.`, "mais", ["mes", "met", "mai"], "Conjonction de coordination (opposition)."],
        () => [`J'ai perdu … ${P(["clés", "lunettes", "gants"])}.`, "mes", ["mais", "met", "mets"], "On peut dire « tes » : déterminant possessif."],
        () => [`Donne-moi …, s'il te plaît.`, "ça", ["sa", "çà", "ç'a"], "On peut dire « cela » : pronom démonstratif."],
        () => [`${p[0]} range … ${P(["chambre", "trousse", "valise"])}.`, "sa", ["ça", "çà", "s'a"], "On peut dire « ma » : déterminant possessif."],
        () => [`Il n'aime … ${P(["le thé", "le lait"])} … ${P(["le café", "le chocolat"])}.`.replace(/ … /, " ni ").replace(" …", " ni"), "ni", ["n'y", "nid", "nie"], "Négation qui relie deux éléments : ni … ni."],
      ];
      const it = P(L)();
      if (it[1] === "ni") return F("orthographe", `« Il n'aime ni le thé ni le café. » Le mot « ni » est :`, "une conjonction de coordination (négation)", ["le pronom y précédé de ne", "un nom", "un adverbe de lieu"], "« n'y » = ne + y (« je n'y vais pas ») ; « ni … ni » coordonne deux éléments niés.");
      return F("orthographe", `Complète : « ${it[0]} »`, it[1], it[2], `${it[3]} Astuce : remplacer par un autre mot pour vérifier.`);
    },
    function classesPlus() {
      const N = P([["chien", "chiens", "m"], ["chienne", "chiennes", "f"], ["jument", "juments", "f"], ["canard", "canards", "m"], ["chat", "chats", "m"], ["vache", "vaches", "f"], ["lapin", "lapins", "m"], ["tortue", "tortues", "f"], ["cheval", "chevaux", "m"], ["renard", "renards", "m"], ["poule", "poules", "f"], ["chèvre", "chèvres", "f"], ["mouton", "moutons", "m"], ["biche", "biches", "f"]]);
      const pl = Math.random() < 0.45;
      const DS = [["le", "la", "déterminant article défini"], ["un", "une", "déterminant article indéfini"], ["ce", "cette", "déterminant démonstratif"], ["mon", "ma", "déterminant possessif"], ["chaque", "chaque", "déterminant indéfini"], ["notre", "notre", "déterminant possessif"]];
      const DP = [["les", "déterminant article défini"], ["des", "déterminant article indéfini"], ["ces", "déterminant démonstratif"], ["leurs", "déterminant possessif"], ["plusieurs", "déterminant indéfini"], ["deux", "déterminant numéral"], ["quelques", "déterminant indéfini"], ["trois", "déterminant numéral"]];
      const d = pl ? P(DP) : P(DS), det = pl ? d[0] : N[2] === "m" ? d[0] : d[1], dcl = pl ? d[1] : d[2];
      const A = P([["roux", "rousse", "roux", "rousses"], ["noir", "noire", "noirs", "noires"], ["curieux", "curieuse", "curieux", "curieuses"], ["affamé", "affamée", "affamés", "affamées"], ["blanc", "blanche", "blancs", "blanches"], ["joyeux", "joyeuse", "joyeux", "joyeuses"], ["peureux", "peureuse", "peureux", "peureuses"], ["gris", "grise", "gris", "grises"]]);
      const adj = A[(N[2] === "f" ? 1 : 0) + (pl ? 2 : 0)];
      const V = P([["court", "courent"], ["dort", "dorment"], ["mange", "mangent"], ["joue", "jouent"], ["saute", "sautent"], ["attend", "attendent"]]), verbe = pl ? V[1] : V[0];
      const adv = P(["souvent", "tranquillement", "vite", "toujours", "longtemps", "encore"]);
      const PR = P([["dans", "le jardin"], ["sous", "la table"], ["derrière", "le mur"], ["vers", "la forêt"], ["sur", "le canapé"], ["devant", "la porte"], ["près de", "la maison"], ["pendant", "la nuit"]]);
      const CJ = P([["mais", "conjonction de coordination"], ["car", "conjonction de coordination"], ["quand", "conjonction de subordination"], ["parce qu'", "conjonction de subordination"], ["lorsqu'", "conjonction de subordination"], ["et", "conjonction de coordination"], ["puisqu'", "conjonction de subordination"]]);
      const suite = P(["il pleut", "il fait beau", "il fait nuit"]);
      const avecCj = Math.random() < 0.35;
      const phrase = `${cap(det)} ${pl ? N[1] : N[0]} ${adj} ${verbe} ${adv} ${PR[0]} ${PR[1]}${avecCj ? ` ${CJ[0]}${CJ[0].endsWith("'") ? "" : " "}${suite}` : ""}.`;
      const cibles = [[det, dcl], [pl ? N[1] : N[0], "nom commun"], [adj, "adjectif qualificatif"], [verbe, "verbe"], [adv, "adverbe"], [PR[0], "préposition"]];
      if (avecCj) cibles.push([CJ[0].replace("'", "e").replace("parce qu", "parce que").replace("parce quee", "parce que"), CJ[1]]);
      const c = P(cibles);
      const L = ["adverbe", "adjectif qualificatif", "déterminant possessif", "pronom personnel", "conjonction de coordination", "conjonction de subordination", "préposition", "pronom relatif", "déterminant démonstratif", "déterminant article défini", "déterminant article indéfini", "déterminant indéfini", "déterminant numéral", "nom commun", "verbe", "pronom indéfini"];
      const fam = c[1].split(" ")[0], meme = L.filter((x) => x !== c[1] && x.split(" ")[0] === fam), autres = L.filter((x) => x.split(" ")[0] !== fam);
      return F("classes", `« ${phrase} » — classe grammaticale de « ${c[0]} » :`, c[1], [...melange(meme).slice(0, 1), ...melange(autres)].slice(0, 3),
        { "nom commun": "Un nom peut être précédé d'un déterminant.", "verbe": "Un verbe se conjugue (on change le temps : il courait).", "adjectif qualificatif": "L'adjectif s'accorde avec le nom et peut se supprimer.", "adverbe": "L'adverbe est invariable et modifie le verbe (on peut le supprimer).", "préposition": "La préposition est invariable et introduit un complément.", "conjonction de coordination": "Mais, ou, et, donc, or, ni, car : elle relie deux éléments de même fonction.", "conjonction de subordination": "Elle introduit une proposition subordonnée (quand, parce que, puisque…)." }[c[1]] || "Déterminant : il accompagne le nom et en précise le genre, le nombre et la valeur (défini, possessif, démonstratif…).");
    },
    function fonctionsPlus() {
      const S = P([["Le petit garçon", "m", "s", ["petit", "épithète"]], ["La fille de la voisine", "f", "s", ["de la voisine", "complément du nom"]], ["Les élèves de CM2", "m", "p", ["de CM2", "complément du nom"]], ["Mon frère", "m", "s"], ["Les jeunes filles", "f", "p", ["jeunes", "épithète"]], ["Ma cousine", "f", "s"], ["Lucas", "m", "s"], ["Les enfants", "m", "p"], ["La nouvelle maîtresse", "f", "s", ["nouvelle", "épithète"]]]);
      const pl = S[2] === "p";
      const cct = P(["Ce matin", "Chaque soir", "Le mercredi", "Pendant les vacances", "En hiver", "Souvent"]), ccl = P(["dans le jardin", "à la maison", "dans la cour", "au parc", "à l'école"]);
      const T = R(0, 6);
      let phrase, cibles = [[S[0], "sujet"]];
      if (S[3]) cibles.push(S[3]);
      const avecCct = Math.random() < 0.5;
      if (T === 0) { const [v, cods] = P([[["mange", "mangent"], ["une pomme", "des cerises", "son goûter"]], [["lit", "lisent"], ["un livre", "le journal", "une histoire"]], [["dessine", "dessinent"], ["une maison", "un arbre", "un dragon"]], [["regarde", "regardent"], ["les oiseaux", "la mer", "un film"]], [["prépare", "préparent"], ["un gâteau", "le repas", "une surprise"]]]); const cod = P(cods);
        phrase = `${S[0]} ${v[+pl]} ${cod} ${ccl}`; cibles.push([cod, "COD"], [ccl, "complément de phrase (circonstanciel)"]); }
      else if (T === 1) { const [v, ps] = P([[["parle", "parlent"], ["à sa grand-mère", "à son voisin", "à la maîtresse"]], [["pense", "pensent"], ["à ses vacances", "à son ami", "à son anniversaire"]], [["obéit", "obéissent"], ["à ses parents", "au règlement"]], [["téléphone", "téléphonent"], ["à sa tante", "à son père"]], [["rêve", "rêvent"], ["de ses vacances", "d'un voyage"]], [["se souvient", "se souviennent"], ["de cette histoire", "de ce voyage"]]]); const coi = P(ps);
        phrase = `${S[0]} ${v[+pl]} ${coi} ${ccl}`; cibles.push([coi, "COI"], [ccl, "complément de phrase (circonstanciel)"]); }
      else if (T === 2) { const [v, cods, coss] = P([[["offre", "offrent"], ["des fleurs", "un livre", "un dessin"], ["à sa mère", "à son amie", "à la maîtresse"]], [["prête", "prêtent"], ["son vélo", "une gomme", "ses crayons"], ["à son frère", "à un camarade"]], [["envoie", "envoient"], ["une lettre", "une carte postale"], ["à sa cousine", "à son grand-père"]], [["raconte", "racontent"], ["une histoire", "une blague"], ["aux enfants", "à sa sœur"]]]); const cod = P(cods), cos = P(coss);
        phrase = `${S[0]} ${v[+pl]} ${cod} ${cos}`; cibles.push([cod, "COD"], [cos, "COS (second complément)"]); }
      else if (T === 3) { const v = P([["est", "sont"], ["semble", "semblent"], ["reste", "restent"], ["devient", "deviennent"], ["paraît", "paraissent"]]), a = P([["content", "contente"], ["fatigué", "fatiguée"], ["calme", "calme"], ["heureux", "heureuse"], ["sérieux", "sérieuse"], ["prudent", "prudente"]]);
        let att = S[1] === "f" ? a[1] : a[0]; if (pl && !/[sx]$/.test(att)) att += "s";
        phrase = `${S[0]} ${v[+pl]} ${att}`; cibles.push([att, "attribut du sujet"]); }
      else if (T === 4) { const ch = P([["Le gâteau", "mangé", "m", "s"], ["La lettre", "écrite", "f", "s"], ["Les fleurs", "cueillies", "f", "p"], ["Les murs", "peints", "m", "p"], ["La tarte", "préparée", "f", "s"], ["Les cahiers", "corrigés", "m", "p"]]), ag = P(["par les enfants", "par ma sœur", "par le jardinier", "par Paul", "par la maîtresse"]);
        phrase = `${ch[0]} ${ch[3] === "p" ? "est" : "est"} ${ch[1]} ${ag}`.replace(/^(Les .*?) est/, "$1 sont"); cibles = [[ch[0], "sujet"], [ag, "complément d'agent"]]; }
      else if (T === 5) { const n = P(PRE), ap = P(n[1] === "f" ? ["ma meilleure amie", "une excellente nageuse", "la fille du boulanger", "la capitaine de l'équipe"] : ["mon voisin", "le fils du boulanger", "un excellent nageur", "le capitaine de l'équipe"]);
        phrase = `${n[0]}, ${ap}, ${P(["arrive demain", "habite ici", "gagne souvent", "part en vacances"])}`; cibles = [[n[0], "sujet"], [ap, "apposition"]]; }
      else { const [v, cod, att] = P([[["trouve", "trouvent"], "ce film", P(["drôle", "long", "ennuyeux"])], [["juge", "jugent"], "cette idée", P(["excellente", "dangereuse"])], [["croit", "croient"], "le chemin", P(["sûr", "facile"])], [["rend", "rendent"], "la maîtresse", P(["heureuse", "fière"])]]);
        phrase = `${S[0]} ${v[+pl]} ${cod} ${att}`; cibles.push([cod, "COD"], [att, "attribut du COD"]); }
      if (avecCct && T !== 5) {
        const m1 = phrase.match(/^(Le|La|Les|Mon|Ma) /);
        if (m1) { const bas = (t) => (phrase.startsWith(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t); cibles = cibles.map(([t, l]) => [bas(t), l]); phrase = phrase.charAt(0).toLowerCase() + phrase.slice(1); }
        phrase = `${cct}, ${phrase}`; cibles.push([cct, "complément de phrase (circonstanciel)"]);
      }
      phrase += ".";
      const c = P(cibles);
      const L = ["sujet", "COD", "COI", "attribut du sujet", "complément de phrase (circonstanciel)", "complément du nom", "épithète", "attribut du COD", "COS (second complément)", "complément d'agent", "apposition"];
      return F("fonctions", `« ${phrase} » — fonction de « ${c[0]} » :`, c[1], melange(L.filter((x) => x !== c[1])),
        { "sujet": "Sujet : « C'est … qui » + verbe ; il commande l'accord du verbe.", "COD": "COD : répond à « quoi ? / qui ? » sans préposition ; on peut le remplacer par le, la, les.", "COI": "COI : introduit par une préposition (à, de) ; remplaçable par lui, leur, en, y.", "COS (second complément)": "COS : second complément d'un verbe qui en a déjà un (donner quelque chose À quelqu'un).", "attribut du sujet": "Attribut : après un verbe d'état (être, sembler, devenir, rester, paraître), il s'accorde avec le sujet.", "attribut du COD": "Attribut du COD : il qualifie le COD par l'intermédiaire du verbe (je trouve ce film DRÔLE) ; on ne peut pas le supprimer sans changer le sens.", "complément de phrase (circonstanciel)": "Complément de phrase : on peut le supprimer et le déplacer.", "complément du nom": "Complément du nom : il complète un nom, souvent introduit par de, en, à.", "épithète": "Épithète : adjectif placé directement à côté du nom, sans verbe.", "complément d'agent": "Complément d'agent : dans une phrase passive, il fait l'action (introduit par « par »).", "apposition": "Apposition : groupe détaché par des virgules, qui désigne la même réalité que le nom." }[c[1]]);
    },
    function subordonneesPlus() {
      const PROP = [["il pleut", "il pleuve"], ["tu viens", "tu viennes"], ["le train part", "le train parte"], ["elle finit son travail", "elle finisse son travail"], ["nous partons", "nous partions"], ["les enfants dorment", "les enfants dorment"], ["tu as raison", "tu aies raison"], ["il fait froid", "il fasse froid"], ["ils sont prêts", "ils soient prêts"], ["vous comprenez", "vous compreniez"], ["la nuit tombe", "la nuit tombe"], ["mon frère arrive", "mon frère arrive"]];
      const MAIN = ["je reste à la maison", "nous jouons aux cartes", "il met son manteau", "elle lit un livre", "les oiseaux se taisent", "je prépare le dîner", "Paul attend devant l'école"];
      const p = P(PROP), m = P(MAIN), t = R(0, 9);
      let ph, lab;
      if (t === 0) { const c = P(["Quand", "Lorsque", "Dès que", "Pendant que"]); ph = `${c === "Lorsque" && voy(p[0]) ? "Lorsqu'" + p[0] : c === "Dès que" || c === "Pendant que" ? c.replace(/que$/, "") + que(p[0]) : c + " " + p[0]}, ${m}.`; lab = "circonstancielle de temps"; }
      else if (t === 1) { const c = P(["parce", "puis"]); ph = `${cap(m)} ${c === "parce" ? "parce " + que(p[0]) : (voy(p[0]) ? "puisqu'" : "puisque ") + p[0]}.`; lab = "circonstancielle de cause"; }
      else if (t === 2) { const b = P([["Je parle fort", "il m'entende"], ["La maîtresse écrit au tableau", "les élèves puissent lire"], ["Il se lève tôt", "nous ayons le temps de partir"], ["Elle explique encore", "tu comprennes"], ["Je ferme la fenêtre", "le chat ne sorte pas"]]); ph = `${b[0]} ${P(["pour", "afin"])} ${que(b[1])}.`; lab = "circonstancielle de but"; }
      else if (t === 3) { ph = `${cap(si(p[0]))}, ${m}.`; lab = "circonstancielle de condition"; }
      else if (t === 4) { const c = P(["Bien", "Quoi"]); ph = `${c === "Bien" ? "Bien " + que(p[1]) : (voy(p[1]) ? "Quoiqu'" : "Quoique ") + p[1]}, ${m}.`; lab = "circonstancielle de concession"; }
      else if (t === 5) { const c = P([["Il crie si fort", "il réveille tout le monde"], ["Elle court si vite", "personne ne la rattrape"], ["Il fait tellement chaud", "nous restons à l'ombre"], ["Le film était si long", "je me suis endormi"]]); ph = `${c[0]} ${que(c[1])}.`; lab = "circonstancielle de conséquence"; }
      else if (t === 6) { const r = P([["Le livre", "que je lis", "est passionnant"], ["La maison", "où j'habite", "est grande"], ["L'ami", "dont je te parle", "arrive demain"], ["Le garçon", "qui rit", "est mon frère"], ["Les fleurs", "que tu as cueillies", "sentent bon"], ["Le film", "dont tout le monde parle", "sort demain"], ["La ville", "où il est né", "est loin d'ici"], ["La dame", "qui chante", "est ma voisine"], ["Le chemin", "que nous prenons", "est étroit"], ["L'outil", "dont j'ai besoin", "est cassé"]]); ph = `${r[0]} ${r[1]} ${r[2]}.`; lab = "relative"; }
      else if (t === 7) { ph = `${P(["Je pense", "Il croit", "Nous savons", "Elle dit", "Je vois bien", "Tu sais"])} ${que(p[0])}.`; lab = "complétive"; }
      else if (t === 8) { ph = `${P(["Je veux", "Il faut", "J'aimerais", "Elle souhaite", "Je doute"])} ${que(p[1])}.`; lab = "complétive"; }
      else { const c = P(["si", "pourquoi", "quand", "comment"]); ph = `${P(["Je me demande", "Il ignore", "Dis-moi", "Je ne sais pas"])} ${c === "si" ? si(p[0]) : c + " " + p[0]}.`; lab = "interrogative indirecte"; }
      const L = ["relative", "complétive", "interrogative indirecte", "circonstancielle de temps", "circonstancielle de cause", "circonstancielle de but", "circonstancielle de condition", "circonstancielle de concession", "circonstancielle de conséquence"];
      return F("phrase", `« ${ph} » — la subordonnée est :`, lab, melange(L.filter((x) => x !== lab)), `On regarde le mot qui l'introduit et sa fonction : relative (qui, que, dont, où + complète un nom) ; complétive (que, COD du verbe) ; interrogative indirecte (si, pourquoi…, question rapportée) ; circonstancielle (quand, parce que, pour que, si, bien que, si… que).`);
    },
    function voixPassivePlus() {
      const V = P([["regarder", [["le film", "m", "s"], ["les étoiles", "f", "p"], ["la mer", "f", "s"]]], ["préparer", [["le repas", "m", "s"], ["les gâteaux", "m", "p"], ["la tarte", "f", "s"]]], ["ranger", [["la chambre", "f", "s"], ["les jouets", "m", "p"], ["les assiettes", "f", "p"]]], ["laver", [["la voiture", "f", "s"], ["les assiettes", "f", "p"], ["le chien", "m", "s"]]], ["dessiner", [["la maison", "f", "s"], ["les arbres", "m", "p"]]], ["arroser", [["les fleurs", "f", "p"], ["le jardin", "m", "s"]]], ["corriger", [["les cahiers", "m", "p"], ["la dictée", "f", "s"]]], ["porter", [["le sac", "m", "s"], ["les valises", "f", "p"]]]]);
      const sj = P([["le chat", 2], ["les enfants", 5], ["ma sœur", 2], ["le jardinier", 2], ["les élèves", 5], ["la maîtresse", 2], ["mon père", 2]]);
      const c = P(V[1]), t = P(["pr", "im", "fu", "pc"]), pp = acc(V[0].slice(0, -2) + "é", c[1], c[2]), pl = c[2] === "p";
      const actif = t === "pc" ? `${["", "", "a", "", "", "ont"][sj[1]]} ${V[0].slice(0, -2)}é` : conj(V[0], t, sj[1]);
      const etre = { pr: pl ? "sont" : "est", im: pl ? "étaient" : "était", fu: pl ? "seront" : "sera", pc: pl ? "ont été" : "a été" }[t];
      const bon = `${cap(c[0])} ${etre} ${pp} par ${sj[0]}.`;
      return F("phrase", `Mets à la voix passive : « ${cap(sj[0])} ${actif} ${c[0]}. »`, bon, [`${cap(c[0])} ${etre} ${V[0].slice(0, -2)}é par ${sj[0]}.`.replace(bon, `${cap(c[0])} ${pl ? "sont" : "est"} ${V[0].slice(0, -2)}és par ${sj[0]}.`), `${cap(c[0])} ${{ pr: pl ? "étaient" : "était", im: pl ? "sont" : "est", fu: pl ? "sont" : "est", pc: pl ? "étaient" : "était" }[t]} ${pp} par ${sj[0]}.`, `${cap(sj[0])} ${etre.replace("sont", "est")} ${pp} par ${c[0]}.`],
        `Le COD (${c[0]}) devient sujet ; « être » se met au temps du verbe actif (${{ pr: "présent", im: "imparfait", fu: "futur", pc: "passé composé" }[t]} → ${etre}) ; le participe s'accorde avec le nouveau sujet ; l'ancien sujet devient complément d'agent.`);
    },
    function figuresPlus() {
      const it = P([
        ["Il est rusé comme un renard.", "comparaison"], ["Cette femme est une perle.", "métaphore"], ["Le vent hurle dans la nuit.", "personnification"], ["Je meurs de faim.", "hyperbole"], ["Ce n'est pas mauvais.", "litote"], ["Il nous a quittés.", "euphémisme"],
        ["Une obscure clarté.", "oxymore"], ["Boire un verre.", "métonymie"], ["Il fait chaud l'hiver, froid l'été.", "antithèse"], ["Ses yeux sont des étoiles.", "métaphore"], ["Les arbres pleurent sous la pluie.", "personnification"], ["Un silence assourdissant.", "oxymore"],
        ["Je te l'ai dit mille fois.", "hyperbole"], ["Il est blanc comme neige.", "comparaison"], ["Va, je ne te hais point.", "litote"], ["Les non-voyants.", "euphémisme"], ["Lire un Zola.", "métonymie"], ["La ville dort.", "personnification"],
        ["Ce garçon est une montagne de muscles.", "métaphore"], ["Ses cheveux ressemblent à des fils d'or.", "comparaison"], ["Un océan de larmes.", "hyperbole"], ["Une douce violence.", "oxymore"], ["Tout Paris est venu.", "métonymie"], ["Il n'est pas très malin.", "litote"],
        ["Mon cœur est un violon.", "métaphore"], ["Elle chante tel un rossignol.", "comparaison"], ["Le soleil nous sourit.", "personnification"], ["Il a disparu.", "euphémisme"], ["L'Élysée a réagi.", "métonymie"], ["C'est un géant de deux mètres… et quelle force !", "hyperbole"],
        ["Rome, l'unique objet de mon ressentiment ! Rome à qui vient ton bras d'immoler mon amant ! Rome qui t'a vu naître…", "anaphore"], ["Moi président, je… ; moi président, je…", "anaphore"], ["Je vis, je meurs ; je me brûle et me noie.", "antithèse"], ["Le jour et la nuit, la joie et la peine.", "antithèse"],
        ["Le temps est un voleur.", "métaphore"], ["Il est fort comme un bœuf.", "comparaison"], ["La mer gronde.", "personnification"], ["Je ne suis pas mécontent.", "litote"], ["Un mort-vivant.", "oxymore"], ["Il a fait son dernier voyage.", "euphémisme"],
        ["Prendre un café.", "métonymie"], ["Je l'ai attendu une éternité.", "hyperbole"], ["La lune, pareille à une pièce d'argent.", "comparaison"], ["La forêt se réveille.", "personnification"],
      ]);
      const L = ["comparaison", "métaphore", "personnification", "hyperbole", "litote", "euphémisme", "oxymore", "métonymie", "anaphore", "antithèse"];
      return F("figures", `« ${it[0]} » est :`, it[1], melange(L.filter((x) => x !== it[1])), `Comparaison : avec un outil (comme, tel, pareil à, ressembler à) ; métaphore : sans outil ; personnification : une chose agit comme un humain ; hyperbole : exagérer ; litote : dire moins pour suggérer plus ; euphémisme : adoucir ; oxymore : deux mots contraires accolés ; métonymie : le contenant pour le contenu, l'auteur pour l'œuvre ; anaphore : répétition en début de phrase ; antithèse : opposition de deux idées.`);
    },
    function lexiquePlus() {
      const t = R(0, 4);
      if (t === 0) { const it = P([["rapide", "vite", "lent"], ["courageux", "brave", "lâche"], ["joyeux", "gai", "triste"], ["calme", "paisible", "agité"], ["minuscule", "tout petit", "immense"], ["ancien", "vieux", "moderne"], ["généreux", "prodigue", "avare"], ["fragile", "délicat", "solide"], ["sombre", "obscur", "lumineux"], ["commencer", "débuter", "terminer"], ["accepter", "consentir", "refuser"], ["augmenter", "accroître", "diminuer"], ["rire", "s'esclaffer", "pleurer"], ["habile", "adroit", "maladroit"], ["bavard", "loquace", "silencieux"], ["peur", "frayeur", "courage"]]);
        return Math.random() < 0.5 ? F("lexique", `Un synonyme de « ${it[0]} » :`, it[1], [it[2], ...melange(["rouge", "maison", "parler", "jardin", "souvent", "contraire"]).slice(0, 2)], `Synonyme : mot de même sens (de même classe) ; antonyme : de sens contraire (${it[0]} / ${it[2]}).`)
          : F("lexique", `Un antonyme (contraire) de « ${it[0]} » :`, it[2], [it[1], ...melange(["rouge", "maison", "vite", "jardin", "souvent"]).slice(0, 2)], `Antonyme : sens contraire. « ${it[1]} » est un synonyme.`); }
      if (t === 1) { const it = P([["Il a la tête dans les nuages.", "sens figuré"], ["Il a mal à la tête.", "sens propre"], ["Elle a un cœur de pierre.", "sens figuré"], ["Cette maison est en pierre.", "sens propre"], ["Il brûle d'impatience.", "sens figuré"], ["Le bois brûle dans la cheminée.", "sens propre"], ["Il a avalé la nouvelle sans broncher.", "sens figuré"], ["Il a avalé sa soupe.", "sens propre"], ["C'est une pluie de compliments.", "sens figuré"], ["La pluie tombe depuis ce matin.", "sens propre"]]);
        return F("lexique", `« ${it[0]} » : l'expression est employée au :`, it[1], [it[1] === "sens propre" ? "sens figuré" : "sens propre", "sens péjoratif", "registre soutenu"], `Sens propre : sens premier, concret. Sens figuré : sens imagé construit à partir du sens propre.`); }
      if (t === 2) { const it = P([["voiture", "bagnole", "automobile"], ["argent", "fric", "fonds"], ["manger", "bouffer", "se sustenter"], ["livre", "bouquin", "ouvrage"], ["peur", "trouille", "effroi"], ["travail", "boulot", "labeur"], ["chaussures", "godasses", "souliers"], ["policier", "flic", "agent de la force publique"], ["enfant", "gamin", "bambin"], ["partir", "se tirer", "s'en aller"]]);
        const reg = P([["familier", 1], ["courant", 0], ["soutenu", 2]]);
        return F("lexique", `Parmi « ${melange(it).join(" / ")} », quel mot appartient au registre ${reg[0]} ?`, it[reg[1]], it.filter((_, k) => k !== reg[1]), `Registres : familier (${it[1]}), courant (${it[0]}), soutenu (${it[2]}). On adapte le registre à la situation de communication.`, ["aucun"]); }
      if (t === 3) { const it = P([["re-", "répétition", "refaire"], ["dé-", "contraire", "défaire"], ["in-", "négation", "inutile"], ["im-", "négation", "impossible"], ["pré-", "avant", "prévoir"], ["anti-", "contre", "antivol"], ["sur-", "au-dessus, excès", "surcharger"], ["sous-", "en dessous", "sous-marin"], ["mal-", "mauvais", "malhonnête"], ["co-", "avec", "coéquipier"], ["trans-", "à travers", "transporter"], ["para-", "protection contre", "parapluie"], ["mi-", "moitié", "mi-temps"], ["en-", "mettre dans", "encadrer"], ["-able", "possibilité", "lavable"], ["-ette", "petit", "maisonnette"], ["-eur", "celui qui fait", "nageur"], ["-age", "action", "lavage"], ["-ier", "arbre ou métier", "pommier"], ["-té", "qualité", "bonté"], ["-ment", "manière", "doucement"], ["-iste", "métier ou partisan", "dentiste"], ["-aie", "lieu planté de", "chênaie"], ["-âtre", "approximatif, péjoratif", "verdâtre"]]);
        const pf = it[0].endsWith("-") ? "préfixe" : "suffixe", L = ["répétition", "contraire", "négation", "avant", "contre", "au-dessus, excès", "en dessous", "mauvais", "avec", "à travers", "possibilité", "petit", "celui qui fait", "action", "qualité", "manière", "lieu planté de", "moitié"];
        return F("lexique", `Dans « ${it[2]} », le ${pf} « ${it[0]} » exprime :`, it[1], melange(L.filter((x) => x !== it[1])), `${pf === "préfixe" ? "Le préfixe se place avant le radical et en modifie le sens sans changer la classe du mot." : "Le suffixe se place après le radical et change souvent la classe du mot."}`); }
      const it = P([["terre", "terrain", ["terrible", "tirer", "sol"]], ["dent", "dentiste", ["danse", "dense", "bouche"]], ["mer", "marin", ["mère", "maire", "vague"]], ["lait", "laitier", ["laid", "vache", "laisser"]], ["nuit", "nocturne", ["nuire", "nuage", "soir"]], ["fleur", "floraison", ["flou", "flotter", "pétale"]], ["eau", "aquatique", ["haut", "aube", "pluie"]], ["main", "manuel", ["maintenant", "mai", "doigt"]], ["œil", "oculiste", ["œillet", "oie", "regard"]], ["pied", "pédestre", ["piège", "pièce", "chaussure"]], ["chant", "chanteur", ["champ", "chance", "musique"]], ["école", "scolaire", ["écorce", "écaille", "classe"]]]);
      return F("lexique", `Quel mot est de la même famille que « ${it[0]} » ?`, it[1], it[2], `Même famille = même radical (parfois sous une forme savante : ${it[0]} → ${it[1]}). Un mot du même thème (${it[2][2]}) appartient seulement au même champ lexical.`);
    },
    function valeursTemps() {
      const p = P(PRE)[0];
      const it = P([
        () => [`${P(["La Terre tourne autour du Soleil.", "L'eau bout à 100 °C.", "Qui vole un œuf vole un bœuf.", "Les chats sont des mammifères.", "Deux et deux font quatre."])}`, "présent de vérité générale"],
        () => [`${P(["Chaque matin", "Tous les soirs", "Le dimanche", "Chaque été"])}, ${p} ${P(["boit un chocolat", "promène son chien", "fait du vélo", "lit avant de dormir"])}.`, "présent d'habitude"],
        () => [`En ${P(["1789", "1492", "1515", "1804"])}, ${P(["le peuple prend la Bastille", "Christophe Colomb arrive en Amérique", "François Ier remporte la bataille de Marignan", "Napoléon se fait sacrer empereur"])}.`, "présent de narration (historique)"],
        () => [`${P(["Je pars demain.", "Le train arrive dans cinq minutes.", "Nous déménageons la semaine prochaine."])}`, "présent à valeur de futur proche"],
        () => [`${P(["Je sors à l'instant de la piscine.", "Il arrive juste de Lyon.", "Je viens de finir mes devoirs."])}`, "présent à valeur de passé récent"],
        () => [`${P(["Regarde, il neige !", "Je t'écris de Lyon.", "En ce moment, je lis un roman."])}`, "présent d'énonciation"],
        () => [`${P(["Autrefois, ", "Quand il était petit, ", "Chaque été, "])}${p} ${P(["allait à la mer", "jouait au parc", "lisait des bandes dessinées"])}.`, "imparfait d'habitude"],
        () => [`${P(["La maison était grande et le jardin sentait la rose.", "Il faisait nuit ; la lune brillait.", "La salle était silencieuse et les élèves écrivaient."])}`, "imparfait de description"],
        () => [`${p} ${P(["lisait", "dormait", "dînait"])} quand le téléphone sonna.`, "imparfait (action en cours, arrière-plan)"],
        () => [`Si j'${P(["étais riche", "avais le temps", "étais toi"])}, je ${P(["voyagerais", "lirais davantage", "partirais"])}.`, "imparfait d'hypothèse"],
        () => [`Soudain, ${p} ${P(["ouvrit la porte", "cria", "tomba", "partit en courant"])}.`, "passé simple (action ponctuelle, premier plan)"],
      ])();
      const L = ["présent de vérité générale", "présent d'habitude", "présent de narration (historique)", "présent à valeur de futur proche", "présent à valeur de passé récent", "présent d'énonciation", "imparfait d'habitude", "imparfait de description", "imparfait (action en cours, arrière-plan)", "imparfait d'hypothèse", "passé simple (action ponctuelle, premier plan)"];
      const memeT = L.filter((x) => x !== it[1] && x.split(" ")[0] === it[1].split(" ")[0]);
      return F("valeurs", `« ${it[0]} » — valeur du temps :`, it[1], [...melange(memeT).slice(0, 2), ...melange(L.filter((x) => x !== it[1]))].slice(0, 3), `Un temps n'exprime pas seulement une époque : on regarde le contexte (date, adverbe, proverbe, « soudain », « si »…) pour trouver sa valeur.`);
    },
    function pluriels() {
      const it = P([["un cheval", "des chevaux", "des chevals"], ["un bal", "des bals", "des baux"], ["un festival", "des festivals", "des festivaux"], ["un journal", "des journaux", "des journals"], ["un travail", "des travaux", "des travails"], ["un détail", "des détails", "des détaux"], ["un bijou", "des bijoux", "des bijous"], ["un clou", "des clous", "des cloux"], ["un genou", "des genoux", "des genous"], ["un pou", "des poux", "des pous"],
        ["un trou", "des trous", "des troux"], ["un jeu", "des jeux", "des jeus"], ["un pneu", "des pneus", "des pneux"], ["un bleu", "des bleus", "des bleux"], ["un tuyau", "des tuyaux", "des tuyaus"], ["un landau", "des landaus", "des landaux"], ["un œil", "des yeux", "des œils"], ["un vitrail", "des vitraux", "des vitrails"], ["un éventail", "des éventails", "des éventaux"],
        ["un chou", "des choux", "des chous"], ["un hibou", "des hiboux", "des hibous"], ["un carnaval", "des carnavals", "des carnavaux"], ["un nez", "des nez", "des nezs"], ["une souris", "des souris", "des sourix"], ["un prix", "des prix", "des prixs"], ["un gâteau", "des gâteaux", "des gâteaus"], ["un caillou", "des cailloux", "des caillous"]]);
      return F("orthographe", `Pluriel de « ${it[0]} » :`, it[1], [it[2], it[1].replace(/x$/, "s") === it[1] ? it[1] + "x" : it[1].replace(/x$/, "s"), it[2].replace(/s$/, "es")], `Règles : -al → -aux (sauf bal, carnaval, chacal, festival, récital, régal) ; -ou → -ous (sauf bijou, caillou, chou, genou, hibou, joujou, pou) ; -eu, -au → -x (sauf pneu, bleu, landau) ; noms en -s, -x, -z invariables.`);
    },
  ];

  // ---------- MATHS (exercices à faible variété) ----------
  const mathsPlus = [
    function pythagoreDecimal() {
      const a = R(3, 15), b = R(3, 15), h = Math.sqrt(a * a + b * b);
      if (Number.isInteger(h)) return mathsPlus[0]();
      if (Math.random() < 0.5) return M("triangle", `Triangle rectangle : côtés de l'angle droit ${a} cm et ${b} cm. Hypoténuse (arrondie au dixième) :`, `${n(arr(h, 1))} cm`, [`${a + b} cm`, `${n(arr(Math.sqrt(Math.abs(a * a - b * b)), 1))} cm`, `${a * a + b * b} cm`], `h² = ${a}² + ${b}² = ${a * a + b * b}, h = √${a * a + b * b} ≈ ${n(arr(h, 1))}.`);
      const H = Math.max(a, b) + R(2, 6), c = Math.min(a, b), r = Math.sqrt(H * H - c * c);
      return M("triangle", `Triangle rectangle d'hypoténuse ${H} cm ; un côté de l'angle droit mesure ${c} cm. L'autre (arrondi au dixième) :`, `${n(arr(r, 1))} cm`, [`${n(arr(Math.sqrt(H * H + c * c), 1))} cm`, `${H - c} cm`, `${H * H - c * c} cm`], `${H}² − ${c}² = ${H * H - c * c} ; √${H * H - c * c} ≈ ${n(arr(r, 1))}. On soustrait car l'hypoténuse est le plus grand côté.`);
    },
    function reciproquePlus() {
      const t = P([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]]), k = P([1, 2, 3, 0.5]);
      let [a, b, c] = t.map((x) => x * k);
      const ok = Math.random() < 0.5;
      if (!ok) c = c + P([1, 2]) * (k < 1 ? 0.5 : 1);
      const ord = melange([a, b, c]);
      return M("triangle", `Un triangle a pour côtés ${ord.map(n).join(" cm, ")} cm. Est-il rectangle ?`, ok ? `Oui : ${n(c)}² = ${n(a)}² + ${n(b)}²` : `Non : ${n(c)}² ≠ ${n(a)}² + ${n(b)}²`, [ok ? `Non : ${n(c)}² ≠ ${n(a)}² + ${n(b)}²` : `Oui : ${n(c)}² = ${n(a)}² + ${n(b)}²`, `On ne peut pas savoir sans mesurer les angles`, ok ? `Non, car ${n(a)} + ${n(b)} ≠ ${n(c)}` : `Oui, car ${n(a)} + ${n(b)} > ${n(c)}`],
        `On compare le carré du plus grand côté (${n(c)}² = ${n(arr(c * c, 2))}) à la somme des carrés des deux autres (${n(arr(a * a + b * b, 2))}). Égalité → rectangle (réciproque) ; sinon → pas rectangle (contraposée).`);
    },
    function thalesPlus() {
      const k = R(2, 5), q = k + R(1, 4), u = P([1, 1.5, 2, 2.5, 3]);
      const AM = k * u, AB = q * u, BC = R(2, 9) * q / 2, AN = k * R(2, 4), AC = AN * q / k;
      const t = R(0, 2);
      if (t === 0) return M("triangle", `(MN) // (BC), M ∈ [AB], N ∈ [AC]. AM = ${n(AM)} cm, AB = ${n(AB)} cm, BC = ${n(BC)} cm. MN =`, `${n(arr((BC * AM) / AB, 2))} cm`, [`${n(arr((BC * AB) / AM, 2))} cm`, `${n(arr(BC - (AB - AM), 2))} cm`, `${n(arr((AM * AB) / BC, 2))} cm`], `Thalès : AM/AB = MN/BC, donc MN = BC × AM ÷ AB = ${n(BC)} × ${n(AM)} ÷ ${n(AB)}.`);
      if (t === 1) return M("triangle", `(MN) // (BC), M ∈ [AB], N ∈ [AC]. AM = ${n(AM)} cm, AB = ${n(AB)} cm, AN = ${n(AN)} cm. AC =`, `${n(arr(AC, 2))} cm`, [`${n(arr((AN * AM) / AB, 2))} cm`, `${n(arr(AN + AB - AM, 2))} cm`, `${n(arr(AB * AN, 2))} cm`], `AM/AB = AN/AC, donc AC = AN × AB ÷ AM = ${n(AN)} × ${n(AB)} ÷ ${n(AM)}.`);
      const ok = Math.random() < 0.5, AN2 = ok ? AN : AN + 1, AC2 = AC;
      return M("triangle", `M ∈ [AB], N ∈ [AC]. AM = ${n(AM)}, AB = ${n(AB)}, AN = ${n(AN2)}, AC = ${n(AC2)} (cm). (MN) et (BC) sont-elles parallèles ?`, ok ? "Oui, car AM/AB = AN/AC" : "Non, car AM/AB ≠ AN/AC", [ok ? "Non, car AM/AB ≠ AN/AC" : "Oui, car AM/AB = AN/AC", "On ne peut pas savoir sans la longueur MN", "Oui, car les points sont dans le même ordre"], `AM/AB = ${n(arr(AM / AB, 3))} et AN/AC = ${n(arr(AN2 / AC2, 3))}. Égalité des rapports (points dans le même ordre) → réciproque de Thalès.`);
    },
    function proprietesGeo() {
      const it = P([["Un quadrilatère qui a ses côtés opposés parallèles deux à deux est", "un parallélogramme", ["un trapèze", "un losange", "un cerf-volant"]], ["Un quadrilatère qui a quatre côtés égaux est", "un losange", ["un rectangle", "un parallélogramme quelconque", "un trapèze"]], ["Un quadrilatère qui a trois angles droits est", "un rectangle", ["un losange", "un trapèze", "un parallélogramme quelconque"]],
        ["Un quadrilatère qui a seulement deux côtés parallèles est", "un trapèze", ["un parallélogramme", "un losange", "un rectangle"]], ["Les diagonales d'un losange sont", "perpendiculaires et se coupent en leur milieu", ["de même longueur", "parallèles", "perpendiculaires mais pas en leur milieu"]], ["Les diagonales d'un rectangle sont", "de même longueur et se coupent en leur milieu", ["perpendiculaires", "parallèles", "de longueurs différentes"]],
        ["Le centre du cercle circonscrit à un triangle est le point de concours des", "médiatrices", ["hauteurs", "médianes", "bissectrices"]], ["Le centre du cercle inscrit dans un triangle est le point de concours des", "bissectrices", ["médiatrices", "hauteurs", "médianes"]], ["L'orthocentre est le point de concours des", "hauteurs", ["médianes", "médiatrices", "bissectrices"]], ["Le centre de gravité est le point de concours des", "médianes", ["hauteurs", "médiatrices", "bissectrices"]],
        ["Tout point de la médiatrice d'un segment est", "à égale distance des extrémités du segment", ["sur le segment", "au milieu du segment", "à distance égale de la droite"]], ["Dans un triangle rectangle, le centre du cercle circonscrit est", "le milieu de l'hypoténuse", ["le sommet de l'angle droit", "le centre de gravité", "l'orthocentre"]],
        ["Deux droites perpendiculaires à une même troisième sont", "parallèles entre elles", ["perpendiculaires entre elles", "sécantes", "confondues toujours"]], ["Si deux droites sont parallèles, toute perpendiculaire à l'une est", "perpendiculaire à l'autre", ["parallèle à l'autre", "confondue avec l'autre", "sécante non perpendiculaire à l'autre"]],
        ["Deux angles opposés par le sommet sont", "de même mesure", ["supplémentaires", "complémentaires", "toujours droits"]], ["Deux angles complémentaires ont une somme de", "90°", ["180°", "360°", "45°"]], ["Deux angles supplémentaires ont une somme de", "180°", ["90°", "360°", "100°"]], ["Dans un triangle isocèle, les angles à la base sont", "de même mesure", ["complémentaires", "droits", "de mesures différentes"]],
        ["La somme des angles d'un quadrilatère vaut", "360°", ["180°", "540°", "90°"]], ["Chaque angle d'un triangle équilatéral mesure", "60°", ["90°", "45°", "120°"]], ["Un triangle qui a un angle de 90° est", "rectangle", ["isocèle", "équilatéral", "obtusangle"]], ["Dans un cercle, un diamètre mesure", "deux fois le rayon", ["la moitié du rayon", "π fois le rayon", "le rayon au carré"]]]);
      return M("geo-plane", it[0] + " :", it[1], it[2], `Propriété à connaître et à justifier : « ${it[0]} ${it[1]} ».`);
    },
    function axesSymetrie() {
      const it = P([["carré", "4"], ["rectangle (non carré)", "2"], ["losange (non carré)", "2"], ["triangle équilatéral", "3"], ["triangle isocèle (non équilatéral)", "1"], ["parallélogramme quelconque", "0"], ["cercle", "une infinité"], ["hexagone régulier", "6"], ["trapèze isocèle", "1"], ["pentagone régulier", "5"], ["octogone régulier", "8"], ["triangle quelconque", "0"], ["segment", "2"], ["demi-cercle", "1"], ["cerf-volant (non losange)", "1"], ["décagone régulier", "10"]]);
      return M("transfo", `Nombre d'axes de symétrie d'un ${it[0]} :`, it[1], melange(["0", "1", "2", "3", "4", "5", "6", "8", "une infinité"].filter((x) => x !== it[1])).slice(0, 3), `En pliant le long d'un axe, les deux moitiés se superposent. Un polygone régulier à n côtés a n axes. Les diagonales d'un rectangle ne sont pas des axes.`);
    },
    function criteresPlus() {
      const d = P([2, 3, 4, 5, 6, 9, 10, 25]), x = d * R(112, 9999), regle = { 2: "il est pair (chiffre des unités 0, 2, 4, 6, 8)", 3: "la somme de ses chiffres est divisible par 3", 9: "la somme de ses chiffres est divisible par 9", 4: "le nombre formé par ses deux derniers chiffres est divisible par 4", 5: "il se termine par 0 ou 5", 6: "il est divisible par 2 et par 3", 10: "il se termine par 0", 25: "il se termine par 00, 25, 50 ou 75" }[d];
      if (Math.random() < 0.5) { const faux = melange([1, 2, 3, -1, -2, 7, 11].map((k) => x + k).filter((y) => y % d !== 0)).slice(0, 3); return M("arith", `Lequel de ces nombres est divisible par ${d} ?`, String(x), faux.map(String), `Critère : ${regle}.`); }
      const y = x + P([1, 2, -1]) ; const div = y % d === 0;
      return M("arith", `${n(y)} est-il divisible par ${d} ?`, div ? "Oui" : "Non", [div ? "Non" : "Oui", "On ne peut pas savoir sans poser la division", "Seulement s'il est pair"], `Critère : ${regle}. ${d === 3 || d === 9 ? `Somme des chiffres : ${String(y).split("").reduce((a, b) => a + +b, 0)}.` : ""}`);
    },
    function scratchPolygone() {
      const c = P([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 36]), noms = { 3: "triangle équilatéral", 4: "carré", 5: "pentagone régulier", 6: "hexagone régulier", 8: "octogone régulier", 9: "ennéagone régulier", 10: "décagone régulier", 12: "dodécagone régulier", 15: "polygone régulier à 15 côtés", 18: "polygone régulier à 18 côtés", 20: "polygone régulier à 20 côtés", 36: "polygone régulier à 36 côtés" };
      if (Math.random() < 0.5) return M("algo", `Pour tracer un ${noms[c]} avec Scratch, on répète ${c} fois « avancer de 50, tourner de … degrés » :`, `${n(360 / c)}`, [`${n(180 - 360 / c)}`, `${n(180 / c)}`, `${c * 10}`], `Le lutin fait un tour complet (360°) en ${c} virages égaux : 360 ÷ ${c} = ${n(360 / c)}. ${n(180 - 360 / c)}° est l'angle intérieur, pas l'angle de rotation.`);
      return M("geo-plane", `Mesure d'un angle intérieur d'un ${noms[c]} :`, `${n(180 - 360 / c)}°`, [`${n(360 / c)}°`, `${n(180 * (c - 2))}°`, `${n(180 / c)}°`], `Somme des angles d'un polygone à ${c} côtés : (${c} − 2) × 180 = ${180 * (c - 2)}° ; divisée par ${c} → ${n(180 - 360 / c)}°.`);
    },
  ];

  // ---------- HISTOIRE-GÉO-EMC ----------
  EV.push(["l'invention de l'écriture en Mésopotamie (vers)", -3300, "antiquite"], ["les premiers Jeux olympiques (vers)", -776, "antiquite"], ["la fondation légendaire de Rome", -753, "antiquite"], ["la fondation de Marseille (Massalia) par les Grecs (vers)", -600, "antiquite"], ["le début de l'Empire romain avec Auguste", -27, "antiquite"],
    ["l'éruption du Vésuve qui détruit Pompéi", 79, "antiquite"], ["l'édit de Caracalla (citoyenneté romaine pour tous les hommes libres)", 212, "antiquite"], ["la conversion de l'empereur Constantin (vers)", 312, "antiquite"], ["la bataille de Poitiers (Charles Martel)", 732, "antiquite"], ["le partage de Verdun", 843, "antiquite"],
    ["la fondation de l'abbaye de Cluny", 910, "antiquite"], ["le début de la construction de Notre-Dame de Paris", 1163, "antiquite"], ["la peste noire en Europe (début)", 1347, "antiquite"], ["le sacre de Charles VII à Reims", 1429, "antiquite"], ["l'invention de l'imprimerie par Gutenberg (vers)", 1450, "moderne"],
    ["la publication des thèses de Luther", 1517, "moderne"], ["le premier tour du monde de Magellan (départ)", 1519, "moderne"], ["la mort de Léonard de Vinci", 1519, "moderne"], ["la fondation de Québec", 1608, "moderne"], ["la création de l'Académie française", 1635, "moderne"],
    ["l'installation de la cour à Versailles", 1682, "moderne"], ["la publication de l'Encyclopédie (début)", 1751, "moderne"], ["l'indépendance des États-Unis", 1776, "moderne"], ["la Déclaration des droits de l'homme et du citoyen", 1789, "contemp"], ["l'abolition des privilèges", 1789, "contemp"],
    ["le Code civil", 1804, "contemp"], ["la première ligne de chemin de fer française de voyageurs (vers)", 1837, "contemp"], ["le suffrage universel masculin en France", 1848, "contemp"], ["l'ouverture du canal de Suez", 1869, "contemp"], ["l'Exposition universelle et la tour Eiffel", 1889, "contemp"],
    ["la première projection des frères Lumière", 1895, "contemp"], ["la révolution russe", 1917, "contemp"], ["la crise de 1929 (krach de Wall Street)", 1929, "contemp"], ["l'arrivée d'Hitler au pouvoir", 1933, "contemp"], ["la rafle du Vél' d'Hiv", 1942, "contemp"],
    ["la création de la Sécurité sociale", 1945, "contemp"], ["la création de l'ONU", 1945, "contemp"], ["l'indépendance de l'Algérie", 1962, "contemp"], ["les premiers pas de l'homme sur la Lune", 1969, "contemp"], ["l'abolition de la peine de mort en France", 1981, "contemp"],
    ["le traité de Maastricht (Union européenne)", 1992, "contemp"], ["les attentats du 11 septembre aux États-Unis", 2001, "contemp"], ["la loi pour l'égalité des droits et des chances des personnes handicapées (scolarisation)", 2005, "contemp"], ["la construction du mur de Berlin", 1961, "contemp"]);
  PERSO.push(["Jules César", "général romain, conquérant de la Gaule", "antiquite"], ["Auguste", "premier empereur romain", "antiquite"], ["Clovis", "roi des Francs, baptisé vers 496", "antiquite"], ["Aliénor d'Aquitaine", "reine de France puis d'Angleterre au XIIe siècle", "antiquite"], ["Philippe Auguste", "roi vainqueur à Bouvines en 1214", "antiquite"],
    ["Christophe Colomb", "navigateur arrivé en Amérique en 1492", "moderne"], ["Léonard de Vinci", "artiste et ingénieur de la Renaissance", "moderne"], ["Martin Luther", "moine à l'origine de la Réforme protestante", "moderne"], ["Catherine de Médicis", "reine mère au temps des guerres de Religion", "moderne"], ["Richelieu", "ministre de Louis XIII, renforce le pouvoir royal", "moderne"],
    ["Colbert", "ministre de Louis XIV, développe les manufactures", "moderne"], ["Montesquieu", "philosophe de la séparation des pouvoirs", "moderne"], ["Rousseau", "philosophe du Contrat social", "moderne"], ["Diderot", "directeur de l'Encyclopédie", "moderne"], ["Olympe de Gouges", "autrice de la Déclaration des droits de la femme et de la citoyenne", "contemp"],
    ["Robespierre", "révolutionnaire, figure de la Terreur", "contemp"], ["Louis Pasteur", "savant, vaccin contre la rage", "contemp"], ["Marie Curie", "physicienne et chimiste, deux prix Nobel", "contemp"], ["Victor Hugo", "écrivain républicain, auteur des Misérables", "contemp"], ["Clemenceau", "chef du gouvernement à la fin de la Première Guerre mondiale", "contemp"],
    ["Pétain", "chef du régime de Vichy qui collabore avec l'Allemagne", "contemp"], ["Robert Schuman", "un des pères de la construction européenne", "contemp"], ["Nelson Mandela", "opposant à l'apartheid, président de l'Afrique du Sud", "contemp"], ["Louise Michel", "institutrice et figure de la Commune de Paris", "contemp"], ["Hubertine Auclert", "militante pour le droit de vote des femmes", "contemp"]);
  const ecr = (a) => (a < 0 ? `${-a} av. J.-C.` : String(a));
  const PERIODE = (a) => (a < -3300 ? "la Préhistoire" : a < 476 ? "l'Antiquité" : a < 1492 ? "le Moyen Âge" : a < 1789 ? "les Temps modernes" : "l'époque contemporaine");
  const ePropre = (e) => e[0].replace(/ \(vers\)/, "");
  const hgPlus = [
    function intervalle() {
      const [a, b] = melange(EV).slice(0, 2).sort((x, y) => x[1] - y[1]); if (a[1] === b[1] || (a[1] < 0) !== (b[1] < 0)) return hgPlus[0]();
      const d = b[1] - a[1];
      return H(b[2], `Combien d'années séparent ${ePropre(a)} (${ecr(a[1])}) et ${ePropre(b)} (${ecr(b[1])}) ?`, `${d} ans`, [`${d + 1} ans`, `${d + 100} ans`, `${Math.abs(d - 10)} ans`], `${b[1]} − ${a[1]} = ${d}. Calculer des durées entre deux repères aide à se représenter le temps.`);
    },
    function avantApres() {
      const [a, b] = melange(EV).slice(0, 2); if (a[1] === b[1]) return hgPlus[1]();
      const av = a[1] < b[1];
      return H(a[2], `${cap(ePropre(a))} a eu lieu … ${ePropre(b)}.`, av ? "avant" : "après", [av ? "après" : "avant", "la même année que", "pendant"], `${cap(ePropre(a))} : ${ecr(a[1])} ; ${ePropre(b)} : ${ecr(b[1])}.`);
    },
    function ordreTrois() {
      const l = melange(EV).slice(0, 3); if (new Set(l.map((x) => x[1])).size < 3) return hgPlus[2]();
      const s = l.slice().sort((x, y) => x[1] - y[1]), lettres = ["A", "B", "C"], txt = l.map((x, i) => `${lettres[i]}. ${ePropre(x)}`).join(" ; ");
      const ordre = s.map((x) => lettres[l.indexOf(x)]).join(" → "), perms = ["A → B → C", "A → C → B", "B → A → C", "B → C → A", "C → A → B", "C → B → A"].filter((x) => x !== ordre);
      return H(s[0][2], `Range dans l'ordre chronologique : ${txt}.`, ordre, melange(perms), `${s.map((x) => `${ePropre(x)} (${ecr(x[1])})`).join(" → ")}.`);
    },
    function periode() {
      const e = P(EV.filter((x) => ![-3300, 476, 1492, 1789].includes(x[1])));
      return H(e[2], `${cap(ePropre(e))} (${ecr(e[1])}) appartient à :`, PERIODE(e[1]), ["la Préhistoire", "l'Antiquité", "le Moyen Âge", "les Temps modernes", "l'époque contemporaine"].filter((x) => x !== PERIODE(e[1])), `Les grandes périodes : Antiquité (vers −3300 à 476), Moyen Âge (476-1492), Temps modernes (1492-1789), époque contemporaine (depuis 1789).`);
    },
    function siecleEvenement() {
      const e = P(EV.filter((x) => x[1] > 0 && x[1] % 100 !== 0));
      return H(e[2], `${cap(ePropre(e))} (${e[1]}) a eu lieu au :`, siecleR(e[1]), [siecleR(e[1] + 100), siecleR(Math.max(1, e[1] - 100)), siecleR(e[1] + 200)].filter((x) => x !== siecleR(e[1])), `${e[1]} → ${Math.floor(e[1] / 100)} centaines + 1 = ${romains(Math.ceil(e[1] / 100))}e siècle.`);
    },
    function personnagePlus() {
      const p = P(PERSO), autres = melange(PERSO.filter((x) => x !== p));
      if (Math.random() < 0.5) return H(p[2], `${cap(p[1])} :`, p[0], autres.slice(0, 3).map((x) => x[0]), `${p[0]} : ${p[1]}.`);
      return H(p[2], `Qui était ${p[0]} ?`, p[1], autres.slice(0, 3).map((x) => x[1]), `${p[0]} : ${p[1]}.`);
    },
    function departements() {
      const D = [["Ain", "Bourg-en-Bresse"], ["Aisne", "Laon"], ["Allier", "Moulins"], ["Ardèche", "Privas"], ["Ariège", "Foix"], ["Aube", "Troyes"], ["Aude", "Carcassonne"], ["Aveyron", "Rodez"], ["Bouches-du-Rhône", "Marseille"], ["Calvados", "Caen"], ["Cantal", "Aurillac"], ["Charente", "Angoulême"], ["Cher", "Bourges"], ["Corrèze", "Tulle"], ["Côte-d'Or", "Dijon"], ["Dordogne", "Périgueux"], ["Doubs", "Besançon"], ["Drôme", "Valence"], ["Eure", "Évreux"], ["Finistère", "Quimper"],
        ["Gard", "Nîmes"], ["Haute-Garonne", "Toulouse"], ["Gers", "Auch"], ["Gironde", "Bordeaux"], ["Hérault", "Montpellier"], ["Ille-et-Vilaine", "Rennes"], ["Indre", "Châteauroux"], ["Isère", "Grenoble"], ["Jura", "Lons-le-Saunier"], ["Landes", "Mont-de-Marsan"], ["Loire", "Saint-Étienne"], ["Loire-Atlantique", "Nantes"], ["Loiret", "Orléans"], ["Lot", "Cahors"], ["Maine-et-Loire", "Angers"], ["Manche", "Saint-Lô"], ["Marne", "Châlons-en-Champagne"], ["Moselle", "Metz"], ["Nord", "Lille"], ["Oise", "Beauvais"],
        ["Pas-de-Calais", "Arras"], ["Puy-de-Dôme", "Clermont-Ferrand"], ["Pyrénées-Atlantiques", "Pau"], ["Bas-Rhin", "Strasbourg"], ["Rhône", "Lyon"], ["Sarthe", "Le Mans"], ["Savoie", "Chambéry"], ["Haute-Savoie", "Annecy"], ["Seine-Maritime", "Rouen"], ["Somme", "Amiens"], ["Tarn", "Albi"], ["Var", "Toulon"], ["Vaucluse", "Avignon"], ["Vendée", "La Roche-sur-Yon"], ["Vienne", "Poitiers"], ["Haute-Vienne", "Limoges"], ["Vosges", "Épinal"], ["Yonne", "Auxerre"], ["Guadeloupe", "Basse-Terre"], ["Martinique", "Fort-de-France"], ["Guyane", "Cayenne"], ["La Réunion", "Saint-Denis"], ["Mayotte", "Mamoudzou"]];
      const d = P(D), autres = melange(D.filter((x) => x !== d)).slice(0, 3);
      if (Math.random() < 0.5) return H("geo", `Préfecture du département : ${d[0]} →`, d[1], autres.map((x) => x[1]), `${d[0]} → ${d[1]}. La préfecture est le chef-lieu du département, siège du préfet.`);
      return H("geo", `${d[1]} est la préfecture de quel département ?`, d[0], autres.map((x) => x[0]), `${d[1]} → ${d[0]}.`);
    },
    function capitalesMonde() {
      const C = [["Allemagne", "Berlin"], ["Espagne", "Madrid"], ["Italie", "Rome"], ["Portugal", "Lisbonne"], ["Belgique", "Bruxelles"], ["Pays-Bas", "Amsterdam"], ["Pologne", "Varsovie"], ["Autriche", "Vienne"], ["Suède", "Stockholm"], ["Grèce", "Athènes"], ["Irlande", "Dublin"], ["Danemark", "Copenhague"], ["Hongrie", "Budapest"], ["Roumanie", "Bucarest"], ["Finlande", "Helsinki"], ["Tchéquie", "Prague"], ["Royaume-Uni", "Londres"], ["Suisse", "Berne"], ["Norvège", "Oslo"], ["Russie", "Moscou"],
        ["États-Unis", "Washington"], ["Canada", "Ottawa"], ["Brésil", "Brasilia"], ["Argentine", "Buenos Aires"], ["Mexique", "Mexico"], ["Chine", "Pékin"], ["Japon", "Tokyo"], ["Inde", "New Delhi"], ["Australie", "Canberra"], ["Égypte", "Le Caire"], ["Maroc", "Rabat"], ["Algérie", "Alger"], ["Tunisie", "Tunis"], ["Sénégal", "Dakar"], ["Turquie", "Ankara"], ["Corée du Sud", "Séoul"], ["Afrique du Sud", "Pretoria"], ["Nigeria", "Abuja"], ["Kenya", "Nairobi"], ["Côte d'Ivoire", "Yamoussoukro"]];
      const p = P(C), autres = melange(C.filter((x) => x !== p)).slice(0, 3);
      return Math.random() < 0.6 ? H("geo", `Capitale : ${p[0]} →`, p[1], autres.map((x) => x[1]), `${p[0]} : ${p[1]}. Piège fréquent : la plus grande ville n'est pas toujours la capitale (Sydney / Canberra, Istanbul / Ankara, New York / Washington).`)
        : H("geo", `${p[1]} est la capitale :`, p[0], autres.map((x) => x[0]), `${p[1]} → ${p[0]}.`);
    },
    function geoReperes() {
      const it = P([["Le plus long fleuve de France", "la Loire", ["la Seine", "le Rhône", "la Garonne"]], ["Le fleuve qui traverse Paris", "la Seine", ["la Loire", "le Rhône", "la Garonne"]], ["Le fleuve qui se jette en Méditerranée", "le Rhône", ["la Seine", "la Loire", "la Garonne"]], ["Le fleuve qui traverse Bordeaux", "la Garonne", ["la Loire", "le Rhône", "la Seine"]], ["Le plus haut sommet d'Europe occidentale", "le mont Blanc", ["le Vignemale", "le puy de Dôme", "le Ballon d'Alsace"]],
        ["La chaîne entre la France et l'Espagne", "les Pyrénées", ["les Alpes", "les Vosges", "le Jura"]], ["Le massif des volcans d'Auvergne", "le Massif central", ["les Alpes", "les Vosges", "le Jura"]], ["La plus grande ville de France après Paris", "Marseille", ["Lyon", "Toulouse", "Lille"]], ["Le département d'outre-mer situé en Amérique du Sud", "la Guyane", ["la Martinique", "La Réunion", "Mayotte"]], ["Le département d'outre-mer de l'océan Indien proche de Madagascar (archipel des Comores)", "Mayotte", ["la Guadeloupe", "la Guyane", "la Martinique"]],
        ["Le continent le plus peuplé", "l'Asie", ["l'Afrique", "l'Europe", "l'Amérique"]], ["Le plus grand océan", "l'océan Pacifique", ["l'océan Atlantique", "l'océan Indien", "l'océan Arctique"]], ["Le plus long fleuve d'Afrique", "le Nil", ["le Congo", "le Niger", "le Zambèze"]], ["Le pays le plus peuplé du monde (depuis 2023)", "l'Inde", ["la Chine", "les États-Unis", "l'Indonésie"]], ["Le plus haut sommet du monde", "l'Everest", ["le Kilimandjaro", "le mont Blanc", "l'Aconcagua"]],
        ["La ligne de latitude 0°", "l'équateur", ["le méridien de Greenwich", "le tropique du Cancer", "le cercle polaire"]], ["La ligne de longitude 0°", "le méridien de Greenwich", ["l'équateur", "le tropique du Capricorne", "la ligne de changement de date"]], ["Le plus grand désert chaud du monde", "le Sahara", ["le Gobi", "le Kalahari", "l'Atacama"]], ["La mer qui borde le sud de la France", "la Méditerranée", ["la mer du Nord", "la Manche", "la mer Baltique"]], ["Le bras de mer entre la France et l'Angleterre", "la Manche", ["la mer du Nord", "l'Atlantique", "la Méditerranée"]],
        ["Le nombre de régions françaises (métropole + outre-mer)", "18", ["13", "22", "101"]], ["Le nombre de départements français", "101", ["95", "96", "18"]], ["Le nombre de pays de l'Union européenne (2026)", "27", ["28", "25", "21"]], ["La plus grande forêt tropicale du monde", "l'Amazonie", ["la forêt du Congo", "la forêt de Bornéo", "la taïga"]], ["Une ville de plus de 10 millions d'habitants s'appelle", "une mégapole (mégalopole pour un ensemble de villes)", ["une métropole régionale", "une commune", "une conurbation rurale"]]]);
      return H("geo", `${it[0]} :`, it[1], it[2], `Repère de géographie à connaître et à savoir localiser sur une carte.`);
    },
    function emcPlus() {
      const it = P([["Qui vote les lois ?", "le Parlement (Assemblée nationale + Sénat)", ["le Président", "le Gouvernement", "le Conseil constitutionnel"]], ["Qui élit le maire ?", "le conseil municipal", ["les habitants directement", "le préfet", "le Sénat"]], ["Durée du mandat présidentiel", "5 ans", ["7 ans", "6 ans", "4 ans"]], ["Durée du mandat d'un député", "5 ans", ["6 ans", "7 ans", "3 ans"]], ["Durée du mandat d'un sénateur", "6 ans", ["5 ans", "9 ans", "7 ans"]],
        ["Durée du mandat d'un conseiller municipal", "6 ans", ["5 ans", "4 ans", "3 ans"]], ["Âge du droit de vote en France", "18 ans", ["16 ans", "21 ans", "20 ans"]], ["La devise de la République", "Liberté, Égalité, Fraternité", ["Travail, Famille, Patrie", "Paix, Justice, Progrès", "Unité, Laïcité, Égalité"]], ["L'hymne national", "La Marseillaise", ["Le Chant du départ", "L'Internationale", "La Carmagnole"]], ["La fête nationale française", "le 14 juillet", ["le 11 novembre", "le 8 mai", "le 1er mai"]],
        ["Qui nomme le Premier ministre ?", "le Président de la République", ["l'Assemblée nationale", "le Sénat", "les citoyens"]], ["Qui juge si une loi respecte la Constitution ?", "le Conseil constitutionnel", ["le Conseil d'État", "la Cour de cassation", "le Sénat"]], ["La loi de séparation des Églises et de l'État date de", "1905", ["1882", "1789", "1958"]], ["Les femmes votent pour la première fois en France en", "1945", ["1918", "1936", "1848"]], ["La Convention internationale des droits de l'enfant date de", "1989", ["1948", "1959", "2005"]],
        ["La Constitution actuelle (Ve République) date de", "1958", ["1946", "1875", "1962"]], ["La Déclaration des droits de l'homme et du citoyen date de", "1789", ["1792", "1848", "1948"]], ["La laïcité garantit", "la liberté de croire ou de ne pas croire et la neutralité de l'État", ["l'interdiction des religions", "une religion officielle", "l'interdiction de parler de religion"]], ["Une discrimination est", "une inégalité de traitement fondée sur un critère interdit par la loi", ["une opinion différente", "une sanction scolaire", "un conflit entre amis"]], ["Le symbole de la République représenté par un buste de femme", "Marianne", ["Jeanne d'Arc", "la Liberté éclairant le monde", "Athéna"]],
        ["Le pouvoir exécutif appartient", "au Président et au Gouvernement", ["au Parlement", "aux juges", "au Conseil constitutionnel"]], ["Le pouvoir judiciaire appartient", "aux juges (tribunaux)", ["au Gouvernement", "au Parlement", "au Président"]], ["La Charte de la laïcité à l'École est affichée depuis", "2013", ["1905", "1989", "2004"]], ["Le harcèlement scolaire est", "un délit puni par la loi (depuis 2022)", ["une simple dispute", "autorisé hors de l'école", "une faute seulement morale"]], ["Le drapeau de l'Union européenne compte", "12 étoiles", ["27 étoiles", "15 étoiles", "10 étoiles"]]]);
      return H("emc", `${it[0]} :`, it[1], it[2], `Repère d'EMC : institutions, valeurs et symboles de la République.`);
    },
  ];

  // ---------- Évaluation Acadomia du 16/12/2026 : chaque notion du test devient un générateur varié ----------
  const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = (k) => String(k).replace("-", "⁻").replace(/\d/g, (d) => SUPS[d]);
  const sg = (x) => (x < 0 ? "−" : "") + n(Math.abs(x));
  const mathsEval = [
    function negatifsComparer() {
      const a = R(11, 399) / 10, b = R(11, 399) / 10; if (a === b) return negatifsComparer();
      const g = Math.max(a, b), p = Math.min(a, b), t = R(0, 2);
      if (t === 0) return M("decimaux", `Quel est le plus petit nombre : −${n(a)} ou −${n(b)} ?`, `−${n(g)}`, [`−${n(p)}`, "ils sont égaux", "on ne peut pas savoir sans calculatrice"], `Entre deux négatifs, le plus petit est le plus éloigné de zéro : ${n(g)} > ${n(p)}, donc −${n(g)} < −${n(p)}. Sur la droite graduée, −${n(g)} est plus à gauche.`);
      if (t === 1) { const [x, y] = Math.random() < 0.5 ? [a, b] : [b, a]; const s = x > y ? "<" : ">"; return M("decimaux", `Complète : −${n(x)} … −${n(y)}`, s, [s === "<" ? ">" : "<", "=", "≥"], `Pour deux négatifs, l'ordre s'inverse par rapport à leurs distances à zéro : ${n(x)} ${s === "<" ? ">" : "<"} ${n(y)} donc −${n(x)} ${s} −${n(y)}.`); }
      const l = [-a, -b, R(1, 99) / 10, -R(1, 9) / 10 * P([1, 10])].filter((v, i, t2) => t2.indexOf(v) === i);
      if (l.length < 4) return negatifsComparer();
      const c = l.slice().sort((u, v) => u - v), parDist = l.slice().sort((u, v) => Math.abs(u) - Math.abs(v)), j = (t2) => t2.map(sg).join(" < ");
      return M("decimaux", `Range dans l'ordre croissant : ${melange(l).map(sg).join(" ; ")}`, j(c), [j(parDist), j(c.slice().reverse()), j([...c.filter((v) => v < 0).reverse(), ...c.filter((v) => v > 0)])], `On place d'abord les négatifs, du plus éloigné de zéro au plus proche, puis les positifs. Erreur typique : ranger selon la « taille » des chiffres sans tenir compte du signe.`);
    },
    function puissancesRegles() {
      const a = R(2, 9), m = R(2, 5), p = R(2, 4), t = R(0, 4);
      if (t === 0) { const b = R(2, 9); return M("decimaux", `${a}⁰ × ${b}⁰ =`, "1", ["0", String(a * b), String(a + b)], `Tout nombre non nul à la puissance 0 vaut 1 : ${a}⁰ = 1 et ${b}⁰ = 1, donc le produit vaut 1 × 1 = 1. (Exemple : 10⁰ = 1, et non 0.)`); }
      if (t === 1) return M("decimaux", `${a}${sup(m)} × ${a}${sup(p)} =`, `${a}${sup(m + p)}`, [`${a}${sup(m * p)}`, `${a * a}${sup(m + p)}`, `${a * a}${sup(m * p)}`], `Même base : on additionne les exposants, aⁿ × aᵐ = aⁿ⁺ᵐ (${m} + ${p} = ${m + p}). On ne multiplie pas les bases.`);
      if (t === 2) return M("decimaux", `(${a}${sup(m)})${sup(p)} =`, `${a}${sup(m * p)}`, [`${a}${sup(m + p)}`, `${a * p}${sup(m)}`, `${a}${sup(m)}${sup(p)}`], `Puissance d'une puissance : on multiplie les exposants, (aⁿ)ᵐ = aⁿˣᵐ (${m} × ${p} = ${m * p}).`);
      if (t === 3) return Math.random() < 0.5 ? M("decimaux", `−${a}² =`, `−${a * a}`, [String(a * a), `−${2 * a}`, String(2 * a)], `Le carré ne porte que sur ${a} : −${a}² = −(${a} × ${a}) = −${a * a}. Avec des parenthèses, (−${a})² = ${a * a}.`) : M("decimaux", `(−${a})² =`, String(a * a), [`−${a * a}`, `−${2 * a}`, String(2 * a)], `(−${a})² = (−${a}) × (−${a}) = ${a * a} : moins par moins donne plus. Sans parenthèses, −${a}² = −${a * a}.`);
      const k = R(1, 3);
      return M("decimaux", `10${sup(-k)} =`, n(10 ** -k), [`−${n(10 ** k)}`, n(10 ** -(k - 1) || 1), `−${k * 10}`], `10⁻ⁿ = 1 ÷ 10ⁿ : 10${sup(-k)} = 1/${n(10 ** k)} = ${n(10 ** -k)}. Un exposant négatif ne rend pas le nombre négatif.`);
    },
    function identitesRemarquables() {
      const a = R(1, 9), k = P([1, 1, 2, 3]), x = k === 1 ? "x" : `${k}x`, sq = k === 1 ? "x²" : `${k * k}x²`, t = R(0, 3);
      if (t === 0) return M("litteral", `Développe (${x} + ${a})²`, `${sq} + ${2 * k * a}x + ${a * a}`, [`${sq} + ${a * a}`, `${sq} + ${k * a}x + ${a * a}`, `${sq} + ${2 * k * a}x + ${2 * a}`], `(a + b)² = a² + 2ab + b² avec a = ${x} et b = ${a}. Le double produit 2 × ${x} × ${a} = ${2 * k * a}x est l'oubli le plus fréquent.`);
      if (t === 1) return M("litteral", `Développe (${x} − ${a})²`, `${sq} − ${2 * k * a}x + ${a * a}`, [`${sq} − ${a * a}`, `${sq} + ${a * a}`, `${sq} − ${2 * k * a}x − ${a * a}`], `(a − b)² = a² − 2ab + b² : le dernier terme b² = ${a * a} est toujours positif.`);
      if (t === 2) return M("litteral", `Développe (${x} + ${a})(${x} − ${a})`, `${sq} − ${a * a}`, [`${sq} + ${a * a}`, `${sq} − ${2 * k * a}x + ${a * a}`, `${sq} − ${2 * a}`], `(a + b)(a − b) = a² − b² : les termes en x s'annulent (+${k * a}x − ${k * a}x).`);
      return M("litteral", `Factorise ${sq} − ${a * a}`, `(${x} − ${a})(${x} + ${a})`, [`(${x} − ${a})²`, `(${x} + ${a})²`, `${x}(${x} − ${a * a})`], `On reconnaît a² − b² avec a = ${x} et b = ${a} : a² − b² = (a − b)(a + b).`);
    },
    function expressionLitterale() {
      const t = R(0, 2);
      if (t === 0) {
        const it = P([["courgettes", "l'unité", "c", "tomates", "la dizaine", "d", "le nombre de dizaines de tomates"], ["roses", "la tige", "r", "tulipes", "le bouquet", "b", "le nombre de bouquets"], ["cahiers", "l'unité", "c", "stylos", "le lot", "s", "le nombre de lots de stylos"], ["croissants", "pièce", "c", "baguettes", "pièce", "b", "le nombre de baguettes"], ["places adulte", "l'unité", "a", "places enfant", "l'unité", "e", "le nombre de places enfant"], ["kilos de pommes", "le kilo", "k", "melons", "pièce", "m", "le nombre de melons"]]);
        const p1 = P([1.5, 2, 2.4, 0.8, 3, 1.2, 12, 7.5]), p2 = P([2, 0.6, 4, 3.5, 1.8, 9].filter((v) => v !== p1));
        return M("litteral", `On achète des ${it[0]} à ${n(p1)} € ${it[1]} et des ${it[3]} à ${n(p2)} € ${it[4]}. On note ${it[2]} le nombre de ${it[0]} et ${it[5]} ${it[6]}. Le prix payé p :`, `p = ${n(p1)}${it[2]} + ${n(p2)}${it[5]}`, [`p = ${n(p1)}${it[5]} + ${n(p2)}${it[2]}`, `p = (${n(p1)} + ${n(p2)})(${it[2]} + ${it[5]})`, `p = ${n(arr(p1 + p2))}${it[2]}${it[5]}`], `Chaque quantité se multiplie par son prix, puis on additionne : ${n(p1)} × ${it[2]} + ${n(p2)} × ${it[5]}. Vérification avec ${it[2]} = 2 et ${it[5]} = 1 : ${n(arr(2 * p1 + p2))} €.`);
      }
      if (t === 1) { const a = R(2, 9), c = P(["rectangle", "rectangle"]); return M("litteral", `Un ${c} a pour largeur x cm et pour longueur (x + ${a}) cm. Son périmètre :`, `4x + ${2 * a}`, [`2x + ${a}`, `4x + ${a}`, `x² + ${a}x`], `P = 2 × (L + l) = 2 × (x + ${a} + x) = 2 × (2x + ${a}) = 4x + ${2 * a}. x² + ${a}x serait l'aire.`); }
      const k = R(2, 7), b = R(1, 9), op = P([["ajoute", "+"], ["retranche", "−"]]);
      return M("litteral", `Programme : choisis un nombre n, multiplie-le par ${k}, puis ${op[0]} ${b}. Le résultat s'écrit :`, `${k}n ${op[1]} ${b}`, [`${k}(n ${op[1]} ${b})`, `n ${op[1]} ${k} ${op[1]} ${b}`, `${k} ${op[1]} ${b}n`], `On suit l'ordre des étapes : d'abord n × ${k} = ${k}n, puis ${op[1]} ${b}. ${k}(n ${op[1]} ${b}) correspondrait à « ${op[0]} d'abord, multiplie ensuite ».`);
    },
    function proportionCoef() {
      const k = P([1.5, 2.5, 0.5, 1.2, 3, 0.8, 4, 0.4]), t = R(0, 2);
      if (t === 0) { const v = R(2, 30); return M("proportion", `Tableau de proportionnalité : on passe de la 1re ligne à la 2e en multipliant par ${n(k)}. Sous ${v}, on écrit :`, n(v * k), [n(arr(v / k, 2)), n(v + k), n(v * k * 10)], `On multiplie par le coefficient : ${v} × ${n(k)} = ${n(v * k)}. Diviser (${n(arr(v / k, 2))}) servirait dans l'autre sens, de la 2e ligne vers la 1re.`); }
      if (t === 1) { const w = R(2, 20) * (k < 1 ? 1 : 2), v = arr(w / k, 2); return M("proportion", `Tableau de proportionnalité de coefficient ${n(k)} (1re ligne × ${n(k)} = 2e ligne). Dans la 2e ligne on lit ${w}. Au-dessus, on écrit :`, (Number.isInteger(v * 100) ? "" : "≈ ") + n(v), [n(arr(w * k, 2)), n(arr(w - k, 2)), n(arr(w + k, 2))], `On remonte de la 2e ligne vers la 1re : on divise par ${n(k)}, ${w} ÷ ${n(k)} ${Number.isInteger(v * 100) ? "=" : "≈"} ${n(v)}. Le sens compte !`); }
      const a = R(2, 12), b = arr(a * k, 2);
      return M("proportion", `Une grandeur passe de ${a} à ${n(b)} de façon proportionnelle. Le coefficient de proportionnalité est :`, n(k), [n(arr(1 / k, 2)), n(arr(b - a, 2)), n(arr(a + b, 2))], `Coefficient = valeur d'arrivée ÷ valeur de départ = ${n(b)} ÷ ${a} = ${n(k)}. Ce n'est pas une différence : une situation de proportionnalité est multiplicative.`);
    },
    function fonctionsEval() {
      const t = R(0, 3);
      if (t === 0) { const a = P([1, 1, 2, 3, 4, 5]), x = R(-6, 9), b = a * x; const fx = `${a === 1 ? "" : a}x ${b < 0 ? "+" : "−"} ${Math.abs(b)}`; return M("fonctions", `f(x) = ${fx}. f s'annule pour x =`, sg(x), [sg(-x), sg(b), a === 1 ? sg(x + 1) : sg(b * a)], `f(x) = 0 ⇔ ${fx} = 0 ⇔ ${a === 1 ? "" : a}x = ${b}${a === 1 ? "" : ` ⇔ x = ${x}`}. Vérification : f(${x}) = ${a === 1 ? "" : a + " × "}${x < 0 ? `(${x})` : x} ${b < 0 ? "+" : "−"} ${Math.abs(b)} = 0.`); }
      if (t === 1) { const c = R(1, 9), v = R(-4, 5); return M("fonctions", `h(x) = x² − ${c}. Image de ${sg(v)} par h :`, sg(v * v - c), [sg(2 * v - c), sg((v - c) ** 2), sg(-(v * v) - c)], `On remplace x par ${v} : h(${sg(v)}) = ${v < 0 ? `(${sg(v)})²` : v + "²"} − ${c} = ${v * v} − ${c} = ${sg(v * v - c)}. ${v < 0 ? "Attention : (" + sg(v) + ")² est positif." : "x² veut dire x × x, pas 2x."}`); }
      if (t === 2) {
        const x = R(-5, 9), y = R(-5, 12); if (x === y) return fonctionsEval();
        const vrai = P([`f(${x}) = ${y}`, `l'image de ${x} par f est ${y}`, `${x} est un antécédent de ${y} par f`]);
        return M("fonctions", `Le point A(${x} ; ${y}) est sur la courbe de f. Donc :`, vrai, [`f(${y}) = ${x}`, `l'image de ${y} par f est ${x}`, `${y} est un antécédent de ${x} par f`], `Un point (x ; y) de la courbe signifie f(x) = y : l'abscisse ${x} est l'antécédent (l'entrée), l'ordonnée ${y} est l'image (la sortie).`);
      }
      const a = R(-4, 6), im = Math.random() < 0.5;
      return M("fonctions", im ? `Pour lire graphiquement l'image de ${a} par f :` : `Pour lire graphiquement le(s) antécédent(s) de ${a} par f :`, im ? `on part de ${a} sur l'axe des abscisses, on rejoint la courbe, on lit l'ordonnée` : `on part de ${a} sur l'axe des ordonnées, on rejoint la courbe, on lit l'abscisse`, [im ? `on part de ${a} sur l'axe des ordonnées, on rejoint la courbe, on lit l'abscisse` : `on part de ${a} sur l'axe des abscisses, on rejoint la courbe, on lit l'ordonnée`, `on lit directement ${a} sur l'axe des ordonnées`, `on cherche le point où la courbe coupe l'axe des abscisses`], `Image : entrée sur l'axe horizontal (abscisses) → sortie lue sur l'axe vertical (ordonnées). Antécédent : chemin inverse, et il peut y en avoir plusieurs.`);
    },
    function trianglesSemblables() {
      const t = R(0, 1);
      if (t === 0) {
        const a = R(30, 80), b = R(30, 150 - a - 10), c = 180 - a - b, s1 = R(4, 15), cas = R(0, 2);
        const s2 = cas === 0 ? s1 + P([-3, -2, 2, 3, 5]) : s1, b2 = cas === 2 ? b + P([-10, -5, 5, 10]) : b, c2 = 180 - a - b2;
        const lab = ["semblables mais pas égaux", "égaux (superposables)", "ni égaux ni semblables"][cas];
        return M("triangle", `Triangle 1 : angles ${a}°, ${b}°, ${c}° ; un côté mesure ${s1} cm. Triangle 2 : angles ${a}°, ${b2}°, ${c2}° ; le côté correspondant mesure ${s2} cm. Ces triangles sont :`, lab, ["semblables mais pas égaux", "égaux (superposables)", "ni égaux ni semblables", "on ne peut rien dire sans les trois côtés"].filter((x) => x !== lab), `Semblables = mêmes angles (même forme), taille quelconque. Égaux = mêmes angles et mêmes longueurs. Si un angle diffère, ils ne sont ni l'un ni l'autre.`);
      }
      const base = P([[3, 4, 5], [5, 6, 7], [4, 6, 9], [2, 3, 4], [6, 8, 10]]), r = P([1.5, 2, 2.5, 3, 0.5]), k = P([1, 2]);
      const t1 = base.map((v) => v * k), t2 = t1.map((v) => arr(v * r, 2));
      return M("triangle", `Deux triangles semblables : côtés ${t1.join(" ; ")} cm et ${t2.map(n).join(" ; ")} cm. Coefficient pour passer du 1er au 2e :`, n(r), [n(arr(1 / r, 2)), n(arr(t2[0] - t1[0], 2)), n(arr(r * 2, 2))], `Les longueurs sont proportionnelles : ${n(t2[0])} ÷ ${t1[0]} = ${n(r)} (${r > 1 ? "agrandissement" : "réduction"}). Les angles, eux, ne changent pas.`);
    },
    function trigoVocabulaire() {
      const L = melange("ABCDEFGHIJKLMNPRSTUV".split("")).slice(0, 3), [X, Y, Z] = L, nom = melange(L).join(""), t = R(0, 2);
      const angY = `l'angle de sommet ${Y}`;
      if (t === 0) { const c = P([[`${X}${Y}`, "adjacent"], [`${X}${Z}`, "opposé"]]); return M("triangle", `Triangle ${nom} rectangle en ${X}. Pour ${angY}, le côté [${c[0]}] est :`, `le côté ${c[1]}`, [`le côté ${c[1] === "adjacent" ? "opposé" : "adjacent"}`, "l'hypoténuse", "ni adjacent ni opposé"], `L'hypoténuse [${Y}${Z}] est en face de l'angle droit. Pour l'angle en ${Y} : le côté adjacent touche ${Y} ([${X}${Y}]), le côté opposé est en face de ${Y} ([${X}${Z}]).`); }
      if (t === 1) return M("triangle", `Triangle ${nom} rectangle en ${X}. Son hypoténuse est :`, `[${Y}${Z}]`, [`[${X}${Y}]`, `[${X}${Z}]`, "le plus petit côté"], `L'hypoténuse est le côté opposé à l'angle droit (en ${X}) : c'est [${Y}${Z}], le plus long côté.`);
      const r = P([["cos", `${X}${Y}/${Y}${Z}`, "adjacent / hypoténuse"], ["sin", `${X}${Z}/${Y}${Z}`, "opposé / hypoténuse"], ["tan", `${X}${Z}/${X}${Y}`, "opposé / adjacent"]]);
      return M("triangle", `Triangle ${nom} rectangle en ${X}. ${r[0]} de l'angle de sommet ${Y} =`, r[1], [`${X}${Y}/${Y}${Z}`, `${X}${Z}/${Y}${Z}`, `${X}${Z}/${X}${Y}`, `${X}${Y}/${X}${Z}`].filter((x) => x !== r[1]), `${r[0]} = ${r[2]} (moyen mnémotechnique : SOH-CAH-TOA). Pour l'angle en ${Y} : adjacent [${X}${Y}], opposé [${X}${Z}], hypoténuse [${Y}${Z}].`);
    },
    function frequences() {
      const t = R(0, 1);
      if (t === 0) {
        const tot = P([10, 20, 25, 40, 50]), e = R(1, tot - 1), note = R(5, 18), qui = P(["élèves", "familles", "joueurs", "personnes interrogées"]);
        const pc = arr((e / tot) * 100, 1);
        return M("stats-probas", `Sur ${tot} ${qui}, ${e} ont donné la valeur ${note}. Fréquence de cette valeur :`, `${e}/${tot} = ${n(pc)} %`, [`${e}/${tot - e} = ${n(arr((e / (tot - e)) * 100, 1))} %`, `${note}/${tot} = ${n(arr((note / tot) * 100, 1))} %`, `${e} %`], `Fréquence = effectif de la valeur ÷ effectif total = ${e} ÷ ${tot} = ${n(arr(e / tot, 3))}, soit ${n(pc)} %. (On ne divise pas par l'effectif des autres valeurs.)`);
      }
      const v = melange([8, 10, 12, 14, 15, 16, 18]).slice(0, 3).sort((a, b) => a - b), e = v.map(() => R(1, 6)), tot = e.reduce((a, b) => a + b), s = v.reduce((a, x, i) => a + x * e[i], 0);
      return M("stats-probas", `Notes : ${v.map((x, i) => `${x} (${e[i]} élève${e[i] > 1 ? "s" : ""})`).join(", ")}. Moyenne (au dixième) :`, n(arr(s / tot, 1)), [n(arr((v[0] + v[1] + v[2]) / 3, 1)), n(arr(s / 3, 1)), n(arr(s / tot + 1, 1))], `Moyenne = somme de toutes les notes ÷ effectif total = (${v.map((x, i) => `${x} × ${e[i]}`).join(" + ")}) ÷ ${tot} = ${s} ÷ ${tot}. Faire la moyenne des trois valeurs oublie les effectifs.`);
    },
    function evenementsProbas() {
      const t = R(0, 2);
      if (t === 0) { const b = P([5, 6, 8, 10, 12, 20]), a = R(1, b - 1); const pa = frac(a, b); return M("stats-probas", `p(A) = ${pa}. Probabilité de l'événement contraire Ā :`, frac(b - a, b), [pa, frac(b, a) === pa ? `${b}/${a}` : frac(b, a), `−${pa}`], `p(A) + p(Ā) = 1 : A et son contraire couvrent tous les cas sans se chevaucher. p(Ā) = 1 − ${pa} = ${frac(b - a, b)}.`); }
      const N = P([6, 8, 10, 12, 20]), C = P([["obtenir un nombre pair", (k) => k % 2 === 0], ["obtenir un nombre impair", (k) => k % 2 === 1], ["obtenir un multiple de 3", (k) => k % 3 === 0], ["obtenir un nombre premier", (k) => [2, 3, 5, 7, 11, 13, 17, 19].includes(k)], ["obtenir un multiple de 4", (k) => k % 4 === 0], [`obtenir plus de ${Math.floor(N / 2)}`, (k) => k > Math.floor(N / 2)]]);
      const iss = Array.from({ length: N }, (_, i) => i + 1).filter(C[1]);
      if (t === 1) return M("stats-probas", `Dé à ${N} faces numérotées de 1 à ${N}. Probabilité de l'événement « ${C[0]} » :`, frac(iss.length, N), [frac(N - iss.length, N), `${iss.length}/${N - iss.length || 1}`, `1/${N}`, frac(iss.length + 1, N), frac(Math.max(1, iss.length - 1), N + 1)], `Issues favorables : ${iss.join(", ")} (${iss.length} issue${iss.length > 1 ? "s" : ""}) sur ${N} issues équiprobables : ${iss.length}/${N}${frac(iss.length, N) !== `${iss.length}/${N}` ? " = " + frac(iss.length, N) : ""}.`);
      const k = R(1, N);
      return Math.random() < 0.5 ? M("stats-probas", `Avec un dé à ${N} faces, « ${C[0]} » est :`, `un événement, réalisé par ${iss.length} issue${iss.length > 1 ? "s" : ""}`, ["une issue", "une expérience aléatoire", "une probabilité"], `Une issue = un résultat possible (ex. « obtenir ${k} »). Un événement = une condition réalisée par une ou plusieurs issues (ici ${iss.join(", ")}).`, [`un événement impossible`])
        : M("stats-probas", `Avec un dé à ${N} faces, « obtenir ${k} » est :`, "une issue (événement élémentaire)", ["un événement impossible", "une expérience aléatoire", "un événement certain"], `Lancer le dé = l'expérience aléatoire ; chaque résultat (${k}) = une issue ; un événement regroupe une ou plusieurs issues.`);
    },
  ];

  const MOUV = [["le Parnasse", "l'art pour l'art, la recherche de la beauté formelle", ["Leconte de Lisle", "Théophile Gautier", "José-Maria de Heredia", "Théodore de Banville"]],
    ["le symbolisme", "suggérer plutôt que décrire, la musicalité du vers, les correspondances", ["Paul Verlaine", "Stéphane Mallarmé", "Arthur Rimbaud"]],
    ["le romantisme", "l'expression du moi, des sentiments, la nature, la mélancolie", ["Victor Hugo", "Alphonse de Lamartine", "Alfred de Vigny", "Alfred de Musset"]],
    ["le classicisme", "la raison, la mesure, l'imitation des Anciens, les règles du théâtre", ["Jean Racine", "Molière", "Jean de La Fontaine", "Pierre Corneille"]],
    ["l'humanisme (Renaissance)", "la confiance en l'homme, le retour aux textes antiques, l'éducation", ["François Rabelais", "Michel de Montaigne", "Érasme"]],
    ["la Pléiade (Renaissance)", "défendre et illustrer la langue française par la poésie", ["Pierre de Ronsard", "Joachim du Bellay"]],
    ["les Lumières", "la raison critique, la lutte contre l'intolérance et l'arbitraire", ["Voltaire", "Denis Diderot", "Montesquieu", "Jean-Jacques Rousseau"]],
    ["le réalisme", "représenter la société telle qu'elle est, sans l'idéaliser", ["Honoré de Balzac", "Gustave Flaubert", "Stendhal"]],
    ["le naturalisme", "le roman comme expérience scientifique : hérédité et milieu", ["Émile Zola", "Guy de Maupassant"]],
    ["le surréalisme", "le rêve, l'inconscient, l'écriture automatique", ["André Breton", "Paul Éluard", "Robert Desnos"]],
    ["le théâtre de l'absurde", "l'absurdité de la condition humaine, un langage qui tourne à vide", ["Eugène Ionesco", "Samuel Beckett"]]];
  const francaisEval = [
    function mouvementsLitteraires() {
      const m = P(MOUV), autres = melange(MOUV.filter((x) => x !== m)), a = P(m[2]), t = R(0, 3);
      if (t === 0) return F("texte", `${a} appartient plutôt à :`, m[0], autres.slice(0, 3).map((x) => x[0]), `${cap(m[0])} : ${m[1]}. Auteurs : ${m[2].join(", ")}.`);
      if (t === 1) return F("texte", `Quel auteur se rattache à ce mouvement : ${m[0]} ?`, a, autres.slice(0, 3).map((x) => P(x[2])), `${cap(m[0])} (${m[1]}) : ${m[2].join(", ")}. Les autres : ${autres.slice(0, 3).map((x) => x[0]).join(", ")}.`);
      if (t === 2) return F("texte", `Mouvement caractérisé par « ${m[1]} » :`, m[0], autres.slice(0, 3).map((x) => x[0]), `Exemple d'auteur : ${a}.`);
      const deux = (x) => melange(x[2]).slice(0, 2).join(" et "), ok = MOUV.filter((x) => x[2].length >= 2), mm = P(ok);
      return F("texte", `Deux auteurs du mouvement « ${mm[0]} » :`, deux(mm), melange(ok.filter((x) => x !== mm)).slice(0, 3).map((x) => `${P(x[2])} et ${P(mm[2])}`), `${cap(mm[0])} : ${mm[1]}. Piège : un seul nom correct ne suffit pas.`);
    },
    function genresRegistres() {
      if (Math.random() < 0.4) {
        const it = P([["À la fin du récit, le lecteur hésite encore entre une explication rationnelle et une explication surnaturelle.", "fantastique"], ["Il demeure un doute, une ambiguïté : rêve ou réalité ? Le narrateur lui-même ne sait plus.", "fantastique"], ["Les événements étranges reçoivent finalement une explication rationnelle (un rêve, une supercherie, une maladie).", "étrange"], ["Le surnaturel est accepté comme normal : fées, animaux qui parlent, objets magiques.", "merveilleux"], ["Une citrouille devient carrosse et personne ne s'en étonne.", "merveilleux"], ["L'histoire se passe dans un futur imaginé à partir des progrès des sciences et techniques.", "science-fiction"]]);
        return F("texte", `« ${it[0]} » — c'est le propre du :`, it[1], ["fantastique", "étrange", "merveilleux", "science-fiction"].filter((x) => x !== it[1]), `Fantastique : le doute persiste jusqu'au bout. Étrange : tout finit expliqué. Merveilleux : le surnaturel est accepté d'emblée (contes). Science-fiction : un monde rendu possible par la science.`);
      }
      const it = P([["Un héros affronte seul une armée de géants ; ses coups font trembler la terre.", "épique"], ["Combat démesuré, héros surhumain, images d'ogres et de monstres : la bataille devient légende.", "épique"], ["Le poète dit à la première personne sa douleur d'avoir perdu l'être aimé.", "lyrique"], ["« Ô temps, suspends ton vol ! » : le poète exprime ses émotions face au temps qui passe.", "lyrique"], ["Le personnage sait qu'il ne peut échapper à son destin : la fatalité le conduit à la mort.", "tragique"], ["Le texte décrit la misère d'un enfant pour émouvoir le lecteur jusqu'aux larmes.", "pathétique"], ["Quiproquos, répétitions et coups de bâton font rire le spectateur.", "comique"], ["L'auteur attaque violemment ses adversaires pour dénoncer une injustice.", "polémique"], ["Le texte cherche à transmettre un savoir ou une morale au lecteur.", "didactique"], ["L'auteur dit le contraire de ce qu'il pense pour se moquer : « Quel courage ! » dit-il du fuyard.", "ironique"]]);
      return F("texte", `« ${it[0]} » — registre :`, it[1], melange(["épique", "lyrique", "tragique", "pathétique", "comique", "polémique", "didactique", "ironique"].filter((x) => x !== it[1])), `Épique : exploits, héros, démesure. Lyrique : sentiments personnels. Tragique : fatalité. Pathétique : pitié. Polémique : attaque. Didactique : enseigner.`);
    },
    function pointDeVue() {
      const [p, g] = P(PRE), [p2, g2] = P(PRE.filter((x) => x[0] !== p)), Il = g === "f" ? "Elle" : "Il", il = Il.toLowerCase();
      const lieu = P(["la cuisine", "la salle de classe", "le café", "la gare", "le salon", "la bibliothèque"]), coul = P(["gris", "noir", "bleu", "vert"]);
      const t = R(0, 2), lab = ["point de vue externe", "point de vue interne", "point de vue omniscient (focalisation zéro)"][t];
      const ph = [
        P([`${p} entra dans ${lieu}. ${Il} portait un manteau ${coul}, posa son sac sur la table et regarda par la fenêtre sans dire un mot.`, `Un personnage entra dans ${lieu}. On le vit ôter son chapeau ${coul}, s'asseoir et tapoter la table du bout des doigts.`, `${p} se leva, marcha jusqu'à la porte, revint, puis s'assit de nouveau. Ses mains tremblaient légèrement.`]),
        P([`${p} entra dans ${lieu}. Tout lui semblait immense ; ${il} se demandait si quelqu'un l'attendait encore et sentait son cœur battre très fort.`, `${p} regardait la porte. Pourquoi ${p2} ne venait-${g2 === "f" ? "elle" : "il"} pas ? ${Il} avait l'impression que les minutes ne passaient plus.`, `${p} avait peur. Dans ${lieu} ${/^la /.test(lieu) ? "silencieuse" : "silencieux"}, chaque bruit lui paraissait menaçant.`]),
        P([`${p} entra dans ${lieu}. ${Il} ignorait qu'au même moment ${p2} lisait sa lettre à l'autre bout de la ville, et que cette lettre allait tout changer.`, `${p} souriait, mais au fond ${il} était ${g === "f" ? "inquiète" : "inquiet"} ; ${p2}, de son côté, préparait déjà son départ sans rien dire. ${g === "f" && g2 === "f" ? "Aucune" : "Aucun"} des deux ne se doutait de ce qui les attendait.`, `Ce jour-là, ${p} ne savait pas encore qu'${il} reviendrait dans ${lieu} vingt ans plus tard.`]),
      ][t];
      return F("texte", `« ${ph} » — le point de vue (focalisation) est :`, lab, ["point de vue externe", "point de vue interne", "point de vue omniscient (focalisation zéro)", "il n'y a pas de narrateur"].filter((x) => x !== lab), `Externe : on ne voit que l'extérieur (gestes, vêtements), sans les pensées. Interne : on voit à travers un personnage, avec ses pensées. Omniscient : le narrateur sait tout (pensées de plusieurs personnages, passé, avenir).`);
    },
    function typesTextes() {
      const [p, g] = P(PRE), il = g === "f" ? "elle" : "il";
      if (Math.random() < 0.25) return F("texte", "La notion de « type de texte » renvoie à :", "un acte de communication (raconter, décrire, expliquer, argumenter, prescrire)", ["un genre littéraire (roman, poésie, théâtre)", "un registre (comique, tragique, lyrique)", "un niveau de langue (familier, courant, soutenu)"], `Type = ce que fait le texte : narratif (raconter), descriptif (décrire), explicatif (faire comprendre), argumentatif (convaincre), injonctif (faire agir). Exemple : une recette est injonctive.`);
      const it = P([
        [`Ce matin-là, ${p} quitta la maison très tôt. Sur la route, ${il} rencontra un vieil homme qui lui tendit une carte.`, "narratif"],
        [`Il était une fois ${g === "f" ? "une petite fille" : "un petit garçon"} qui vivait au bord d'une forêt. Un jour, ${il} décida d'y entrer.`, "narratif"],
        [`La maison est blanche, avec des volets bleus. À gauche, un grand tilleul ombrage la terrasse ; au fond, on aperçoit la mer.`, "descriptif"],
        [`${p} est grand${g === "f" ? "e" : ""}, avec des cheveux ${P(["roux", "bruns", "blonds"])} et des yeux rieurs ; ${il} porte toujours une écharpe rouge.`, "descriptif"],
        [`Les feuilles tombent en automne parce que l'arbre cesse de les nourrir : la sève ne monte plus, elles sèchent.`, "explicatif"],
        [`Pourquoi la Lune change-t-elle de forme ? Parce que nous voyons une partie plus ou moins grande de sa face éclairée par le Soleil.`, "explicatif"],
        [`Il faut ${P(["interdire les téléphones en classe", "aller à l'école à pied", "lire chaque jour"])} : d'abord parce que c'est bon pour la concentration, ensuite parce que…`, "argumentatif"],
        [`Certains pensent que les devoirs sont inutiles. Pourtant, je suis convaincu qu'ils aident à mémoriser. En effet…`, "argumentatif"],
        [`Mélangez la farine et les œufs, ajoutez le lait petit à petit, puis laissez reposer une heure.`, "injonctif (prescriptif)"],
        [`Ne pas se pencher au-dehors. Attachez votre ceinture. Sortez par l'arrière en cas d'urgence.`, "injonctif (prescriptif)"],
      ]);
      return F("texte", `« ${it[0]} » — type de texte :`, it[1], ["narratif", "descriptif", "explicatif", "argumentatif", "injonctif (prescriptif)"].filter((x) => x !== it[1]), `Narratif : raconter (actions, passé simple). Descriptif : faire voir. Explicatif : faire comprendre (parce que). Argumentatif : convaincre (thèse, arguments). Injonctif : faire agir (impératif, infinitif).`);
    },
    function figuresEval() {
      const OBJ = ["des pommes", "des clés", "un vieux livre", "du fil", "des bougies", "une boussole", "des cartes", "un chapeau", "des billes", "une montre", "des lettres", "un parapluie"];
      const GRAD = ["Va, cours, vole, et nous venge.", "Je me meurs, je suis mort, je suis enterré.", "C'est un roc ! … c'est un pic ! … c'est un cap ! … c'est une péninsule !", "Un murmure, une voix, puis un cri, enfin un hurlement.", "Il sourit, puis rit, puis éclata de rire.", "Inquiet, puis effrayé, enfin terrifié, il s'enfuit.", "Une goutte, un ruisseau, un torrent, un fleuve.", "Je l'aime, je l'adore, je l'idolâtre."];
      const it = P([
        () => [`Sur la table traînaient ${melange(OBJ).slice(0, 5).join(", ")}.`, "accumulation"],
        () => [P(GRAD), "gradation"],
        () => [P(["Je le vis, je pâlis, je rougis à sa vue.", "Il lit, il rit, il vit ici."]), "assonance"],
        () => [P(["Pour qui sont ces serpents qui sifflent sur vos têtes ?", "Le vent vif vibre et vole vers la vallée.", "Bruit des brindilles brisées sous les bottes."]), "allitération"],
        () => [P(["Il faut manger pour vivre et non vivre pour manger.", "Un roi chantait en bas, en haut mourait un dieu."]), "chiasme"],
        () => [P(["Le soleil s'est noyé dans son sang qui se fige.", "La terre est une orange bleue.", "Ma jeunesse ne fut qu'un ténébreux orage."]), "métaphore"],
        () => [P(["La mer hululait, et ses lèvres baisaient le rivage.", "La ville s'éveille et s'étire.", "Le vent gémit derrière les volets."]), "personnification"],
        () => [P(["Le soleil, semblable à une pièce d'or, descendait.", "Ses yeux brillaient comme des braises.", "La lune, pareille à un ongle, griffait le ciel."]), "comparaison"],
      ])();
      return F("figures", `« ${it[0]} » — figure de style :`, it[1], melange(["accumulation", "gradation", "assonance", "allitération", "chiasme", "métaphore", "personnification", "comparaison"].filter((x) => x !== it[1])), `Accumulation : énumération sans ordre. Gradation : progression en intensité. Assonance : répétition d'un son voyelle ; allitération : d'un son consonne. Chiasme : structure ABBA. Métaphore : image sans outil de comparaison (≠ comparaison avec comme, semblable à).`);
    },
    function pronominauxAccord() {
      const SP = [["Léa et Inès", "f"], ["Mes cousines", "f"], ["Les deux sœurs", "f"], ["Les garçons", "m"], ["Hugo et Tom", "m"], ["Les voisins", "m"], ["Mes amies", "f"]];
      const SS = [["Léa", "f"], ["Ma sœur", "f"], ["Hugo", "m"], ["Mon frère", "m"], ["Inès", "f"], ["La maîtresse", "f"]];
      const t = R(0, 3);
      let s, nb, pp, bon, ex, suite, inf;
      if (t === 0) { [s] = [P(SP)]; nb = "p"; const v = P([["parler", "parlé", "au téléphone"], ["téléphoner", "téléphoné", "hier soir"], ["sourire", "souri", "en se croisant"], ["ressembler", "ressemblé", "de plus en plus"], ["mentir", "menti", "pendant des années"], ["écrire", "écrit", "tout l'été"], ["succéder", "succédé", "à la présidence"], ["plaire", "plu", "tout de suite"]]); [inf, pp, suite] = v; bon = pp; ex = `« ${inf} à quelqu'un » : « se » est COI, il n'y a pas de COD. Le participe reste invariable (${pp}).`; }
      else if (t === 1) { const sing = Math.random() < 0.4; s = sing ? P(SS) : P(SP); nb = sing ? "s" : "p"; const v = P(sing ? [["laver", "lavé", "ce matin"], ["regarder", "regardé", "dans le miroir"], ["coiffer", "coiffé", "avant la fête"], ["préparer", "préparé", "pour le spectacle"], ["maquiller", "maquillé", "pour la scène"]] : [["regarder", "regardé", "longuement"], ["aider", "aidé", "pour le devoir"], ["rencontrer", "rencontré", "à la gare"], ["disputer", "disputé", "toute la soirée"], ["embrasser", "embrassé", "sur le quai"], ["laver", "lavé", "ce matin"]]); [inf, pp, suite] = v; bon = acc(pp, s[1], nb); ex = `« ${inf} quelqu'un » : « se » est COD, placé avant le verbe. On accorde avec lui (= le sujet) : ${bon}.`; }
      else if (t === 2) { const sing = Math.random() < 0.5; s = sing ? P(SS) : P(SP); nb = sing ? "s" : "p"; const v = P([["laver", "lavé", "les mains"], ["brosser", "brossé", "les dents"], ["couper", "coupé", "le doigt"], ["acheter", "acheté", "des livres"], ["offrir", "offert", "des fleurs"], ["poser", "posé", "des questions"]]); [inf, pp, suite] = v; bon = pp; ex = `Le COD (« ${suite} ») est placé APRÈS le verbe ; « se » est COI (à soi). Pas d'accord : ${pp}.`; }
      else { const sing = Math.random() < 0.5; s = sing ? P(SS) : P(SP); nb = sing ? "s" : "p"; const v = P([["s'évanouir", "évanoui", "en voyant le sang"], ["s'enfuir", "enfui", "par la fenêtre"], ["se souvenir", "souvenu", "de cette journée"], ["s'absenter", "absenté", "une heure"], ["se moquer", "moqué", "de lui"], ["se méfier", "méfié", "de cet inconnu"]]); [inf, pp, suite] = v; bon = acc(pp, s[1], nb); ex = `Verbe essentiellement pronominal (${inf} n'existe pas sans « se ») : le participe s'accorde avec le sujet → ${bon}.`; }
      const aux = nb === "p" ? "se sont" : "s'est";
      const cand = [pp, acc(pp, "f", "s"), acc(pp, "m", "p"), acc(pp, "f", "p")].filter((x) => x !== bon);
      return F("accords", `Complète avec « ${/^s'|^se /.test(inf) ? inf : (voy(inf) ? "s'" : "se ") + inf} » au passé composé : « ${s[0]} ${aux} … ${suite}. »`, bon, cand, ex + " Méthode : remplacer « être » par « avoir » et chercher le COD (elles ont parlé à qui ? → pas de COD ; elles ont lavé qui ? → se = COD).");
    },
    function complementsObjet() {
      const [p] = P(PRE), t = R(0, 2);
      if (t < 2) {
        const v = P([["a donné", ["un livre", "sa gomme", "des bonbons"]], ["a offert", ["des fleurs", "un cadeau", "une écharpe"]], ["a prêté", ["son vélo", "sa trousse", "un stylo"]], ["a envoyé", ["une lettre", "un message", "une carte postale"]], ["a raconté", ["une histoire", "ses vacances", "un secret"]], ["a montré", ["ses photos", "son dessin", "le chemin"]], ["a expliqué", ["la règle", "l'exercice", "le jeu"]]]);
        const cod = P(v[1]), dest = P(["à son ami", "à sa grand-mère", "aux élèves", "à son voisin", "à sa sœur"]), cc = P([["à vélo", "complément circonstanciel (de moyen)"], ["à midi", "complément circonstanciel (de temps)"], ["au marché", "complément circonstanciel (de lieu)"], ["à voix basse", "complément circonstanciel (de manière)"]]);
        const parler = Math.random() < 0.25, de = P(["de ce roman", "de son voyage", "de ses projets"]), phrase = parler ? `${p} a parlé ${de} ${dest} ${cc[0]}.` : `${p} ${v[0]} ${cod} ${dest} ${cc[0]}.`;
        const cible = P(parler ? [[de, "COI"], [dest, "COS (complément d'objet second)"], [cc[0], cc[1]]] : [[cod, "COD"], [dest, "COS (complément d'objet second)"], [cc[0], cc[1]]]);
        const L = ["COD", "COI", "COS (complément d'objet second)", "complément circonstanciel", "complément du nom"];
        const lab = cible[1].startsWith("complément circonstanciel") ? "complément circonstanciel" : cible[1];
        return F("fonctions", `Dans « ${phrase} », « ${cible[0]} » est :`, lab, L.filter((x) => x !== lab), `Le COS est le 2e complément d'objet, après un COD ou un COI (donner qqch À qqn ; parler DE qqch À qqn). « ${cc[0]} » ne complète pas le verbe comme un objet : on peut le déplacer ou le supprimer → ${cc[1]}.`);
      }
      const it = P([[`${p} obéit à ses parents.`, "transitif indirect"], [`${p} ressemble à sa mère.`, "transitif indirect"], [`${p} pense à ses vacances.`, "transitif indirect"], [`${p} doute de sa réponse.`, "transitif indirect"], [`${p} parle à son voisin.`, "transitif indirect"], [`${p} lit un roman.`, "transitif direct"], [`${p} regarde la mer.`, "transitif direct"], [`${p} prépare le repas.`, "transitif direct"], [`${p} dort.`, "intransitif"], [`${p} rit aux éclats.`, "intransitif"], [`${p} arrive demain.`, "intransitif"], [`${p} est fatigué${PRE.find((x) => x[0] === p)[1] === "f" ? "e" : ""}.`, "attributif (verbe d'état)"]]);
      return F("fonctions", `« ${it[0]} » — le verbe est :`, it[1], ["transitif direct", "transitif indirect", "intransitif", "attributif (verbe d'état)"].filter((x) => x !== it[1]), `Transitif direct : COD sans préposition (lire QUOI ?). Transitif indirect : complément introduit par à / de (obéir À qqn). Intransitif : pas de complément d'objet (dormir). Verbe d'état : suivi d'un attribut.`);
    },
    function coordinationSubordination() {
      const C = P([["j'ai faim", "je vais m'acheter des croissants"], ["il pleut", "nous restons à la maison"], ["le bus est en retard", "les élèves attendent sous l'abri"], ["elle a bien révisé", "elle réussit son contrôle"], ["il fait froid", "je mets mon écharpe"], ["la route est glissante", "le conducteur ralentit"], ["le magasin est fermé", "nous rentrons sans pain"]]);
      const [c1, c2] = C, t = R(0, 7);
      const forme = [
        [`${cap(c1)}, donc ${c2}.`, "deux propositions coordonnées"], [`${cap(c2)} car ${c1}.`, "deux propositions coordonnées"], [`${cap(c1)} et ${c2}.`, "deux propositions coordonnées"],
        [`${cap(c1)} ; ${c2}.`, "deux propositions juxtaposées"], [`${cap(c1)}, ${c2}.`, "deux propositions juxtaposées"],
        [`${cap(c2)} parce ${que(c1)}.`, "une principale et une subordonnée"], [`Comme ${c1}, ${c2}.`, "une principale et une subordonnée"], [`${voy(c1) ? "Puisqu'" : "Puisque "}${c1}, ${c2}.`, "une principale et une subordonnée"],
      ][t];
      return F("phrase", `« ${forme[0]} » — cette phrase complexe contient :`, forme[1], ["deux propositions coordonnées", "deux propositions juxtaposées", "une principale et une subordonnée", "une seule proposition (phrase simple)"].filter((x) => x !== forme[1]), `Coordination : mais, ou, et, donc, or, ni, car. Juxtaposition : une simple ponctuation (virgule, point-virgule). Subordination : parce que, comme, puisque, quand, si… (la subordonnée dépend de la principale).`);
    },
    function queNature() {
      const t = R(0, 3);
      if (t === 0) { const it = P([["Le vélo", "j'ai loué pour mes vacances", "est rouge"], ["La lettre", "tu m'as écrite", "m'a fait plaisir"], ["Les fleurs", "il a cueillies", "sentent bon"], ["Le film", "nous avons vu", "était trop long"], ["La maison", "ses parents ont achetée", "est ancienne"], ["Le livre", "Léa lit", "est passionnant"], ["Le gâteau", "Hugo a préparé", "a disparu"]]); return F("phrase", `Dans « ${it[0]} ${que(it[1])} ${it[2]}. », « que » est :`, "un pronom relatif (subordonnée relative)", ["une conjonction de subordination (subordonnée conjonctive)", "un adverbe exclamatif", "un pronom interrogatif"], `« Que » reprend un nom (« ${it[0].toLowerCase()} », son antécédent) : la relative précise de quel ${it[0].toLowerCase().replace(/^(le|la|les) /, "")} on parle. Il introduit une subordonnée relative, complément du nom.`); }
      if (t === 1) { const v = P(["J'ai appris", "Je pense", "Il dit", "Nous savons", "Elle espère", "Tu crois"]), c = P(["mon vol a été annulé", "il viendra demain", "la réunion est reportée", "tu as raison", "les élèves ont compris", "il fera beau"]); return F("phrase", `Dans « ${v} ${que(c)}. », « que » est :`, "une conjonction de subordination (subordonnée conjonctive)", ["un pronom relatif (subordonnée relative)", "un adverbe exclamatif", "un pronom interrogatif"], `« Que » ne remplace aucun nom : il relie le verbe « ${v.split(" ").pop()} » à une phrase complète (« ${c} »). C'est une conjonction ; la subordonnée conjonctive (complétive) est COD du verbe.`); }
      if (t === 2) { const it = P(["Que tu es grand !", "Que ce paysage est beau !", "Qu'il fait chaud aujourd'hui !", "Que la nuit est calme !"]); return F("phrase", `Dans « ${it} », « que » est :`, "un adverbe exclamatif", ["un pronom relatif (subordonnée relative)", "une conjonction de subordination (subordonnée conjonctive)", "un pronom interrogatif"], `Phrase exclamative : « que » renforce l'adjectif ou l'adverbe (= comme tu es grand !). Il n'introduit pas de subordonnée.`); }
      const it = P(["Que fais-tu ce soir ?", "Que voulez-vous ?", "Que dit la maîtresse ?", "Que lis-tu ?"]);
      return F("phrase", `Dans « ${it} », « que » est :`, "un pronom interrogatif", ["un pronom relatif (subordonnée relative)", "une conjonction de subordination (subordonnée conjonctive)", "un adverbe exclamatif"], `Phrase interrogative : « que » remplace la chose sur laquelle porte la question (= quoi ?). Il est COD du verbe.`);
    },
    function concordanceSi() {
      const COND = [["venir", ""], ["avoir", "le temps"], ["être", "là"], ["pouvoir", "venir"], ["vouloir", "jouer"], ["finir", "tôt"], ["aller", "mieux"], ["faire", "beau"]], MAIN = [["être", "heureux"], ["aller", "à la plage"], ["faire", "un gâteau"], ["chanter", "pour toi"], ["partir", "plus tôt"], ["jouer", "dehors"], ["finir", "le puzzle"]];
      const c = P(COND), m = P(MAIN), pc = P([1, 2, 4, 5].filter((k) => !(c[0] === "faire" && k !== 2))), pm = P([0, 3]);
      const sub = (tps) => { const fo = conj(c[0], tps, pc); const s = c[0] === "faire" ? "il" : PERS[pc]; return `${si(s)} ${fo}${c[1] ? " " + c[1] : ""}`; };
      const main = (tps) => { const fo = conj(m[0], tps, pm); return `${elide(pm, fo)}${fo} ${m[1]}`; };
      const t = R(0, 3);
      if (t === 0) { const bon = main("co"); return F("conjugaison", `Complète : « ${cap(sub("im"))}, … »`, bon, [main("fu"), main("im"), main("pr")], `Si + imparfait → conditionnel présent dans la principale (hypothèse sur le présent). « Si tu venais, je serais content », jamais « je serai ».`); }
      if (t === 1) { const bon = main("fu"); return F("conjugaison", `Complète : « ${cap(sub("pr"))}, … »`, bon, [main("co"), main("im"), main("ps")], `Si + présent → futur (ou présent) dans la principale : la condition est possible.`); }
      if (t === 2) { const bon = cap(sub("im")); return F("conjugaison", `Complète : « …, ${main("co")}. »`, bon, [cap(sub("co")), cap(sub("fu")), cap(sub("pr"))], `On ne met jamais le conditionnel après « si » de condition : si + imparfait, puis conditionnel dans la principale. « Si j'aurais » est une faute.`); }
      const ok = `${cap(sub("im"))}, ${main("co")}.`;
      return F("conjugaison", "Quelle phrase est correcte ?", ok, [`${cap(sub("im"))}, ${main("fu")}.`, `${cap(sub("co"))}, ${main("co")}.`, `${cap(sub("pr"))}, ${main("co")}.`], `Concordance avec « si » : si + présent → futur ; si + imparfait → conditionnel présent. Exemple : « Si tu venais, je serais content » (et non « je serai »).`);
    },
    function accordCouleurs() {
      const NOMS2 = [["robe", "f"], ["chemise", "f"], ["chaussette", "f"], ["voiture", "f"], ["fleur", "f"], ["pull", "m"], ["pantalon", "m"], ["ballon", "m"], ["rideau", "m"], ["volet", "m"]];
      const pl = (nm) => (nm.endsWith("eau") ? nm + "x" : nm + "s");
      const ADJ = { bleu: ["bleue", "bleus", "bleues"], vert: ["verte", "verts", "vertes"], noir: ["noire", "noirs", "noires"], blanc: ["blanche", "blancs", "blanches"], gris: ["grise", "gris", "grises"], violet: ["violette", "violets", "violettes"], jaune: ["jaune", "jaunes", "jaunes"] };
      const EXC = ["rose", "mauve", "pourpre", "écarlate", "fauve"], INV = ["marron", "orange", "cerise", "kaki", "turquoise", "ocre", "citron", "émeraude", "crème", "chocolat"], COMP = ["bleu clair", "vert foncé", "bleu marine", "gris perle", "vert pomme", "rouge foncé", "bleu-vert", "jaune citron", "rose pâle"];
      const [nm, g] = P(NOMS2), t = R(0, 3), plur = t === 0 ? Math.random() < 0.7 : true;
      const GN = (plur ? "des " : g === "f" ? "une " : "un ") + (plur ? pl(nm) : nm);
      let c, bon, faux, ex;
      if (t === 0) { c = P(Object.keys(ADJ)); bon = plur ? ADJ[c][g === "f" ? 2 : 1] : g === "f" ? ADJ[c][0] : c; faux = [c, ...ADJ[c]]; ex = `« ${c} » est un vrai adjectif de couleur : il s'accorde avec le nom (${bon}).`; }
      else {
        // Quelle expression est correcte ? Une seule forme juste (catégorie t), trois formes fausses d'autres catégories.
        const P2 = pl(nm), fg = g === "f" ? 2 : 1;
        const cats = { 1: () => { const x = P(EXC); return [x + "s", x, `« ${x} » est une exception : nom devenu couleur, mais il s'accorde (rose, mauve, pourpre, écarlate, fauve).`]; },
          2: () => { const x = P(INV); return [x, x + "s", `« ${x} » est un nom employé comme couleur : invariable.`]; },
          3: () => { const x = P(COMP); return [x, x.split(/([ -])/).map((y, i) => (i % 2 ? y : ADJ[y] ? ADJ[y][fg] : y === "clair" || y === "foncé" ? y + (g === "f" ? "es" : "s") : y + "s")).join(""), `« ${x} » est une couleur composée : l'ensemble reste invariable.`]; },
          0: () => { const x = P(Object.keys(ADJ).filter((y) => ADJ[y][fg] !== y)); return [ADJ[x][fg], x, `« ${x} » est un vrai adjectif : il s'accorde.`]; } };
        const juste = cats[t](), autres = [0, 1, 2, 3].filter((k) => k !== t).map((k) => cats[k]());
        return F("accords", `Quelle expression est correctement accordée ?`, `des ${P2} ${juste[0]}`, [`des ${P2} ${juste[1]}`, ...autres.map((x) => `des ${P2} ${x[1]}`)], `${juste[2]} Les autres : ${autres.map((x) => `des ${P2} ${x[0]}`).join(", ")}. Règle : adjectif de couleur simple → accord ; nom devenu couleur ou couleur composée → invariable (sauf rose, mauve, pourpre, écarlate, fauve).`);
      }
      return F("accords", `Accorde : « ${GN} (${c}) »`, `${GN} ${bon}`, faux.filter((x) => x !== bon).map((x) => `${GN} ${x}`), ex + " Règle : adjectif de couleur simple → accord ; nom devenu couleur ou couleur composée → invariable (sauf rose, mauve, pourpre, écarlate, fauve).");
    },
  ];
  maths.push(...mathsEval);
  francais.push(...francaisEval);
  maths.push(...mathsPlus);
  francais.push(...francaisPlus);
  hg.push(...hgPlus);
  // Anciens générateurs à petite liste, remplacés par les versions combinatoires ci-dessus.
  const RETIRES = new Set(["reciproque", "thales", "anglesPolygone", "quadrilateres", "symetries", "divisibilite", "passeCompose", "accordAvoir", "homophones", "classes", "fonctions", "subordonnees", "figures", "lexique", "valeurs", "voixPassive", "personnage", "capitales", "geoFrance", "geoMonde", "emc"]);
  [maths, francais, hg].forEach((l) => { for (let i = l.length - 1; i >= 0; i--) if (RETIRES.has(l[i].name)) l.splice(i, 1); });

  const GROUPES = { Maths: maths, "Français": francais, "Histoire-géo-EMC": hg };
  let compteur = 0;
  // Mémoire anti-répétition (16/12/2026) : chaque page remplit « dejaVus » avec les signatures des questions
  // déjà faites (énoncé + bonne réponse) ; les générateurs les évitent tant qu'il reste des variantes.
  const signature = (q) => String(q.question || q.q || "").replace(/\s+/g, " ").trim().toLowerCase() + "→" + String(q.choix ? q.choix[q.bonne || 0] : q.r || "").trim().toLowerCase();
  const dejaVus = new Set();
  function produire(gens, n, filtre) {
    const out = [], vus = new Set();
    if (!gens.length) return out;
    let ordre = melange(gens), k = 0, essais = 0;
    while (out.length < n && essais < n * 40) {
      essais++;
      if (k >= ordre.length) { ordre = melange(gens); k = 0; }
      let q; try { q = ordre[k++](); } catch (e) { q = null; }
      if (!q || (filtre && !filtre(q)) || vus.has(q.question)) continue;
      // Une question déjà vue n'est acceptée qu'en dernier recours (après de nombreux essais).
      if (dejaVus.has(signature(q)) && essais < n * 30) continue;
      vus.add(q.question);
      q.id = `g-${Date.now().toString(36)}-${(compteur++).toString(36)}`;
      q.genere = true;
      out.push(q);
    }
    return out;
  }
  // Produit n questions des matières demandées, en variant les générateurs.
  function generer(mats, n) {
    const gens = [];
    mats.forEach((m) => (GROUPES[m] || []).forEach((g) => gens.push(g)));
    return produire(gens, n);
  }
  // Variantes sur des thèmes précis (« c-f-accords »…) : pour remplacer une question déjà faite.
  let THEMES_GEN = null;
  function parTheme(themes, n) {
    if (!THEMES_GEN) {
      THEMES_GEN = new Map();
      [...maths, ...francais, ...hg].forEach((g) => { const t = new Set(); for (let i = 0; i < 12; i++) { try { t.add(g().theme); } catch (e) {} } THEMES_GEN.set(g, t); });
    }
    const gens = [...THEMES_GEN.keys()].filter((g) => themes.some((t) => THEMES_GEN.get(g).has(t)));
    return produire(gens, n, (q) => themes.includes(q.theme));
  }
  const themesCouverts = () => { parTheme([], 0); return new Set([...THEMES_GEN.values()].flatMap((s) => [...s])); };
  window.GEN_CRPE = { generer, parTheme, signature, dejaVus, themesCouverts, maths, francais, hg };
})();
