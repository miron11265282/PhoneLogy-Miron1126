const { chromium } = require('playwright'); const fs = require('fs');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 512, height: 512 } });
 await p.setContent('<body style="margin:0;background:transparent">' + fs.readFileSync('icon.svg', 'utf8') + '</body>');
 await p.screenshot({ path: 'out/icon-512.png', omitBackground: true, clip: { x: 0, y: 0, width: 512, height: 512 } });
 await p.setViewportSize({ width: 512, height: 512 }); await b.close(); })();
