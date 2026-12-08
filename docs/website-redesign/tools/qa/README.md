# QA-Skripte

Werkzeuge, mit denen die Prüfungen in `10_quality-assurance.md` durchgeführt wurden.
Sie erwarten einen laufenden `vite preview` auf `http://localhost:4791`.

```bash
npm run build && npx vite preview --port 4791 &
mkdir -p /tmp/pl-qa && cd /tmp/pl-qa && npm i playwright-core axe-core
npx playwright install chromium
cp <repo>/docs/website-redesign/tools/qa/*.js .
node func.js                                  # 26 Funktionstests
node axe.js slugs.json                        # axe-core, alle Seiten, Desktop + Mobile
node overflow.js / /kontakt/                  # horizontaler Überlauf bei 390 px
node shoot.js http://localhost:4791 out nachher   # Screenshots
```
`slugs.json` erzeugen: `npx tsx -e "import {ALL_PAGES} from './src/data/pagesData'; console.log(JSON.stringify(ALL_PAGES.map(p=>p.slug)))" > slugs.json`
