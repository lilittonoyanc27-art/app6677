/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ErnestoMood } from './types';

interface ErnestoCharacterProps {
  mood: ErnestoMood;
  speechBubble?: string;
  className?: string;
}

export const ErnestoCharacter: React.FC<ErnestoCharacterProps> = ({
  mood,
  speechBubble,
  className = ''
}) => {
  // Simple rendering depending on Ernesto's current emotion
  const renderFaceAndMoustache = () => {
    switch (mood) {
      case 'happy':
      case 'victory':
        return (
          <>
            {/* Happy Eyes (arched) */}
            <path d="M 65,70 Q 75,55 85,70" stroke="#1f2937" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 115,70 Q 125,55 135,70" stroke="#1f2937" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Rosy cheeks */}
            <circle cx="62" cy="85" r="8" fill="#f43f5e" opacity="0.4" />
            <circle cx="138" cy="85" r="8" fill="#f43f5e" opacity="0.4" />
            {/* Open mouth */}
            <path d="M 90,95 Q 100,115 110,95" stroke="#1f2937" strokeWidth="3.5" fill="#ef4444" strokeLinecap="round" />
            {/* Happy mustache */}
            <path d="M 100,95 Q 85,90 65,102 Q 80,112 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
            <path d="M 100,95 Q 115,90 135,102 Q 120,112 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
          </>
        );

      case 'sad':
        return (
          <>
            {/* Sad downcast eyes */}
            <path d="M 65,65 Q 75,75 85,65" stroke="#4b5563" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 115,65 Q 125,75 135,65" stroke="#4b5563" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Tears */}
            <circle cx="75" cy="80" r="3" fill="#38bdf8" />
            <circle cx="125" cy="80" r="3" fill="#38bdf8" />
            {/* Inverted sad mouth */}
            <path d="M 92,104 Q 100,94 108,104" stroke="#1f2937" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {/* Sad moustache (drooping) */}
            <path d="M 100,95 Q 85,95 65,110 Q 80,116 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
            <path d="M 100,95 Q 115,95 135,110 Q 120,116 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
          </>
        );

      case 'thinking':
        return (
          <>
            {/* Thinking / analytical looking eyes */}
            <ellipse cx="75" cy="65" rx="5" ry="7" fill="#1f2937" />
            <ellipse cx="125" cy="65" rx="5" ry="7" fill="#1f2937" />
            <circle cx="77" cy="63" r="2.5" fill="white" />
            <circle cx="127" cy="63" r="2.5" fill="white" />
            {/* Straight neutral mouth */}
            <line x1="92" y1="100" x2="108" y2="100" stroke="#1f2937" strokeWidth="3.5" strokeLinecap="round" />
            {/* Standard mustache */}
            <path d="M 100,95 Q 85,92 65,105 Q 80,115 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
            <path d="M 100,95 Q 115,92 135,105 Q 120,115 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
          </>
        );

      case 'welcome':
      default:
        return (
          <>
            {/* Normal happy/blinking eyes */}
            <ellipse cx="75" cy="70" rx="5" ry="7" fill="#1f2937" />
            <ellipse cx="125" cy="70" rx="5" ry="7" fill="#1f2937" />
            <circle cx="73" cy="68" r="2" fill="white" />
            <circle cx="123" cy="68" r="2" fill="white" />
            <circle cx="62" cy="85" r="7" fill="#f43f5e" opacity="0.3" />
            <circle cx="138" cy="85" r="7" fill="#f43f5e" opacity="0.3" />
            {/* Small smiling mouth */}
            <path d="M 92,95 Q 100,105 108,95" stroke="#1f2937" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            {/* Elegant mustache */}
            <path d="M 100,95 Q 85,92 65,105 Q 80,115 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
            <path d="M 100,95 Q 115,92 135,105 Q 120,115 100,101 Z" fill="#e5e5e5" stroke="#1b1917" strokeWidth="3" />
          </>
        );
    }
  };

  return (
    <div className={`flex flex-col items-center justify-center p-4 ${className}`}>
      {/* Speech bubble */}
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="relative max-w-sm bg-white border-4 border-mexcharcoal rounded-2xl p-4 brutal-shadow mb-4 text-mexcharcoal font-serif"
        >
          <div className="text-xs font-black mb-1.5 text-mexred flex items-center justify-between uppercase">
            <span>🤠 Ernesto de Ramirez</span>
            <span className="text-[10px] bg-mexyellow text-mexcharcoal px-1 py-0.5 rounded border border-mexcharcoal font-mono font-black">¡Hola!</span>
          </div>
          <p className="text-xs leading-relaxed whitespace-pre-line font-black font-sans">{speechBubble}</p>
          {/* Bubble points */}
          <div className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[12px] border-t-mexcharcoal"></div>
          <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[10px] border-t-white"></div>
        </motion.div>
      )}

      {/* SVG Character Model */}
      <motion.svg
        width="180"
        height="220"
        viewBox="0 0 200 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={mood === 'happy' || mood === 'victory' ? {
          y: [0, -10, 0],
          rotate: [0, -2, 2, 0]
        } : {
          y: [0, -4, 0]
        }}
        transition={{
          duration: mood === 'happy' || mood === 'victory' ? 0.6 : 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="cursor-pointer filter drop-shadow-md select-none"
      >
        {/* Shadow */}
        <ellipse cx="100" cy="225" rx="45" ry="8" fill="#1c1917" opacity="0.25" />

        {/* Poncho / Body */}
        <path d="M 60,140 L 140,140 L 165,215 L 35,215 Z" fill="#b91c1c" stroke="#1c1917" strokeWidth="4" strokeLinejoin="round" />
        <rect x="55" y="142" width="15" height="71" fill="#15803d" />
        <rect x="130" y="142" width="15" height="71" fill="#fff" />
        <polygon points="100,165 93,185 107,185" fill="#fbbf24" stroke="#1b1917" strokeWidth="2" />
        <polygon points="100,205 93,185 107,185" fill="#fbbf24" stroke="#1b1917" strokeWidth="2" />

        {/* Neck */}
        <rect x="90" y="125" width="20" height="20" fill="#fdba74" stroke="#1c1917" strokeWidth="4" />

        {/* Face */}
        <circle cx="100" cy="90" r="45" fill="#fdba74" stroke="#1c1917" strokeWidth="4" />

        {/* Ears */}
        <circle cx="53" cy="90" r="9" fill="#fdba74" stroke="#1c1917" strokeWidth="4" />
        <circle cx="147" cy="90" r="9" fill="#fdba74" stroke="#1c1917" strokeWidth="4" />

        {/* Dynamic eyes, mouth, cheeks & mustache based on mood */}
        {renderFaceAndMoustache()}

        {/* Sombrero Hat */}
        <path d="M 75,45 C 75,18 125,18 125,45 Z" fill="#f59e0b" stroke="#1c1917" strokeWidth="4" strokeLinejoin="round" />
        <ellipse cx="100" cy="50" rx="90" ry="14" fill="#f59e0b" stroke="#1c1917" strokeWidth="4" />
        <path d="M 20,50 Q 100,62 180,50" stroke="#dc2626" strokeWidth="3" strokeDasharray="4,4" fill="none" />
        <path d="M 25,47 Q 100,59 175,47" stroke="#16a34a" strokeWidth="2" strokeDasharray="6,4" fill="none" />

        {/* Thinking Hand overlay */}
        {mood === 'thinking' && (
          <g>
            <circle cx="115" cy="115" r="8" fill="#fdba74" stroke="#1c1917" strokeWidth="3" />
            <path d="M 115,123 L 130,145" stroke="#1c1917" strokeWidth="3.5" />
          </g>
        )}

        {/* Cheering Hand */}
        {(mood === 'happy' || mood === 'victory') && (
          <g>
            <circle cx="35" cy="150" r="7" fill="#fdba74" stroke="#1c1917" strokeWidth="3" />
            <path d="M 55,160 L 35,150" stroke="#1c1917" strokeWidth="4" />
          </g>
        )}
      </motion.svg>
    </div>
  );
};
