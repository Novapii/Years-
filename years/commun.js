// partagé par l'écran (jeu.js) et les téléphones (manette.js)
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const DEC = [['Avant 1970', 0, 1969, '#f7a8c4'], ['70', 1970, 1979, '#ff9d4d'], ['80', 1980, 1989, '#5fd3e6'], ['90', 1990, 1999, '#b9a2ff'], ['2000', 2000, 2009, '#a5dc5c'], ['2010', 2010, 2019, '#ff8f80'], ['2020', 2020, 2999, '#ffe27a']];
const dn = y => DEC.findIndex(d => y >= d[1] && y <= d[2]), col = y => DEC[dn(y)][3];
const jet = n => n + (n > 1 ? ' jetons' : ' jeton');
// place d'une année parmi les repères : « avant 1990 », « entre 1990 et 2004 »...
const place = (g, l) => { if (l.includes(g)) return `en ${g}, comme un repère`; const a = l.filter(y => y < g).pop(), b = l.find(y => y > g); return a == null ? `avant ${b}` : b == null ? `après ${a}` : `entre ${a} et ${b}`; };
// frise de a à b : pins = repères {y, s}, marks = [année, texte, classe], slide = année du curseur (ou null), zone = [début, fin]
const friseHTML = (a, b, pins, marks, slide, zone) => {
  const Q = y => Math.max(0, Math.min(100, (y - a) / (b - a) * 100)); let d = '', t = '', last = -99;
  for (let y = Math.floor(a / 10) * 10; y <= b; y += 10) { const p = Q(y), q = Q(y + 10); d += `<i style="left:${p}%;width:${q - p}%;background:${col(Math.max(y, a))}"></i>`; if (y >= a && y % 20 === 0) t += `<small style="left:${p}%">${y}</small>`; }
  const bar = m => `<span class="cur ${m[2] || ''}" style="left:${Q(m[0])}%;--tx:${-Q(m[0])}%"><em>${esc(m[1])}</em></span>`;
  return `<div class="fr"><div class="ax">${d}${t}${zone ? `<span class="zone" style="left:${Q(zone[0])}%;width:${Q(zone[1]) - Q(zone[0])}%"></span>` : ''}${pins.map(x => { const q = Q(x.y), show = !marks.length && q - last > 11; if (show) last = q; return `<span class="pin${x.s ? ' st' : ''}" style="left:${q}%"></span>${show ? `<b class="py" style="left:${q}%">${x.y}</b>` : ''}`; }).join('')}${marks.map(bar).join('')}</div>${slide != null ? `<input type="range" id="yr" min="${a}" max="${b}" value="${slide}" aria-label="Année de sortie">` : ''}</div>`;
};
