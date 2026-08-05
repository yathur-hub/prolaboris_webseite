import React from 'react';
import { PageData } from '../../types';
import { Breadcrumb } from '../Breadcrumb';
import { FaqAccordion } from '../FaqAccordion';
import { CtaSection } from '../CtaSection';
import { QuickJumpNav } from '../QuickJumpNav';
import { SectionContentRenderer } from '../SectionContentRenderer';
import { ArrowRight, BookOpen, Layers, PhoneCall } from 'lucide-react';

interface OverviewPageTemplateProps {
  page: PageData;
  onNavigate: (slug: string) => void;
}

export const OverviewPageTemplate: React.FC<OverviewPageTemplateProps> = ({
  page,
  onNavigate,
}) => {
  const jumpSections = page.sections.map((sec, idx) => ({
    title: sec.title,
    id: `section-${idx}`,
  }));

  return (
    <div className="w-full bg-white pb-20">
      <div className="relative bg-gradient-to-b from-[#FAFCFE] via-white to-white border-b border-[#E5E7EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-10">
          <Breadcrumb items={page.breadcrumbs || []} onNavigate={onNavigate} />

          {/* Overview Header with Tech-NPO Typographic Hierarchy & Abstract Background mesh */}
          <header className="relative my-6 pt-2 pb-4">
            <div className="absolute right-0 top-0 w-80 h-80 bg-gradient-to-br from-[#EAF7FF] via-[#BDE5FF]/20 to-transparent rounded-full blur-2xl pointer-events-none -z-10 opacity-70" />

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAF7FF] text-[#155E87] text-xs font-bold uppercase tracking-wider rounded-md mb-4 border border-[#BDE5FF]">
              <Layers className="w-3.5 h-3.5" />
              <span>Themen- &amp; Bereichs-Übersicht</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#103F5B] tracking-tight leading-[1.15] mb-6 no-uppercase">
              {page.h1}
            </h1>

            <p className="text-xl sm:text-2xl text-[#374151] leading-relaxed max-w-4xl font-normal">
              {page.lead}
            </p>

            <div className="pt-4">
              <button
                onClick={() => onNavigate('/kontakt/')}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#EE786C] hover:bg-[#D95E55] text-white text-sm font-bold rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Vertrauliche Erstberatung Anfragen</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </header>

          {/* Quick Jump Navigation */}
          {jumpSections.length > 1 && <QuickJumpNav sections={jumpSections} />}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Narrative Section Flow */}
        <div className="space-y-12 mb-16 max-w-4xl">
          {page.sections.map((section, idx) => (
            <SectionContentRenderer
              key={idx}
              sectionId={`section-${idx}`}
              title={section.title}
              content={section.content}
              sectionType={section.sectionType}
            />
          ))}
        </div>

        {/* Collection Cards Grid */}
        {page.internalLinks && page.internalLinks.length > 0 && (
          <div className="my-16 pt-10 border-t border-[#E5E7EB]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#103F5B] flex items-center gap-3 no-uppercase">
                  <BookOpen className="w-6 h-6 text-[#155E87]" />
                  <span>Themen &amp; Unterseiten im Überblick</span>
                </h2>
                <p className="text-sm text-[#6B7280] mt-1">
                  Wählen Sie ein Themengebiet für weiterführende Fachinformationen
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 bg-[#FAFCFE] border border-[#E5E7EB] text-[#155E87] rounded-full self-start sm:self-auto">
                {page.internalLinks.length} Unterseiten
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {page.internalLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.url}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.url);
                  }}
                  className="group p-6 bg-white rounded-2xl border border-[#E5E7EB] hover:border-[#155E87]/40 hover:bg-[#FAFCFE] hover:shadow-md transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] text-[#155E87] flex items-center justify-center font-extrabold text-sm mb-4 group-hover:bg-[#155E87] group-hover:text-white transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </div>
                    <h3 className="text-lg font-bold text-[#103F5B] group-hover:text-[#155E87] mb-2.5 transition-colors leading-snug">
                      {link.title}
                    </h3>
                    {link.description && (
                      <p className="text-sm text-[#6B7280] leading-relaxed mb-6">
                        {link.description}
                      </p>
                    )}
                  </div>
                  <div className="pt-4 border-t border-[#F3F4F6] flex items-center justify-between text-xs font-bold text-[#155E87]">
                    <span>Inhalte ansehen</span>
                    <ArrowRight className="w-4 h-4 text-[#EE786C] transition-transform duration-200 group-hover:translate-x-1" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {/* FAQ */}
        {page.faqs && page.faqs.length > 0 && <FaqAccordion faqs={page.faqs} />}

        {/* CTA */}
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
      </div>
    </div>
  );
};
