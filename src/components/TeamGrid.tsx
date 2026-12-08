import React, { useState } from 'react';
import { TEAM_MEMBERS, TeamMember } from '../data/teamData';

/** Team – ruhige Porträts mit Name, Rolle und Ausbildung. Keine Hover-Effekte. */
export const TeamGrid: React.FC<{ members?: TeamMember[] }> = ({ members = TEAM_MEMBERS }) => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
      {members.map((m) => (
        <li key={m.id}>
          <div className="aspect-[4/5] overflow-hidden rounded-lg bg-surface-brand">
            {m.imageUrl && !failed[m.id] ? (
              <img
                src={m.imageUrl}
                alt=""
                loading="lazy"
                decoding="async"
                onError={() => setFailed((f) => ({ ...f, [m.id]: true }))}
                className="size-full object-cover object-top"
              />
            ) : (
              <div aria-hidden="true" className="flex size-full items-center justify-center text-h2 font-bold text-action">
                {m.name.slice(0, 1)}
              </div>
            )}
          </div>
          <p className="mt-4 font-semibold text-ink">{m.name}</p>
          {m.title && <p className="text-small text-action font-semibold">{m.title}</p>}
          {m.education && <p className="mt-1 text-small text-subtle">{m.education}</p>}
        </li>
      ))}
    </ul>
  );
};
