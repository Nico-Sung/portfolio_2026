'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { CursorPosition } from '@/types';

type CursorType = 'default' | 'link' | 'image' | 'project';

interface CustomCursorProps {
  cursorPosition: CursorPosition;
  isHovering: boolean;
  cursorType?: CursorType;
}

export const CustomCursor = ({ cursorPosition, isHovering, cursorType = 'default' }: CustomCursorProps) => {
  const [glitchOffset, setGlitchOffset] = useState({ x: 0, y: 0 });

  // Micro-glitches aléatoires
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% de chance de glitch
        setGlitchOffset({
          x: (Math.random() - 0.5) * 4,
          y: (Math.random() - 0.5) * 4,
        });
        setTimeout(() => {
          setGlitchOffset({ x: 0, y: 0 });
        }, 50);
      }
    }, 2000 + Math.random() * 3000); // Toutes les 2-5 secondes

    return () => clearInterval(interval);
  }, []);

  const getCursorConfig = () => {
    switch (cursorType) {
      case 'link':
        return { size: 40, scale: 1.6, color: '#CCFF00' };
      case 'image':
        return { size: 60, scale: 2.2, color: '#CCFF00' };
      case 'project':
        return { size: 80, scale: 3.2, color: '#CCFF00' };
      default:
        return { size: 32, scale: isHovering ? 2.8 : 1.2, color: '#EAEAEA' };
    }
  };

  const config = getCursorConfig();

  return (
    <motion.div
      className="fixed pointer-events-none z-50 mix-blend-difference hidden md:block"
      style={{
        left: cursorPosition.x + glitchOffset.x,
        top: cursorPosition.y + glitchOffset.y,
      }}
      animate={{
        scale: config.scale,
        x: '-50%',
        y: '-50%',
      }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
        mass: 0.5,
      }}
    >
      <motion.div
        className="rounded-full opacity-90"
        style={{
          width: config.size,
          height: config.size,
          backgroundColor: config.color,
        }}
      />
      {cursorType !== 'default' && (
        <motion.div
          className="absolute inset-0 rounded-full border-2"
          style={{
            borderColor: config.color,
            borderWidth: '2px',
            opacity: 0.8,
          }}
        />
      )}
      {/* Glitch effect visuel */}
      {glitchOffset.x !== 0 && (
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            width: config.size,
            height: config.size,
            backgroundColor: config.color,
            mixBlendMode: 'difference',
            opacity: 0.3,
            x: glitchOffset.x * 2,
            y: glitchOffset.y * 2,
          }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.05 }}
        />
      )}
    </motion.div>
  );
};
