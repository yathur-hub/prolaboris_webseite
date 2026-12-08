// Usage: node shoot.js <baseUrl> <outDir> <prefix>
const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

const [base, outDir, prefix] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

const pages = [
  ['startseite', '/'],
  ['hilfe', '/hilfe/'],
  ['themen-uebersicht', '/themen/'],
  ['thema-mobbing', '/themen/mobbing/'],
  ['wissen-uebersicht', '/wissen/'],
  ['wissen-artikel', '/wissen/konflikt-oder-mobbing-der-unterschied/'],
  ['kontakt', '/kontakt/'],
  ['spenden', '/unterstuetzen/spenden/'],
];

const viewports = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844 },
};

(async () => {
  const browser = await chromium.launch({
    
  });
  for (const [vpName, vp] of Object.entries(viewports)) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 1, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    for (const [name, url] of pages) {
      await page.goto(base + url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);
      await page.screenshot({ path: path.join(outDir, `${prefix}_${vpName}_${name}.png`), fullPage: true });
    }
    // Navigation open state
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const menuBtn = page.locator('button[aria-label="Menü öffnen"]');
    if (await menuBtn.count()) {
      if (await menuBtn.first().isVisible()) {
        await menuBtn.first().click();
        await page.waitForTimeout(700);
        await page.screenshot({ path: path.join(outDir, `${prefix}_${vpName}_navigation.png`) });
      }
    }
    if (vpName === 'desktop') {
      const trigger = page.locator('[data-nav-trigger]').first();
      if (await trigger.count()) {
        await trigger.click();
        await page.waitForTimeout(400);
        await page.screenshot({ path: path.join(outDir, `${prefix}_${vpName}_navigation.png`) });
      }
    }
    await ctx.close();
  }
  await browser.close();
  console.log('done');
})();
