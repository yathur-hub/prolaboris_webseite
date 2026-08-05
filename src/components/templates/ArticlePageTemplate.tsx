import React from 'react';
import { PageData } from '../../types';
import { Breadcrumb } from '../Breadcrumb';
import { FaqAccordion } from '../FaqAccordion';
import { CtaSection } from '../CtaSection';
import { QuickJumpNav } from '../QuickJumpNav';
import { SectionContentRenderer } from '../SectionContentRenderer';
import { Clock, User, ArrowRight, BookOpen, AlertTriangle, PhoneCall } from 'lucide-react';

interface ArticlePageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const ArticlePageTemplate: React.FC<ArticlePageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  const jumpSections = page.sections.map((sec, idx) => ({
    title: sec.title,
    id: `section-${idx}`,
  }));

  return (
    <article className="w-full bg-white pb-20">
      {/* Header Container */}
      <div className="relative bg-gradient-to-b from-[#FAFCFE] via-white to-white border-b border-[#E5E7EB]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8">
          <Breadcrumb items={page.breadcrumbs || []} onNavigate={onNavigate} />

          {/* Emergency Notice Banner if applicable */}
          {page.hasEmergencyNotice && (
            <div className="bg-[#FFF7DE] border border-[#F4C95D] rounded-xl p-4 my-6 flex items-start gap-3 text-sm text-[#303030]">
              <AlertTriangle className="w-5 h-5 text-[#EE786C] shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-[#103F5B]">Notfall-Hinweis:</span> Bei einem akuten Notfall wenden Sie sich bitte direkt an eine lokale Notfallstelle (Tel. 143 / 144).
              </div>
            </div>
          )}

          {/* Article Hero Header */}
          <header className="relative my-6 pt-2 pb-4">
            {/* Abstract Organic Accent Background */}
            <div className="absolute right-0 top-0 w-64 h-64 bg-gradient-to-bl from-[#EAF7FF] via-[#BDE5FF]/30 to-transparent rounded-full blur-2xl pointer-events-none -z-10 opacity-70" />

            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#6B7280] mb-4">
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white rounded-md border border-[#E5E7EB]">
                <Clock className="w-3.5 h-3.5 text-[#155E87]" /> ca. 5 Min. Lesezeit
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 bg-white rounded-md border border-[#E5E7EB]">
                <User className="w-3.5 h-3.5 text-[#155E87]" /> Fachredaktion Pro Laboris
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.15] mb-6 no-uppercase">
              {page.h1}
            </h1>

            <p className="text-lg sm:text-xl text-[#374151] leading-relaxed font-normal">
              {page.lead}
            </p>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('/kontakt/')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#EE786C] hover:bg-[#D95E55] text-white text-xs font-bold rounded-xl shadow-xs hover:shadow-md transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Fragen zu diesem Thema? Beratung anfragen</span>
              </button>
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

          {/* Jump Navigation */}
          {jumpSections.length > 1 && <QuickJumpNav sections={jumpSections} />}
        </div>
      </div>

      {/* Article Body Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {page.sections.map((section, idx) => (
          <SectionContentRenderer
            key={idx}
            sectionId={`section-${idx}`}
            title={section.title}
            content={section.content}
            sectionType={section.sectionType}
            image={section.image}
          />
        ))}

        {/* FAQ */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}

        {/* Primary CTA Block */}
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

        {/* Related Internal Links */}
        {page.internalLinks && page.internalLinks.length > 0 && (
          <div className="my-14 pt-10 border-t border-[#E5E7EB]">
            <h3 className="text-xl font-bold text-[#103F5B] mb-6 flex items-center gap-2.5 no-uppercase">
              <BookOpen className="w-5 h-5 text-[#155E87]" />
              <span>Passende Themen &amp; Hilfsangebote</span>
            </h3>
            <div className="space-y-3">
              {page.internalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.url);
                  }}
                  className="group p-4.5 bg-white border border-[#E5E7EB] rounded-2xl hover:border-[#155E87]/40 hover:bg-[#FAFCFE] hover:shadow-sm transition-all duration-200 flex items-center justify-between cursor-pointer"
                >
                  <span className="font-bold text-[#103F5B] group-hover:text-[#155E87] text-sm transition-colors">
                    {link.title}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#EE786C] transition-transform duration-200 group-hover:translate-x-1 shrink-0 ml-2" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
