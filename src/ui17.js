// ===== v17.0: новый дизайн — сочный оранжевый, светлый кремовый фон, мягкие объёмные кнопки, свои иконки, тёмная тема, пружинящие кнопки =====
const ICON17 = (() => {
  const o = (inner) => inner;
  const I = {
    shop: '<path class="f" d="M5 8h14l-1 12H6z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>',
    flea: '<path class="f" d="M4 10h16l-2 9H6z"/><path d="M8 10l3-5M16 10l-3-5"/>',
    phone: '<rect class="f" x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',
    lab: '<path class="f" d="M10 3h4M10.5 3v6L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L13.5 9V3"/><path d="M8 15h8"/>',
    tools: '<path class="f" d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
    house: '<path class="f" d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
    map: '<path class="f" d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z"/><path d="M9 4v14M15 6v14"/>',
    build: '<rect class="f" x="5" y="4" width="14" height="17" rx="2"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4"/>',
    chart: '<path d="M4 20h16"/><path class="f" d="M5 16l4-5 3 3 6-8v10z"/>',
    people: '<circle class="f" cx="9" cy="8" r="3"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6"/><circle class="f" cx="17" cy="9" r="2.3"/><path d="M16 14c3 0 5 1.8 5 5"/>',
    book: '<path class="f" d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z"/><path d="M12 6v14"/>',
    note: '<rect class="f" x="6" y="3" width="13" height="18" rx="2"/><path d="M6 8H4M6 12H4M6 16H4M10 8h5"/>',
    gear: '<circle class="f" cx="12" cy="12" r="3.4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
    flag: '<path d="M6 21V4"/><path class="f" d="M6 5h11l-2 4 2 4H6z"/>',
    link: '<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1"/><path d="M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',
    keys: '<rect class="f" x="3" y="7" width="18" height="11" rx="2.5"/><path d="M7 11h1M11 11h1M15 11h1M8 15h8"/>',
    spark: '<path class="f" d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    search: '<circle class="f" cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    target: '<circle class="f" cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12h.01"/>',
    bulb: '<path class="f" d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 11c.6.5 1 1.2 1 2h5c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
    battery: '<rect class="f" x="3" y="8" width="16" height="9" rx="2.5"/><path d="M21 11v3M7 12.5h3"/>',
    radio: '<rect class="f" x="3" y="8" width="18" height="12" rx="3"/><circle cx="16" cy="14" r="2.5"/><path d="M7 12h4M7 15h4M6 8l10-4"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle class="f" cx="7" cy="18" r="2.5"/><circle class="f" cx="17" cy="16" r="2.5"/>',
    heart: '<path class="f" d="M12 20S4 15 4 9.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/>',
    star: '<path class="f" d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    coin: '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M12 7v10M9.5 9.5c0-1 1-1.7 2.5-1.7s2.5.7 2.5 1.8-1 1.6-2.5 1.9-2.5.8-2.5 1.9 1 1.8 2.5 1.8 2.5-.7 2.5-1.7"/>',
    trophy: '<path class="f" d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8M10 17h4"/>',
    tray: '<path class="f" d="M3 14h5l1 2h6l1-2h5v5H3z"/><path d="M12 3v8M9 8l3 3 3-3"/>',
    puzzle: '<path class="f" d="M5 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 0 0 4v4H5z"/>',
    screw: '<circle class="f" cx="12" cy="12" r="8"/><path d="M8 12h8M12 8v8"/>',
    flip: '<path d="M4 12a8 8 0 0 1 14-5l2 2M20 12a8 8 0 0 1-14 5l-2-2"/><path d="M20 4v5h-5M4 20v-5h5"/>',
    power: '<path d="M12 3v8"/><path class="f" d="M7 6.5a7.5 7.5 0 1 0 10 0"/>',
    moon: '<path class="f" d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    sun: '<circle class="f" cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    bell: '<path class="f" d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z"/><path d="M10 21h4"/>',
    mail: '<rect class="f" x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 8l9 6 9-6"/>',
    clock: '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    warn: '<path class="f" d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/>',
    info: '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
    chat: '<path class="f" d="M4 5h16v11H10l-5 4v-4H4z"/>',
    camera: '<path class="f" d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.4"/>',
    gift: '<rect class="f" x="4" y="9" width="16" height="11" rx="1.5"/><path d="M3 9h18M12 9v11M12 9c-3 0-4-4-1.5-4S12 9 12 9zm0 0c3 0 4-4 1.5-4S12 9 12 9z"/>',
    calendar: '<rect class="f" x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    lock: '<rect class="f" x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    globe: '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c3 3 3 14 0 17M12 3.5c-3 3-3 14 0 17"/>',
    pencil: '<path class="f" d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>',
    trash: '<path class="f" d="M6 8h12l-1 12H7z"/><path d="M4 8h16M9 8V5h6v3"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bolt: '<path class="f" d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
    fire: '<path class="f" d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-9z"/>',
    therm: '<path class="f" d="M10 4a2 2 0 0 1 4 0v9a4 4 0 1 1-4 0z"/><path d="M12 9v6"/>',
    drone: '<circle class="f" cx="6" cy="6" r="3"/><circle class="f" cx="18" cy="6" r="3"/><circle class="f" cx="6" cy="18" r="3"/><circle class="f" cx="18" cy="18" r="3"/><rect class="f" x="9" y="9" width="6" height="6" rx="2"/>',
    phones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect class="f" x="3" y="13" width="4" height="7" rx="2"/><rect class="f" x="17" y="13" width="4" height="7" rx="2"/>',
    speaker: '<path class="f" d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    laptop: '<rect class="f" x="5" y="5" width="14" height="10" rx="2"/><path d="M3 19h18"/>',
    pad: '<path class="f" d="M7 8h10a4 4 0 0 1 4 4l-1 4a2.5 2.5 0 0 1-4 1l-1.5-2h-5L8 17a2.5 2.5 0 0 1-4-1l-1-4a4 4 0 0 1 4-4z"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 13h.01"/>',
    watch: '<rect class="f" x="7" y="6" width="10" height="12" rx="3"/><path d="M9 6l.5-3h5L15 6M9 18l.5 3h5l.5-3"/>',
    flask: '<path class="f" d="M10 3h4M10.5 3v6L5.5 18a2 2 0 0 0 1.8 3h9.4a2 2 0 0 0 1.8-3L13.5 9V3"/>',
    cart: '<path class="f" d="M3 5h3l2 11h10l2-8H7"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
    paw: '<circle class="f" cx="7" cy="10" r="2"/><circle class="f" cx="17" cy="10" r="2"/><circle class="f" cx="10.5" cy="6.5" r="2"/><circle class="f" cx="13.5" cy="6.5" r="2"/><path class="f" d="M12 12c-3 0-5 3-5 5s2 2 5 2 5 0 5-2-2-5-5-5z"/>',
    mic: '<rect class="f" x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    face: '<circle class="f" cx="12" cy="12" r="8.5"/><path d="M9 10h.01M15 10h.01M8.5 14.5a4.5 4.5 0 0 0 7 0"/>',
    bag: '<path class="f" d="M6 8h12l1 12H5z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
    wrench2: '<path class="f" d="M3 18l9-9a4 4 0 0 1 6-4l-3 3 1 2 2 1 3-3a4 4 0 0 1-4 6l-9 9a2 2 0 0 1-3-3z"/>',
    umbrella: '<path class="f" d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6a2 2 0 0 0 4 0"/>',
    pin: '<path class="f" d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
    rocket: '<path class="f" d="M12 3c4 2 6 6 5 11l-3 2h-4l-3-2c-1-5 1-9 5-11z"/><circle cx="12" cy="10" r="1.6"/><path d="M8 17l-3 3M16 17l3 3"/>',
    leaf: '<path class="f" d="M5 19C4 10 10 4 20 4c0 10-6 16-15 15z"/><path d="M5 19l8-8"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/>',
    lamp: '<path class="f" d="M8 4h8l3 9H5z"/><path d="M12 13v6M8 21h8"/>',
    coffee: '<path class="f" d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 11h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
  };
  const M = { '🛒': 'shop', '🛍': 'bag', '🧺': 'flea', '📱': 'phone', '📲': 'phone', '🧪': 'lab', '⚗': 'lab', '🛠': 'tools', '🔧': 'tools', '🔨': 'tools', '🪛': 'tools', '🏠': 'house', '🏡': 'house', '🗺': 'map', '🏢': 'build', '🏬': 'build', '📈': 'chart', '📊': 'chart', '🎭': 'people', '👥': 'people', '🤝': 'people', '📖': 'book', '📚': 'book', '📓': 'note', '📋': 'note', '📝': 'pencil', '⚙': 'gear', '🏁': 'flag', '🔗': 'link', '⌨': 'keys', '✨': 'spark', '🔍': 'search', '🔎': 'search', '🎯': 'target', '💡': 'bulb', '🔋': 'battery', '🔌': 'bolt', '⚡': 'bolt', '📻': 'radio', '🎵': 'music', '🎶': 'music', '🎧': 'phones', '❤': 'heart', '💖': 'heart', '⭐': 'star', '★': 'star', '🌟': 'star', '💰': 'coin', '💵': 'coin', '🏆': 'trophy', '🏅': 'trophy', '📥': 'tray', '🧩': 'puzzle', '🔩': 'screw', '🔄': 'flip', '⟲': 'flip', '⟳': 'flip', '⏻': 'power', '🌙': 'moon', '☀': 'sun', '🔔': 'bell', '✉': 'mail', '💌': 'mail', '⏱': 'clock', '🕐': 'clock', '✓': 'check', '✔': 'check', '⚠': 'warn', 'ℹ': 'info', '💬': 'chat', '📷': 'camera', '📸': 'camera', '🎁': 'gift', '📅': 'calendar', '🔒': 'lock', '🌍': 'globe', '🌐': 'globe', '✏': 'pencil', '🗑': 'trash', '➕': 'plus', '🔥': 'fire', '🌡': 'therm', '🚁': 'drone', '🔊': 'speaker', '🔈': 'speaker', '💻': 'laptop', '🎮': 'pad', '⌚': 'watch', '🛡': 'check', '🐾': 'paw', '🐈': 'paw', '🐕': 'paw', '🎙': 'mic', '🙂': 'face', '😊': 'face', '☂': 'umbrella', '📍': 'pin', '🚀': 'rocket', '🌿': 'leaf', '🕯': 'lamp', '☕': 'coffee', '🧰': 'tools', '🎒': 'bag', '🏪': 'shop', '🛋': 'house', '📦': 'tray', '🖱': 'search', '👉': 'check' };
  const svg = n => '<svg class="i17" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I[n] + '</svg>';
  return { I, M, svg };
})();
const KEYS17 = Object.keys(ICON17.M).sort((a, b) => b.length - a.length), RX17 = new RegExp('(' + KEYS17.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\uFE0F?', 'g');
function dress17(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => { const p = n.parentNode; if (!p || /^(SCRIPT|STYLE|TEXTAREA|OPTION|KBD|TITLE)$/.test(p.nodeName) || p.closest && p.closest('#toast,#bubble,#tip,[data-no17],svg') ) return NodeFilter.FILTER_REJECT; RX17.lastIndex = 0; return RX17.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT; } });
  const list = []; while (w.nextNode()) list.push(w.currentNode);
  for (const n of list) {
    const t = n.nodeValue, frag = document.createDocumentFragment(); let last = 0, m; RX17.lastIndex = 0;
    while ((m = RX17.exec(t))) { if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index))); const s = document.createElement('span'); s.className = 'ic17'; s.setAttribute('data-e', m[1]); s.innerHTML = ICON17.svg(ICON17.M[m[1]]); frag.appendChild(s); last = m.index + m[0].length; }
    if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last))); n.parentNode.replaceChild(frag, n);
  }
}
let dressT17 = 0; const dressQ17 = new Set();
function scheduleDress17() { if (dressT17) return; dressT17 = setTimeout(() => { dressT17 = 0; const q = [...dressQ17]; dressQ17.clear(); for (const n of q) { const el = n.nodeType === 1 ? n : n.parentNode; if (el && el.isConnected && el.closest && el.closest('#stage')) try { dress17(el); } catch (e) {} } }, 60); }
new MutationObserver(ms => { let any = false; for (const m of ms) { if (m.type === 'characterData') { if (m.target.parentNode) { dressQ17.add(m.target.parentNode); any = true; } } else for (const n of m.addedNodes) { if (n.nodeType === 1 && n.classList && n.classList.contains('ic17')) continue; dressQ17.add(n); any = true; } } if (any) scheduleDress17(); }).observe(document.body, { childList: true, subtree: true, characterData: true });
setTimeout(() => { const st = document.getElementById('stage'); if (st) dress17(st); }, 300);
// ---- dark theme ----
function applyDark17() { const on = !!(S && S.set && S.set.dark17); document.body.classList.toggle('dark17', on); const b = document.getElementById('bTheme17'); if (b) b.innerHTML = ICON17.svg(on ? 'sun' : 'moon'); }
function toggleDark17() { S.set.dark17 = !S.set.dark17; save(); applyDark17(); SFX.click && SFX.click(); toast(S.set.dark17 ? tr('Тёмная тема включена', 'Dark theme on') : tr('Светлая тема включена', 'Light theme on')); }
setInterval(() => { const top = document.getElementById('top'); if (top && !document.getElementById('bTheme17')) { const b = document.createElement('button'); b.className = 'tb hid86'; b.id = 'bTheme17'; b.setAttribute('aria-label', 'Theme'); b.title = tr('Тёмная / светлая тема (Ctrl+D)', 'Dark / light theme (Ctrl+D)'); b.onclick = toggleDark17; const j = document.getElementById('bJournal'); top.insertBefore(b, j || null); } applyDark17(); }, 500);
addEventListener('keydown', e => { if (e.ctrlKey && !e.shiftKey && (e.key === 'd' || e.key === 'D' || e.key === 'в' || e.key === 'В') && !(e.target && /INPUT|TEXTAREA/.test(e.target.tagName))) { e.preventDefault(); toggleDark17(); } });
// ---- look ----
document.head.insertAdjacentHTML('beforeend', `<style id="ui17">
:root{--paper:#fffaf1;--paper2:#ffeeda;--ink:#3b2416;--dim:#8c6c55;--acc:#ff6a0d;--acc2:#ff9a3c;--accd:#d94e00;--edge:#ebcfa8;--i2:#ffc58a;--teal:#2f7d6d}
body.dark17{--paper:#2e2433;--paper2:#3c2f41;--ink:#fff0de;--dim:#cfb3a6;--edge:#171019;--i2:#ff8a2b66;color-scheme:dark}
html,body,button,input,select,textarea{font-family:Nunito,"Segoe UI",system-ui,sans-serif}
h1{font-family:Comfortaa,Nunito,sans-serif!important;font-weight:700!important}
.i17{width:1.2em;height:1.2em;vertical-align:-.26em;display:inline-block;flex:none;overflow:visible}.i17 .f{fill:var(--i2)}
.ic17{display:inline-flex;align-items:center}
body.dark17 .i17 .f{fill:rgba(255,138,43,.35)}
/* top bar: juicy orange */
body #top{background:linear-gradient(180deg,#ff8a2b,#ff6a0d);color:#fff;box-shadow:0 4px 0 #d94e00,0 10px 24px rgba(110,40,0,.35)}
body.dark17 #top{background:linear-gradient(180deg,#e8670f,#c9530a);box-shadow:0 4px 0 #8a3500,0 10px 24px rgba(0,0,0,.5)}
body #top .logo{font:900 24px Nunito;letter-spacing:.2px;color:#fff;text-shadow:0 2px 0 rgba(150,50,0,.45)}body #top .logo i{color:#3b2416;text-shadow:none}
body .pill{background:rgba(255,255,255,.24);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.55),0 2px 0 rgba(150,50,0,.35);color:#fff;border-radius:999px}
body #money{color:#fff}body .xp{background:rgba(120,40,0,.35)}body #xpb{background:#fff}
body #np{background:rgba(255,255,255,.2);color:#fff}body #np.on span{color:#fff}
body .tb{background:linear-gradient(#fffdf8,#ffeed8);color:var(--ink);border-radius:999px;box-shadow:0 3px 0 #c94800,0 6px 12px rgba(100,30,0,.3),inset 0 1.5px 0 #fff;font-weight:800}
body.dark17 .tb{background:linear-gradient(#4b3b50,#3a2d3e);box-shadow:0 3px 0 #170f1a,0 6px 12px rgba(0,0,0,.4),inset 0 1.5px 0 rgba(255,255,255,.12)}
body .tb:hover,body .tb:hover{background:linear-gradient(#fff,#fff3e3)}
body.dark17 .tb:hover{background:linear-gradient(#5a4860,#46364a)}
body .ib{background:rgba(255,255,255,.3);color:#fff}
/* soft pills with volume */
body .btn,body .pbtn,body .tool{background:linear-gradient(#fffdf8,#ffeed8);color:var(--ink);border:0;box-shadow:0 4px 0 var(--edge),0 8px 16px rgba(80,35,0,.2),inset 0 2px 0 rgba(255,255,255,.95)}
body.dark17 .btn,body.dark17 .pbtn,body.dark17 .tool{background:linear-gradient(#4b3b50,#3a2d3e);box-shadow:0 4px 0 var(--edge),0 8px 16px rgba(0,0,0,.4),inset 0 1.5px 0 rgba(255,255,255,.12)}
body .btn{border-radius:999px;padding:11px 20px;font-weight:800}body .btn.sm{padding:7px 14px;border-radius:999px}
body .pbtn{border-radius:999px;height:40px}
body .tool{border-radius:22px}
body .btn.pri,body .tool.on{background:linear-gradient(#ff9a3c,#ff6a0d);color:#fff;text-shadow:0 1px 0 rgba(150,50,0,.5);box-shadow:0 4px 0 #c94800,0 8px 18px rgba(255,106,13,.45),inset 0 2px 0 rgba(255,255,255,.45)}
body .tool.on span,body .tool.on kbd{color:#fff}body .tool.on svg{filter:drop-shadow(0 1px 0 rgba(120,40,0,.4))}
body .btn.danger{background:linear-gradient(#e8574d,#c2473f);color:#fff;box-shadow:0 4px 0 #7a2620,0 8px 16px rgba(120,20,10,.35),inset 0 2px 0 rgba(255,255,255,.35)}
body .btn.hack{background:linear-gradient(#2b3036,#1c1f24);color:#9fe7b4;box-shadow:0 4px 0 #0a0b0d}
body .chip{background:var(--paper2);border-radius:999px;padding:5px 12px}
/* springy motion */
body .btn,body .tb,body .pbtn,body .tool,body .ib{transition:transform .2s cubic-bezier(.3,1.7,.5,1),box-shadow .2s,background .2s,filter .2s}
body .btn:hover,body .tb:hover,body .pbtn:hover,body .tool:hover{transform:translateY(-2px) scale(1.025)}
body .btn:active,body .tb:active,body .pbtn:active,body .tool:active{transform:translateY(3px) scale(.97);box-shadow:0 1px 0 var(--edge),0 3px 6px rgba(80,35,0,.2),inset 0 2px 0 rgba(255,255,255,.6);transition-duration:.06s}
body .btn.pri:active,body .tool.on:active{box-shadow:0 1px 0 #c94800,0 3px 8px rgba(255,106,13,.4)}
body .btn:focus-visible,body .tb:focus-visible,body .pbtn:focus-visible,body .tool:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 6px var(--acc)}
body .btn.pri:not(:disabled):hover{filter:saturate(1.12)}
@keyframes pop17{0%{transform:translateY(16px) scale(.92);opacity:0}70%{transform:translateY(-3px) scale(1.01);opacity:1}100%{transform:none;opacity:1}}
body .mbox{animation:pop17 .34s cubic-bezier(.2,1,.3,1) both}
@media (prefers-reduced-motion:reduce){body .btn,body .tb,body .pbtn,body .tool,body .mbox{animation:none!important;transition:none!important}}
/* windows and cards */
body .mbox{border-radius:30px;background:linear-gradient(var(--acc),var(--acc2)) top/100% 9px no-repeat,var(--paper);padding-top:30px;box-shadow:0 6px 0 rgba(0,0,0,.18),0 26px 70px rgba(50,20,0,.55);color:var(--ink)}
body.dark17 .mbox{box-shadow:0 6px 0 rgba(0,0,0,.4),0 26px 70px rgba(0,0,0,.7)}
body .mbox h2{font-size:25px;letter-spacing:-.2px}
body .mbox h3{font-size:16px;font-weight:800;color:var(--accd)}body.dark17 .mbox h3{color:#ffa65c}
body .mx{background:linear-gradient(#ff9a3c,#ff6a0d);color:#fff;border:0;box-shadow:0 3px 0 #c94800;border-radius:50%}
body .mx:hover{transform:rotate(90deg) scale(1.08);transition:transform .25s cubic-bezier(.3,1.6,.5,1)}
body #pcard,body #ticket{border-radius:26px;background:var(--paper);box-shadow:0 6px 0 rgba(0,0,0,.14),0 16px 34px rgba(70,28,0,.32)}
body #bubble{border-radius:22px;background:var(--paper);color:var(--ink);box-shadow:0 5px 0 rgba(0,0,0,.12),0 10px 22px rgba(70,28,0,.3)}body #bubble::before{border-bottom-color:var(--paper)}
body #hint{border-radius:999px;padding:9px 18px;background:rgba(59,36,22,.62)}body #hint.tut{background:#fff6e4;color:#3b2416;box-shadow:0 0 0 3px var(--acc),0 8px 20px rgba(0,0,0,.3)}
body .tcard{border-radius:34px}
body .tkh{font-family:Comfortaa,Nunito,sans-serif;font-weight:700}
body .krow,body .stm span{border-radius:999px}
body.dark17 #hint.tut,body.dark17 .g16{color:#3b2416}
body.dark17 .calb{background:rgba(255,255,255,.12)}
body.dark17 .mn12{color:#fff0de}body.dark17 .mn12 nav{background:#241b29}body.dark17 .mn12 nav button{color:#fff0de}body.dark17 .mn12 nav button:hover{background:#3c2f41}body.dark17 .mn12 nav button.on{background:#4b3b50;box-shadow:0 2px 0 #170f1a}body.dark17 .mn12 nav h2{color:#fff0de}
body.dark17 input,body.dark17 textarea,body.dark17 select{background:#241b29;color:var(--ink);border-color:#4b3b50}

/* ---- v17.1: dock arc, shelf cards, bubbles, title scene ---- */
body.dock11 #rail{align-items:flex-start;padding:8px 10px 24px;border-radius:30px;background:rgba(255,243,226,.82);backdrop-filter:blur(8px);box-shadow:0 10px 30px rgba(60,25,0,.35),inset 0 2px 0 rgba(255,255,255,.8);border:2px solid rgba(255,140,40,.35)}
body.dock11 #rail .tool{position:relative}body.dock11 #rail .tool:nth-child(1){top:19px}body.dock11 #rail .tool:nth-child(2){top:12px}body.dock11 #rail .tool:nth-child(3){top:6px}body.dock11 #rail .tool:nth-child(4){top:2px}body.dock11 #rail .tool:nth-child(5){top:0px}body.dock11 #rail .tool:nth-child(6){top:0px}body.dock11 #rail .tool:nth-child(7){top:2px}body.dock11 #rail .tool:nth-child(8){top:6px}body.dock11 #rail .tool:nth-child(9){top:12px}body.dock11 #rail .tool:nth-child(10){top:19px}
body.dark17.dock11 #rail{background:rgba(48,36,52,.85);border-color:rgba(255,140,40,.3)}
body .mbox h2{margin-right:40px}
body .mbox .grid{row-gap:26px}
body .mbox .grid .card{position:relative;background:linear-gradient(#fffdf8,#fff3e0);box-shadow:0 2px 6px rgba(80,35,0,.12)}
body .mbox .grid .card::after{content:'';position:absolute;left:-8px;right:-8px;bottom:-12px;height:12px;border-radius:6px;background:linear-gradient(#e2b077,#b97d3f);box-shadow:0 5px 8px rgba(80,35,0,.25),inset 0 2px 0 rgba(255,255,255,.35);pointer-events:none}
body.dark17 .mbox .grid .card{background:linear-gradient(#4a3a4e,#3b2f40)}body.dark17 .mbox .grid .card::after{background:linear-gradient(#8a6040,#664428)}
body .mbox .grid .card:hover{transform:translateY(-3px);transition:transform .2s cubic-bezier(.3,1.7,.5,1)}
body #hint{position:absolute;overflow:visible}body #hint::after{content:'';position:absolute;left:46px;bottom:-9px;width:18px;height:18px;background:inherit;transform:rotate(45deg);border-radius:0 0 6px 0;box-shadow:3px 3px 4px rgba(80,35,0,.12)}
body #pname{font:900 20px Nunito}
body #pcard{border:3px solid #fff;box-shadow:0 10px 26px rgba(60,25,0,.28)}
body #title .tcard h1{font:900 62px/1 Nunito!important;letter-spacing:-1px}
body #title .tcard{border-radius:34px;overflow:hidden}body #title .tcard::before{content:'';position:absolute;left:0;right:0;top:0;height:10px;background:linear-gradient(90deg,#ff9a3c,#ff6a0d,#ffb347)}
body #title .tcard #tPlay{font-size:21px;padding:16px;animation:tp17 2.6s ease-in-out infinite}
@keyframes tp17{0%,100%{filter:brightness(1)}50%{filter:brightness(1.12)}}
@media (prefers-reduced-motion:reduce){body #title .tcard #tPlay{animation:none}}
body[data-scr=title] .logo{opacity:.0}
body.dark17{color-scheme:dark}#stage button,.mbox button{touch-action:manipulation}
@media (prefers-reduced-motion:reduce){body .btn,body .tb,body .pbtn,body .tool,body .mbox .grid .card{transition:none!important}body .mbox{animation:none!important}}
</style>`);
if (typeof ACH !== 'undefined') ACH.push(['dark17', 'Ночная смена', 'Night shift', 'Включи тёмную тему', 'Turn on the dark theme']);
{ const _tg17 = toggleDark17; toggleDark17 = function () { _tg17.apply(this, arguments); if (S.set.dark17) unlock16('dark17'); }; }
