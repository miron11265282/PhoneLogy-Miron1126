// v16.1: связь с Miron Hub — достижения, уровень, деньги и FPS для оверлея Shift+Tab
(function hub16() {
  if (!window.mironHub || !window.mironHub.report) return; // только в версии для компьютера
  const ICONS = ['🔧', '📱', '💰', '⚡', '🧪', '🔍', '🛠', '🔋', '📦', '🏆', '⭐', '🎧', '🔒', '💡', '🧲', '📡'];
  let frames = 0, fps = 0, t0 = performance.now(), lastKey = '';
  const loop = now => { frames++; if (now - t0 >= 1000) { fps = Math.round(frames * 1000 / (now - t0)); frames = 0; t0 = now; } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  function payload() {
    if (!S) return null;
    const list = [...(typeof ACH !== 'undefined' ? ACH : []), ...(typeof ACH15 !== 'undefined' ? ACH15 : [])];
    const en = S.lang === 'en', seen = new Set();
    const ach = [];
    list.forEach((a, i) => { if (!a || seen.has(a[0])) return; seen.add(a[0]); ach.push({ id: a[0], icon: ICONS[i % ICONS.length], name: en ? a[2] : a[1], desc: en ? a[4] : a[3], got: !!(S.ach && S.ach[a[0]]) }); });
    return {
      fps, level: S.level, money: '$' + Math.round(S.money || 0).toLocaleString(en ? 'en-US' : 'ru-RU'),
      extra: [{ label: en ? 'day' : 'день', value: S.day }, { label: en ? 'fixed' : 'починено', value: (S.stats && S.stats.fixed) || 0 }],
      achievements: ach, updated: Date.now()
    };
  }
  setInterval(() => {
    const p = payload(); if (!p) return;
    const key = [p.fps, p.level, p.money, p.extra[0].value, p.extra[1].value, p.achievements.filter(a => a.got).length, S.lang].join('|');
    if (key === lastKey) return;
    lastKey = key;
    try { window.mironHub.report(p); } catch (e) {}
  }, 3000);
})();
