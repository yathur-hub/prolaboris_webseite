import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FOOTER_NAV, LEGAL_NAV } from '../data/sitemapData';
import { SITE, EMERGENCY } from '../data/site';
import { Logo } from './ui';

/** Footer V2: grosses Schluss-Statement in Serif, gegliederter Index, Notfallzeile. */
export const Footer: React.FC = () => (
  <footer role="contentinfo" className="on-dark bg-deep-blue text-white">
    <div className="container-wide pt-20 pb-10">
      <div className="grid gap-10 border-b border-white/25 pb-16 lg:grid-cols-12 lg:items-end">
        <p className="font-display text-h1 text-white lg:col-span-8">
          Wenn die Arbeit zur Belastung wird, <span className="mark mark-soft">sind Sie nicht allein.</span>
        </p>
        <div className="lg:col-span-4 lg:justify-self-end">
          <a href="/kontakt/" className="group inline-flex items-center gap-4 bg-sky-blue px-6 py-4 font-semibold text-deep-blue hover:bg-white">
            Beratung anfragen <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>

      <div className="grid gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-3 space-y-6">
          <a href="/" aria-label="Pro Laboris – zur Startseite" className="inline-block bg-white px-3 py-2"><Logo className="h-5 w-auto" /></a>
          <address className="not-italic text-small text-on-dark-subtle space-y-1">
            <p className="font-semibold text-white">{SITE.legalName}</p>
            <p>CH-{SITE.address.postalCode} {SITE.address.locality}</p>
            <p><a href={`mailto:${SITE.email}`} className="underline decoration-white/30 underline-offset-4 hover:decoration-white hover:text-white">{SITE.email}</a></p>
            <p><a href={SITE.phone.href} className="underline decoration-white/30 underline-offset-4 hover:decoration-white hover:text-white">{SITE.phone.display}</a></p>
          </address>
          <p className="text-small text-on-dark-subtle max-w-xs">Gemeinnütziger Verein. Kostenlos, unabhängig und interdisziplinär – für Arbeitnehmende in der Schweiz und in Liechtenstein.</p>
        </div>
        <nav aria-label="Seitenübersicht" className="lg:col-span-9 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
          {FOOTER_NAV.map((group) => (
            <div key={group.title}>
              <h2 className="border-t-[0.4rem] border-sky-blue pt-4 text-small font-bold text-white">{group.title}</h2>
              <ul className="mt-5 space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.url}><a href={l.url} className="text-small text-on-dark-subtle hover:text-white hover:underline underline-offset-4">{l.title}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-y border-white/25 py-5 text-small text-on-dark-subtle">
        <span className="font-bold text-white">Pro Laboris ist keine Notfallstelle.</span> Bei akuter Gefahr:{' '}
        {EMERGENCY.map((e, i) => (
          <React.Fragment key={e.number}>
            <a href={`tel:${e.number}`} className="font-bold text-white underline underline-offset-4">{e.number}</a> {e.label}{i < EMERGENCY.length - 1 ? ' · ' : ''}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-4 text-meta text-on-dark-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legalName}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL_NAV.map((l) => (<li key={l.url}><a href={l.url} className="hover:text-white hover:underline underline-offset-4">{l.title}</a></li>))}
        </ul>
      </div>
    </div>
  </footer>
);
