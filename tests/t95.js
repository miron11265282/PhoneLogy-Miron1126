// v17.3: модели, клиенты, места, достижения
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.level = 5; S.money = 500; });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  const r = await p.evaluate(async () => { const o = {}; o.models = MODELS.filter(m => /^c17_/.test(m.id)).length; o.ach = ACH.filter(a => /17/.test(a[0])).length;
    o.chars = ['tomas', 'galya', 'ruslan', 'dasha', 'artem'].filter(k => CHARS.some(c => c.id === 'st_' + k)).length; o.arcs = ARCS.filter(a => ARCS17.some(x => x.key === a.key)).length;
    o.spots = ['museum17', 'bakery17', 'friends17', 'garage17'].filter(id => SPOTS.some(s => s.id === id)).length;
    // every new model can be built into a phone and opened
    let bad = 0; for (const m of MODELS.filter(m => /^c17_/.test(m.id))) { try { const ph = makePhone(m.id, faultsFor(m).slice(0, 1), {}); S.phones = [ph]; S.active = ph.uid; T_(ph); } catch (e) { bad++; } } o.bad = bad;
    openCity('bakery17'); await new Promise(r => setTimeout(r, 200)); for (const id of ['museum17', 'bakery17', 'friends17', 'garage17']) { const el = document.createElement('div'); CITY_P[id](el, CITY()); o[id] = el.innerHTML.length > 40; } closeModal();
    S.level = 20; S.day = 30; await new Promise(r => setTimeout(r, 4500)); o.unlocked = Object.keys(S.ach).filter(k => /17_/.test(k)).length; return o; });
  console.log(JSON.stringify(r)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
