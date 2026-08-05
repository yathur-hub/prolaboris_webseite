import React from 'react';
import { StatCard } from './StatCard';
import { PullQuote } from './PullQuote';
import { IconGrid, GridItem } from './IconGrid';
import { ShieldCheck, HelpCircle, ArrowRight, CheckCircle2, ListChecks, Check, Sparkles } from 'lucide-react';
import { TeamGrid } from './TeamGrid';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';

interface SectionContentRendererProps {
  title: string;
  content: string[];
  sectionType?: string;
  sectionId?: string;
  image?: {
    url: string;
    alt: string;
  };
}

interface ParsedListItem {
  raw: string;
  cleanText: string;
  title?: string;
  description?: string;
  stepNumber?: string;
}

interface ContentChunk {
  type: 'paragraph' | 'pullquote' | 'stat' | 'bullet_group' | 'step_group';
  text?: string;
  listItems?: ParsedListItem[];
}

export const SectionContentRenderer: React.FC<SectionContentRendererProps> = ({
  title,
  content,
  sectionType = 'default',
  sectionId,
  image,
}) => {
  // Pre-process content: flatten multiline paragraphs that contain bullet characters
  const rawLines: string[] = [];
  for (const item of content) {
    if (item.includes('\n') && (item.includes('•') || item.includes('-') || item.includes('*'))) {
      const split = item.split('\n').map((l) => l.trim()).filter(Boolean);
      rawLines.push(...split);
    } else {
      rawLines.push(item.trim());
    }
  }

  // Parse items and categorize into logical chunks
  const chunks: ContentChunk[] = [];
  let currentBulletGroup: ParsedListItem[] = [];

  const flushBulletGroup = () => {
    if (currentBulletGroup.length > 0) {
      chunks.push({
        type: 'bullet_group',
        listItems: [...currentBulletGroup],
      });
      currentBulletGroup = [];
    }
  };

  const isBulletLine = (line: string) => {
    return /^\s*[•\-\*—–✔✓]\s*/.test(line);
  };

  const isStepLine = (line: string) => {
    return /^\s*\d+[\.\)]\s*/.test(line);
  };

  const parseListItem = (line: string): ParsedListItem => {
    // Strip bullet symbol or step number
    const cleanText = line
      .replace(/^\s*[•\-\*—–✔✓]\s*/, '')
      .replace(/^\s*\d+[\.\)]\s*/, '')
      .trim();

    // Check if line has a Title: Description structure (e.g. "Mobbing: systematisches Anfeinden...")
    const match = cleanText.match(/^([^:–—]{2,60})[:–—]\s*(.*)$/);
    if (match) {
      return {
        raw: line,
        cleanText,
        title: match[1].trim(),
        description: match[2].trim(),
      };
    }

    return {
      raw: line,
      cleanText,
      description: cleanText,
    };
  };

  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];

    if (!line) continue;

    if (isBulletLine(line)) {
      currentBulletGroup.push(parseListItem(line));
    } else {
      // Flush any pending bullet group
      flushBulletGroup();

      // Check if line is a pull quote
      if (
        line.length < 120 &&
        (line.startsWith('«') || line.includes('müssen nicht') || line.includes('Kostenlos'))
      ) {
        chunks.push({
          type: 'pullquote',
          text: line,
        });
        continue;
      }

      // Check if line contains statistics
      const statMatch = line.match(/(\d{2,3}[\s']?\d{3}|\d{1,2}\s*%)/);
      const sourceMatch = line.match(/Quellen?:?\s*([^)]+)/i) || line.match(/\((Quellen?[^)]+)\)/i);

      if (statMatch && sourceMatch && i === 0 && rawLines.length > 1) {
        chunks.push({
          type: 'stat',
          text: line,
        });
        continue;
      }

      // Regular paragraph
      chunks.push({
        type: 'paragraph',
        text: line,
      });
    }
  }

  // Flush any remaining bullet group at the end
  flushBulletGroup();

  return (
    <section id={sectionId} className="space-y-6 my-10 scroll-mt-20">
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#103F5B] tracking-tight no-uppercase">
        {title}
      </h2>

      <div className={image ? "grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" : "space-y-5"}>
        <div className={image ? "lg:col-span-7 space-y-5" : "space-y-5"}>
          {chunks.map((chunk, chunkIdx) => {
            if (chunk.type === 'pullquote' && chunk.text) {
              return (
                <PullQuote
                  key={chunkIdx}
                  quote={chunk.text.replace(/^[«"]|[»"]$/g, '')}
                  author="Anlaufstelle Pro Laboris"
                />
              );
            }

            if (chunk.type === 'stat' && chunk.text) {
              const statMatch = chunk.text.match(/(\d{2,3}[\s']?\d{3}|\d{1,2}\s*%)/);
              const sourceMatch =
                chunk.text.match(/Quellen?:?\s*([^)]+)/i) || chunk.text.match(/\((Quellen?[^)]+)\)/i);
              return (
                <div key={chunkIdx} className="my-6">
                  <StatCard
                    number={statMatch ? statMatch[1] : ''}
                    label={chunk.text.replace(/\([^)]+\)/, '').trim()}
                    source={sourceMatch ? sourceMatch[1] || sourceMatch[0] : ''}
                  />
                </div>
              );
            }

            if (chunk.type === 'bullet_group' && chunk.listItems && chunk.listItems.length > 0) {
              const isTeamSection =
                title.toLowerCase().includes('team') ||
                chunk.listItems.some(
                  (item) =>
                    item.cleanText.includes('Case Manager') ||
                    item.cleanText.includes('CEO') ||
                    item.cleanText.includes('Fundraising Manager')
                );

              if (isTeamSection) {
                const parsedMembers: TeamMember[] = chunk.listItems.map((item, idx) => {
                  const clean = item.cleanText;
                  const commaIdx = clean.indexOf(',');
                  let name = clean;
                  let titleStr = '';
                  let eduStr = '';

                  if (commaIdx !== -1) {
                    name = clean.slice(0, commaIdx).trim();
                    const rest = clean.slice(commaIdx + 1).trim();
                    const dotIdx = rest.indexOf('.');
                    if (dotIdx !== -1) {
                      titleStr = rest.slice(0, dotIdx).trim();
                      eduStr = rest.slice(dotIdx + 1).replace(/\.$/, '').trim();
                    } else {
                      titleStr = rest;
                    }
                  }

                  const firstName = name.split(' ')[0].toLowerCase();
                  const match = TEAM_MEMBERS.find(
                    (m) =>
                      m.name.toLowerCase().includes(firstName) ||
                      firstName.includes(m.name.toLowerCase().split(' ')[0])
                  );

                  return {
                    id: match?.id || `member-${idx}`,
                    name: name || match?.name || 'Teammitglied',
                    title: titleStr || match?.title || '',
                    education: eduStr || match?.education || '',
                    imageUrl: match?.imageUrl || '',
                  };
                });

                return (
                  <TeamGrid
                    key={chunkIdx}
                    members={parsedMembers.length > 0 ? parsedMembers : TEAM_MEMBERS}
                  />
                );
              }

              const hasTitles = chunk.listItems.some((item) => item.title && item.title.length > 0);

              if (hasTitles) {
                // Render as modern Card Grid
                return (
                  <div key={chunkIdx} className="grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                    {chunk.listItems.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="group p-5 bg-gradient-to-br from-[#FAFCFE] via-white to-white border border-[#E5E7EB] hover:border-[#155E87]/40 rounded-2xl shadow-2xs hover:shadow-sm transition-all duration-200 flex items-start gap-3.5 cursor-default"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#EAF7FF] text-[#155E87] border border-[#BDE5FF] flex items-center justify-center shrink-0 group-hover:bg-[#155E87] group-hover:text-white transition-colors mt-0.5 shadow-2xs">
                          <CheckCircle2 className="w-4.5 h-4.5 text-[#155E87] group-hover:text-white transition-colors" />
                        </div>
                        <div className="space-y-1">
                          {item.title && (
                            <h4 className="font-bold text-[#103F5B] text-base leading-snug group-hover:text-[#155E87] transition-colors">
                              {item.title}
                            </h4>
                          )}
                          <p className="text-sm text-[#4B5563] leading-relaxed font-normal">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              }

              // Render as modern Bullet List Box
              return (
                <div
                  key={chunkIdx}
                  className="bg-[#FAFCFE] border border-[#E5E7EB] rounded-2xl p-5 sm:p-6 my-6 space-y-3.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[#155E87] uppercase tracking-wider mb-2">
                    <ListChecks className="w-4 h-4 text-[#EE786C]" />
                    <span>Wichtige Punkte &amp; Anzeichen</span>
                  </div>
                  <div className="space-y-2.5">
                    {chunk.listItems.map((item, itemIdx) => (
                      <div
                        key={itemIdx}
                        className="flex items-start gap-3.5 p-3.5 bg-white border border-[#E5E7EB]/80 rounded-xl hover:border-[#BDE5FF] hover:bg-[#FAFCFE] transition-all shadow-2xs"
                      >
                        <div className="w-6 h-6 rounded-full bg-[#EAF7FF] text-[#155E87] border border-[#BDE5FF] flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs shadow-2xs">
                          <Check className="w-3.5 h-3.5 text-[#155E87]" />
                        </div>
                        <span className="text-sm sm:text-base text-[#374151] leading-relaxed font-normal">
                          {item.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <p key={chunkIdx} className="text-base sm:text-lg text-[#374151] leading-relaxed font-normal">
                {chunk.text}
              </p>
            );
          })}
        </div>
        {image && (
          <div className="lg:col-span-5 flex justify-center items-center pt-2 lg:pt-0">
            <img
              src={image.url}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="w-full max-w-sm h-auto object-contain rounded-xl"
            />
          </div>
        )}
      </div>
    </section>
  );
};

