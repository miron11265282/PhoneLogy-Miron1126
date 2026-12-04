// v17.2: тестер, пинцет, паяльник, ученик, просьбы
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'T'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; S.level = 5; S.money = 999; });
  await p.click('#tPlay'); await p.waitForTimeout(900); await p.evaluate(() => closeModal());
  const r = await p.evaluate(async () => {
    const out = {}; const ph = makePhone('gs20', ['bat_worn'], {}); S.phones = [ph]; S.active = ph.uid; await new Promise(r => setTimeout(r, 300));
    out.tools = TOOLS.length; out.btns = document.querySelectorAll('#rail .tool').length;
    // tester via direct click on battery item
    const bat = Object.values(ph.items).find(i => i.kind === 'battery'); const dirtIt = Object.values(ph.items).find(i => i.dirt);
    setTool('btest'); out.sel = UI.tool;
    ph.items[Object.keys(ph.items).find(k => ph.items[k] === bat)].known = false;
    // tweezers logic
    const it = Object.values(ph.items).find(i => i.dirt && i.dirt.length === 0); out.it = !!it;
    // apprentice
    S.money = 999; openApp17(); document.getElementById('apH').click(); out.app = A17().on; closeModal();
    // solder modal
    openSolder17(ph); out.pads = document.querySelectorAll('.pad17').length; closeModal();
    out.mt = typeof MT17; out.ach = ['btest17', 'tweez17', 'solder17', 'app17', 'task17'].every(id => ACH.some(a => a[0] === id));
    return out; });
  console.log(JSON.stringify(r)); console.log(errs.length ? errs.join('\n') : 'no errors'); await b.close(); })();
