import React from 'react';
import { Compass, ArrowRight } from 'lucide-react';

interface QuickJumpNavProps {
  sections: { title: string; id: string }[];
}

export const QuickJumpNav: React.FC<QuickJumpNavProps> = ({ sections }) => {
  if (!sections || sections.length < 2) return null;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav aria-label="Auf einen Blick Navigation" className="my-8 p-5 bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl shadow-2xs">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#155E87] mb-3">
        <Compass className="w-4 h-4 text-[#EE786C]" />
        <span>Auf einen Blick — Themenübersicht</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {sections.map((sec, idx) => (
          <button
            key={idx}
            onClick={() => scrollToSection(sec.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-white hover:bg-[#EAF7FF] text-[#103F5B] hover:text-[#155E87] border border-[#E5E7EB] hover:border-[#BDE5FF] rounded-xl text-xs font-semibold transition-[transform,background-color,border-color,color] duration-200 hover:scale-[1.03] active:scale-[0.96] cursor-pointer shadow-2xs group"
          >
            <span>{sec.title}</span>
            <ArrowRight className="w-3 h-3 text-[#155E87] transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        ))}
      </div>
    </nav>
  );
};
