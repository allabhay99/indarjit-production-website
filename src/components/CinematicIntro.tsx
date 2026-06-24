import React, { useEffect, useState } from 'react';

interface CinematicIntroProps {
  onComplete: () => void;
  settings?: any;
}

export default function CinematicIntro({ onComplete, settings }: CinematicIntroProps) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (settings?.logo_intro_disabled) {
      onComplete();
      return;
    }

    // 2.8 seconds showtime, then fade
    const timer1 = setTimeout(() => {
      setFading(true);
    }, 2800);

    const timer2 = setTimeout(() => {
      onComplete();
    }, 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete, settings]);

  if (settings?.logo_intro_disabled) {
    return null;
  }

  return (
    <div 
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07020d] transition-opacity duration-1000 ease-in-out ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
      style={{
        backgroundImage: `radial-gradient(circle at center, #1b0a24 0%, #06010a 100%)`
      }}
    >
      {/* Royal Background Ornament Lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none overflow-hidden">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 0,10 L 100,10 M 0,90 L 100,90 M 10,0 L 10,100 M 90,0 L 90,100" stroke="#d4af37" strokeWidth="0.2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="#d4af37" strokeWidth="0.1" />
          <circle cx="50" cy="50" r="45" fill="none" stroke="#d4af37" strokeWidth="0.05" />
        </svg>
      </div>

      {/* Floating Golden Petals and Dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(24)].map((_, i) => {
          const size = Math.random() * 4 + 2;
          const left = Math.random() * 100;
          const delay = Math.random() * 3;
          const duration = Math.random() * 3 + 4;
          return (
            <div
              key={i}
              className="absolute rounded-full bg-gradient-to-tr from-[#d4af37] to-[#f3e5ab] opacity-40 animate-pulse"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                left: `${left}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${delay}s`,
                animationDuration: `${duration}s`,
                boxShadow: '0 0 10px rgba(212, 175, 55, 0.6)'
              }}
            />
          );
        })}
      </div>

      {/* Cinematic Content Container */}
      <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center animate-[fadeIn_1.2s_ease-out]">
        
        {/* The Medallion Logo Wrapper */}
        {settings?.logo_3d_video_url ? (
          <div className="relative mb-8 w-64 aspect-video flex items-center justify-center overflow-hidden rounded-xl border border-[#d4af37]/35 shadow-[0_0_40px_rgba(212,175,55,0.3)] bg-black animate-pulse">
            <video
              src={settings.logo_3d_video_url}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        ) : settings?.logo_animated_url ? (
          <div className="relative mb-8 w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center overflow-hidden rounded-full border border-[#d4af37]/35 shadow-[0_0_30px_rgba(212,175,55,0.25)] bg-black">
            <img
              src={settings.logo_animated_url}
              alt="Animated Brand Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : settings?.logo_url ? (
          <div className="relative mb-8 w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center overflow-hidden rounded-full border border-[#d4af37]/35 shadow-[0_0_30px_rgba(212,175,55,0.2)] bg-[#0d0717] p-3">
            <img
              src={settings.logo_url}
              alt="Brand Logo"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          <div className="relative mb-8 w-48 h-48 sm:w-56 sm:h-56 flex items-center justify-center">
            {/* Outer glowing halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#d4af37]/20 to-[#800020]/20 blur-2xl animate-pulse"></div>
            
            {/* Monogram Outer Ring */}
            <div className="absolute inset-2 rounded-full border border-[#d4af37]/40 shadow-[0_0_30px_rgba(212,175,55,0.15)] bg-gradient-to-b from-[#150d1d] to-[#07020d] p-1">
              <div className="w-full h-full rounded-full border-2 border-double border-[#d4af37]/60 flex items-center justify-center relative overflow-hidden bg-[#0d0717]">
                {/* Stone texture pattern backdrop */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:16px_16px]"></div>
                
                {/* Inner Circle Content */}
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                  {/* Laurels Mockup SVGs */}
                  <div className="w-16 h-16 sm:w-20 sm:h-20 relative flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full text-[#d4af37] opacity-80" viewBox="0 0 100 100">
                      {/* Left Laurel leaf branch */}
                      <path d="M 50,85 C 32,85 20,70 20,50 C 20,30 32,15 50,15" fill="none" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
                      {/* Right Laurel leaf branch */}
                      <path d="M 50,85 C 68,85 80,70 80,50 C 80,30 68,15 50,15" fill="none" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
                      
                      {/* Leaf embellishments along left branch */}
                      <circle cx="21" cy="65" r="3" fill="#d4af37" />
                      <circle cx="20" cy="50" r="3" fill="#d4af37" />
                      <circle cx="23" cy="35" r="3" fill="#d4af37" />
                      <circle cx="31" cy="22" r="3" fill="#d4af37" />
                      <circle cx="43" cy="16" r="3" fill="#d4af37" />

                      {/* Leaf embellishments along right branch */}
                      <circle cx="79" cy="65" r="3" fill="#d4af37" />
                      <circle cx="80" cy="50" r="3" fill="#d4af37" />
                      <circle cx="77" cy="35" r="3" fill="#d4af37" />
                      <circle cx="69" cy="22" r="3" fill="#d4af37" />
                      <circle cx="57" cy="16" r="3" fill="#d4af37" />
                    </svg>
                    
                    {/* Central combined letter IS monogram */}
                    <span className="font-serif text-4xl sm:text-5xl font-semibold bg-gradient-to-b from-[#f3e5ab] via-[#d4af37] to-[#aa7c11] bg-clip-text text-transparent select-none drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                      IS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Brand Text */}
        <h2 className="font-serif text-2xl sm:text-3xl font-light tracking-[0.25em] text-[#f8f2e2] uppercase mb-1">
          INDRAJITH
        </h2>
        <p className="text-xs tracking-[0.4em] text-[#d4af37] font-semibold uppercase mb-4">
          PRODUCTIONS
        </p>

        {/* Dynamic Divider with expanding line */}
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent animate-[shimmer_2s_infinite]"></div>
        
        <p className="text-[10px] tracking-[0.2em] text-[#9b8f1c] uppercase mt-3 italic">
          Event Management Company
        </p>
      </div>

      {/* Skipping option */}
      <button 
        onClick={onComplete}
        className="absolute bottom-12 px-6 py-2 rounded-full border border-[#d4af37]/20 hover:border-[#d4af37]/60 text-[#9b8fa8] hover:text-[#f8f2e2] text-[10px] tracking-[0.2em] uppercase transition-all duration-300 z-20 bg-black/40 backdrop-blur-sm"
      >
        Enter Heritage Experience
      </button>
    </div>
  );
}
