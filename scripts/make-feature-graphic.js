// Renders Google Play feature graphics (1024x500) to store-assets/feature-graphic-<lang>.png
const puppeteer = require('puppeteer-core');
const path = require('path');
const icon = 'data:image/png;base64,' + require('fs').readFileSync(path.join(__dirname, '..', 'store-assets', 'play-icon-512.png')).toString('base64');
const T = {
  he: { dir: 'rtl', title: 'דדו', sub: 'גלו את המכפילים', tag: 'חידת היגיון וכפל יומית' },
  en: { dir: 'ltr', title: 'de-du', sub: 'Discover the Multipliers', tag: 'A daily multiplication logic puzzle' },
};
const html = t => `<!doctype html><meta charset=utf-8><style>
*{box-sizing:border-box;margin:0}
body{width:1024px;height:500px;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;direction:${t.dir};
 background:linear-gradient(135deg,#3B31D4 0%,#5046E5 45%,#6D28D9 100%);color:#fff;position:relative;display:flex;align-items:center;justify-content:center;gap:56px}
.c{position:absolute;width:74px;height:74px;border-radius:18px;background:rgba(255,255,255,.12);color:rgba(255,255,255,.35);font:700 34px 'Courier New',monospace;display:flex;align-items:center;justify-content:center}
img{width:300px;height:300px;border-radius:64px;box-shadow:0 18px 50px rgba(0,0,0,.35)}
h1{font-size:104px;font-weight:800;line-height:1}
h2{font-size:44px;font-weight:700;margin-top:14px;color:#fde68a}
p{font-size:28px;margin-top:18px;opacity:.9}
</style>
<div class=c style="left:30px;top:28px">12</div><div class=c style="left:24px;top:400px">7</div>
<div class=c style="right:30px;top:36px">42</div><div class=c style="right:96px;top:390px">?</div>
<img src="${icon}"><div><h1>${t.title}</h1><h2>${t.sub}</h2><p>${t.tag}</p></div>`;
(async () => {
  const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--allow-file-access-from-files'] });
  const p = await b.newPage();
  await p.setViewport({ width: 1024, height: 500, deviceScaleFactor: 1 });
  for (const [l, t] of Object.entries(T)) {
    await p.setContent(html(t), { waitUntil: 'load' });
    await p.screenshot({ path: path.join(__dirname, '..', 'store-assets', `feature-graphic-${l}.png`) });
  }
  await b.close();
})();
