// juge une réponse au buzzer : le titre, l'artiste, ou les deux ensemble
// renvoie [note, 'titre' ou 'artiste'] ; note : 1 (juste), 0 (faux), 2 (bonne piste mais plusieurs possibles : il faut préciser)
const Chanson = (() => {
  const { words, like } = Titres.outils, SKIP = new Set('the les le la l et and feat ft featuring avec'.split(' '));
  const clean = s => s.replace(/(\p{L})!(?=\p{L})/gu, '$1i').replace(/ø/gi, 'o').replace(/\$/g, 's');
  const key = s => { const w = words(clean(s)), k = w.filter(x => !SKIP.has(x)); return (k.length ? k : w).join(' '); };
  const cut = s => s.split(/ et |, (?!wind|the )| feat\.? | ft\.? /i).map(key).filter(Boolean);
  const names = a => [...new Set([key(a), ...cut(a)])], size = s => s.replace(/ /g, '').length, tight = s => s.replace(/ /g, '');
  const edge = (t, g) => t.startsWith(g + ' ') || t.endsWith(' ' + g);
  // un seul nom : complet, avec une petite faute, ou seulement le nom de famille s'il ne désigne personne d'autre
  const one = (g, mine, { every, solo, count }) => {
    if (mine.some(m => tight(m) === tight(g))) return 1;
    if (g.includes(' ') && mine.some(m => m.startsWith(g + ' '))) return 1; // « Bob Marley » pour « Bob Marley & the Wailers »
    if (every.some(e => tight(e) === tight(g))) return 0; // nom exact d'un autre artiste
    if (mine.some(m => like(g, m))) return 1;
    const last = (m, g) => { const w = m.split(' ').at(-1); return w !== m && size(w) > 5 && like(g, w); };
    if (size(g) < 3) return 0;
    const others = solo.filter(e => !mine.some(m => m === e || m.startsWith(e + ' ') || e.startsWith(m + ' ')));
    for (const ok of [edge, last]) { // d'abord écrit juste, puis avec une petite faute
      if (mine.some(m => ok(m, g))) {
        // « Johnny » ou « Jackson » : accepté pour l'artiste de loin le plus présent dans le jeu, sinon à préciser
        const nb = l => l.reduce((n, e) => n + (count.get(e) || 0), 0), rest = nb(others.filter(e => ok(e, g)));
        return !rest || nb(mine.filter(m => ok(m, g))) >= rest * 3 ? 1 : 2;
      }
      if (solo.some(e => ok(e, g))) return 0;
    }
    return 0;
  };
  const artist = (guess, song, every) => {
    const mine = names(song.a), g = key(guess); if (!g) return 0;
    const r = one(g, mine, every); if (r === 1) return 1;
    const l = cut(guess); // plusieurs noms : ils doivent tous être bons
    return l.length > 1 && l.every(x => one(x, mine, every) === 1) ? 1 : r;
  };
  return (guess, song, all) => {
    const t = Titres(guess, song, all); if (t === 1) return [1, 'titre'];
    const count = new Map(); for (const s of all) for (const n of cut(s.a)) count.set(n, (count.get(n) || 0) + 1);
    const every = { every: [...new Set(all.flatMap(s => names(s.a)))], solo: [...count.keys()], count }, a = artist(guess, song, every); if (a === 1) return [1, 'artiste'];
    // « Goldman envole-moi », « Envole-moi de Goldman » : l'artiste, plus un titre à lui
    const w = guess.trim().split(/[\s-]+/), his = all.filter(s => s.a === song.a);
    for (let i = 1; i < w.length; i++) {
      const x = w.slice(0, i).join(' '), y = w.slice(i).join(' ');
      for (const [who, what] of [[x, y], [y.replace(/^(de|par|by|d') ?/i, ''), x.replace(/ (de|par|by)$/i, '')]]) {
        if (artist(who, song, every) !== 1) continue;
        if (Titres(what, song, his) === 1) return [1, 'titre'];
        if (his.some(s => Titres(what, s, his) === 1)) return [1, 'artiste'];
      }
    }
    return t === 2 ? [2, 'titre'] : [a, 'artiste'];
  };
})();
if (typeof module !== 'undefined') module.exports = Chanson;
