import React, { useState } from 'react';
import { PageData } from '../../types';
import { Breadcrumb } from '../Breadcrumb';
import { FaqAccordion } from '../FaqAccordion';
import { Heart, Copy, Check, ShieldCheck, Building2, Wallet } from 'lucide-react';

interface DonationPageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const DonationPageTemplate: React.FC<DonationPageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  const [copiedIban, setCopiedIban] = useState(false);
  const [selectedPurpose, setSelectedPurpose] = useState('Allgemeine Vereinsförderung');

  const copyIban = () => {
    navigator.clipboard.writeText('CH8900777000123456789');
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 3000);
  };

  return (
    <div className="w-full bg-white pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-14">
        <Breadcrumb items={page.breadcrumbs || []} onNavigate={onNavigate} />

        {/* Header */}
        <header className="mb-12 pt-4 border-b border-[#E5E7EB] pb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAFCFE] text-[#EE786C] text-xs font-bold uppercase tracking-wider rounded-md mb-4 border border-[#E5E7EB]">
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>Spenden &amp; Förderbeiträge</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.15] mb-6 no-uppercase">
            {page.h1}
          </h1>
          <p className="text-xl text-[#374151] leading-relaxed font-normal">
            {page.lead}
          </p>
        </header>

        {/* Bank Details Container (Refined card) */}
        <div className="my-10 bg-white border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 shadow-sm">
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-[#E5E7EB]">
            <div className="w-12 h-12 rounded-xl bg-[#EAF7FF] text-[#155E87] flex items-center justify-center shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#103F5B] no-uppercase">
                Bankverbindung Pro Laboris Verein Davos
              </h2>
              <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
                Direkte E-Banking Überweisung ohne Drittgebühren
              </p>
            </div>
          </div>

          <div className="space-y-5 text-sm text-[#374151]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3 border-b border-[#F3F4F6]">
              <span className="text-[#6B7280] font-medium">Begünstigter:</span>
              <span className="sm:col-span-2 font-bold text-[#103F5B]">Verein Pro Laboris, Sitz Davos</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-3 border-b border-[#F3F4F6]">
              <span className="text-[#6B7280] font-medium">Bankinstitut:</span>
              <span className="sm:col-span-2 font-bold text-[#103F5B]">Graubündner Kantonalbank (GKB)</span>
            </div>

            {/* IBAN Box */}
            <div className="bg-[#FAFCFE] p-5 rounded-2xl border border-[#E5E7EB] space-y-3">
              <label className="block text-xs font-bold text-[#155E87] uppercase tracking-wider">
                IBAN für Spenden:
              </label>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-xl sm:text-2xl font-bold text-[#103F5B] tracking-wider">
                  CH89 0077 7000 1234 5678 9
                </span>
                <button
                  onClick={copyIban}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EE786C] hover:bg-[#D95E55] text-white rounded-xl text-xs font-bold shadow-sm hover:shadow-md transition-all duration-200 hover:scale-[1.03] active:scale-[0.96] cursor-pointer"
                >
                  {copiedIban ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>IBAN Kopiert!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>IBAN Kopieren</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Purpose Selector */}
            <div className="pt-3 space-y-3">
              <span className="block text-xs font-bold text-[#103F5B] uppercase tracking-wider">
                Empfohlener Zahlungszweck (im E-Banking angeben):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  'Direkte Fallhilfe',
                  'Härtefall-Fonds',
                  'Allgemeine Vereinsförderung',
                ].map((purpose) => (
                  <button
                    key={purpose}
                    onClick={() => setSelectedPurpose(purpose)}
                    className={`p-3 rounded-xl text-xs font-bold border text-left transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                      selectedPurpose === purpose
                        ? 'bg-[#155E87] text-white border-[#155E87] shadow-xs'
                        : 'bg-[#FAFCFE] text-[#374151] border-[#E5E7EB] hover:bg-[#EAF7FF]'
                    }`}
                  >
                    {purpose}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#6B7280] italic mt-2">
                Ausgewählter Zweck: <strong className="text-[#103F5B]">{selectedPurpose}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Trust & Transparency Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-12">
          <div className="p-6 bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center gap-2.5 font-bold text-[#103F5B] text-base">
              <ShieldCheck className="w-5 h-5 text-[#155E87]" />
              <span>Verwendungsgarantie</span>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              100% Ihrer Spende fliesst zweckgerichtet in die Beratung, Triage und den Härtefall-Fonds von Pro Laboris.
            </p>
          </div>

          <div className="p-6 bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl space-y-3 shadow-xs">
            <div className="flex items-center gap-2.5 font-bold text-[#103F5B] text-base">
              <Wallet className="w-5 h-5 text-[#155E87]" />
              <span>QR-Einzahlungsschein bestellen</span>
            </div>
            <p className="text-xs text-[#6B7280] leading-relaxed">
              Möchten Sie einen gedruckten QR-Einzahlungsschein per Post? Schreiben Sie uns über das Kontaktformular.
            </p>
          </div>
        </div>

        {/* Single Dark Full-Bleed Section Moment for Impact */}
        <div className="my-14 bg-[#103F5B] text-white rounded-2xl p-8 sm:p-12 shadow-md relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <h3 className="text-2xl font-extrabold text-white no-uppercase">
              Ihre Unterstützung stärkt Betroffene in der Schweiz
            </h3>
            <p className="text-sm text-[#EAF7FF] leading-relaxed">
              Als gemeinnütziger Verein stehen wir Arbeitnehmenden bei Mobbing, Bossing und gesundheitlicher Belastung zur Seite. Jeder Beitrag hilft direkt.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('/kontakt/')}
                className="px-6 py-3 bg-[#EE786C] hover:bg-[#D95E55] text-white text-sm font-bold rounded-xl transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase"
              >
                Kontakt aufnehmen
              </button>
            </div>
          </div>
        </div>

        {/* FAQ */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}
      </div>
    </div>
  );
};
