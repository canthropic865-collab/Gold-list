/* GOLDLIST — bootstrap */
(() => {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  }

  /* Lembretes diários (quando o app está aberto e a permissão foi dada) */
  setInterval(() => {
    const u = State.d && State.d();
    if (!u || !u.settings.notif || !('Notification' in window) || Notification.permission !== 'granted') return;
    const last = localStorage.getItem('goldlist_reminder');
    const t = State.today();
    const hour = new Date().getHours();
    if (last !== t && hour >= 18 && u.streak.last !== t) {
      try { new Notification('GOLDLIST 🦁', { body: 'Seu streak de ' + u.streak.count + ' dias espera por você! Complete uma lição hoje.' }); } catch (e) { }
      localStorage.setItem('goldlist_reminder', t);
    }
  }, 60 * 1000);

  document.addEventListener('DOMContentLoaded', () => {
    go(State.me() ? 'home' : 'splash');
  });
  if (document.readyState !== 'loading') go(State.me() ? 'home' : 'splash');
})();
