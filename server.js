// Flashback : sert le choix du jeu et les quatre jeux, et relie l'écran aux téléphones. Aucune dépendance.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const PORT = process.env.PORT || 3000, MAX_ROOMS = 500, MAX_PLAYERS = 12, IDLE = 6 * 3600e3;
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

// ---- fichiers du jeu, chargés une fois
const files = new Map();
const GAMES = ['years', 'trailer', 'series', 'age'];
for (const f of ['', ...GAMES].flatMap(d => fs.readdirSync(path.join(__dirname, d)).map(n => d ? d + '/' + n : n))) {
  const type = TYPE[path.extname(f)]; if (!type || f === 'server.js') continue;
  const raw = fs.readFileSync(path.join(__dirname, f)), text = /text|json/.test(type);
  files.set('/' + f, { type, raw, gz: text ? zlib.gzipSync(raw) : null, tag: '"' + crypto.createHash('sha1').update(raw).digest('base64url').slice(0, 16) + '"' });
}
// numéro de version du site, ajouté à chaque fichier appelé par les pages : tous ceux d'une page viennent ainsi de la même version
const VERSION = crypto.createHash('sha1').update([...files].map(([n, f]) => n + f.tag).join()).digest('hex').slice(0, 10), GARDE = files.get('/garde.js').raw;
for (const f of files.values()) if (f.type.startsWith('text/html')) {
  f.raw = Buffer.from(String(f.raw).replace(/(<script src="|<link rel="stylesheet" href=")([^":?]+)"/g, `$1$2?v=${VERSION}"`).replace(/<meta charset="utf-8">/i, m => `${m}<script>const VERSION='${VERSION}';${GARDE}</script>`));
  f.gz = zlib.gzipSync(f.raw); f.tag = '"' + VERSION + '"';
}
files.set('/', files.get('/index.html'));
for (const g of GAMES) { files.set(`/${g}/`, files.get(`/${g}/index.html`)); files.set(`/${g}/manette`, files.get(`/${g}/manette.html`)); }

// ---- parties : l'écran décide de tout, le serveur ne fait que transmettre dans l'ordre d'arrivée
// room = { game, key, e, host: { res, s }, queue: [{ i, m }], i, players: Map(id -> { n, on, res, s, t }), out: Set(ids retirés), all, me, v, t }
// écran et téléphones demandent les nouveautés en boucle (lien.js) ; e identifie la partie en mémoire, i et v ce qui a déjà été reçu
const rooms = new Map(), ABC = 'BCDFGHJKLMNPQRSTVWXZ', ATTENTE = 20000, ABSENT = 6000;
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => ABC[crypto.randomInt(ABC.length)]).join(''); while (rooms.has(c)); return c; };
const makeRoom = (game, code, key) => { const r = { game, key, e: crypto.randomBytes(6).toString('hex'), host: { res: null, s: '' }, queue: [], i: 0, players: new Map(), out: new Set(), all: null, me: {}, v: 0, t: Date.now() }; rooms.set(code, r); return r; };
// w : un écran ou un téléphone, avec au plus une demande en attente (w.res)
const reply = (w, d) => { const res = w.res; if (!res) return; w.res = null; w.t = Date.now(); clearTimeout(w.timer); res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(d)); };
const hold = (w, res) => {
  w.res = res; clearTimeout(w.timer); w.timer = setTimeout(() => reply(w, {}), ATTENTE);
  res.on('close', () => { if (w.res === res) { w.res = null; clearTimeout(w.timer); w.t = Date.now() - ABSENT / 2; } });
};
const flush = r => { if (r.host.res && r.queue.length) reply(r.host, { e: r.e, v: r.i, l: r.queue.map(x => x.m) }); };
const toHost = (r, m) => { r.queue.push({ i: ++r.i, m }); if (r.queue.length > 400) r.queue.shift(); flush(r); };
const toPlayer = (r, id) => { const p = r.players.get(id); if (p?.res && r.all) reply(p, { e: r.e, v: r.v, l: [{ all: r.all, me: r.me[id] || null, muet: muet(r) }] }); };
// depuis combien de secondes l'écran ne demande plus rien : il est en veille, ou sa page est fermée
const muet = r => r.host.res ? 0 : Math.round((Date.now() - (r.host.t || r.t)) / 1000);
const cut = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, n);

