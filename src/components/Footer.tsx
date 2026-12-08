import React from 'react';
import { FOOTER_NAV, LEGAL_NAV } from '../data/sitemapData';
import { SITE, EMERGENCY } from '../data/site';
import { Logo } from './ui';

export const Footer: React.FC = () => (
  <footer role="contentinfo" className="on-dark bg-deep-blue text-white">
    <div className="container-wide pt-16 pb-10">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5">
          <a href="/" aria-label="Pro Laboris – zur Startseite" className="inline-block rounded-sm bg-white px-3 py-2">
            <Logo className="h-5 w-auto" />
          </a>
          <p className="text-small text-on-dark-subtle max-w-sm">
            Gemeinnütziger Verein mit Sitz in Davos. Kostenlose, unabhängige und interdisziplinäre Anlaufstelle für
            Arbeitnehmende in der Schweiz und in Liechtenstein.
          </p>
          <address className="not-italic text-small text-on-dark-subtle space-y-1">
            <p className="text-white font-semibold">{SITE.legalName}</p>
            <p>
              CH-{SITE.address.postalCode} {SITE.address.locality}
            </p>
            <p>
              <a href={`mailto:${SITE.email}`} className="underline underline-offset-4 decoration-white/30 hover:decoration-white hover:text-white">
                {SITE.email}
              </a>
            </p>
            <p>
              <a href={SITE.phone.href} className="underline underline-offset-4 decoration-white/30 hover:decoration-white hover:text-white">
                {SITE.phone.display}
              </a>
            </p>
          </address>
        </div>

        <nav aria-label="Seitenübersicht" className="lg:col-span-8 grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-4">
          {FOOTER_NAV.map((group) => (
            <div key={group.title}>
              <h2 className="text-small font-semibold text-white">{group.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} className="text-small text-on-dark-subtle hover:text-white hover:underline underline-offset-4">
                      {l.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-14 rounded-md bg-white/5 px-5 py-4 text-small text-on-dark-subtle ring-1 ring-inset ring-white/10">
        <span className="font-semibold text-white">Pro Laboris ist keine Notfallstelle.</span> Bei akuter Gefahr:{' '}
        {EMERGENCY.map((e, i) => (
          <React.Fragment key={e.number}>
            <a href={`tel:${e.number}`} className="font-semibold text-white underline underline-offset-4">
              {e.number}
            </a>{' '}
            {e.label}
            {i < EMERGENCY.length - 1 ? ' · ' : ''}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-6 text-meta text-on-dark-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legalName}</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {LEGAL_NAV.map((l) => (
            <li key={l.url}>
              <a href={l.url} className="hover:text-white hover:underline underline-offset-4">
                {l.title}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </footer>
);
