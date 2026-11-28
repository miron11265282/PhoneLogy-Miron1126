const { chromium } = require('playwright'); const fs = require('fs');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  const d = await p.evaluate(() => ({
    models: MODELS.map(m => ({ n: m.name, t: TYPES[m.type].ru, te: TYPES[m.type].en, tier: m.tier, val: m.val })),
    faults: Object.values(FAULTS).map(f => ({ ru: f.sym.ru, en: f.sym.en, p: (KINDS[f.part] || KINDS.board).ru, pe: (KINDS[f.part] || KINDS.board).en, fix: f.fix, vis: f.vis, labor: f.labor })),
    tools: TOOLS.map(t => ({ k: t.key, ru: t.ru, en: t.en, d: t.tip.ru, de: t.tip.en })),
    upg: UPG.filter(u => u.cat === 'tool' && u.price).map(u => ({ ru: u.ru, en: u.en, d: u.d.ru, de: u.d.en, price: u.price, lvl: u.lvl })),
    ach: ACH.filter(a => !a[5]).map(a => ({ ru: a[1], en: a[2], d: a[3], de: a[4] })),
    mg: MG.map(g => ({ ic: g.ic, ru: g.n[0], en: g.n[1] })),
  }));
  fs.writeFileSync(process.argv[2], JSON.stringify(d)); await b.close();
})();
