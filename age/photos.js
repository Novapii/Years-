// photo libre de droits d'une personnalité, demandée à Wikipédia au moment de jouer : rien n'est enregistré dans le jeu
// la page doit porter le bon mois de naissance, pour ne jamais montrer un homonyme
const Photos = (() => {
  const MOIS = 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '), vues = new Map();
  // titres de page trop différents du nom affiché
  const CHERCHE = { 'Prince William': 'intitle:William prince de Galles' };
  const api = async p => {
    const c = new AbortController(), t = setTimeout(() => c.abort(), 9000);
    try { const r = await fetch('https://fr.wikipedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', formatversion: 2, origin: '*', ...p }), { signal: c.signal }); if (!r.ok) throw new Error(r.status); return (await r.json()).query?.pages || []; } finally { clearTimeout(t); }
  };
  const texte = h => new DOMParser().parseFromString(h || '', 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
  const cherche = async x => {
    const [a, m] = x.d.split('-'), ne = `Naissance en ${MOIS[m - 1]} ${a}`;
    const quoi = { prop: 'pageimages|categories', piprop: 'thumbnail|name', pithumbsize: 500, pilicense: 'free', clcategories: 'Catégorie:' + ne, cllimit: 'max' };
    let p = (await api({ ...quoi, redirects: 1, titles: x.t })).find(p => p.categories);
    // page d'homonymie : on cherche la page qui porte ce nom et ce mois de naissance
    if (!p) p = (await api({ ...quoi, generator: 'search', gsrnamespace: 0, gsrlimit: 1, gsrsearch: `${CHERCHE[x.t] || `intitle:"${x.t.replace(/"/g, '')}"`} incategory:"${ne}"` })).find(p => p.categories);
    if (!p?.thumbnail) return { st: 'non', page: p?.title };
    const o = { st: 'ok', page: p.title, src: p.thumbnail.source, credit: 'Wikimedia Commons', lien: 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(p.pageimage) };
    try {
      const e = (await api({ titles: 'File:' + p.pageimage, prop: 'imageinfo', iiprop: 'extmetadata', iiextmetadatafilter: 'Artist|LicenseShortName' }))[0]?.imageinfo?.[0]?.extmetadata || {};
      o.credit = [texte(e.Artist?.value).slice(0, 70), texte(e.LicenseShortName?.value), 'Wikimedia Commons'].filter(Boolean).join(', ');
    } catch (e) {}
    return o;
  };
  return {
    voir: x => vues.get(x.k),
    // une seule demande par personnalité ; après une coupure de réseau, on pourra réessayer
    charge(x, fini) {
      const v = vues.get(x.k); if (v && (v.st !== 'net' || Date.now() - v.t < 15000)) return;
      vues.set(x.k, { st: 'wait' });
      cherche(x).catch(() => ({ st: 'net', t: Date.now() })).then(r => { vues.set(x.k, r); fini(x); });
    }
  };
})();
