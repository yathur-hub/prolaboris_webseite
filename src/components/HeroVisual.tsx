import React from 'react';

export const HeroVisual: React.FC = () => {
  const imageUrl = "https://raw.githubusercontent.com/yathur-hub/prolaboris_assets/main/Pro%20Laboris%20Hero%20Bild.png";

  return (
    <div className="relative w-full max-w-lg mx-auto flex items-center justify-center p-2">
      {/* Background Soft Glow & Blur Accents */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#EAF7FF] via-[#F6F8FA] to-[#FFF7DE] rounded-3xl -rotate-2 transform scale-95 opacity-80 blur-xs -z-10" />
      <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#EE786C]/10 rounded-full blur-2xl -z-10" />
      <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-[#155E87]/10 rounded-full blur-2xl -z-10" />

      {/* Hero Image Container */}
      <div className="relative w-full rounded-2xl overflow-hidden bg-white border border-[#E5E7EB] shadow-xl hover:shadow-2xl transition-[transform,box-shadow] duration-300">
        <img
          src={imageUrl}
          alt="Pro Laboris Hero - Beratung und Unterstützung bei Arbeitsplatzkrisen"
          loading="eager"
          decoding="async"
          className="w-full h-auto object-cover rounded-2xl transform hover:scale-[1.01] transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
};

