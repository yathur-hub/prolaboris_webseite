import React, { useState } from 'react';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';

/** Team – ruhige Porträts mit Name, Rolle und Ausbildung. Keine Hover-Effekte. */
export const TeamGrid: React.FC<{ members?: TeamMember[] }> = ({ members = TEAM_MEMBERS }) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3">
      {members.map((m) => (
        <li key={m.id}>
          <div className="aspect-[4/5] overflow-hidden bg-sky-blue">
            {m.imageUrl && !failed[m.id] ? (
              <img
                src={m.imageUrl}
                alt=""
                loading="lazy"
                decoding="async"
                onError={() => setFailed((f) => ({ ...f, [m.id]: true }))}
                className="size-full object-cover object-top grayscale mix-blend-multiply"
              />
            ) : (
              <div aria-hidden="true" className="flex size-full items-center justify-center text-h2 font-bold text-action">
                {m.name.slice(0, 1)}
              </div>
            )}
          </div>
          <p className="mt-4 font-display text-[1.5rem] leading-tight text-ink">{m.name}</p>
          {m.title && <p className="mt-1 text-label font-bold text-primary-blue">{m.title}</p>}
          {m.education && <p className="mt-1 text-small text-subtle">{m.education}</p>}
        </li>
      ))}
    </ul>
  );
};
