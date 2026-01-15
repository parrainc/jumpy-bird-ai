
import React from 'react';
import { BIRD_SIZE, BIRD_X_POSITION, COLORS } from '../constants';

interface BirdProps {
  y: number;
  velocity: number;
}

const Bird: React.FC<BirdProps> = ({ y, velocity }) => {
  // Adjusted rotation for smoother tilting with the slower gravity
  // Downward tilt is more gradual, upward snap is responsive
  const rotation = velocity < 0 
    ? Math.max(velocity * 12, -25) // Tilt up faster when jumping
    : Math.min(velocity * 15, 90);  // Tilt down smoothly when falling

  return (
    <div 
      className="absolute z-20"
      style={{ 
        top: `${y}px`, 
        left: `${BIRD_X_POSITION}px`,
        width: `${BIRD_SIZE}px`,
        height: `${BIRD_SIZE}px`,
        transform: `rotate(${rotation}deg)`,
        transition: 'transform 0.12s ease-out' // Smoother transition
      }}
    >
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
        {/* Body */}
        <ellipse cx="50" cy="50" rx="45" ry="35" fill={COLORS.bird} stroke="#000" strokeWidth="2" />
        {/* Eye */}
        <circle cx="70" cy="40" r="10" fill="white" stroke="#000" strokeWidth="2" />
        <circle cx="75" cy="40" r="4" fill="black" />
        {/* Wing */}
        <ellipse 
          cx="30" 
          cy="55" 
          rx="22" 
          ry="14" 
          fill="white" 
          stroke="#000" 
          strokeWidth="2"
          className={velocity < 0 ? "animate-pulse" : ""}
        />
        {/* Beak */}
        <path d="M 85 45 L 100 50 L 85 55 Z" fill="#f57c00" stroke="#000" strokeWidth="2" />
      </svg>
    </div>
  );
};

export default Bird;
