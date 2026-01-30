'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CursorPosition } from '@/types';
import { Project } from '@/types';
import { Theme } from '@/types';

interface ProjectPreviewProps {
  hoveredProject: number | null;
  cursorPosition: CursorPosition;
  project: Project | undefined;
  theme: Theme;
}

export const ProjectPreview = ({ hoveredProject, cursorPosition, project, theme }: ProjectPreviewProps) => {
  return (
    <AnimatePresence>
      {hoveredProject !== null && project && (
        <motion.div
          className="fixed pointer-events-none z-40 hidden md:block"
          style={{
            left: cursorPosition.x,
            top: cursorPosition.y,
          }}
          initial={{ opacity: 0, x: 20, y: '-50%' }}
          animate={{ opacity: 1, x: 20, y: '-50%' }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className={`w-[400px] h-[250px] overflow-hidden rounded-lg shadow-2xl shadow-black/20 border ${theme.border}`}>
            <motion.img
              src={project.image}
              alt="Project Preview"
              className="w-full h-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />
            <div className={`absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm p-3 text-xs font-mono ${theme.accent}`}>
              Afficher le cas d'étude →
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
