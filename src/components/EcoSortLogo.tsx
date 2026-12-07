import React from 'react';

interface EcoSortLogoProps {
  className?: string;
  showGlow?: boolean;
}

/**
 * EcoSort Glowing 3-Leaf Recycling Logo
 * Styled after the glowing neon green 3-leaf Mobius recycling triangle logo.
 */
export const EcoSortLogo: React.FC<EcoSortLogoProps> = ({
  className = "w-7 h-7",
  showGlow = true
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="EcoSort 3-Leaf Recycling Logo"
    >
      <defs>
        {/* Neon Lime to Emerald Glow Gradient */}
        <linearGradient id="ecosortLeafGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#eab308" />
          <stop offset="40%" stopColor="#a3e635" />
          <stop offset="100%" stopColor="#4ade80" />
        </linearGradient>

        <linearGradient id="ecosortLeafGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a3e635" />
          <stop offset="50%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>

        <linearGradient id="ecosortLeafGrad3" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="60%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>

        {/* Ambient Glow Filter */}
        {showGlow && (
          <filter id="neonGlowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      <g filter={showGlow ? "url(#neonGlowFilter)" : undefined}>
        {/* TOP LEAF */}
        <path
          d="M 50 16 C 35 20 34 42 48 48 C 57 43 67 36 63 22 C 60 14 53 12 50 16 Z"
          stroke="url(#ecosortLeafGrad1)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 48 18 C 45 28 47 38 48 47"
          stroke="url(#ecosortLeafGrad1)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* BOTTOM RIGHT LEAF */}
        <path
          d="M 61 46 C 75 47 84 62 76 74 C 64 77 53 71 55 58 C 55 50 58 46 61 46 Z"
          stroke="url(#ecosortLeafGrad2)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 61 47 C 67 56 73 66 76 72"
          stroke="url(#ecosortLeafGrad2)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* BOTTOM LEFT LEAF */}
        <path
          d="M 48 48 C 36 50 20 54 21 68 C 30 79 46 78 51 67 C 54 59 50 51 48 48 Z"
          stroke="url(#ecosortLeafGrad3)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 47 49 C 36 56 27 65 22 67"
          stroke="url(#ecosortLeafGrad3)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Bright Specular Glow Highlights matching uploaded image */}
      <circle cx="50" cy="15" r="3.2" fill="#ffffff" opacity="0.95" />
      <circle cx="21" cy="65" r="2.8" fill="#ffffff" opacity="0.9" />
      <circle cx="61" cy="46" r="2.5" fill="#ffffff" opacity="0.85" />
    </svg>
  );
};
