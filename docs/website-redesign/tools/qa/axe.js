const { chromium } = require('playwright-core');
const fs = require('fs');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const slugs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
(async () => {
  const b = await chromium.launch();
  const summary = {};
  for (const vp of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    const p = await b.newPage({ viewport: vp });
    for (const s of slugs) {
      await p.goto('http://localhost:4791' + s, { waitUntil: 'networkidle' });
      await p.addScriptTag({ content: axeSrc });
      const res = await p.evaluate(async () => {
        const r = await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } });
        return r.violations.map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0].target.join(' ') + ' :: ' + (v.nodes[0].failureSummary || '').slice(0, 160) }));
      });
      for (const v of res) {
        const k = `${v.id} (${v.impact})`;
        summary[k] = summary[k] || { pages: 0, nodes: 0, sample: v.sample, where: s + ' @' + vp.width };
        summary[k].pages++; summary[k].nodes += v.n;
      }
    }
    await p.close();
  }
  console.log(JSON.stringify(summary, null, 1));
  await b.close();
})();
