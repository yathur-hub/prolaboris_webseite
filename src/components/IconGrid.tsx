import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

export interface GridItem {
  icon?: LucideIcon;
  stepNumber?: string;
  title: string;
  description: string;
  badge?: string;
}

interface IconGridProps {
  items: GridItem[];
  columns?: 2 | 3;
}

export const IconGrid: React.FC<IconGridProps> = ({ items, columns = 3 }) => {
  const gridClass = columns === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3';

  return (
    <div className={`grid ${gridClass} gap-6 my-10`}>
      {items.map((item, idx) => {
        const IconComponent = item.icon;

        return (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-20px' }}
            transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -3, scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="p-6 rounded-2xl bg-white border border-[#E5E7EB] shadow-2xs hover:border-[#155E87]/40 hover:shadow-md transition-[transform,border-color,box-shadow] duration-200 flex flex-col justify-between group cursor-default"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                {IconComponent ? (
                  <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] text-[#155E87] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                    <IconComponent className="w-5 h-5 text-[#155E87]" />
                  </div>
                ) : item.stepNumber ? (
                  <div className="w-10 h-10 rounded-xl bg-[#103F5B] text-white flex items-center justify-center font-extrabold text-sm shrink-0 transition-transform duration-200 group-hover:scale-105">
                    {item.stepNumber}
                  </div>
                ) : null}

                {item.badge && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 bg-[#FAFCFE] border border-[#E5E7EB] text-[#155E87] rounded-full transition-colors group-hover:bg-[#EAF7FF]">
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className="text-lg font-bold text-[#103F5B] group-hover:text-[#155E87] transition-colors no-uppercase leading-snug">
                {item.title}
              </h3>

              <p className="text-sm text-[#374151] leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
