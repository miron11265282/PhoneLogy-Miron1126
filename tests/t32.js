// v8.1 people & stories
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/TUNNEL|fonts|404/.test(m.text())) errs.push(m.text()); });
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(700);
  await p.evaluate(() => { S.name = 'Тест'; S.tut = 1; S.started = true; S.set.voice = false; S.lang = 'ru'; applyLang(); S.money = 5000; S.level = 5; S.day = 20; S.camp = { ch: 99, law: 0, shadow: 0, heat: 0, flags: {}, log: [], ending: 'law', shown: 20, best: {}, runs: 1 }; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => { closeModal(); S.counter = null; });
  // counter: foreign + kid + ask + photo
  await p.evaluate(() => { const j = genJob(); j.foreign = 1; j.kid = 1; j.ask = 1; j.scam = 1; j.hidden = [j.faults[0] || 'bat_worn']; S.queue.unshift(j); callCustomer(0); });
  await p.waitForTimeout(300); await p.screenshot({ path: 'shots/v81_counter.png' });
  for (const s of ['#tPhoto', '#tStick', '#tEng', '[data-askq="1"]']) { const e = await p.$(s); if (e) await e.click(); await p.waitForTimeout(80); }
  console.log('counter', await p.evaluate(() => JSON.stringify({ ph: S.counter.photo, st: S.counter.sticker, en: S.counter.eng, ask: S.counter.asked, ach: ['scamstop', 'family', 'english', 'detect2'].map(a => !!S.ach[a]) })));
  // return scam job with photo through onJobReturn
  console.log('scam', await p.evaluate(() => { const c = S.counter; const res = { stars: 5, pay: 100, tip: 10, notes: [] }; const ph = makePhone(c.model, [], {}); onJobReturn(c, ph, res); return res.notes.join(' | ') + ' ach ' + !!S.ach.scamstop; }));
  console.log('more/blog', await p.evaluate(() => { const c = genJob(); c.more = 1; c.blog = 1; const q = S.queue.length; const res = { stars: 5, pay: 100, tip: 10, notes: [] }; onJobReturn(c, makePhone(c.model, [], {}), res); return q + '->' + S.queue.length + ' ' + !!S.ach.viral; }));
  console.log('court case', await p.evaluate(() => { for (let i = 0; i < 30; i++) { const c = genJob(); const res = { stars: 1, pay: 10, tip: 0, notes: [] }; onJobReturn(c, makePhone(c.model, [], {}), res); } return P2().cases.length; }));
  // letters
  await p.evaluate(() => { S.counter = null; for (let i = 0; i < 5; i++) { S.day++; newDay(); } openPeople('mail'); }); await p.click('[data-ml="0"]'); await p.screenshot({ path: 'shots/v81_mail.png' });
  // court
  await p.evaluate(() => { P2().cases.forEach(c => c.day = 0); P2().cases[0].photo = true; openPeople('court'); }); await p.click('[data-cs]'); await p.check('.vopt input[value="photo"]'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v81_court.png' }); await p.click('#csGo'); console.log('court', await p.evaluate(() => $('#csO').textContent));
  // reviews map
  await p.evaluate(() => openPeople('map')); await p.screenshot({ path: 'shots/v81_map.png' });
  // hacks
  await p.evaluate(() => openPeople('hack')); await p.click('[data-hg="mind"][data-hd="1"]'); const code = await p.evaluate(() => $('#hkG')._ans); await p.fill('#mdI', code); await p.click('#mdG'); await p.waitForTimeout(400); await p.screenshot({ path: 'shots/v81_mind.png' }); console.log('mind', await p.evaluate(() => $('#hkG').textContent.slice(-20)));
  await p.evaluate(() => openPeople('hack')); await p.click('[data-hg="sniff"][data-hd="1"]'); await p.waitForTimeout(2500); await p.screenshot({ path: 'shots/v81_sniff.png' });
  for (let i = 0; i < 80; i++) { const d = await p.evaluate(() => { const cv = $('#snCv'); if (!cv) return true; cv._pk().filter(q => q.s === cv._sig).forEach(q => cv._hit(q)); return /Перехвачено/.test($('#hkG').textContent); }); if (d) break; await p.waitForTimeout(100); }
  console.log('sniff', await p.evaluate(() => /Перехвачено/.test($('#hkG').textContent)));
  await p.evaluate(() => openPeople('hack')); await p.click('[data-hg="hints"]'); const pw = await p.evaluate(() => $('#hkG')._ans); await p.click(`[data-pw="${pw}"]`); console.log('hints', await p.evaluate(() => $('#hkG').textContent.slice(-25)));
  await p.evaluate(() => { P2().av.dev = 4; openPeople('hack'); }); await p.click('#avGo'); console.log('av', await p.evaluate(() => JSON.stringify(P2().av) + ' ' + !!S.ach.antivirus));
  await p.screenshot({ path: 'shots/v81_hack.png' });
  // campaign 2 all chapters
  await p.evaluate(() => { closeModal(); P2().frag = 3; S.karma = 10; }); 
  const n = await p.evaluate(() => CH2.length);
  for (let i = 0; i < n; i++) {
    await p.evaluate(() => { C2().shown = 0; closeModal(); openChapter2(); }); await p.waitForTimeout(500); if (i === 0 || i === 1 || i === 7) await p.screenshot({ path: `shots/v81_c2_${i}.png` });
    const g = await p.evaluate(() => { const c = CH2[C2().ch]; return c.ch[0].game ? c.ch[0].game[0] : (c.ch[0].end ? 'end' : ''); });
    await p.click('[data-c2="0"]'); await p.waitForTimeout(150);
    if (g === 'decrypt') { await p.evaluate(() => { const el = $('#stG'); el._set(el._ans); }); await p.click('#hkOk'); }
    if (g === 'fire') { await p.waitForFunction(() => !$('#stG')._busy(), null, { timeout: 10000 }); for (const s of await p.evaluate(() => $('#stG')._ans)) await p.click(`#stG [data-n="${s}"]`); }
    if (g === 'mind') { const c = await p.evaluate(() => $('#stG')._ans); await p.fill('#mdI', c); await p.click('#mdG'); }
    await p.waitForTimeout(500);
  }
  await p.screenshot({ path: 'shots/v81_end.png' }); console.log('c2', await p.evaluate(() => JSON.stringify({ e: C2().ending, h: C2().hon, g: C2().grey, f: P2().frag })));
  await p.evaluate(() => { closeModal(); openPeople('story'); }); await p.click('#c2Ng'); console.log('ng', await p.evaluate(() => C2().ng + ' ' + C2().ch));
  await p.evaluate(() => closeModal()); await p.keyboard.press('q'); console.log('keyQ', await p.evaluate(() => !!document.getElementById('ppB')));
  console.log(errs.length ? errs : 'no errors'); await b.close();
})();
