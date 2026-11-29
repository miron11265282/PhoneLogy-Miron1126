// records a ~50 s gameplay trailer to shots/trailer/*.webm (then ffmpeg → docs/img/trailer.mp4)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1600, height: 900 }, recordVideo: { dir: 'shots/trailer', size: { width: 1600, height: 900 } }, serviceWorkers: 'block' }); const p = await ctx.newPage();
  const W = ms => p.waitForTimeout(ms);
  await p.goto('http://localhost:8765/play.html'); await p.evaluate(() => { S.name = 'Мастерская Мирона'; S.set.voice = false; S.lang = 'ru'; applyLang(); }); await W(3500);
  await p.evaluate(() => { S.tut = 1; S.started = true; S.set.noEvt = true; S.level = 6; S.money = 4200; S.day = 64;}); await p.click('#tPlay'); await W(1200); await p.evaluate(() => closeModal());
  await p.evaluate(() => { S.queue = [genJob(), genJob(), genJob()]; }); await W(500); await p.evaluate(() => callCustomer(0)); await W(3000); await p.evaluate(() => acceptJob()); await W(1200);
  // step-by-step disassembly with the cursor moving over parts
  const steps = await p.evaluate(() => { const ph = PH(); ph.side = 'back'; return T_(ph).comps.filter(c => c.side === 'back').sort((a, b) => b.z - a.z).slice(0, 4).map(c => c.id); });
  for (const id of steps) { await p.mouse.move(420 + Math.random() * 120, 330 + Math.random() * 200, { steps: 12 }); await W(500); await p.evaluate(id => { const ph = PH(), sl = ph.slots[id]; if (!sl || !sl.item) return; sl.screws = sl.screws.map(() => 0); ph.tray.push(sl.item); sl.item = null; refreshPanel(); }, id); await W(1100); }
  await p.keyboard.press('i'); await W(1800); await p.keyboard.press('i'); await W(400);
  await p.evaluate(() => { S.phones = []; const lp = MODELS.find(m => m.fam === 'lp'); const ph = makePhone(lp.id, ['fan_dust'], { owner: 'me', grime: 1 }); ph.side = 'back'; S.phones.push(ph); S.active = ph.uid; refreshPanel(); }); await p.mouse.move(500, 420, { steps: 20 }); await W(2200);
  await p.evaluate(() => { S.phones = []; const ph = makePhone('g8_tv0', [], { owner: 'me' }); ph.side = 'back'; S.phones.push(ph); S.active = ph.uid; refreshPanel(); }); await W(2200);
  await p.keyboard.press('v'); await W(3200); await p.evaluate(() => closeModal());
  await p.keyboard.press('y'); await W(2200); await p.evaluate(() => closeModal());
  await p.evaluate(() => openPeople('story')); await W(3200); await p.evaluate(() => closeModal());
  await p.evaluate(() => openBiz('me')); await W(2500); await p.evaluate(() => closeModal());
  await p.evaluate(() => playLesson(LESSONS[0])); await W(5000); await p.evaluate(() => closeModal());
  await p.evaluate(() => openCity()); await W(2500); await p.evaluate(() => closeModal());
  await p.keyboard.press('x'); await W(600); await p.click('[data-st="neon"]'); await p.evaluate(() => closeModal()); await W(2200); await p.keyboard.press('x'); await p.click('[data-st="cozy"]'); await p.evaluate(() => closeModal());
  await p.evaluate(() => showCredits()); await W(8000);
  await ctx.close(); await b.close();
})();
