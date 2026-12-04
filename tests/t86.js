// v15.4 radio: 24 new songs registered, files exist, new genres
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  const r = await p.evaluate(() => ({ n: BUILTIN.filter(t => t.n15).length, total: BUILTIN.length, g: RG13.map(g => g[0]).join(','), srcs: BUILTIN.filter(t => t.n15).map(t => t.src) }));
  console.log('new', r.n, 'total', r.total, 'genres', r.g, 'missing', r.srcs.filter(s => !fs.existsSync('out/' + s)).length);
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
