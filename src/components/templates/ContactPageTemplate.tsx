import React, { useState } from 'react';
import { PageData } from '../../types';
import { Breadcrumb } from '../Breadcrumb';
import { FaqAccordion } from '../FaqAccordion';
import { Mail, ShieldCheck, CheckCircle2, AlertCircle, Info, Lock, Clock, HeartHandshake } from 'lucide-react';

interface ContactPageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const ContactPageTemplate: React.FC<ContactPageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'Mobbing / Arbeitsplatzkonflikt',
    message: '',
    anonym: false,
    dataConsent: false,
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors: Record<string, string> = {};

    if (!formData.anonym && !formData.name.trim()) {
      errors.name = 'Bitte geben Sie Ihren Namen an oder wählen Sie die anonyme Option.';
    }

    if (!formData.email.trim() || !formData.email.includes('@')) {
      errors.email = 'Bitte geben Sie eine gültige E-Mail-Adresse an.';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Bitte beschreiben Sie Ihr Anliegen in mindestens 10 Zeichen.';
    }

    if (!formData.dataConsent) {
      errors.dataConsent = 'Bitte bestätigen Sie die Kenntnisnahme des Datenschutzes.';
    }

    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="w-full bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14">
        <Breadcrumb items={page.breadcrumbs || []} onNavigate={onNavigate} />

        {/* Header */}
        <header className="mb-12 pt-4 border-b border-[#E5E7EB] pb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EAF7FF] text-[#155E87] text-xs font-bold uppercase tracking-wider rounded-md mb-4 border border-[#BDE5FF]">
            <Lock className="w-3.5 h-3.5" />
            <span>Geschützter Vertraulicher Kontaktkanal</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.15] mb-6 no-uppercase">
            {page.h1}
          </h1>
          <p className="text-xl text-[#374151] leading-relaxed font-normal">
            {page.lead}
          </p>
        </header>

        {/* Form & Sidebar Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start my-10">
          <div className="lg:col-span-8 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 shadow-sm">
            {submitted ? (
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-[#103F5B] bg-[#EAF6F0] p-5 rounded-2xl border border-[#75B798]/40">
                  <CheckCircle2 className="w-7 h-7 text-[#75B798] shrink-0" />
                  <div>
                    <h3 className="font-bold text-lg text-[#103F5B]">
                      Nachricht erfolgreich aufbereitet!
                    </h3>
                    <p className="text-xs text-[#374151] mt-0.5">
                      Vielen Dank für Ihre Anfrage. Ihre Angaben wurden lokal geprüft.
                    </p>
                  </div>
                </div>

                {/* Technical Note */}
                <div className="p-4 bg-[#FAFCFE] border border-[#E5E7EB] rounded-xl text-xs text-[#374151] space-y-2">
                  <div className="font-bold flex items-center gap-1.5 text-[#103F5B]">
                    <Info className="w-4 h-4 text-[#155E87]" />
                    <span>Hinweis zur Live-E-Mail-Anbindung (Backend-Voraussetzung):</span>
                  </div>
                  <p>
                    Im Frontend wurden alle Eingaben erfolgreich validiert und verarbeitet. Um diese Nachricht direkt an den Mailserver des Vereins Pro Laboris (z.B. <code className="bg-[#EAF7FF] px-1 py-0.5 rounded text-[#155E87]">kontakt@prolaboris.ch</code> oder Resend/SMTP) zu übertragen, wird ein Backend-API-Endpoint benötigt.
                  </p>
                </div>

                {/* Summary of submitted data */}
                <div className="bg-[#FAFCFE] p-5 rounded-xl text-xs space-y-2 font-mono text-[#374151] border border-[#E5E7EB]">
                  <div><strong>Thema:</strong> {formData.topic}</div>
                  <div><strong>Name:</strong> {formData.anonym ? 'Anonyme Anfrage' : formData.name}</div>
                  <div><strong>E-Mail:</strong> {formData.email}</div>
                  <div><strong>Telefon:</strong> {formData.phone || 'Keine Angabe'}</div>
                  <div><strong>Nachricht:</strong> {formData.message}</div>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      topic: 'Mobbing / Arbeitsplatzkonflikt',
                      message: '',
                      anonym: false,
                      dataConsent: false,
                    });
                  }}
                  className="px-5 py-2.5 text-xs font-bold text-[#155E87] bg-[#EAF7FF] hover:bg-[#155E87] hover:text-white rounded-xl transition-all cursor-pointer border border-[#BDE5FF]"
                >
                  Weitere Anfrage verfassen
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-1.5">
                  <label htmlFor="topic" className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                    Betreff / Problembereich *
                  </label>
                  <select
                    id="topic"
                    name="topic"
                    value={formData.topic}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#155E87]/20 focus:border-[#155E87] text-[#374151] transition-all"
                  >
                    <option value="Mobbing / Arbeitsplatzkonflikt">Mobbing &amp; Arbeitsplatzkonflikte</option>
                    <option value="Diskriminierung / Belästigung">Diskriminierung &amp; Sexuelle Belästigung</option>
                    <option value="Machtmissbrauch / Bossing">Machtmissbrauch / Bossing</option>
                    <option value="Psychische Belastung / Stress">Psychische Belastung / Burnout-Gefahr</option>
                    <option value="Arbeitsunfähigkeit / Recht">Arbeitsplatzbezogene Arbeitsunfähigkeit</option>
                    <option value="Förderung / Spenden / Medien">Förderung, Spenden oder Medienanfrage</option>
                  </select>
                </div>

                {/* Anonymity Checkbox */}
                <div className="p-3.5 bg-[#EAF7FF] rounded-xl border border-[#BDE5FF] flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="anonym"
                    name="anonym"
                    checked={formData.anonym}
                    onChange={handleChange}
                    className="w-4 h-4 text-[#155E87] rounded focus:ring-0 cursor-pointer"
                  />
                  <label htmlFor="anonym" className="text-xs text-[#103F5B] font-bold cursor-pointer">
                    Anfrage anonym einreichen (Name entfällt)
                  </label>
                </div>

                {/* Name */}
                {!formData.anonym && (
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                      Vor- und Nachname *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="z.B. Maria Muster"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#155E87]/20 focus:border-[#155E87] text-[#374151] transition-all"
                    />
                    {formErrors.name && (
                      <p className="text-xs text-[#EE786C] font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.name}
                      </p>
                    )}
                  </div>
                )}

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                      E-Mail-Adresse *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="ihre.adresse@beispiel.ch"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#155E87]/20 focus:border-[#155E87] text-[#374151] transition-all"
                    />
                    {formErrors.email && (
                      <p className="text-xs text-[#EE786C] font-semibold flex items-center gap-1 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" /> {formErrors.email}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                      Telefonnummer (optional)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+41 79 000 00 00"
                      className="w-full px-4 py-3 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#155E87]/20 focus:border-[#155E87] text-[#374151] transition-all"
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                    Ihre Nachricht / Kurze Schilderung der Situation *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Beschreiben Sie stichwortartig, was vorgefallen ist und wobei Sie Hilfe suchen..."
                    className="w-full px-4 py-3 text-sm bg-white border border-[#E5E7EB] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#155E87]/20 focus:border-[#155E87] text-[#374151] transition-all"
                  />
                  {formErrors.message && (
                    <p className="text-xs text-[#EE786C] font-semibold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.message}
                    </p>
                  )}
                </div>

                {/* Consent */}
                <div className="space-y-1.5">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="dataConsent"
                      name="dataConsent"
                      checked={formData.dataConsent}
                      onChange={handleChange}
                      className="w-4 h-4 text-[#155E87] rounded focus:ring-0 mt-0.5 cursor-pointer"
                    />
                    <label htmlFor="dataConsent" className="text-xs text-[#6B7280] cursor-pointer leading-relaxed">
                      Ich willige ein, dass meine Angaben vertraulich zur Bearbeitung meiner Anfrage durch Pro Laboris verarbeitet werden. *
                    </label>
                  </div>
                  {formErrors.dataConsent && (
                    <p className="text-xs text-[#EE786C] font-semibold flex items-center gap-1 mt-1">
                      <AlertCircle className="w-3.5 h-3.5" /> {formErrors.dataConsent}
                    </p>
                  )}
                </div>

                {/* Primary Coral CTA Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 text-base font-bold text-white bg-[#EE786C] hover:bg-[#D95E55] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer no-uppercase flex items-center justify-center gap-2.5"
                >
                  <Mail className="w-5 h-5" />
                  <span>Anfrage vertraulich absenden</span>
                </button>
              </form>
            )}
          </div>

          {/* Sidebar Info Cards */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl p-6 space-y-4 shadow-xs">
              <h3 className="font-bold text-[#103F5B] text-base flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#155E87]" />
                <span>Garantierter Schutz</span>
              </h3>
              <ul className="text-xs text-[#374151] space-y-2.5">
                <li className="flex items-center gap-2"><span className="text-[#EE786C] font-bold">✓</span> Strikte Schweigepflicht</li>
                <li className="flex items-center gap-2"><span className="text-[#EE786C] font-bold">✓</span> Keine Kontaktaufnahme mit Arbeitgeber</li>
                <li className="flex items-center gap-2"><span className="text-[#EE786C] font-bold">✓</span> Kostenlose Erstberatung</li>
                <li className="flex items-center gap-2"><span className="text-[#EE786C] font-bold">✓</span> Antwort i.d.R. innerhalb 24 Std.</li>
              </ul>
            </div>

            <div className="bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl p-6 space-y-3 shadow-xs">
              <h3 className="font-bold text-[#103F5B] text-sm flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#155E87]" />
                <span>Postadresse &amp; Verein</span>
              </h3>
              <div className="text-xs text-[#6B7280] space-y-1 leading-relaxed">
                <p className="font-bold text-[#103F5B]">Verein Pro Laboris</p>
                <p>Sitz: Davos (Schweiz)</p>
                <p>E-Mail: kontakt@prolaboris.ch</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}
      </div>
    </div>
  );
};
