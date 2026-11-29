// UI audit at several resolutions
const { chromium } = require('playwright');
const sizes = [[1280, 720], [1366, 768], [1600, 900], [1920, 1080]];
(async () => { const b = await chromium.launch();
  for (const [w, h] of sizes) { const p = await b.newPage({ viewport: { width: w, height: h } });
    const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
    await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
    await p.screenshot({ path: `shots/ui/${w}_title.png` });
    await p.evaluate(() => { S.name = 'Мастерская'; S.tut = 1; S.m9 = 1; S.started = true; S.set.voice = false; S.set.noEvt = true; S.lang = 'ru'; applyLang(); S.level = 6; S.money = 840; });
    await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
    await p.evaluate(() => { S.day = 3; newDay(); refreshPanel(); callCustomer(0); }); await p.waitForTimeout(900); await p.screenshot({ path: `shots/ui/${w}_counter.png` });
    await p.evaluate(() => { try { acceptJob(); } catch (e) {} }); await p.waitForTimeout(900); await p.evaluate(() => closeModal()); await p.screenshot({ path: `shots/ui/${w}_job.png` });
    for (const [n, f] of [['menu', "document.getElementById('bMenu86')&&document.getElementById('bMenu86').click()"], ['shop', 'openShop&&openShop()'], ['journal', 'openJournal&&openJournal()'], ['extra', 'openExtra10()'], ['book', "openBook10('rec')"], ['set', 'openSettings&&openSettings()']]) {
      await p.evaluate(f => { try { closeModal(); eval(f); } catch (e) { console.log(e.message); } }, f); await p.waitForTimeout(500); await p.screenshot({ path: `shots/ui/${w}_${n}.png` }); }
    // overflow audit
    const bad = await p.evaluate(() => { closeModal(); const out = []; document.querySelectorAll('button, .tb, .btn, h2, .tkh, .qi, .crow, label').forEach(e => { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') return; if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflow !== 'visible') out.push('clip ' + (e.id || e.className) + ' ' + e.textContent.trim().slice(0, 30)); if (r.right > innerWidth + 1 || r.bottom > innerHeight + 1) out.push('off ' + (e.id || e.className) + ' ' + e.textContent.trim().slice(0, 30) + ' ' + Math.round(r.right) + ',' + Math.round(r.bottom)); }); return out.slice(0, 30); });
    console.log(w, h, errs, bad); await p.close(); }
  await b.close(); })();
