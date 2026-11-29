// renders named customers' portraits for the site's characters page: docs/img/people/<id>.jpg + /tmp/claude-0/people.json
const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => CHARS.filter(c => !c.gen).map(c => { const cv = document.createElement('canvas'); cv.width = 760; cv.height = 500; drawPortrait(cv.getContext('2d'), c, 'happy', false, 400);
    const o = document.createElement('canvas'); o.width = 360; o.height = 360; o.getContext('2d').drawImage(cv, 140, 0, 480, 480, 0, 0, 360, 360);
    const bio = c.bio || {}; return { id: c.id, ru: c.ru, en: c.en, bru: bio.ru || L(bio), ben: bio.en || '', img: o.toDataURL('image/jpeg', .86) }; }));
  for (const c of r) { fs.writeFileSync(`docs/img/people/${c.id}.jpg`, Buffer.from(c.img.split(',')[1], 'base64')); delete c.img; }
  fs.writeFileSync(process.argv[2] || '/tmp/claude-0/people.json', JSON.stringify(r, null, 1)); console.log(r.length, r[0]); await b.close(); })();
