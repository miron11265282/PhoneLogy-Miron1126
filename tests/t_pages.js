const { chromium } = require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:900}});const e=[];p.on('pageerror',x=>e.push(x.message));
await p.goto('http://localhost:8770/');await p.waitForTimeout(1500);await p.screenshot({path:'/home/user/pl/shots/pages.png'});
await p.goto('http://localhost:8770/play/');await p.waitForTimeout(1200);await p.evaluate(()=>{S.name='Тест'});await p.click('#tPlay');await p.waitForTimeout(800);await p.screenshot({path:'/home/user/pl/shots/pages_play.png'});
console.log(e.length?e:'no errors');await b.close()})();
