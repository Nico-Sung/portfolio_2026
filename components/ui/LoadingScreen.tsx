'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [shouldMove, setShouldMove] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Séquence d'intro cinématique
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setShouldMove(true);
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(() => {
              setShowContent(true);
              setTimeout(() => {
                onComplete();
              }, 500);
            }, 300);
          }, 1000);
          return 100;
        }
        return prev + 1.5;
      });
    }, 25);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          className="fixed inset-0 z-50 bg-[#050505]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center justify-center h-full gap-8 relative">
            {/* Logo avec animation de révélation */}
            <motion.div
              layoutId="logo-text"
              className="text-6xl md:text-8xl font-black tracking-tighter text-center relative"
              style={{ fontFamily: 'var(--font-hk-grotesk-wide)' }}
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                opacity: { duration: 0.8, delay: 0.2 },
                y: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
                scale: { duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 },
                layout: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              <motion.div
                className="flex flex-col items-center text-center"
                initial={{ clipPath: 'inset(0 100% 0 0)' }}
                animate={{ clipPath: 'inset(0 0% 0 0)' }}
                transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-[#EAEAEA] font-bold block">nico</span>
                <span className="text-stroke-white block -mt-6">sung</span>
              </motion.div>
            </motion.div>

            {/* Barre de progression avec animation */}
            {!shouldMove && (
              <motion.div
                className="flex flex-col items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="w-80 h-[3px] bg-[#EAEAEA]/10 rounded-full overflow-hidden backdrop-blur-sm">
                  <motion.div
                    className="h-full bg-[#CCFF00] rounded-full relative"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                  >
                    <motion.div
                      className="absolute inset-0 bg-[#CCFF00] blur-md opacity-50"
                      animate={{ width: `${progress}%` }}
                    />
                  </motion.div>
                </div>

                <motion.p
                  className="text-sm text-[#EAEAEA]/80 font-mono tracking-wider"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                >
                  {Math.round(progress)}%
                </motion.p>
              </motion.div>
            )}

            {/* Animation de révélation du contenu */}
            {showContent && (
              <motion.div
                className="absolute inset-0 bg-[#050505]"
                initial={{ clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
