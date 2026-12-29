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
files.set('/', files.get('/index.html'));
for (const g of GAMES) { files.set(`/${g}/`, files.get(`/${g}/index.html`)); files.set(`/${g}/manette`, files.get(`/${g}/manette.html`)); }

// ---- parties : l'écran décide de tout, le serveur ne fait que transmettre dans l'ordre d'arrivée
// room = { game, key, host, queue, players: Map(id -> { n, res }), all, me, t }
const rooms = new Map(), ABC = 'BCDFGHJKLMNPQRSTVWXZ';
const newCode = () => { let c; do c = Array.from({ length: 4 }, () => ABC[crypto.randomInt(ABC.length)]).join(''); while (rooms.has(c)); return c; };
const makeRoom = (game, code, key) => { const r = { game, key, host: null, queue: [], players: new Map(), all: null, me: {}, t: Date.now() }; rooms.set(code, r); return r; };
const send = (res, d) => { try { res.write('data: ' + JSON.stringify(d) + '\n\n'); } catch (e) {} };
const toHost = (r, m) => { r.t = Date.now(); if (r.host) send(r.host, m); else if (r.queue.length < 200) r.queue.push(m); };
const toPlayer = (r, id) => { const p = r.players.get(id); if (p?.res && r.all) send(p.res, { all: r.all, me: r.me[id] || null }); };
const cut = (s, n) => String(s ?? '').replace(/[\u0000-\u001f]/g, '').trim().slice(0, n);

const stream = (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache, no-transform', 'X-Accel-Buffering': 'no', Connection: 'keep-alive' });
  res.write('retry: 1500\n\n');
  const beat = setInterval(() => res.write(': \n\n'), 20000); res.on('close', () => clearInterval(beat));
};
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
    if (r.key !== key || r.game !== game) return json(403, {});
    stream(req, res); if (r.host && r.host !== res) r.host.end(); r.host = res; r.t = Date.now();
    send(res, { t: 'hello', on: [...r.players].filter(([, p]) => p.res).map(([id]) => id) });
    for (const m of r.queue.splice(0)) send(res, m);
    res.on('close', () => { if (r.host === res) r.host = null; }); return;
  }
  if (req.method === 'GET' && act === 'play') {
    const r = rooms.get(q.get('code')), id = cut(q.get('id'), 40), n = cut(q.get('n'), 18);
    if (id.length < 12 || !n) return json(400, {});
    stream(req, res);
    if (!r) { send(res, { gone: 1 }); return res.end(); }
    if (r.game !== game) { send(res, { go: `/${r.game}/manette?code=${q.get('code')}` }); return res.end(); }
    let p = r.players.get(id);
    if (!p) { // partie pleine : une place abandonnée est rendue
      if (r.players.size >= MAX_PLAYERS) { const [old] = [...r.players].find(([, q]) => !q.res) || []; if (old) { r.players.delete(old); toHost(r, { t: 'bye', id: old }); } }
      if (r.players.size >= MAX_PLAYERS) { send(res, { full: 1 }); return res.end(); } r.players.set(id, p = {}); }
    if (p.res) p.res.end(); p.res = res; p.n = n;
    toHost(r, { t: 'join', id, n }); toPlayer(r, id);
    res.on('close', () => { if (p.res === res) { p.res = null; toHost(r, { t: 'off', id }); } }); return;
  }
  if (req.method !== 'POST') return json(404, {});
  const d = await read(req);
  if (act === 'new') { if (rooms.size >= MAX_ROOMS) return json(503, {}); const code = newCode(), key = crypto.randomBytes(18).toString('base64url'); makeRoom(game, code, key); return json(200, { code, key }); }
  const r = rooms.get(d.code); if (!r) return json(404, {});
  if (act === 'push') {
    if (d.key !== r.key) return json(403, {});
    r.all = d.all; r.me = d.me || {}; r.t = Date.now(); for (const id of r.players.keys()) toPlayer(r, id);
    if (r.all?.phase === 'closed') { for (const p of r.players.values()) p.res?.end(); r.host?.end(); rooms.delete(d.code); }
    return json(200, {});
  }
  if (act === 'kick') { if (d.key !== r.key) return json(403, {}); const p = r.players.get(d.id); r.players.delete(d.id); if (p?.res) { send(p.res, { kick: 1 }); p.res.end(); } return json(200, {}); }
  if (act === 'send') { if (!r.players.has(d.id)) return json(403, {}); toHost(r, { t: cut(d.t, 12), id: d.id, v: typeof d.v === 'number' ? d.v : cut(d.v, 200), r: +d.r || 0 }); if (d.t === 'bye') { r.players.get(d.id)?.res?.end(); r.players.delete(d.id); } return json(200, {}); }
  json(404, {});
};

setInterval(() => { for (const [c, r] of rooms) if (!r.host && Date.now() - r.t > (r.players.size ? IDLE : 900e3)) { for (const p of r.players.values()) p.res?.end(); rooms.delete(c); } }, 600e3).unref();

http.createServer((req, res) => {
  let url; try { url = new URL(req.url, 'http://x'); } catch (e) { res.writeHead(400); return res.end(); }
  const m = url.pathname.match(/^\/(?:(years|trailer|series|age)\/)?api\/(\w+)$/); if (m) return api(req, res, url, m[1] || '', m[2]).catch(() => { if (!res.headersSent) { res.writeHead(400); } res.end(); });
  const move = to => { res.writeHead(302, { Location: to, 'Cache-Control': 'no-store' }); res.end(); };
  if (GAMES.includes(url.pathname.slice(1))) return move(url.pathname + '/' + url.search);
  if (url.pathname === '/manette') { const c = url.searchParams.get('code') || '', r = rooms.get(c); return move(r ? `/${r.game}/manette?code=${c}` : '/'); } // anciens liens
  const f = files.get(url.pathname); if (!f || !/^(GET|HEAD)$/.test(req.method)) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Page introuvable'); }
  const h = { 'Content-Type': f.type, ETag: f.tag, 'Cache-Control': 'no-cache', 'Referrer-Policy': 'strict-origin-when-cross-origin' };
  if (req.headers['if-none-match'] === f.tag) { res.writeHead(304, h); return res.end(); }
  const gz = f.gz && /gzip/.test(req.headers['accept-encoding'] || ''); if (gz) { h['Content-Encoding'] = 'gzip'; h.Vary = 'Accept-Encoding'; }
  res.writeHead(200, h); res.end(req.method === 'HEAD' ? undefined : gz ? f.gz : f.raw);
}).listen(PORT, () => console.log('Flashback sur le port ' + PORT));
