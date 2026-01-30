'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface GlitchEffectProps {
  children: ReactNode;
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export const GlitchEffect = ({ children, intensity = 'low', className = '' }: GlitchEffectProps) => {
  const glitchVariants = {
    low: {
      x: [0, -1, 1, 0],
      opacity: [1, 0.98, 1, 1],
    },
    medium: {
      x: [0, -2, 2, -1, 1, 0],
      opacity: [1, 0.95, 1, 0.98, 1, 1],
    },
    high: {
      x: [0, -3, 3, -2, 2, -1, 1, 0],
      opacity: [1, 0.9, 1, 0.95, 1, 0.98, 1, 1],
    },
  };

  const variant = glitchVariants[intensity];
  const duration = intensity === 'low' ? 0.1 : intensity === 'medium' ? 0.15 : 0.2;

  return (
    <motion.div
      className={className}
      animate={variant}
      transition={{
        duration,
        repeat: Infinity,
        repeatDelay: Math.random() * 3 + 2, // Délai aléatoire entre 2-5s
        ease: 'linear',
      }}
    >
      {children}
    </motion.div>
  );
};
