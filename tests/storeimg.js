const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const R = f => 'data:image/' + (f.endsWith('svg') ? 'svg+xml' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64');
const logo = R('docs/img/logo.svg'), masc = R('docs/img/mascot.svg'), bg = R('docs/img/hero.jpg'), bg2 = R('docs/img/v8_grid.jpg');
const S = [['steam_header_920x430', 920, 430, 'h'], ['steam_small_462x174', 462, 174, 'h'], ['steam_main_1232x706', 1232, 706, 'h'], ['steam_vertical_748x896', 748, 896, 'v'], ['steam_library_600x900', 600, 900, 'v'], ['steam_library_hero_1920x620', 1920, 620, 'hero'], ['gplay_feature_1024x500', 1024, 500, 'h'], ['itch_cover_630x500', 630, 500, 'h'], ['vk_yandex_cover_800x470', 800, 470, 'h'], ['icon_512', 512, 512, 'i']];
(async () => { const b = await chromium.launch(); for (const [n, w, h, k] of S) { const p = await b.newPage({ viewport: { width: w, height: h } }); const u = Math.min(w, h);
  const html = k === 'i' ? `<body style="margin:0"><img src="${logo}" style="width:${w}px;height:${h}px;display:block"></body>`
    : `<body style="margin:0;width:${w}px;height:${h}px;overflow:hidden;font-family:Nunito,'DejaVu Sans',sans-serif;position:relative;background:#22302c">
      <div style="position:absolute;inset:0;background:url(${k === 'v' ? bg2 : bg}) center/cover;filter:blur(${k === 'hero' ? 0 : 1}px) brightness(.62)"></div>
      <div style="position:absolute;inset:0;background:linear-gradient(${k === 'v' ? '180deg' : '90deg'},rgba(20,27,26,.92) 0,rgba(20,27,26,.55) 55%,rgba(20,27,26,0) 100%)"></div>
      ${k === 'hero' ? '' : `<div style="position:absolute;${k === 'v' ? `left:${w * .08}px;top:${h * .1}px` : `left:${w * .06}px;top:50%;transform:translateY(-50%)`}">
        <img src="${logo}" style="width:${u * .28}px;display:block;margin-bottom:${u * .03}px">
        <div style="font-weight:900;font-size:${u * (k === 'v' ? .125 : .19)}px;color:#f7f1e7;line-height:1;letter-spacing:-1px">Phone<span style="color:#f29a55">Logy</span></div>
        ${h > 200 ? `<div style="color:#f7f1e7;opacity:.85;font-weight:700;font-size:${u * .055}px;margin-top:${u * .02}px">Уютная мастерская · Cozy repair shop</div>` : ''}</div>`}
      <img src="${masc}" style="position:absolute;right:${w * .04}px;bottom:${-h * .04}px;height:${h * (k === 'v' ? .5 : k === 'hero' ? .0 : .82)}px">
      </body>`;
  await p.setContent(html); await p.waitForTimeout(150); await p.screenshot({ path: `store/img/${n}.png` }); await p.close(); }
  await b.close(); })();
