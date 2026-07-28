import React from 'react';
import { useEasterEggContext } from '../contexts/EasterEggContext';

export const Strawberry = ({ className = '', onClick }: { className?: string; onClick?: () => void }) => {
  const { handleStrawberryTap } = useEasterEggContext();

  const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    handleStrawberryTap(e);
    if (onClick) onClick();
  };

  return (
    <svg 
      viewBox="0 0 100 120" 
      className={`w-full h-full cursor-pointer ${className}`}
      onClick={handleTap}
      onTouchStart={handleTap}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Berry Body */}
      <path 
        d="M 20 40 C 20 10, 80 10, 80 40 C 80 80, 55 110, 50 115 C 45 110, 20 80, 20 40 Z" 
        fill="#FF4D6D" 
      />
      
      {/* Seeds */}
      <circle cx="35" cy="45" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="65" cy="45" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="50" cy="35" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="45" cy="60" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="55" cy="65" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="35" cy="70" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="65" cy="70" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="50" cy="85" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="40" cy="95" r="2" fill="#FFF8F8" opacity="0.8" />
      <circle cx="60" cy="95" r="2" fill="#FFF8F8" opacity="0.8" />
      
      {/* Leaves */}
      <path d="M 50 25 C 45 15, 30 10, 20 20 C 35 25, 45 25, 50 30 C 55 25, 65 25, 80 20 C 70 10, 55 15, 50 25 Z" fill="#A8D5A2" />
      <path d="M 50 25 C 48 10, 40 5, 35 5 C 45 15, 48 20, 50 25 Z" fill="#A8D5A2" />
      <path d="M 50 25 C 52 10, 60 5, 65 5 C 55 15, 52 20, 50 25 Z" fill="#A8D5A2" />
      
      {/* Stem */}
      <path d="M 48 22 Q 50 10 55 5" fill="none" stroke="#A8D5A2" strokeWidth="3" strokeLinecap="round" />
      
      {/* Highlight */}
      <path d="M 30 40 Q 30 30 40 25" fill="none" stroke="#FFF8F8" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
};
