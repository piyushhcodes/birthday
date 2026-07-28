import React from 'react';
import { useEasterEggContext } from '../contexts/EasterEggContext';

export const HelloKitty = ({ className = '', onClick }: { className?: string; onClick?: () => void }) => {
  const { handleKittyTap } = useEasterEggContext();

  const handleTap = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleKittyTap();
    if (onClick) onClick();
  };

  return (
    <svg 
      viewBox="0 0 200 160" 
      className={`w-full h-full cursor-pointer ${className}`}
      onClick={handleTap}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="kittyShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#FF4D6D" floodOpacity="0.1" />
        </filter>
      </defs>
      <g filter="url(#kittyShadow)">
        {/* Head */}
        <ellipse cx="100" cy="80" rx="80" ry="60" fill="#FFF8F8" stroke="#1A1A1A" strokeWidth="3" />
        
        {/* Left Ear */}
        <path d="M 35 50 Q 20 10 50 20 Q 55 35 60 40 Z" fill="#FFF8F8" stroke="#1A1A1A" strokeWidth="3" strokeLinejoin="round" />
        
        {/* Right Ear */}
        <path d="M 165 50 Q 180 10 150 20 Q 145 35 140 40 Z" fill="#FFF8F8" stroke="#1A1A1A" strokeWidth="3" strokeLinejoin="round" />
        
        {/* Eyes */}
        <ellipse cx="65" cy="85" rx="5" ry="7" fill="#1A1A1A" />
        <ellipse cx="135" cy="85" rx="5" ry="7" fill="#1A1A1A" />
        
        {/* Nose */}
        <ellipse cx="100" cy="95" rx="7" ry="5" fill="#FFB703" stroke="#1A1A1A" strokeWidth="2" />
        
        {/* Whiskers Left */}
        <line x1="20" y1="75" x2="45" y2="80" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="15" y1="85" x2="40" y2="85" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="20" y1="95" x2="45" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        
        {/* Whiskers Right */}
        <line x1="180" y1="75" x2="155" y2="80" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="185" y1="85" x2="160" y2="85" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        <line x1="180" y1="95" x2="155" y2="90" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" />
        
        {/* Bow (Left Ear) */}
        <g transform="translate(130, 30) rotate(15) scale(1.2)">
          <path d="M 0 0 C -15 -15 -25 5 0 10 C 25 5 15 -15 0 0 Z" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="2" />
          <path d="M -15 -5 C -25 -20 -35 0 -15 15 C 0 25 5 -10 -15 -5 Z" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="2" />
          <path d="M 15 -5 C 25 -20 35 0 15 15 C 0 25 -5 -10 15 -5 Z" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="2" />
          <circle cx="0" cy="5" r="7" fill="#FF4D6D" stroke="#1A1A1A" strokeWidth="2" />
        </g>
      </g>
    </svg>
  );
};
