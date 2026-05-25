import React from 'react';

interface BrandLogoProps {
  className?: string;
  showText?: boolean;
  vertical?: boolean;
}

export default function BrandLogo({ className = "w-12 h-12", showText = false, vertical = false }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${vertical ? 'flex-col text-center' : 'flex-row'}`}>
      <div className={`relative ${className} shrink-0 group`}>
        {/* Glow backdrop alignment */}
        <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500 to-yellow-500 rounded-lg opacity-25 blur-sm group-hover:opacity-45 transition duration-500" />
        
        {/* SVG rendering of the premium shield + knot brand emblem */}
        <svg 
          viewBox="0 0 200 220" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-[0_4px_10px_rgba(16,185,129,0.35)]"
        >
          <defs>
            {/* Golden material gradients */}
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE082" />
              <stop offset="30%" stopColor="#FFB300" />
              <stop offset="70%" stopColor="#B57C1E" />
              <stop offset="100%" stopColor="#FFE8A1" />
            </linearGradient>
            
            {/* Emerald jade gradients */}
            <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#047857" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>

            {/* Bright highlight gradient for centerpiece diamond */}
            <linearGradient id="gemGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            {/* Golden borderline highlighting */}
            <linearGradient id="goldHighlight" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8D6E63" />
              <stop offset="50%" stopColor="#FFF8E1" />
              <stop offset="100%" stopColor="#FF8F00" />
            </linearGradient>
          </defs>

          {/* 1. Shield Boundary */}
          <path 
            d="M 100 22 C 145 22, 175 30, 175 30 C 175 30, 178 120, 100 198 C 22 120, 25 30, 25 30 C 25 30, 55 22, 100 22 Z" 
            fill="#121824" 
            stroke="url(#goldGradient)" 
            strokeWidth="7" 
            strokeLinejoin="round"
          />

          {/* Inner offset shield boundary for depth */}
          <path 
            d="M 100 32 C 137 32, 162 38, 162 38 C 162 38, 165 112, 100 182 C 35 112, 38 38, 38 38 C 38 38, 63 32, 100 32 Z" 
            fill="#090E16" 
            stroke="url(#goldHighlight)" 
            strokeWidth="2" 
            opacity="0.85"
          />

          {/* 2. Intricate Intertwined Green Knot Structure (Celtic Cross inspired style) */}
          {/* Top/Bottom loop */}
          <path 
            d="M 100 50 C 120 50, 135 70, 120 90 L 100 110 L 80 90 C 65 70, 80 50, 100 50 Z" 
            fill="url(#emeraldGradient)" 
            stroke="url(#goldGradient)" 
            strokeWidth="3.5"
            strokeLinejoin="round" 
          />
          
          {/* Left/Right loop */}
          <path 
            d="M 50 110 C 50 90, 70 75, 90 90 L 110 110 L 90 130 C 70 145, 50 130, 50 110 Z" 
            fill="url(#emeraldGradient)" 
            stroke="url(#goldGradient)" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />

          {/* Bottom loop offset */}
          <path 
            d="M 100 170 C 80 170, 65 150, 80 130 L 100 110 L 120 130 C 135 150, 120 170, 100 170 Z" 
            fill="url(#emeraldGradient)" 
            stroke="url(#goldGradient)" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />

          {/* Right loop offset */}
          <path 
            d="M 150 110 C 150 130, 130 145, 110 130 L 90 110 L 110 90 C 130 75, 150 90, 150 110 Z" 
            fill="url(#emeraldGradient)" 
            stroke="url(#goldGradient)" 
            strokeWidth="3.5" 
            strokeLinejoin="round"
          />

          {/* Golden Center Circular hub to bind everything together */}
          <circle 
            cx="100" 
            cy="110" 
            r="24" 
            fill="#090E16" 
            stroke="url(#goldGradient)" 
            strokeWidth="2.5" 
          />

          {/* 3. Centerpiece Emerald Diamond Gem */}
          <rect 
            x="86" 
            y="96" 
            width="28" 
            height="28" 
            rx="3" 
            transform="rotate(45 100 110)" 
            fill="url(#gemGradient)" 
            stroke="#FFE082" 
            strokeWidth="2"
          />
          
          {/* Shimmer line inside central diamond */}
          <path 
            d="M 100 96 L 100 124 M 86 110 L 114 110" 
            stroke="#FFFFFF" 
            strokeWidth="1" 
            opacity="0.4" 
          />

          {/* Small corner golden rivets (circles) reflecting high-tech details */}
          <circle cx="100" cy="62" r="5" fill="url(#goldGradient)" stroke="#000" strokeWidth="1" />
          <circle cx="58" cy="110" r="5" fill="url(#goldGradient)" stroke="#000" strokeWidth="1" />
          <circle cx="142" cy="110" r="5" fill="url(#goldGradient)" stroke="#000" strokeWidth="1" />
          <circle cx="100" cy="158" r="5" fill="url(#goldGradient)" stroke="#000" strokeWidth="1" />
        </svg>
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-sans font-black text-xl tracking-tight text-white leading-tight bg-gradient-to-r from-white via-gray-200 to-amber-300 bg-clip-text text-transparent">
            RIFAH
          </span>
          <span className="font-mono text-[9px] text-emerald-400 tracking-widest font-extrabold">
            SOFTWARE HOUSE
          </span>
        </div>
      )}
    </div>
  );
}
