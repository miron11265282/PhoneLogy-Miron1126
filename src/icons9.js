// ===== v9.2 hand-drawn icon set: warm two-tone line icons with a slight pen wobble, replacing emoji in the menu and top bar =====
const IC9 = {
  shop: '<path d="M7 11h18l-1.5 15h-15z" fill="#f2c14e"/><path d="M12 11V9a4 4 0 0 1 8 0v2"/>',
  flea: '<path d="M5 13h22l-3 12H8z" fill="#e8b27a"/><path d="M10 13l4-6M22 13l-4-6M9 18h14M10 22h12"/>',
  shelf: '<rect x="10" y="4" width="12" height="24" rx="3" fill="#7fb3d5"/><path d="M14 7h4M15 24h2"/>',
  lab: '<path d="M9.5 20h13l2.6 4.4a1 1 0 0 1-.9 1.6H7.8a1 1 0 0 1-.9-1.6z" fill="#8fd3a8" stroke="none"/><path d="M13 4h6M14 4v8l-7 12a2 2 0 0 0 2 3h14a2 2 0 0 0 2-3l-7-12V4"/>',
  bench: '<path d="M5 27l8-8" stroke-width="3"/><path d="M12 16l6-6 4 4-6 6z" fill="#e8743b"/><path d="M20 12l7-7"/><path d="M4 22c3 0 4 2 4 4" stroke="#c9b9a2"/>',
  ws: '<path d="M8 13v13h16V13" fill="#f3d9b5"/><path d="M5 15L16 6l11 9"/><rect x="13" y="18" width="6" height="8" fill="#e8743b"/>',
  city: '<path d="M4 8l8-3 8 3 8-3v19l-8 3-8-3-8 3z" fill="#bfe0c8"/><path d="M12 5v19M20 8v19"/>',
  biz: '<rect x="5" y="10" width="22" height="15" rx="3" fill="#c98a5a"/><path d="M12 10V7h8v3M5 16h22"/>',
  life: '<path d="M5 26h22"/><rect x="8" y="17" width="4" height="9" fill="#7fb3d5"/><rect x="14" y="12" width="4" height="14" fill="#f2c14e"/><rect x="20" y="7" width="4" height="19" fill="#e8743b"/>',
  people: '<path d="M5 26c0-5 3-8 7-8s7 3 7 8z" fill="#e9a3a3"/><circle cx="12" cy="11" r="4" fill="#f3c9a5"/><path d="M19 19c4-1 8 2 8 7h-6" fill="#a8c7a0"/><circle cx="22" cy="12" r="3.5" fill="#f3c9a5"/>',
  story: '<path d="M16 9c-3-2-7-2-11-1v17c4-1 8-1 11 1 3-2 7-2 11-1V8c-4-1-8-1-11 1z" fill="#fbf6ec"/><path d="M16 9v17M8 12h5M8 16h5M19 12h5"/>',
  journal: '<rect x="7" y="4" width="18" height="24" rx="2" fill="#e8743b"/><path d="M11 4v24M15 10h6M15 14h6"/>',
  home: '<path d="M6 14v-3a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v3"/><rect x="4" y="14" width="24" height="9" rx="3" fill="#a8c7a0"/><path d="M7 23v3M25 23v3M9 18h14"/>',
  look: '<path d="M16 5C9 5 4 10 4 16s5 11 11 11c2 0 2-2 1-3s0-3 2-3h4c3 0 6-2 6-5 0-6-5-11-12-11z" fill="#fbf6ec"/><circle cx="10" cy="15" r="2" fill="#e8743b"/><circle cx="15" cy="9.5" r="2" fill="#f2c14e"/><circle cx="21.5" cy="11" r="2" fill="#7fb3d5"/>',
  radio: '<path d="M8 11l14-6"/><rect x="4" y="11" width="24" height="15" rx="3" fill="#d9a066"/><circle cx="11" cy="18.5" r="4" fill="#fbf6ec"/><path d="M19 16h5M19 20h5"/>',
  modes: '<path d="M9 10h14a5 5 0 0 1 5 5l1 7a3 3 0 0 1-5 2l-3-3h-10l-3 3a3 3 0 0 1-5-2l1-7a5 5 0 0 1 5-5z" fill="#b9a3d9"/><path d="M10 14v5M7.5 16.5h5"/><circle cx="21" cy="15" r="1.2" fill="#3a2a1e"/><circle cx="24" cy="18" r="1.2" fill="#3a2a1e"/>',
  prog: '<path d="M11 4l5 8 5-8" stroke="#e8743b"/><circle cx="16" cy="20" r="7" fill="#f2c14e"/><path d="M16 17v6"/>',
  ach: '<path d="M10 5h12v6a6 6 0 0 1-12 0z" fill="#f2c14e"/><path d="M10 7H6a4 4 0 0 0 4 6M22 7h4a4 4 0 0 1-4 6M16 17v5"/><path d="M12 22h8v5h-8z" fill="#c98a5a"/>',
  board: '<circle cx="16" cy="16" r="11" fill="#bfe0f0"/><path d="M5 16h22M16 5c4 4 4 18 0 22M16 5c-4 4-4 18 0 22"/>',
  tour: '<path d="M8 6h15l-3 5 3 5H8" fill="#e8743b"/><path d="M8 28V5"/>',
  prof: '<path d="M6 27c0-6 4-9 10-9s10 3 10 9z" fill="#7fb3d5"/><circle cx="16" cy="11" r="5" fill="#f3c9a5"/>',
  cf: '<path d="M6 10h5a3 3 0 1 1 6 0h5v5a3 3 0 1 1 0 6v5H6z" fill="#a8c7a0"/>',
  set: '<path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8" stroke-width="3"/><circle cx="16" cy="16" r="8" fill="#d6cfc4"/><circle cx="16" cy="16" r="3" fill="#fbf6ec"/>',
  help: '<circle cx="16" cy="16" r="11" fill="#f2c14e"/><path d="M12.5 12.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.3-1.5 2.3v1"/><circle cx="16" cy="23" r="1.2" fill="#3a2a1e"/>',
  full: '<path d="M5 11V5h6M21 5h6v6M27 21v6h-6M11 27H5v-6"/>',
  feel: '<path d="M8 27h12M14 27v-6l-4-7 6-5"/><path d="M15 6l9 3-4 7z" fill="#f2c14e"/><path d="M22 18l2 3M18 19l0 3" stroke="#f2c14e"/>',
  menu: '<path d="M7 10h18M7 16h18M7 22h18"/>',
  bulb: '<path d="M16 4a8 8 0 0 0-5 14c1 1 1.5 2 1.5 3h7c0-1 .5-2 1.5-3a8 8 0 0 0-5-14z" fill="#f2c14e"/><path d="M13 25h6M14 28h4"/>',
  magnet: '<path d="M8 6v10a8 8 0 0 0 16 0V6h-5v10a3 3 0 0 1-6 0V6z" fill="#e86a5a"/><path d="M8 10h5M19 10h5" stroke="#fbf6ec"/>',
};
const icon9 = (k, s = 28, ink = '#3a2a1e') => IC9[k] ? `<svg class="ic9" viewBox="0 0 32 32" width="${s}" height="${s}" aria-hidden="true"><g filter="url(#hd9)" fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${IC9[k]}</g></svg>` : '';
const ID9 = { bShop: 'shop', bFlea: 'flea', bShelf: 'shelf', bLab: 'lab', bBench: 'bench', bWs: 'ws', bCity: 'city', bBiz: 'biz', bLife: 'life', bPeople: 'people', bStory: 'story', bJournal: 'journal', bHome: 'home', bLook: 'look', bRadio: 'radio', bModes: 'modes', bProg: 'prog', bAch: 'ach', bBoard: 'board', bTour: 'tour', bProf: 'prof', bCf: 'cf', bSet: 'set', bHelp: 'help', bFull: 'full', bFeel9: 'feel' };
(function () { const d = document.createElement('div'); d.innerHTML = '<svg width="0" height="0" style="position:absolute"><filter id="hd9" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="1.3"/></filter></svg>'; document.body.appendChild(d.firstChild);
  const st = document.createElement('style'); st.textContent = '.ic9{display:inline-block;vertical-align:middle;flex:none}.tb .ic9{width:24px;height:24px}.tb86 .ic9{width:22px;height:22px;margin-right:4px}.mn86t .ic{width:46px;height:46px;border-radius:14px;background:#f6efe3;box-shadow:inset 0 -2px 0 #eadfcb}.mn86t .ic .ic9{width:30px;height:30px}.pbtn .ic9{width:20px;height:20px;margin-right:2px}'; document.head.appendChild(st); })();
