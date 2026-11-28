const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !m.text().includes('404')) errs.push('CE ' + m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(800); await p.evaluate(() => { S.name = S.name || 'Тест'; });
  await p.click('#tPlay'); await p.waitForTimeout(800);
  const res = await p.evaluate(async () => {
    const log = []; const wait = ms => new Promise(r => setTimeout(r, ms));
    S.set.voice = false;
    for (let d = 0; d < 9; d++) {
      let guard = 0;
      while ((S.queue.length || S.counter) && guard++ < 20) {
        if (!S.counter) callCustomer(0);
        if (!S.counter.accepted && !S.counter.result) acceptJob();
        const ph = S.phones.find(x => x.uid === S.counter.phone);
        if (ph && !S.counter.result) {
          for (const u in ph.items) { const it = ph.items[u]; it.faults = []; it.dirt = []; } ph.shell = { back: [], front: [] }; ph.locked = false;
          if (S.counter.req.color !== undefined) ph.custom = { wrap: WRAPS[S.counter.req.color][0], finish: 'gloss', stickers: [] };
          returnJob();
        }
        log.push(S.counter.ch + ':' + (S.counter.result ? S.counter.result.stars : '?'));
        S.counter = null; refreshPanel();
      }
      endDay(); await wait(50); document.querySelector('#mNext').click(); await wait(400); if (UI.modal) closeModal();
      if (S.level >= 2) Object.assign(S.owned, { bit_pl: 1, bit_tri: 1, vinyl: 1 }); if (S.level >= 3) S.owned.laptop = 1;
      log.push('day' + S.day + ' lvl' + S.level + ' $' + S.money + ' q' + S.queue.length);
    }
    return log.join(' ');
  });
  console.log(res);
  await p.screenshot({ path: 'shots/t7.png' });
  console.log(errs.join('\n') || 'no errors'); await b.close();
})();
