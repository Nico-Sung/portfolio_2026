'use client';

import { motion } from 'framer-motion';
import { Theme } from '@/types';

interface MarqueeProps {
  text: string;
  theme: Theme;
}

export const Marquee = ({ text, theme }: MarqueeProps) => {
  const marqueeContent = Array(6).fill(text).map((item, i) => (
    <span key={i} className="flex items-center gap-8 whitespace-nowrap">
      {item} <span className="text-[#050505]">●</span>
    </span>
  ));

  // Calculer la largeur d'un segment pour la boucle infinie
  const segmentWidth = 50; // Pourcentage approximatif

  return (
    <div className={`relative flex overflow-x-hidden border-y ${theme.border} py-4 ${theme.marqueeBg} ${theme.marqueeText} transition-colors duration-500`}>
      <div className="flex">
        {/* Première copie */}
        <motion.div
          className="flex gap-8 text-sm font-black tracking-[0.2em] uppercase"
          animate={{
            x: [0, -segmentWidth + '%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 15,
              ease: 'linear',
            },
          }}
        >
          {marqueeContent}
        </motion.div>
        {/* Deuxième copie pour boucle infinie */}
        <motion.div
          className="flex gap-8 text-sm font-black tracking-[0.2em] uppercase"
          animate={{
            x: [0, -segmentWidth + '%'],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 15,
              ease: 'linear',
            },
          }}
        >
          {marqueeContent}
        </motion.div>
      </div>
    </div>
  );
};