// menu tiles use the drawn icons
for (const g of MENU86) for (const id in g[2]) if (ID9[id]) g[2][id][0] = icon9(ID9[id], 30);
// swap emoji in the top bar, the menu button and the "what next" button for drawn icons
function icons9() { for (const id in ID9) { const b = document.getElementById(id); if (!b || b.querySelector('.ic9') || b.classList.contains('btn')) continue; [...b.childNodes].forEach(n => { if (n.nodeType === 3 || (n.tagName === 'svg')) n.remove(); }); b.insertAdjacentHTML('afterbegin', icon9(ID9[id], 24, '#f6ecdc')); b.style.fontSize = ''; }
  const m = document.getElementById('bMenu86'); if (m && !m.querySelector('.ic9')) { [...m.childNodes].forEach(n => { if (n.nodeType === 3) n.remove(); }); m.insertAdjacentHTML('afterbegin', icon9('menu', 22, '#fff')); }
  const n = document.getElementById('bNext9'); if (n && !n.querySelector('.ic9')) { [...n.childNodes].forEach(x => { if (x.nodeType === 3 && /💡/.test(x.textContent)) x.remove(); }); n.insertAdjacentHTML('afterbegin', icon9('bulb', 20)); } }
setInterval(icons9, 800); setTimeout(icons9, 100);
// modal titles: a leading emoji in the first <h2> becomes the matching drawn icon
const EMO9 = { '🛒': 'shop', '🛍': 'shop', '🧺': 'flea', '📱': 'shelf', '🧪': 'lab', '🛠': 'bench', '🔧': 'bench', '🏠': 'ws', '🗺': 'city', '🏙': 'city', '🏢': 'biz', '💼': 'biz', '📈': 'life', '🎭': 'people', '👥': 'people', '📖': 'story', '📓': 'journal', '📔': 'journal', '🛋': 'home', '🎨': 'look', '📻': 'radio', '🎮': 'modes', '🏅': 'prog', '🏆': 'ach', '🌐': 'board', '🥇': 'tour', '👤': 'prof', '🧩': 'cf', '⚙️': 'set', '⚙': 'set', '❓': 'help', '🪵': 'feel', '☰': 'menu', '💡': 'bulb', '🧲': 'magnet' };
const modal9 = modal; modal = function (html, after) { html = String(html).replace(/<h2([^>]*)>\s*([^\s<]{1,3})\s*/, (m, a, e) => { const k = EMO9[e] || EMO9[e.replace(/️/g, '')]; return k ? `<h2${a}>${icon9(k, 30)} ` : m; }); return modal9(html, after); };
