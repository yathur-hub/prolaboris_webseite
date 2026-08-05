import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Lock, Users } from 'lucide-react';

export const TrustBar: React.FC = () => {
  const promises = [
    {
      icon: ShieldCheck,
      title: '100 % Kostenlos',
      desc: 'Keine Gebühren & keine Vereinsmitgliedschaft für Betroffene',
    },
    {
      icon: Lock,
      title: 'Vollkommen Unabhängig',
      desc: 'Geschützter Raum ausserhalb von Unternehmensstrukturen',
    },
    {
      icon: Users,
      title: 'Interdisziplinäres Netzwerk',
      desc: 'Ganzheitliche Sicht: Recht, Psychologie & Berufsberatung',
    },
  ];

  return (
    <div className="w-full bg-[#FAFCFE] border-y border-[#E5E7EB] py-6 my-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 items-center">
          {promises.map((p, idx) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-20px' }}
                transition={{ duration: 0.3, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -2, scale: 1.01 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white border border-[#E5E7EB] shadow-2xs hover:shadow-xs hover:border-[#155E87]/30 transition-[transform,border-color,box-shadow] duration-200 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EAF7FF] text-[#155E87] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105">
                  <Icon className="w-5 h-5 text-[#155E87]" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#103F5B] group-hover:text-[#155E87] transition-colors no-uppercase">
                    {p.title}
                  </h4>
                  <p className="text-xs text-[#6B7280]">
                    {p.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
