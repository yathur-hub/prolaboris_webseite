import React, { useState } from 'react';
import { motion } from 'motion/react';
import { GraduationCap, User } from 'lucide-react';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';

interface TeamGridProps {
  members?: TeamMember[];
}

export const TeamGrid: React.FC<TeamGridProps> = ({ members = TEAM_MEMBERS }) => {
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="my-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {members.map((member, idx) => {
          const hasError = imageErrors[member.id];
          const isYathur = member.id === 'yathur' || member.name.toLowerCase().includes('yathur');

          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.35, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="group bg-white border border-[#E5E7EB] hover:border-[#155E87]/40 rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-[transform,border-color,box-shadow] duration-300 flex flex-col h-full"
            >
              {/* Portrait Image Container */}
              <div className="relative w-full aspect-[4/5] bg-gradient-to-b from-[#EAF7FF]/60 to-[#FAFCFE] overflow-hidden border-b border-[#E5E7EB]/80">
                {!hasError ? (
                  <img
                    src={member.imageUrl}
                    alt={`Portrait ${member.name}`}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(member.id)}
                    className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
                      isYathur
                        ? 'scale-[1.45] object-[center_20%] group-hover:scale-[1.52]'
                        : 'object-center group-hover:scale-[1.04]'
                    }`}
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EAF7FF] to-[#BDE5FF]/30 text-[#103F5B] p-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-[#155E87] text-white flex items-center justify-center font-bold text-xl shadow-inner mb-3">
                      {member.name.slice(0, 2).toUpperCase()}
                    </div>
                    <User className="w-8 h-8 text-[#155E87]/60" />
                  </div>
                )}
                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-3">
                <div className="space-y-1">
                  {/* Name */}
                  <h3 className="text-xl font-extrabold text-[#103F5B] group-hover:text-[#155E87] transition-colors leading-snug">
                    {member.name}
                  </h3>

                  {/* Title */}
                  <p className="text-sm font-bold text-[#EE786C] tracking-wide no-uppercase">
                    {member.title}
                  </p>
                </div>

                {/* Bildungsstand / Education */}
                <div className="pt-3 border-t border-[#E5E7EB] flex items-start gap-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                  <GraduationCap className="w-4 h-4 text-[#155E87] shrink-0 mt-0.5" />
                  <div>
                    <span className="sr-only">Bildungsstand: </span>
                    <span>{member.education}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
