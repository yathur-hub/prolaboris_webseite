import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

interface PullQuoteProps {
  quote: string;
  author?: string;
  role?: string;
}

export const PullQuote: React.FC<PullQuoteProps> = ({ quote, author, role }) => {
  return (
    <motion.figure
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="my-10 p-6 sm:p-8 rounded-2xl bg-[#FAFCFE] border-l-4 border-[#EE786C] border-y border-r border-[#E5E7EB] shadow-2xs space-y-4 hover:shadow-xs transition-shadow duration-200"
    >
      <Quote className="w-8 h-8 text-[#155E87]/40" />
      <blockquote className="text-xl sm:text-2xl font-bold text-[#103F5B] leading-relaxed tracking-tight italic">
        "{quote}"
      </blockquote>
      {(author || role) && (
        <figcaption className="pt-2 text-xs font-semibold text-[#6B7280] flex items-center gap-2">
          {author && <span className="text-[#103F5B] font-bold">{author}</span>}
          {author && role && <span>—</span>}
          {role && <span>{role}</span>}
        </figcaption>
      )}
    </motion.figure>
  );
};
