import React from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface FloralVineProps {
  containerRef: React.RefObject<HTMLElement | null>;
  side: 'left' | 'right';
}

export default function FloralVine({ containerRef, side }: FloralVineProps) {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Main vine line drawing progress
  const pathLength = useTransform(scrollYProgress, [0.1, 0.85], [0, 1]);
  const pathOpacity = useTransform(scrollYProgress, [0.05, 0.15], [0, 0.8]);

  // Leaf and Flower triggers (staggered along scroll progress)
  const leafScale1 = useTransform(scrollYProgress, [0.18, 0.3], [0, 1]);
  const leafScale2 = useTransform(scrollYProgress, [0.32, 0.44], [0, 1]);
  const leafScale3 = useTransform(scrollYProgress, [0.46, 0.58], [0, 1]);
  const leafScale4 = useTransform(scrollYProgress, [0.6, 0.72], [0, 1]);
  const leafScale5 = useTransform(scrollYProgress, [0.74, 0.86], [0, 1]);

  const flowerScale1 = useTransform(scrollYProgress, [0.25, 0.38], [0, 1]);
  const flowerScale2 = useTransform(scrollYProgress, [0.52, 0.65], [0, 1]);
  const flowerScale3 = useTransform(scrollYProgress, [0.78, 0.9], [0, 1]);

  const isLeft = side === 'left';

  // SVG parameters based on side (mirrored)
  const mainPathLeft = "M 100,0 C 40,120 110,240 50,380 C -10,480 95,620 45,760 C 15,830 75,910 50,1000";
  const mainPathRight = "M 20,0 C 80,120 10,240 70,380 C 130,480 25,620 75,760 C 105,830 45,910 70,1000";

  const path = isLeft ? mainPathLeft : mainPathRight;

  return (
    <div 
      className={`absolute top-0 bottom-0 w-16 sm:w-24 md:w-32 lg:w-40 xl:w-48 z-10 pointer-events-none select-none overflow-hidden ${
        isLeft ? 'left-0 origin-left' : 'right-0 origin-right'
      }`}
    >
      <svg
        viewBox="0 0 120 1000"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#f5e6a5" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#aa7c11" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d4af37" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#aa7c11" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="lotusGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8a1c14" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#d4af37" stopOpacity="0.25" />
          </linearGradient>
        </defs>

        {/* Main Growing Vine Path */}
        <motion.path
          d={path}
          fill="none"
          stroke="url(#goldGradient)"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            pathLength,
            opacity: pathOpacity
          }}
        />

        {/* Dynamic Branching Leaves - Staggered along the path height */}
        
        {/* Leaf Set 1 (Y ≈ 150) */}
        <motion.g 
          transform={isLeft ? "translate(75, 150) rotate(-15)" : "translate(45, 150) rotate(15)"}
          style={{ scale: leafScale1, opacity: leafScale1 }}
        >
          <path d="M 0,0 C -15,-15 -25,0 -30,5 C -20,10 -10,10 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M 0,0 C 15,-15 25,0 30,5 C 20,10 10,10 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <line x1="0" y1="0" x2="0" y2="12" stroke="url(#goldGradient)" strokeWidth="0.75" />
        </motion.g>

        {/* Flower 1 - Traditional Lotus Bud (Y ≈ 280) */}
        <motion.g
          transform={isLeft ? "translate(80, 280) scale(0.7)" : "translate(40, 280) scale(0.7)"}
          style={{ scale: flowerScale1, opacity: flowerScale1 }}
        >
          {/* Lotus Pedestal & Leaves */}
          <path d="M -20,10 C -10,18 10,18 20,10 C 12,5 -12,5 -20,10 Z" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          {/* Left Petal */}
          <path d="M 0,10 C -25,-10 -25,-35 -5,-45 C -5,-25 5,-10 0,10 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          {/* Right Petal */}
          <path d="M 0,10 C 25,-10 25,-35 5,-45 C 5,-25 -5,-10 0,10 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          {/* Center Petal */}
          <path d="M 0,10 C -12,-15 -12,-45 0,-55 C 12,-45 12,-15 0,10 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          {/* Small core golden accent */}
          <circle cx="0" cy="-15" r="2.5" fill="#f5e6a5" opacity="0.8" />
        </motion.g>

        {/* Leaf Set 2 (Y ≈ 380) */}
        <motion.g 
          transform={isLeft ? "translate(50, 380) rotate(10)" : "translate(70, 380) rotate(-10)"}
          style={{ scale: leafScale2, opacity: leafScale2 }}
        >
          <path d="M 0,0 C -10,-12 -20,-8 -25,2 C -15,5 -8,3 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M 0,0 C 15,-15 25,-10 28,0 C 18,3 8,2 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
        </motion.g>

        {/* Leaf Set 3 (Y ≈ 500) */}
        <motion.g 
          transform={isLeft ? "translate(20, 500) rotate(-30)" : "translate(100, 500) rotate(30)"}
          style={{ scale: leafScale3, opacity: leafScale3 }}
        >
          <path d="M 0,0 C -20,-5 -22,10 -25,18 C -15,15 -5,5 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M 0,0 C 20,-5 22,10 25,18 C 15,15 5,5 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
        </motion.g>

        {/* Flower 2 - Majestic Heritage Blossom (Y ≈ 600) */}
        <motion.g
          transform={isLeft ? "translate(60, 600) scale(0.85)" : "translate(60, 600) scale(0.85)"}
          style={{ scale: flowerScale2, opacity: flowerScale2 }}
        >
          {/* Back sepals */}
          <path d="M -15,5 C -25,-10 -5,-25 0,-30 C 5,-25 25,-10 15,5 Z" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.5" />
          {/* Overlapping gold petals */}
          <path d="M 0,5 C -15,-5 -20,-20 -15,-35 C -5,-25 5,-15 0,5 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" strokeOpacity="0.9" />
          <path d="M 0,5 C 15,-5 20,-20 15,-35 C 5,-25 -5,-15 0,5 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" strokeOpacity="0.9" />
          <path d="M 0,5 C -8,-10 -8,-35 0,-45 C 8,-35 8,-10 0,5 Z" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.8" />
          <circle cx="0" cy="-12" r="3.5" fill="url(#goldGradient)" />
        </motion.g>

        {/* Leaf Set 4 (Y ≈ 720) */}
        <motion.g 
          transform={isLeft ? "translate(45, 720) rotate(20)" : "translate(75, 720) rotate(-20)"}
          style={{ scale: leafScale4, opacity: leafScale4 }}
        >
          <path d="M 0,0 C -15,-15 -25,0 -28,8 C -18,10 -8,5 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M 0,0 C 15,-15 25,0 28,8 C 18,10 8,5 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
        </motion.g>

        {/* Leaf Set 5 (Y ≈ 860) */}
        <motion.g 
          transform={isLeft ? "translate(50, 860) rotate(-10)" : "translate(70, 860) rotate(10)"}
          style={{ scale: leafScale5, opacity: leafScale5 }}
        >
          <path d="M 0,0 C -15,-10 -25,-5 -28,5 C -18,7 -8,4 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M 0,0 C 15,-10 25,-5 28,5 C 18,7 8,4 0,0" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
        </motion.g>

        {/* Flower 3 - Bottom Terminal Bloom (Y ≈ 940) */}
        <motion.g
          transform={isLeft ? "translate(48, 940) scale(0.75)" : "translate(72, 940) scale(0.75)"}
          style={{ scale: flowerScale3, opacity: flowerScale3 }}
        >
          <circle cx="0" cy="0" r="12" fill="url(#leafGradient)" stroke="url(#goldGradient)" strokeWidth="0.5" strokeDasharray="3,1" />
          <path d="M 0,12 C -18,0 -18,-15 0,-25 C 18,-15 18,0 0,12" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.75" />
          <path d="M -12,0 C -25,-10 -15,-25 0,-15 C -5,-5 -5,5 -12,0" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.5" />
          <path d="M 12,0 C 25,-10 15,-25 0,-15 C 5,-5 5,5 12,0" fill="url(#lotusGradient)" stroke="url(#goldGradient)" strokeWidth="0.5" />
          <circle cx="0" cy="-6" r="3" fill="#f5e6a5" />
        </motion.g>
      </svg>
    </div>
  );
}
