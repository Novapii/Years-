// éléments d'interface partagés par les quatre jeux (utilise esc et ecart de commun.js)
const calme = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
// choix du mode : un téléphone qu'on se passe, ou chacun le sien autour d'un écran
const modesHTML = (tel, net) => `<div class="modes">${[['solo', 'Un seul téléphone', 'On se le passe', '<rect x="31" y="9" width="34" height="58" rx="7"/><path d="M43 58h10"/>'], ['tel', 'Chacun son téléphone', 'Avec un buzzer', '<rect x="22" y="6" width="52" height="34" rx="5"/><rect x="10" y="44" width="16" height="27" rx="4"/><rect x="40" y="44" width="16" height="27" rx="4"/><rect x="70" y="44" width="16" height="27" rx="4"/>']].map(([v, t, s, d]) => `<button type="button" data-a="mode" data-v="${v}" aria-pressed="${v === 'tel' ? !!tel : !tel}" ${v === 'tel' && !net ? 'disabled' : ''}><svg viewBox="0 0 96 76" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${d}</svg><b>${t}</b><span>${s}</span></button>`).join('')}</div>`;
// réglages repliés, avec leur résumé
const reglagesHTML = (resume, contenu) => `<details class="reg"><summary><b>Réglages</b><span>${resume}</span></summary>${contenu}</details>`;
// réponses d'une manche, de la plus proche à la plus lointaine : { n, v, y, pts, titre, total, moi }
const classementHTML = (l, unite = '') => `<ol class="rang">${[...l].sort((a, b) => b.pts - a.pts || (a.v == null) - (b.v == null) || Math.abs(a.v - a.y) - Math.abs(b.v - b.y)).map(r => `<li class="${r.pts ? 'win' : ''}${r.moi ? ' moi' : ''}"><b>${esc(r.n)}</b><span>${r.titre || (r.v == null ? 'Pas de réponse' : `${r.v}${unite}, ${ecart(r.v, r.y)}`)}</span>${r.pts ? `<em>+${r.pts}</em>` : ''}${r.total != null ? `<small>${r.total}</small>` : ''}</li>`).join('')}</ol>`;
// podium de fin : { n, p }, les ex æquo partagent la même marche
const podiumHTML = l => {
  const r = [...l].sort((a, b) => b.p - a.p).map(x => ({ ...x, r: 1 + l.filter(o => o.p > x.p).length })), t = r.slice(0, 3), ordre = t.length === 3 ? [t[1], t[0], t[2]] : t;
  return `<div class="podium">${ordre.map(x => `<div class="r${x.r}"><b>${esc(x.n)}</b><div><strong>${x.r}</strong><span>${pt(x.p)}</span></div></div>`).join('')}</div>${r.length > 3 ? `<ol class="rang reste">${r.slice(3).map(x => `<li><b>${x.r}. ${esc(x.n)}</b><span></span><small>${pt(x.p)}</small></li>`).join('')}</ol>` : ''}`;
};
// la réponse défile puis s'arrête sur la bonne valeur
const roule = el => {
  const m = el?.textContent.match(/^(\d+)(.*)$/s); if (!m || calme()) return; const n = +m[1], t0 = performance.now(), d = 750, de = n > 200 ? 60 : 30;
  const pas = t => { if (!el.isConnected) return; const k = Math.min(1, (t - t0) / d); el.textContent = Math.round(n - de * (1 - k) ** 3) + m[2]; if (k < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas);
};
const confettis = couleurs => {
  if (calme()) return; const c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight; c.className = 'confettis'; document.body.append(c);
  const l = Array.from({ length: 110 }, () => ({ x: Math.random() * W, y: -Math.random() * H * .6 - 20, v: 2.5 + Math.random() * 3.5, d: Math.random() * 6.3, s: 6 + Math.random() * 7, c: couleurs[Math.random() * couleurs.length | 0] })), t0 = performance.now();
  const pas = t => { x.clearRect(0, 0, W, H); for (const p of l) { p.y += p.v; p.d += .08; x.save(); x.translate(p.x + Math.sin(p.d) * 14, p.y); x.rotate(p.d); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66 * Math.abs(Math.cos(p.d)) + 1); x.restore(); } t - t0 < 4200 ? requestAnimationFrame(pas) : c.remove(); }; requestAnimationFrame(pas);
};
// compte à rebours affiché par-dessus la page ; fini() est appelé une fois arrivé à zéro
const compte = (() => {
  let el, t = 0, fin = 0, fini = null;
  const pas = () => {
    const r = fin - Date.now(); if (r <= 0) { const f = fini; compte(0); return f?.(); }
    const n = String(Math.ceil(r / 1000)); if (el.textContent !== n) { el.textContent = n; if (!calme()) el.animate?.([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], 250); }
    t = setTimeout(pas, 60);
  };
  return (f, cb) => {
    clearTimeout(t); fin = f || 0; fini = cb; if (!fin) return el?.remove();
    if (!el) { el = document.createElement('div'); el.className = 'compte'; el.setAttribute('role', 'timer'); el.setAttribute('aria-label', 'Secondes restantes'); }
    if (!el.isConnected) { el.textContent = ''; document.body.append(el); } pas();
  };
})();