const read = req => new Promise((ok, ko) => { let s = ''; req.on('data', c => { s += c; if (s.length > 65536) { ko(new Error('trop long')); req.destroy(); } }); req.on('end', () => { try { const d = JSON.parse(s); d && typeof d === 'object' ? ok(d) : ko(new Error('json')); } catch (e) { ko(e); } }); req.on('error', ko); });

// game vient de l'adresse (/years/api/... ou /trailer/api/...), vide depuis l'accueil
const api = async (req, res, url, game, act) => {
  const json = (c, d) => { res.writeHead(c, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(d)); };
  const q = url.searchParams;
  if (act === 'ping') return json(200, { ok: 'flashback' });
  if (act === 'where') { const r = rooms.get((q.get('code') || '').toUpperCase()); return json(200, { game: r?.game || null }); }
  if (!game) return json(404, {});

  if (req.method === 'GET' && act === 'host') {
    const code = q.get('code') || '', key = q.get('key') || ''; let r = rooms.get(code);
    // après un redémarrage du serveur, l'écran rouvre sa partie avec le même code
    if (!r) { if (!/^[A-Z]{4}$/.test(code) || key.length < 16 || key.length > 64 || rooms.size >= MAX_ROOMS) return json(404, {}); r = makeRoom(game, code, key); }
    if (r.closed) return json(404, {});
    if (r.key !== key || r.game !== game) return json(403, {});
    const presents = () => [{ t: 'hello', on: [...r.players].filter(([, p]) => p.on).map(([id]) => id) }, ...[...r.players].filter(([, p]) => p.on).map(([id, p]) => ({ t: 'join', id, n: p.n })), ...r.queue.map(x => x.m)];
    // page restée ouverte depuis une ancienne version : elle attend un flux, on lui en donne un court qu'elle redemande sans cesse
    if (!q.has('s')) { const l = presents(); r.queue = []; r.t = r.host.t = Date.now(); res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform' }); return res.end('retry: 700\n\n' + l.map(m => 'data: ' + JSON.stringify(m) + '\n\n').join('')); }
    const h = r.host, first = q.get('e') !== r.e, ses = cut(q.get('s'), 20); r.t = Date.now();
    if (first) { reply(h, h.s === ses ? {} : { stop: 1 }); h.s = ses; h.res = res; // on dit d'abord qui est là
      return reply(h, { e: r.e, v: r.i, l: presents() }); }
    if (h.s !== ses) return json(200, { stop: 1 });
    reply(h, {}); const lu = +q.get('v') || 0; r.queue = r.queue.filter(x => x.i > lu); hold(h, res); return flush(r);
  }
  if (req.method === 'GET' && act === 'play') {
    const r = rooms.get(q.get('code')), id = cut(q.get('id'), 40), n = cut(q.get('n'), 18), ses = cut(q.get('s'), 20);
    if (id.length < 12 || !n) return json(400, {});
    const dire = m => json(200, { l: [m] });
    if (!r) return dire({ gone: 1 });
    if (r.game !== game) return dire({ go: `/${r.game}/manette?code=${q.get('code')}` });
    const first = q.get('e') !== r.e; let p = r.players.get(id);
    if (r.closed) return dire(first ? { gone: 1 } : { all: { phase: 'closed' }, me: null });
    if (!p) {
      if (!first && r.out.has(id)) return dire({ kick: 1 });
      // partie pleine : une place abandonnée est rendue
      if (r.players.size >= MAX_PLAYERS) { const [old] = [...r.players].find(([, q]) => !q.on) || []; if (old) { r.players.delete(old); toHost(r, { t: 'bye', id: old }); } }
      if (r.players.size >= MAX_PLAYERS) return dire({ full: 1 });
      r.out.delete(id); r.players.set(id, p = { on: false, res: null, s: ses });
    }
    if (!first && p.s !== ses) return json(200, { stop: 1 });
    reply(p, p.s === ses ? {} : { stop: 1 }); p.s = ses; p.n = n; p.t = Date.now(); hold(p, res);
    if (first || !p.on) { p.on = true; toHost(r, { t: 'join', id, n }); }
    if (first || +q.get('v') !== r.v) toPlayer(r, id); return;
  }
  if (req.method !== 'POST') return json(404, {});
  const d = await read(req);
  if (act === 'new') { if (rooms.size >= MAX_ROOMS) return json(503, {}); const code = newCode(), key = crypto.randomBytes(18).toString('base64url'); makeRoom(game, code, key); return json(200, { code, key }); }
  const r = rooms.get(d.code); if (!r || r.closed) return json(404, {});
  if (act === 'push') {
    if (d.key !== r.key) return json(403, {});
    r.all = d.all; r.me = d.me || {}; r.v++; r.t = Date.now(); for (const id of r.players.keys()) toPlayer(r, id);
    if (r.all?.phase === 'closed') { r.closed = true; reply(r.host, {}); setTimeout(() => rooms.delete(d.code), 60e3).unref(); } // le temps que tous l'apprennent
    return json(200, {});
  }
  if (act === 'kick') { if (d.key !== r.key) return json(403, {}); const p = r.players.get(d.id); r.players.delete(d.id); r.out.add(d.id); if (p) reply(p, { l: [{ kick: 1 }] }); return json(200, {}); }
  if (act === 'send') { if (!r.players.has(d.id)) return json(403, {}); toHost(r, { t: cut(d.t, 12), id: d.id, v: typeof d.v === 'number' ? d.v : cut(d.v, 200), r: +d.r || 0 }); if (d.t === 'bye') { const p = r.players.get(d.id); r.players.delete(d.id); r.out.add(d.id); reply(p, {}); } return json(200, {}); }
  json(404, {});
};

// un téléphone qui ne demande plus rien depuis quelques secondes est absent
setInterval(() => { const t = Date.now(); for (const r of rooms.values()) for (const [id, p] of r.players) if (p.on && !p.res && t - p.t > ABSENT) { p.on = false; toHost(r, { t: 'off', id }); } }, 1000).unref();
setInterval(() => { for (const [c, r] of rooms) if (!r.host.res && Date.now() - r.t > (r.players.size ? IDLE : 900e3)) { for (const p of r.players.values()) reply(p, { l: [{ gone: 1 }] }); rooms.delete(c); } }, 600e3).unref();

http.createServer((req, res) => {
  let url; try { url = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); return res.end(); }
  const m = url.pathname.match(/^\/(?:(years|trailer|series|age)\/)?api\/(\w+)$/); if (m) return api(req, res, url, m[1] || '', m[2]).catch(() => { if (!res.headersSent) { res.writeHead(400); } res.end(); });
  const move = to => { res.writeHead(302, { Location: to, 'Cache-Control': 'no-store' }); res.end(); };
  if (GAMES.includes(url.pathname.slice(1))) return move(url.pathname + '/' + url.search);
  if (url.pathname === '/manette') { const c = url.searchParams.get('code') || '', r = rooms.get(c); return move(r ? `/${r.game}/manette?code=${c}` : '/'); } // anciens liens
  const f = files.get(url.pathname); if (!f || !/^(GET|HEAD)$/.test(req.method)) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Page introuvable'); }
  // pendant une mise à jour, l'ancien serveur ne doit pas fournir un fichier demandé par une page de la nouvelle version
  if (url.searchParams.has('v') && url.searchParams.get('v') !== VERSION) { res.writeHead(503, { 'Cache-Control': 'no-store', 'Retry-After': '2' }); return res.end(); }
  const h = { 'Content-Type': f.type, ETag: f.tag, 'Cache-Control': 'no-cache', 'Referrer-Policy': 'strict-origin-when-cross-origin' };
  if (req.headers['if-none-match'] === f.tag) { res.writeHead(304, h); return res.end(); }
  const gz = f.gz && /gzip/.test(req.headers['accept-encoding'] || ''); if (gz) { h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : gz ? f.gz : f.raw);
}).listen(PORT, () => console.log('Flashback sur le port ' + PORT));
