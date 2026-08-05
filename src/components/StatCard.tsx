import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, FileText } from 'lucide-react';

interface StatCardProps {
  number: string;
  unit?: string;
  label: string;
  source?: string;
  accentColor?: 'coral' | 'blue' | 'dark';
}

export const StatCard: React.FC<StatCardProps> = ({
  number,
  unit,
  label,
  source,
  accentColor = 'blue',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      whileHover={{ y: -2, scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="my-8 p-6 sm:p-8 rounded-2xl bg-[#FAFCFE] border border-[#E5E7EB] shadow-2xs space-y-3 relative overflow-hidden transition-[transform,border-color,box-shadow] duration-200 hover:shadow-md hover:border-[#155E87]/30"
    >
      {/* Decorative Accent Glow */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-[#155E87]/5 rounded-bl-full pointer-events-none" />

      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#155E87]">
        <TrendingUp className="w-4 h-4 text-[#EE786C]" />
        <span>Statistischer Befund</span>
      </div>

      <div className="flex flex-wrap items-baseline gap-2">
        <span className="text-4xl sm:text-5xl font-black text-[#103F5B] tracking-tight">
          {number}
        </span>
        {unit && (
          <span className="text-lg sm:text-xl font-bold text-[#EE786C]">
            {unit}
          </span>
        )}
      </div>

      <p className="text-base sm:text-lg font-medium text-[#374151] leading-snug">
        {label}
      </p>

      {source && (
        <div className="pt-2 border-t border-[#F3F4F6] text-xs text-[#6B7280] flex items-center gap-1.5 italic">
          <FileText className="w-3.5 h-3.5 text-[#155E87] shrink-0" />
          <span>Quelle: {source}</span>
        </div>
      )}
    </motion.div>
  );
};
