import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Camera, Award } from 'lucide-react';

interface ImagePreloaderProps {
  images: string[];
  onComplete: () => void;
  settings?: any;
}

export default function ImagePreloader({ images, onComplete, settings }: ImagePreloaderProps) {
  const [loadedCount, setLoadedCount] = useState(0);
  const [loadingComplete, setLoadingComplete] = useState(false);
  const [loadingText, setLoadingText] = useState('Orchestrating visual canvas...');

  // Ensure unique, non-empty image URLs
  const uniqueImages = React.useMemo(() => {
    return Array.from(new Set(images.filter(Boolean)));
  }, [images]);

  const totalImages = uniqueImages.length;

  useEffect(() => {
    if (totalImages === 0) {
      setLoadingComplete(true);
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }

    let active = true;
    let loaded = 0;

    // Safety timeout to prevent getting stuck if an image fails to load or takes too long
    const safetyTimeout = setTimeout(() => {
      if (active && !loadingComplete) {
        console.warn('Image preloader safety timeout reached');
        setLoadingComplete(true);
        onComplete();
      }
    }, 8000); // 8 seconds maximum load wait

    const handleImageLoad = () => {
      if (!active) return;
      loaded += 1;
      setLoadedCount(loaded);

      // Dynamic text based on percentage
      const percent = Math.round((loaded / totalImages) * 100);
      if (percent < 25) {
        setLoadingText('Orchestrating premium visual canvas...');
      } else if (percent < 50) {
        setLoadingText('Curating royal floral patterns & lighting drapes...');
      } else if (percent < 75) {
        setLoadingText('Refining bespoke cinematic showcase assets...');
      } else if (percent < 95) {
        setLoadingText('Polishing timeless Mysuru heritage details...');
      } else {
        setLoadingText('Experience fully orchestrated. Welcome.');
      }

      if (loaded >= totalImages) {
        clearTimeout(safetyTimeout);
        setTimeout(() => {
          if (active) {
            setLoadingComplete(true);
            setTimeout(() => {
              if (active) onComplete();
            }, 800); // Allow fade out animation to finish
          }
        }, 600);
      }
    };

    uniqueImages.forEach((src) => {
      const img = new Image();
      img.src = src;
      img.onload = handleImageLoad;
      img.onerror = handleImageLoad; // Count error as loaded to avoid getting stuck
    });

    return () => {
      active = false;
      clearTimeout(safetyTimeout);
    };
  }, [uniqueImages, totalImages, onComplete]);

  const percentage = totalImages > 0 ? Math.round((loadedCount / totalImages) * 100) : 100;

  return (
    <AnimatePresence>
      {!loadingComplete && (
        <motion.div
          id="image-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#07020d] text-[#f8f2e2]"
          style={{
            backgroundImage: `radial-gradient(circle at center, #170724 0%, #06010a 100%)`
          }}
        >
          {/* Royal Background Ornament Lines */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 0,10 L 100,10 M 0,90 L 100,90 M 10,0 L 10,100 M 90,0 L 90,100" stroke="#d4af37" strokeWidth="0.2" />
              <circle cx="50" cy="50" r="38" fill="none" stroke="#d4af37" strokeWidth="0.1" />
              <circle cx="50" cy="50" r="43" fill="none" stroke="#d4af37" strokeWidth="0.05" />
            </svg>
          </div>

          {/* Glowing Ambient Core */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-r from-[#d4af37]/5 to-[#8a1c14]/5 blur-3xl animate-pulse pointer-events-none"></div>

          {/* Content Container */}
          <div className="relative z-10 flex flex-col items-center max-w-md px-6 text-center">
            
            {/* Animated Laurel Monogram */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="relative mb-8 w-32 h-32 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-full border border-[#d4af37]/30 shadow-[0_0_25px_rgba(212,175,55,0.1)] bg-gradient-to-b from-[#150d1d] to-[#07020d] p-0.5">
                <div className="w-full h-full rounded-full border border-dashed border-[#d4af37]/40 flex items-center justify-center relative overflow-hidden bg-[#0d0717]">
                  {/* Rotating inner element */}
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    className="absolute inset-0 opacity-15"
                  >
                    <svg className="w-full h-full text-[#d4af37]" viewBox="0 0 100 100">
                      <path d="M 50,15 C 30,15 15,30 15,50 C 15,70 30,85 50,85" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="3,3" />
                      <path d="M 50,15 C 70,15 85,30 85,50 C 85,70 70,85 50,85" fill="none" stroke="#d4af37" strokeWidth="1" strokeDasharray="3,3" />
                    </svg>
                  </motion.div>

                  <div className="relative z-10 flex flex-col items-center text-center">
                    <Award className="w-7 h-7 text-[#d4af37] animate-pulse" />
                    <span className="font-serif text-[11px] font-semibold tracking-[0.25em] text-[#d4af37]/90 uppercase mt-1">
                      IP
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Brand Title */}
            <h2 className="font-serif text-xl sm:text-2xl font-light tracking-[0.25em] text-[#f8f2e2] uppercase mb-1">
              INDRAJITH
            </h2>
            <p className="text-[10px] tracking-[0.35em] text-[#d4af37] font-semibold uppercase mb-6">
              PRODUCTIONS
            </p>

            {/* Dynamic Status Text */}
            <div className="h-6 mb-2">
              <p className="text-[10px] sm:text-xs tracking-wider text-stone-400 font-light italic transition-all duration-300">
                {loadingText}
              </p>
            </div>

            {/* Custom Premium Progress Bar */}
            <div className="w-64 h-[2px] bg-stone-900 border border-stone-800/50 rounded-full relative overflow-hidden mb-3">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#d4af37] to-[#e8c96a] shadow-[0_0_8px_rgba(212,175,55,0.5)]"
                initial={{ width: '0%' }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              />
            </div>

            {/* Numerical Percentage */}
            <div className="flex items-center gap-1.5 justify-center">
              <span className="font-mono text-sm tracking-[0.2em] text-[#d4af37] font-medium">
                {percentage}%
              </span>
              <span className="text-[9px] text-stone-500 uppercase tracking-widest">
                ({loadedCount}/{totalImages} assets)
              </span>
            </div>

          </div>

          {/* Lower Decorative Brand Mark */}
          <div className="absolute bottom-12 flex flex-col items-center pointer-events-none opacity-40">
            <span className="text-[8px] tracking-[0.3em] text-stone-500 uppercase">Pure Passion. Timeless Legacy.</span>
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent mt-2"></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
