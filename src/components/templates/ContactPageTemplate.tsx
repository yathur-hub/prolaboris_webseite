import React, { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { PageData } from '../../types';
import { Breadcrumb, Button, EmergencyNotice, Faq, LinkifiedText } from '../ui';
import { SUPPORT_STEPS } from '../../data/journeys';
import { SITE } from '../../data/site';

/**
 * Kontaktstrecke
 * - Datenminimierung: nur E-Mail und Anliegen sind Pflicht; Name optional (Pseudonym möglich).
 * - Versand: Ist VITE_CONTACT_ENDPOINT gesetzt, wird JSON an diesen Endpunkt gesendet.
 *   Andernfalls öffnet sich das E-Mail-Programm mit vorausgefüllter Nachricht an info@prolaboris.ch.
 *   (Die bisherige Version hat Anfragen nirgends hin übermittelt – siehe 01_website-audit.md.)
 * - Barrierefreiheit: Fehlerübersicht mit Fokus, aria-invalid/aria-describedby, sichtbare Labels.
 */

const TOPICS = [
  { value: '', label: 'Bitte wählen (optional)' },
  { value: 'mobbing', label: 'Mobbing' },
  { value: 'konflikt', label: 'Konflikt im Team oder mit Vorgesetzten' },
  { value: 'belastung', label: 'Psychische Belastung, Stress, Erschöpfung' },
  { value: 'machtmissbrauch', label: 'Machtmissbrauch' },
  { value: 'diskriminierung', label: 'Diskriminierung' },
  { value: 'belaestigung', label: 'Sexuelle Belästigung' },
  { value: 'arbeitsunfaehigkeit', label: 'Krankgeschrieben wegen der Arbeitssituation' },
  { value: 'unsicher', label: 'Ich bin unsicher / etwas anderes' },
  { value: 'angehoerige', label: 'Ich frage für eine andere Person' },
  { value: 'fachperson', label: 'Fachperson: Zuweisung oder Mitwirkung im Netzwerk' },
  { value: 'medien', label: 'Medienanfrage' },
  { value: 'foerderung', label: 'Spenden, Stiftung oder Partnerschaft' },
];

const ENDPOINT = (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_CONTACT_ENDPOINT;

type Fields = { topic: string; name: string; email: string; phone: string; message: string; consent: boolean; website: string };
type Errors = Partial<Record<'email' | 'message' | 'consent' | 'phone', string>>;

const fieldBase =
  'mt-3 block w-full bg-canvas px-4 py-3.5 text-[1.0625rem] text-body shadow-[inset_0_0_0_1.5px_var(--color-line-strong)] ' +
  'placeholder:text-faint focus:outline-none focus:shadow-[inset_0_0_0_2.5px_var(--color-primary-blue)] aria-[invalid=true]:shadow-[inset_0_0_0_2.5px_var(--color-alert)]';

const FieldError: React.FC<{ id: string; message?: string }> = ({ id, message }) =>
  message ? (
    <p id={id} className="mt-2 flex items-start gap-2 text-small font-medium text-body">
      <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-alert" />
      {message}
    </p>
  ) : null;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (!f.email.trim()) e.email = 'Bitte geben Sie eine E-Mail-Adresse an, damit wir uns bei Ihnen melden können.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim()))
    e.email = 'Diese E-Mail-Adresse scheint unvollständig zu sein. Beispiel: name@beispiel.ch';
  if (f.phone.trim() && !/^[+\d][\d\s/().-]{6,}$/.test(f.phone.trim()))
    e.phone = 'Bitte prüfen Sie die Telefonnummer oder lassen Sie das Feld leer.';
  if (f.message.trim().length < 10) e.message = 'Bitte beschreiben Sie Ihr Anliegen in ein paar Worten (mindestens 10 Zeichen).';
  if (!f.consent) e.consent = 'Bitte bestätigen Sie, dass wir Ihre Angaben zur Bearbeitung Ihrer Anfrage verwenden dürfen.';
  return e;
}

export const ContactPageTemplate: React.FC<{ page: PageData }> = ({ page }) => {
  const [f, setF] = useState<Fields>({ topic: '', name: '', email: '', phone: '', message: '', consent: false, website: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle');
  const summaryRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // Vorauswahl aus Wegweiser: /kontakt/?anliegen=mobbing
  useEffect(() => {
    const a = new URLSearchParams(window.location.search).get('anliegen');
    if (a && TOPICS.some((t) => t.value === a)) setF((x) => ({ ...x, topic: a }));
  }, []);

  useEffect(() => {
    if (status === 'sent' || status === 'mailto') doneRef.current?.focus();
  }, [status]);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
    setF((x) => ({ ...x, [k]: value }));
    if (errors[k as keyof Errors]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (f.website) return; // Honeypot
    const e = validate(f);
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const topicLabel = TOPICS.find((t) => t.value === f.topic)?.label || 'Allgemeine Anfrage';
    if (ENDPOINT) {
      try {
        setStatus('sending');
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            topic: f.topic ? topicLabel : '',
            name: f.name.trim(),
            email: f.email.trim(),
            phone: f.phone.trim(),
            message: f.message.trim(),
            consent: true,
            source: window.location.pathname,
          }),
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus('sent');
      } catch {
        setStatus('error');
      }
      return;
    }
    const body = [
      `Anliegen: ${topicLabel}`,
      f.name.trim() ? `Ansprache: ${f.name.trim()}` : null,
      `E-Mail: ${f.email.trim()}`,
      f.phone.trim() ? `Telefon: ${f.phone.trim()}` : null,
      '',
      f.message.trim(),
    ]
      .filter((l) => l !== null)
      .join('\n');
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Anfrage über die Website – ${topicLabel}`)}&body=${encodeURIComponent(body)}`;
    setStatus('mailto');
  };

  const errorList = Object.entries(errors).filter(([, v]) => v) as [string, string][];
  const audienceSections = page.sections.filter((s) => /^Für /.test(s.title) && s.title !== 'Für Betroffene');

  return (
    <>
      <header className="bg-canvas">
        <div className="container-wide pt-8 pb-12 sm:pb-16">
          <Breadcrumb items={page.breadcrumbs} className="text-subtle" />
          <div className="mt-14 sm:mt-20 grid gap-8 border-b-2 border-deep-blue pb-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
            <p className="kicker mb-6 rise">Beratung anfragen</p>
            <h1 className="font-display text-display text-ink rise-2">Schildern Sie uns kurz, <span className="mark">was Sie beschäftigt.</span></h1>
            </div>
            <p className="text-lead lg:col-span-4 rise-3">
              Die Erstberatung ist kostenlos, vertraulich und unabhängig von Ihrem Arbeitgeber. Ein paar Sätze genügen – alles
              Weitere besprechen wir im Erstgespräch.
            </p>
          </div>
        </div>
      </header>

      <div className="container-wide section-y-sm">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Formular */}
          <div className="lg:col-span-7">
            {status === 'sent' || status === 'mailto' ? (
              <div ref={doneRef} tabIndex={-1} className="border-t-[6px] border-impact-green bg-surface-impact p-7 sm:p-10 focus:outline-none" role="status">
                <CheckCircle2 aria-hidden="true" className="size-8 text-impact-green" />
                {status === 'sent' ? (
                  <>
                    <h2 className="mt-4 font-display text-h2">Danke – Ihre Anfrage ist bei uns angekommen.</h2>
                    <p className="mt-4 text-body">{SITE.responseTime}</p>
                  </>
                ) : (
                  <>
                    <h2 className="mt-4 font-display text-h2">Fast geschafft: Bitte senden Sie die E-Mail ab.</h2>
                    <p className="mt-4 text-body">
                      Ihr E-Mail-Programm hat sich mit einer vorbereiteten Nachricht an {SITE.email} geöffnet. Erst wenn Sie diese
                      absenden, erreicht uns Ihre Anfrage. Falls sich kein Programm geöffnet hat, schreiben Sie uns direkt an{' '}
                      <a href={`mailto:${SITE.email}`} className="link">
                        {SITE.email}
                      </a>
                      .
                    </p>
                  </>
                )}
                <h3 className="mt-8 text-h3 font-semibold">So geht es weiter</h3>
                <ol className="mt-4 space-y-3">
                  {SUPPORT_STEPS.slice(1).map((s, i) => (
                    <li key={s.title} className="grid grid-cols-[1.75rem_1fr] gap-3">
                      <span aria-hidden="true" className="font-bold text-action">
                        {i + 1}.
                      </span>
                      <span>
                        <strong className="text-ink">{s.title}:</strong> {s.text}
                      </span>
                    </li>
                  ))}
                </ol>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href="/hilfe/dokumentation-und-gespraeche/" variant="secondary">
                    In der Zwischenzeit: Vorfälle dokumentieren
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate aria-describedby="form-hinweis" className="space-y-7">
                <p id="form-hinweis" className="text-small text-subtle">
                  Pflichtfelder sind mit «erforderlich» gekennzeichnet. Alle anderen Angaben sind freiwillig.
                </p>

                {errorList.length > 0 && (
                  <div
                    ref={summaryRef}
                    tabIndex={-1}
                    role="alert"
                    className="border-l-[6px] border-alert bg-surface-warm px-5 py-4 focus:outline-none"
                  >
                    <p className="font-semibold text-ink">Bitte prüfen Sie {errorList.length === 1 ? 'ein Feld' : `${errorList.length} Felder`}:</p>
                    <ul className="mt-2 space-y-1">
                      {errorList.map(([k, msg]) => (
                        <li key={k}>
                          <a href={`#feld-${k}`} className="link text-small">
                            {msg}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {status === 'error' && (
                  <div role="alert" className="border-l-[6px] border-alert bg-surface-warm px-5 py-4">
                    <p className="font-semibold text-ink">Die Anfrage konnte nicht gesendet werden.</p>
                    <p className="mt-1 text-small">
                      Bitte versuchen Sie es erneut oder schreiben Sie direkt an{' '}
                      <a href={`mailto:${SITE.email}`} className="link">
                        {SITE.email}
                      </a>
                      . Ihre Eingaben bleiben erhalten.
                    </p>
                  </div>
                )}

                <div>
                  <label htmlFor="feld-topic" className="block font-display text-[1.5rem] text-ink">
                    Worum geht es?
                  </label>
                  <p className="text-small text-subtle">Hilft uns bei der Vorbereitung – wählen Sie «unsicher», wenn nichts passt.</p>
                  <select id="feld-topic" value={f.topic} onChange={set('topic')} className={fieldBase}>
                    {TOPICS.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="feld-message" className="block font-display text-[1.5rem] text-ink">
                    Was beschäftigt Sie? <span className="font-sans text-small font-semibold text-primary-blue">(erforderlich)</span>
                  </label>
                  <p id="hint-message" className="text-small text-subtle">
                    Ein paar Sätze genügen. Namen von Dritten oder Gesundheitsdetails sind hier nicht nötig – das besprechen wir
                    vertraulich im Erstgespräch.
                  </p>
                  <textarea
                    id="feld-message"
                    rows={6}
                    value={f.message}
                    onChange={set('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={`hint-message${errors.message ? ' err-message' : ''}`}
                    className={fieldBase}
                  />
                  <FieldError id="err-message" message={errors.message} />
                </div>

                <div>
                  <label htmlFor="feld-name" className="block font-display text-[1.5rem] text-ink">
                    Wie dürfen wir Sie ansprechen?
                  </label>
                  <p id="hint-name" className="text-small text-subtle">Freiwillig. Ein Vorname oder ein Pseudonym genügt.</p>
                  <input
                    id="feld-name"
                    type="text"
                    autoComplete="given-name"
                    value={f.name}
                    onChange={set('name')}
                    aria-describedby="hint-name"
                    className={fieldBase}
                  />
                </div>

                <div className="grid gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="feld-email" className="block font-display text-[1.5rem] text-ink">
                      E-Mail-Adresse <span className="font-sans text-small font-semibold text-primary-blue">(erforderlich)</span>
                    </label>
                    <p id="hint-email" className="text-small text-subtle">Für die Terminvereinbarung.</p>
                    <input
                      id="feld-email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={f.email}
                      onChange={set('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={`hint-email${errors.email ? ' err-email' : ''}`}
                      className={fieldBase}
                    />
                    <FieldError id="err-email" message={errors.email} />
                  </div>
                  <div>
                    <label htmlFor="feld-phone" className="block font-display text-[1.5rem] text-ink">
                      Telefonnummer
                    </label>
                    <p id="hint-phone" className="text-small text-subtle">Freiwillig – falls Sie lieber angerufen werden.</p>
                    <input
                      id="feld-phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={f.phone}
                      onChange={set('phone')}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={`hint-phone${errors.phone ? ' err-phone' : ''}`}
                      className={fieldBase}
                    />
                    <FieldError id="err-phone" message={errors.phone} />
                  </div>
                </div>

                {/* Honeypot – für Menschen unsichtbar */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="feld-website">Website</label>
                  <input id="feld-website" type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
                </div>

                <div>
                  <div className="flex items-start gap-3">
                    <input
                      id="feld-consent"
                      type="checkbox"
                      checked={f.consent}
                      onChange={set('consent')}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'err-consent' : undefined}
                      className="mt-1 size-6 shrink-0 accent-[var(--color-deep-blue)]"
                    />
                    <label htmlFor="feld-consent" className="text-body">
                      Ich bin einverstanden, dass Pro Laboris meine Angaben vertraulich zur Bearbeitung meiner Anfrage verwendet.{' '}
                      <span className="text-subtle">(erforderlich)</span>{' '}
                      <a href="/ueber-uns/datenschutz/" className="link">
                        Datenschutz
                      </a>
                    </label>
                  </div>
                  <FieldError id="err-consent" message={errors.consent} />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Button type="submit" disabled={status === 'sending'} arrow>
                    {status === 'sending' ? 'Wird gesendet …' : 'Anfrage senden'}
                  </Button>
                  {!ENDPOINT && (
                    <span className="text-small text-subtle">Öffnet Ihr E-Mail-Programm mit einer vorbereiteten Nachricht.</span>
                  )}
                </div>
              </form>
            )}
          </div>

          {/* Erwartungen & Alternativen */}
          <aside className="lg:col-span-4 lg:col-start-9 space-y-6" aria-label="Was Sie erwarten dürfen">
            <div className="on-sky bg-sky-blue p-8 text-deep-blue">
              <h2 className="font-display text-statement">Was nach Ihrer Anfrage passiert</h2>
              <ol className="mt-5 space-y-5">
                {SUPPORT_STEPS.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-3">
                    <span aria-hidden="true" className="font-display text-[1.75rem] leading-none text-primary-blue">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-ink">{s.title}</p>
                      <p className="mt-1 text-small">{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-deep-blue/30 pt-5 text-small">{SITE.responseTime}</p>
            </div>

            <div className="border-t-2 border-deep-blue pt-6">
              <h2 className="font-display text-statement">Lieber direkt?</h2>
              <ul className="mt-3 space-y-2 text-body">
                <li>
                  E-Mail:{' '}
                  <a href={`mailto:${SITE.email}`} className="link">
                    {SITE.email}
                  </a>
                </li>
                <li>
                  Telefon:{' '}
                  <a href={SITE.phone.href} className="link">
                    {SITE.phone.display}
                  </a>
                </li>
              </ul>
              <p className="mt-3 text-small text-subtle">
                {SITE.legalName}, CH-{SITE.address.postalCode} {SITE.address.locality}
              </p>
            </div>

            <EmergencyNotice />
          </aside>
        </div>
      </div>

      {audienceSections.length > 0 && (
        <section className="section-y-sm bg-paper" aria-labelledby="andere-anliegen">
          <div className="container-wide">
            <h2 id="andere-anliegen" className="font-display text-h2">
              Andere Anliegen
            </h2>
            <div className="mt-8 grid gap-10 md:grid-cols-3">
              {audienceSections.map((s) => (
                <div key={s.title}>
                  <h3 className="border-t-[0.4rem] border-sky-blue pt-4 font-display text-statement">{s.title}</h3>
                  {s.content.map((c, i) => (
                    <p key={i} className="mt-3 text-body text-subtle">
                      <LinkifiedText text={c} />
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {page.faqs && page.faqs.length > 0 && (
        <section className="section-y-sm">
          <div className="container-wide"><Faq faqs={page.faqs} /></div>
        </section>
      )}
    </>
  );
};
