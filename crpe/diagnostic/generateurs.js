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
    if (v.endsWith("er")) return { pr: r + ["e", "es", "e", "ons", "ez", "ent"][p], ps: r + ["ai", "as", "a", "âmes", "âtes", "èrent"][p], fu: v + T_FU[p], im: r + T_IM[p], co: v + T_CO[p] }[temps];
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
      const l = melange(EV).slice(0, 4); if (new Set(l.map((x) => x[1])).size < 4) return hg[2]();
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

  const GROUPES = { Maths: maths, "Français": francais, "Histoire-géo-EMC": hg };
  let compteur = 0;
  // Produit n questions des matières demandées, en variant les générateurs (pas deux fois le même d'affilée).
  function generer(mats, n) {
    const gens = [];
    mats.forEach((m) => (GROUPES[m] || []).forEach((g) => gens.push(g)));
    if (!gens.length) return [];
    const out = [], vus = new Set();
    let ordre = melange(gens), k = 0, essais = 0;
    while (out.length < n && essais < n * 20) {
      essais++;
      if (k >= ordre.length) { ordre = melange(gens); k = 0; }
      let q; try { q = ordre[k++](); } catch (e) { q = null; }
      if (!q || vus.has(q.question)) continue;
      vus.add(q.question);
      q.id = `g-${Date.now().toString(36)}-${(compteur++).toString(36)}`;
      q.genere = true;
      out.push(q);
    }
    return out;
  }
  window.GEN_CRPE = { generer, maths, francais, hg };
})();
