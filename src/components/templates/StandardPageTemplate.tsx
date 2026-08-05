import React from 'react';
import { PageData } from '../../types';
import { Breadcrumb } from '../Breadcrumb';
import { FaqAccordion } from '../FaqAccordion';
import { CtaSection } from '../CtaSection';
import { QuickJumpNav } from '../QuickJumpNav';
import { SectionContentRenderer } from '../SectionContentRenderer';
import { ArrowRight, FileText, AlertCircle, Sparkles, PhoneCall } from 'lucide-react';

interface StandardPageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const StandardPageTemplate: React.FC<StandardPageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  const jumpSections = page.sections.map((sec, idx) => ({
    title: sec.title,
    id: `section-${idx}`,
  }));

  return (
    <div className="w-full bg-white pb-20">
      {/* Top Hero Container */}
      <div className="relative bg-gradient-to-b from-[#FAFCFE] via-white to-white border-b border-[#E5E7EB]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10">
          {/* Breadcrumb Navigation */}
          <Breadcrumb items={page.breadcrumbs || []} onNavigate={onNavigate} />

          {/* Emergency Notice Banner if applicable */}
          {page.hasEmergencyNotice && (
            <div className="bg-[#FFF7DE] border border-[#F4C95D] rounded-xl p-4 my-6 flex items-start gap-3.5 text-sm text-[#303030] shadow-xs">
              <AlertCircle className="w-5 h-5 text-[#EE786C] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#103F5B]">Notfall-Hinweis:</span> Bei einem akuten Notfall wenden Sie sich bitte direkt an eine lokale Notfallstelle (Tel. 143 / 144).
                <div className="mt-1">
                  <a
                    href="/hilfe/grenzen-und-notfaelle/"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('/hilfe/grenzen-und-notfaelle/');
                    }}
                    className="text-[#155E87] underline font-semibold hover:text-[#103F5B] transition-colors"
                  >
                    Notfallkontakte und Grenzen des Angebots ansehen
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Hero Header with Abstract SVG Background Mesh */}
          <header className="relative my-6 pt-4 pb-4">
            {/* Abstract Organic Accent Element in Background */}
            <div className="absolute right-0 top-0 w-72 h-72 bg-gradient-to-br from-[#EAF7FF] via-[#BDE5FF]/20 to-transparent rounded-full blur-2xl pointer-events-none -z-10 opacity-70" />

            <div className="max-w-3xl space-y-6">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.15] no-uppercase">
                {page.h1}
              </h1>

              <p className="text-lg sm:text-xl text-[#374151] leading-relaxed font-normal">
                {page.lead}
              </p>

              {/* Single Primary Coral CTA Button */}
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('/kontakt/')}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#EE786C] hover:bg-[#D95E55] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Jetzt Vertraulich Kontakt Aufnehmen</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {page.headerImage && (
              <div className="mt-8 rounded-2xl overflow-hidden bg-[#FAFCFE] border border-[#E5E7EB] aspect-[21/9] sm:aspect-[24/9] w-full relative">
                <img
                  src={page.headerImage.url}
                  alt={page.headerImage.alt}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </header>

          {/* Quick Jump Navigation ("Auf einen Blick") */}
          {jumpSections.length > 1 && <QuickJumpNav sections={jumpSections} />}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {page.sections.map((section, idx) => {
          const type = section.sectionType || 'default';

          // Single Dark Full-Bleed Section per page for high-impact contrast moment
          if (type === 'dark') {
            return (
              <section
                key={idx}
                id={`section-${idx}`}
                className="w-full bg-[#103F5B] text-white p-8 sm:p-12 rounded-3xl my-10 relative overflow-hidden shadow-md scroll-mt-20"
              >
                <div className="space-y-4 max-w-3xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 text-[#BDE5FF] rounded-md text-xs font-semibold tracking-wider uppercase border border-white/10">
                    <Sparkles className="w-3.5 h-3.5 text-[#EE786C]" />
                    <span>Zentrale Erkenntnis</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight no-uppercase">
                    {section.title}
                  </h2>
                  <div className="space-y-4 text-base sm:text-lg text-[#EAF7FF] leading-relaxed font-normal">
                    {section.content.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </section>
            );
          }

          return (
            <SectionContentRenderer
              key={idx}
              sectionId={`section-${idx}`}
              title={section.title}
              content={section.content}
              sectionType={section.sectionType}
              image={section.image}
            />
          );
        })}
      </div>

      {/* Footer / FAQ / CTA / Links */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* FAQ Accordion */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}

        {/* Primary Call-To-Action Block */}
        {page.ctaBlock && (
          <CtaSection
            text={page.ctaBlock.text}
            primaryButtonText={page.ctaBlock.primaryButtonText}
            primaryButtonUrl={page.ctaBlock.primaryButtonUrl}
            secondaryButtonText={page.ctaBlock.secondaryButtonText}
            secondaryButtonUrl={page.ctaBlock.secondaryButtonUrl}
            onNavigate={onNavigate}
          />
        )}

        {/* Related Topic Links */}
        {page.internalLinks && page.internalLinks.length > 0 && (
          <div className="my-14 pt-10 border-t border-[#E5E7EB]">
            <h3 className="text-xl font-bold text-[#103F5B] mb-6 flex items-center gap-2.5 no-uppercase">
              <FileText className="w-5 h-5 text-[#155E87]" />
              <span>Weiterführende Themen &amp; Hilfeseiten</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {page.internalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.url);
                  }}
                  className="group p-5 bg-white border border-[#E5E7EB] rounded-2xl hover:border-[#155E87]/40 hover:bg-[#FAFCFE] transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] shadow-2xs hover:shadow-md block cursor-pointer"
                >
                  <div className="flex items-center justify-between text-base font-bold text-[#103F5B] group-hover:text-[#155E87] transition-colors">
                    <span>{link.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#EE786C] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                  {link.description && (
                    <p className="text-xs text-[#6B7280] mt-2 line-clamp-2 leading-relaxed">
                      {link.description}
                    </p>
                  )}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
