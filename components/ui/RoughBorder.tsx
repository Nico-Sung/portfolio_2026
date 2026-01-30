'use client';

import { ReactNode } from 'react';

interface RoughBorderProps {
  children: ReactNode;
  className?: string;
  thickness?: number;
  color?: string;
}

export const RoughBorder = ({ 
  children, 
  className = '', 
  thickness = 3,
  color = '#EAEAEA' 
}: RoughBorderProps) => {
  // Générer des points irréguliers pour la bordure
  const generateRoughPath = (width: number, height: number) => {
    const points = 20;
    const path = [];
    
    // Top
    for (let i = 0; i <= points; i++) {
      const x = (width / points) * i;
      const y = Math.random() * 2;
      path.push(`${x},${y}`);
    }
    
    // Right
    for (let i = 0; i <= points; i++) {
      const y = (height / points) * i;
      const x = width + Math.random() * 2;
      path.push(`${x},${y}`);
    }
    
    // Bottom (reverse)
    for (let i = points; i >= 0; i--) {
      const x = (width / points) * i;
      const y = height + Math.random() * 2;
      path.push(`${x},${y}`);
    }
    
    // Left (reverse)
    for (let i = points; i >= 0; i--) {
      const y = (height / points) * i;
      const x = Math.random() * 2;
      path.push(`${x},${y}`);
    }
    
    return path.join(' ');
  };

  return (
    <div className={`relative ${className}`}>
      <svg
        className="absolute inset-0 pointer-events-none"
        style={{ width: '100%', height: '100%' }}
      >
        <polyline
          points={generateRoughPath(200, 200)}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {children}
    </div>
  );
};
