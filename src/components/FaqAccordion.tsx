import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { FAQItem } from '../types';

interface FaqAccordionProps {
  faqs: FAQItem[];
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({ faqs }) => {
  const [openIndices, setOpenIndices] = useState<number[]>([0]); // First item open by default

  if (!faqs || faqs.length === 0) return null;

  const toggleIndex = (index: number) => {
    if (openIndices.includes(index)) {
      setOpenIndices(openIndices.filter((i) => i !== index));
    } else {
      setOpenIndices([...openIndices, index]);
    }
  };

  return (
    <div className="bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl p-6 sm:p-10 my-12 shadow-2xs">
      <div className="flex items-center gap-3.5 mb-8">
        <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] text-[#155E87] flex items-center justify-center font-bold">
          <HelpCircle className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#103F5B] no-uppercase tracking-tight">
            Häufige Fragen
          </h2>
          <p className="text-xs sm:text-sm text-[#6B7280] mt-0.5">
            Antworten auf die wichtigsten verständlichen Fachfragen zu diesem Thema
          </p>
        </div>
      </div>

      <div className="space-y-3.5">
        {faqs.map((faq, index) => {
          const isOpen = openIndices.includes(index);

          return (
            <div
              key={index}
              className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden transition-all duration-200 shadow-2xs hover:border-[#155E87]/30"
            >
              <button
                onClick={() => toggleIndex(index)}
                className="w-full flex items-center justify-between p-5 text-left text-base font-bold text-[#103F5B] hover:text-[#155E87] hover:bg-[#FAFCFE] transition-colors cursor-pointer group active:scale-[0.998]"
                aria-expanded={isOpen}
              >
                <span className="pr-4 leading-snug">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-[#155E87] shrink-0 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-180 text-[#EE786C]' : 'group-hover:translate-y-0.5'
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-6 pt-1 text-sm sm:text-base text-[#374151] leading-relaxed border-t border-[#F3F4F6]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
