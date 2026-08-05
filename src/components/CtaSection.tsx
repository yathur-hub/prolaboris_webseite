import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Heart } from 'lucide-react';

interface CtaSectionProps {
  text: string;
  primaryButtonText: string;
  primaryButtonUrl?: string;
  secondaryButtonText?: string;
  secondaryButtonUrl?: string;
  onNavigate: (slug: string) => void;
}

export const CtaSection: React.FC<CtaSectionProps> = ({
  text,
  primaryButtonText,
  primaryButtonUrl = '/kontakt/',
  secondaryButtonText,
  secondaryButtonUrl,
  onNavigate,
}) => {
  const isDonationCta = primaryButtonUrl.includes('/spenden') || primaryButtonUrl.includes('/unterstuetzen');

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="my-14 p-8 sm:p-12 rounded-2xl bg-[#103F5B] text-white shadow-md border border-[#155E87]/30 relative overflow-hidden"
    >
      <div className="max-w-3xl space-y-6">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#BDE5FF]">
          {isDonationCta ? (
            <>
              <Heart className="w-4 h-4 text-[#EE786C] fill-current" />
              <span>Geförderte Hilfe ermöglichen</span>
            </>
          ) : (
            <>
              <MessageSquare className="w-4 h-4 text-[#BDE5FF]" />
              <span>Nächste Schritte &amp; Unterstützung</span>
            </>
          )}
        </div>

        <p className="text-lg sm:text-xl font-medium text-white leading-relaxed">
          {text}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          {/* Primary Coral CTA Button */}
          <button
            onClick={() => onNavigate(primaryButtonUrl)}
            className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#EE786C] hover:bg-[#D95E55] rounded-xl shadow-md hover:shadow-lg transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase group"
          >
            <span>{primaryButtonText}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>

          {/* Optional Secondary CTA Button */}
          {secondaryButtonText && secondaryButtonUrl && (
            <button
              onClick={() => onNavigate(secondaryButtonUrl)}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer no-uppercase"
            >
              <span>{secondaryButtonText}</span>
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};
