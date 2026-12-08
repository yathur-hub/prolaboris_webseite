const { chromium } = require('playwright-core');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  for (const url of process.argv.slice(2)) {
    await p.goto('http://localhost:4791' + url, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const W = document.documentElement.clientWidth;
      const out = [];
      document.querySelectorAll('body *').forEach((el) => {
        const rc = el.getBoundingClientRect();
        if (rc.right > W + 1 && rc.width > 0) out.push(`${el.tagName}.${(el.className||'').toString().slice(0,80)} right=${Math.round(rc.right)} w=${Math.round(rc.width)}`);
      });
      return { W, sw: document.documentElement.scrollWidth, out: out.slice(0, 8) };
    });
    console.log(url, JSON.stringify(r, null, 1));
  }
  await b.close();
})();
