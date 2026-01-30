'use client';

import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { Theme } from '@/types';

interface NavigationProps {
  isDark: boolean;
  toggleTheme: () => void;
  onLinkHover: (hovering: boolean) => void;
}

export const Navigation = ({ isDark, toggleTheme, onLinkHover }: NavigationProps) => {
  const navItems = ['INDEX', 'À PROPOS', 'CONTACT'];

  return (
    <nav className="fixed top-0 left-0 right-0 p-8 flex justify-between items-center z-30 mix-blend-difference text-white">
      <motion.div
        layoutId="logo-text"
        className="text-5xl md:text-6xl leading-none cursor-none tracking-tighter text-center"
        style={{ fontFamily: 'var(--font-hk-grotesk-wide)' }}
        onMouseEnter={() => onLinkHover(true)}
        onMouseLeave={() => onLinkHover(false)}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="block text-white font-bold">nico</div>
        <div className="block text-stroke-white -mt-6">sung</div>
      </motion.div>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex gap-8 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item}
              className="hover:opacity-50 transition-opacity uppercase tracking-widest relative group cursor-none"
              onMouseEnter={() => onLinkHover(true)}
              onMouseLeave={() => onLinkHover(false)}
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
            </button>
          ))}
        </div>

        <button
          onClick={toggleTheme}
          className="cursor-none hover:rotate-90 transition-transform duration-500"
          onMouseEnter={() => onLinkHover(true)}
          onMouseLeave={() => onLinkHover(false)}
        >
          {isDark ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>
    </nav>
  );
};
