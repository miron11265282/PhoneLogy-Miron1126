// v16.5: new story customers, weekly goals, workshop share codes
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
  const errs = []; p.on('pageerror', e => errs.push('PE ' + e.message));
  await p.goto('http://localhost:8765/play.html'); await p.waitForTimeout(600);
  await p.evaluate(() => { S.lang = 'ru'; applyLang(); S.started = true; S.tut = 1; S.m9 = 1; S.name = 'Тест'; S.set.noEvt = true; S.set.greet12 = false; S.set.ev12 = false; S.set.tips12 = false; });
  await p.click('#tPlay'); await p.waitForTimeout(1200); await p.evaluate(() => closeModal());
  console.log(await p.evaluate(() => { const out = { arcs: ARCS16.map(a => a.key + ':' + a.steps.length).join(','), chars: ARCS16.every(a => CHAR('st_' + a.key)) };
    S.story = { anya: 9, petr: 9, oleg: 9 }; S.dayN = 30; S.storyDay = 0; S.queue = []; const s = nextStory(); out.next = s && s.a.key + ' ' + s.model;
    const j = genJob('st_lena'); j.story = 'lena'; j.storyStep = 1; out.ticket = /1\/4|2\/4/.test(ticketExtras(j));
    const W = W16(); out.goals = W.goals.join(','); wkAdd16(W.goals[0], 99999); out.done = !!W.done[W.goals[0]];
    const code = wsCode16(); const d = wsRead16(code); out.code = code.slice(0, 5) + ' ok=' + !!d;
    S.decor.mat = '#123456'; const mine = S.decor.mat; visitWs16(Object.assign(d, { d: { mat: '#aa0000' }, n: 'Друг' })); out.visit = S.decor.mat; save(); const saved = JSON.parse(localStorage.getItem('phonelogy4') || '{}'); out.savedMat = saved.decor && saved.decor.mat; leaveWs16(); out.back = S.decor.mat === mine;
    return JSON.stringify(out); }));
  await p.evaluate(() => openWeek16()); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/claude-0/sc/week16.png' });
  await p.evaluate(() => { closeModal(); openShare16(); }); await p.waitForTimeout(200); console.log('share modal', await p.evaluate(() => !!document.getElementById('sh16c')));
  console.log(errs.length ? errs.slice(0, 5).join('\n') : 'no errors'); await b.close(); })();
