// lien avec le serveur, utilisé par l'écran et par les téléphones
// chaque demande attend une nouveauté au plus 20 s puis se termine et recommence : contrairement à un flux continu,
// ça fonctionne aussi derrière un hébergeur ou un réseau qui retient les réponses jusqu'à leur fin
class Lien {
  constructor(url) { this.url = url; this.readyState = 0; this.s = Math.random().toString(36).slice(2, 12); this.e = ''; this.v = 0; this.rate = 0; this.boucle(); }
  close() { this.readyState = 2; this.ctl?.abort(); }
  async boucle() {
    await null; // laisse le temps de poser onmessage
    while (this.readyState !== 2) {
      const c = this.ctl = new AbortController(), t = setTimeout(() => c.abort(), 35000); let d = null, code = 0;
      try { const r = await fetch(`${this.url}&s=${this.s}&e=${this.e}&v=${this.v}`, { cache: 'no-store', signal: c.signal }); code = r.status; if (r.ok) d = await r.json(); } catch (e) {}
      clearTimeout(t); if (this.readyState === 2) return;
      if (d?.stop) { this.close(); return this.onstop?.(); } // la même partie est ouverte ailleurs
      if (d) {
        this.readyState = 1; this.rate = 0; this.e = d.e ?? this.e; this.v = d.v ?? this.v;
        for (const m of d.l || []) { if (this.readyState === 2) return; try { this.onmessage?.(m); } catch (e) { console.error(e); this.onbug?.(); } }
      } else if (code >= 400 && code < 500 && code !== 408 && code !== 429) { this.readyState = 2; return this.onerror?.(); }
      else await new Promise(ok => setTimeout(ok, Math.min(4000, 500 * ++this.rate)));
    }
  }
}
// garde l'écran allumé tant que la page est visible ; à redemander après chaque passage en arrière-plan
let eveilleur = null;
const eveil = async () => { try { if (!eveilleur || eveilleur.released) eveilleur = await navigator.wakeLock?.request('screen'); } catch (e) {} };
