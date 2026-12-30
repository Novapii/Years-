// juge un titre tapé au clavier, avec indulgence : accents, articles, fautes de frappe, titre original, sous-titre
// renvoie 1 (juste), 0 (faux) ou 2 (bonne piste mais plusieurs films possibles : il faut préciser)
const Titres = (() => {
  const NUM = { ii: '2', iii: '3', iv: '4', vi: '6', vii: '7', viii: '8', deux: '2', trois: '3', quatre: '4', cinq: '5', six: '6', sept: '7', huit: '8', two: '2', three: '3', four: '4', seven: '7', eight: '8', deuxieme: '2', premiere: '1', premier: '1', dr: 'docteur', mr: 'monsieur', mme: 'madame' };
  const SKIP = new Set('le la les l un une des du de d the a an of and et partie part chapitre chapter volume vol episode film'.split(' '));
  const words = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/œ/g, 'oe').replace(/³/g, '3').replace(/&/g, ' et ').replace(/(\d)(e|eme|er|ere)\b/g, '$1').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').map(w => NUM[w] || w);
  const key = s => { const w = words(s), k = w.filter(x => !SKIP.has(x)); return (k.length ? k : w).join(' '); };
  const nums = s => (s.match(/\d+/g) || []).join(' ');
  const dist = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return p[b.length]; };
  const like = (g, t) => { if (g === t) return true; if (nums(g) !== nums(t)) return false; const a = g.replace(/ /g, ''), b = t.replace(/ /g, ''), n = Math.max(a.length, b.length); return dist(a, b) <= (n < 5 ? 0 : n < 9 ? 1 : n < 15 ? 2 : 3); };
  const full = f => [f.t, f.vo].filter(Boolean).map(key);
  const sub = f => [f.t, f.vo].filter(Boolean).flatMap(t => t.split(/\s*:\s+|\s+-\s+/).slice(1)).map(key).filter(k => k.replace(/ /g, '').length > 4);
  const starts = (t, g) => t.startsWith(g + ' ');
  const juge = (guess, film, all) => {
    const g = key(guess || ''); if (!g) return 0; const mine = full(film);
    if (mine.includes(g)) return 1;
    const others = all.filter(f => !full(f).some(t => mine.includes(t)));
    if (others.some(f => full(f).includes(g))) return 0; // titre exact d'un autre film
    if (mine.some(t => like(g, t)) || sub(film).some(t => like(g, t) && !others.some(f => sub(f).includes(t)))) return 1;
    const size = g.replace(/ /g, '').length;
    // début du titre, ou morceau important : accepté s'il ne désigne aucun autre film
    if (size > 4 && mine.some(t => starts(t, g))) return g.includes(' ') && !others.some(f => full(f).some(t => starts(t, g))) ? 1 : 2;
    if (size > 5 && mine.some(t => (' ' + t + ' ').includes(' ' + g + ' ') && size >= t.replace(/ /g, '').length * .45) && !others.some(f => full(f).some(t => (' ' + t + ' ').includes(' ' + g + ' ')))) return 1;
    // mots oubliés au milieu : « Astérix mission Cléopâtre »
    const loose = t => { const a = g.split(' '), b = t.split(' '); let i = 0; for (const w of b) if (w === a[i]) i++; return a.length > 1 && i === a.length && a[0] === b[0] && a.at(-1) === b.at(-1); };
    if (mine.some(t => loose(t) && nums(t) === nums(g) && size >= t.replace(/ /g, '').length * .65) && !others.some(f => full(f).some(loose))) return 1;
    return 0;
  };
  juge.outils = { words, like };
  return juge;
})();
if (typeof module !== 'undefined') module.exports = Titres;
