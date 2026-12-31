// placé dans chaque page par le serveur, avant tout le reste : si un fichier du jeu manque ou vient d'une autre version,
// la page se recharge toute seule au lieu de rester bloquée. Au plus 3 fois en 2 minutes, pour ne jamais tourner en boucle.
(() => {
  const K = 'garde', lis = () => { try { return JSON.parse(sessionStorage.getItem(K) || '[]').filter(t => Date.now() - t < 120000); } catch (e) { return null; } };
  let fait = 0;
  window.recharge = delai => {
    const l = lis(); if (fait || !l || l.length >= 3) return false;
    try { sessionStorage.setItem(K, JSON.stringify([...l, Date.now()])); } catch (e) { return false; }
    fait = 1; setTimeout(() => location.reload(), delai || 0); return true;
  };
  addEventListener('error', e => { const s = e.target; if (s && s.tagName === 'SCRIPT' && s.src.startsWith(location.origin)) recharge(2000); }, true);
})();
