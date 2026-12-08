const { chromium } = require('playwright-core');
const B = 'http://localhost:4791';
const results = [];
const check = (name, ok, info = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${info ? '  — ' + info : ''}`);
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(B + '/', { waitUntil: 'networkidle' });

  // Skip link first in tab order
  await p.keyboard.press('Tab');
  check('Skip-Link ist erstes Tab-Ziel', (await p.evaluate(() => document.activeElement.textContent)).includes('Zum Inhalt'));

  // Nav panel keyboard
  const trig = p.locator('[data-nav-trigger="/hilfe/"]');
  await trig.focus(); await p.keyboard.press('Enter');
  check('Nav-Panel öffnet per Enter', (await trig.getAttribute('aria-expanded')) === 'true');
  await p.keyboard.press('Escape');
  check('Nav-Panel schliesst per Escape', (await trig.getAttribute('aria-expanded')) === 'false');
  check('Fokus kehrt zum Auslöser zurück', await p.evaluate(() => document.activeElement?.getAttribute('data-nav-trigger') === '/hilfe/'));
  const navLinks = await p.locator('nav[aria-label="Hauptnavigation"] > ul > li').count();
  check('Hauptnavigation: 5 Einträge', navLinks === 5, String(navLinks));

  // Finder
  await p.locator('button[aria-controls="situation-mobbing"]').click();
  const detail = await p.locator('#situation-mobbing-d').textContent().catch(() => '');
  check('Wegweiser zeigt Situationsdetail', (detail || '').includes('schikaniert'));
  const href = await p.locator('a[href="/kontakt/?anliegen=mobbing"]:visible').count();
  check('Wegweiser-CTA übergibt Anliegen', href > 0);

  // SPA navigation via link + focus to main + title + canonical
  await p.locator('a[href="/themen/mobbing/"]:visible').first().click();
  await p.waitForTimeout(300);
  check('Client-Navigation ändert URL', p.url().endsWith('/themen/mobbing/'));
  check('Fokus auf <main> nach Seitenwechsel', await p.evaluate(() => document.activeElement?.id === 'main'));
  check('Titel gesetzt', (await p.title()).includes('Mobbing'), await p.title());
  check('Canonical auf Produktionsdomain', (await p.locator('link[rel=canonical]').getAttribute('href')) === 'https://www.prolaboris.ch/themen/mobbing/');
  check('robots=noindex ausserhalb Produktion', (await p.locator('meta[name=robots]').getAttribute('content')) === 'noindex, nofollow');
  check('FAQ- und Breadcrumb-JSON-LD vorhanden', (await p.locator('#ld-faq').count()) === 1 && (await p.locator('#ld-breadcrumb').count()) === 1);
  check('TOC-Anker existieren', await p.evaluate(() => [...document.querySelectorAll('nav[aria-label="Inhalt dieser Seite"] a')].every(a => document.getElementById(a.getAttribute('href').slice(1)))));
  check('Textverweise werden verlinkt (LinkifiedText)', (await p.locator('main a.link:has-text("«")').count()) > 0);

  // Back button
  await p.goBack(); await p.waitForTimeout(300);
  check('Browser-Zurück funktioniert', new URL(p.url()).pathname === '/');

  // Contact prefill + validation
  await p.goto(B + '/kontakt/?anliegen=belastung', { waitUntil: 'networkidle' });
  check('Kontakt: Anliegen vorausgewählt', (await p.locator('#feld-topic').inputValue()) === 'belastung');
  await p.locator('button[type=submit]').click(); await p.waitForTimeout(200);
  check('Kontakt: Fehlerübersicht erhält Fokus', await p.evaluate(() => document.activeElement?.getAttribute('role') === 'alert'));
  check('Kontakt: aria-invalid gesetzt', (await p.locator('#feld-email').getAttribute('aria-invalid')) === 'true');
  await p.fill('#feld-message', 'Ich werde seit Monaten von meinem Team ausgeschlossen.');
  await p.fill('#feld-email', 'test@beispiel.ch');
  await p.check('#feld-consent');
  let mailto = '';
  p.on('framenavigated', (f) => { if (f.url().startsWith('mailto:')) mailto = f.url(); });
  await p.route('mailto:*', (r) => r.abort());
  await p.locator('button[type=submit]').click(); await p.waitForTimeout(400);
  const status = await p.locator('[role=status]').textContent().catch(() => '');
  check('Kontakt: Versand-Bestätigung (mailto-Modus)', (status || '').includes('E-Mail ab'));

  // Search
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  await p.keyboard.press('Control+k');
  await p.fill('#site-search', 'Kosten'); await p.waitForTimeout(150);
  const n = await p.locator('[role=dialog] ul a').count();
  check('Suche liefert Treffer', n > 0, `${n} Treffer`);
  await p.keyboard.press('Escape');
  check('Suche schliesst per Escape', (await p.locator('[role=dialog]').count()) === 0);
  const grossInSearch = await p.evaluate(() => 0);
  // 404
  await p.goto(B + '/gibt-es-nicht/', { waitUntil: 'networkidle' });
  check('404-Seite mit Ausweg', (await p.locator('h1').textContent()).includes('nicht'));

  // Mobile nav
  const m = await b.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(B + '/', { waitUntil: 'networkidle' });
  await m.locator('button[aria-label="Menü öffnen"]').click();
  check('Mobile-Menü öffnet als Dialog', (await m.locator('[role=dialog][aria-label="Navigation"]').count()) === 1);
  await m.keyboard.press('Escape');
  check('Mobile-Menü schliesst per Escape', (await m.locator('[role=dialog][aria-label="Navigation"]').count()) === 0);
  const tap = await m.evaluate(() => [...document.querySelectorAll('header a, header button, main button')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 24).map(e => e.textContent.trim().slice(0,30)));
  check('Touch-Ziele im Header/Buttons ≥ 24px (WCAG 2.5.8)', tap.length === 0, tap.join(' | '));

  console.log(results.join('\n'));
  await b.close();
})();
