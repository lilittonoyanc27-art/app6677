/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Volume2, VolumeX, BookOpen, Sparkles, Gamepad2, Compass, Heart } from 'lucide-react';
import { GrammarPanel } from './GrammarPanel';
import { QuedarGame } from './QuedarGame';
import { MemoryGame } from './MemoryGame';
import { sounds } from './SoundManager';

export default function App() {
  const [activeSegment, setActiveSegment] = useState<'grammar' | 'quedar' | 'memory'>('grammar');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  const toggleSound = () => {
    const isEnabledNow = sounds.toggleSound();
    setSoundEnabled(isEnabledNow);
    if (isEnabledNow) {
      sounds.fiestaTrumpet();
    }
  };

  const handleSegmentChange = (segment: 'grammar' | 'quedar' | 'memory') => {
    setActiveSegment(segment);
    sounds.click();
  };

  return (
    <div className="min-h-screen mexican-pattern text-stone-900 font-sans flex flex-col justify-between selection:bg-mexmarigold/40 pb-6">
      
      {/* Colorful Mexican folk ribbon top border */}
      <div className="flex h-3 w-full border-b-4 border-mexcharcoal">
        <div className="flex-1 bg-mexgreen"></div>
        <div className="flex-1 bg-mexyellow"></div>
        <div className="flex-1 bg-mexred"></div>
        <div className="flex-1 bg-emerald-500"></div>
        <div className="flex-1 bg-orange-500"></div>
      </div>

      <main className="w-full max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">
        
        {/* Playful Chunky Header Section */}
        <header className="bg-mexred text-stone-50 border-4 border-mexcharcoal rounded-2xl p-6 brutal-shadow flex flex-col sm:flex-row justify-between items-center gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-mexyellow opacity-15 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex items-center gap-4 text-center sm:text-left z-10">
            <div className="text-5xl drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] animate-bounce duration-1000">🌵</div>
            <div>
              <h1 className="text-3xl sm:text-4xl font-serif font-black tracking-tight text-white uppercase drop-shadow-[3px_3px_0px_var(--color-mexcharcoal)] flex flex-col">
                <span>REFLEXIVOS</span>
                <span className="text-xs sm:text-sm font-sans font-bold text-mexyellow tracking-widest leading-none mt-1">Բայերի անդրադարձ ձևերը</span>
              </h1>
              <p className="text-xs text-stone-150/90 font-sans mt-2 max-w-md font-medium">
                Իսպաներենի անդրադարձ բայերի և խաղերի աշխարհ՝ 
                <strong> Ernesto de Ramirez</strong>-ի հետ:
              </p>
            </div>
          </div>

          {/* Sound toggle switch */}
          <button
            onClick={toggleSound}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-black transition-all border-3 border-mexcharcoal brutal-shadow-sm active:scale-95 ${
              soundEnabled
                ? 'bg-mexgreen text-white hover:bg-emerald-600'
                : 'bg-stone-50 text-mexcharcoal hover:bg-stone-100'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="w-4 h-4 text-white" />
                <span>ՁԱՅՆԸ՝ ՄԻԱՑՎԱԾ</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-mexcharcoal" />
                <span>ՁԱՅՆԸ՝ ԱՆՋԱՏՎԱԾ</span>
              </>
            )}
          </button>
        </header>

        {/* Dashboard Navigation Channels */}
        <nav className="grid grid-cols-3 gap-3 bg-mexmaiz border-4 border-mexcharcoal p-2 rounded-2xl brutal-shadow-sm">
          <button
            onClick={() => handleSegmentChange('grammar')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-4 px-2 rounded-xl font-serif text-xs sm:text-sm font-black uppercase transition-all duration-150 border-2 ${
              activeSegment === 'grammar'
                ? 'bg-mexgreen text-stone-50 border-mexcharcoal shadow-sm'
                : 'text-mexcharcoal/80 hover:bg-mexcharcoal/5 border-transparent'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span className="text-center">📚 Գրամատիկա</span>
          </button>

          <button
            onClick={() => handleSegmentChange('quedar')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-4 px-2 rounded-xl font-serif text-xs sm:text-sm font-black uppercase transition-all duration-150 border-2 ${
              activeSegment === 'quedar'
                ? 'bg-mexyellow text-mexcharcoal border-mexcharcoal shadow-sm'
                : 'text-mexcharcoal/80 hover:bg-mexcharcoal/5 border-transparent'
            }`}
          >
            <Compass className="w-4 h-4 shrink-0" />
            <span className="text-center">🤠 Quedar Խաղ</span>
          </button>

          <button
            onClick={() => handleSegmentChange('memory')}
            className={`flex flex-col sm:flex-row items-center justify-center gap-2 py-4 px-2 rounded-xl font-serif text-xs sm:text-sm font-black uppercase transition-all duration-150 border-2 ${
              activeSegment === 'memory'
                ? 'bg-mexred text-stone-50 border-mexcharcoal shadow-sm'
                : 'text-mexcharcoal/80 hover:bg-mexcharcoal/5 border-transparent'
            }`}
          >
            <Gamepad2 className="w-4 h-4 shrink-0" />
            <span className="text-center">🇲🇽 Զուգակցում</span>
          </button>
        </nav>

        {/* Content Box rendering the selected view segment */}
        <section className="min-h-[460px]">
          {activeSegment === 'grammar' && <GrammarPanel />}
          {activeSegment === 'quedar' && <QuedarGame />}
          {activeSegment === 'memory' && <MemoryGame />}
        </section>

      </main>

      {/* Chunky Footer with credentials and warm note */}
      <footer className="w-full border-t-4 border-mexcharcoal bg-mexmaiz py-6 text-center flex flex-col gap-1 items-center justify-center mt-6 shadow-[0_-4px_0_rgba(0,0,0,0.1)]">
        <div className="flex items-center gap-1.5 text-xs text-mexcharcoal font-black tracking-wide">
          <span>Сделано с</span>
          <Heart className="w-4 h-4 fill-mexred stroke-mexcharcoal" />
          <span>от Ernesto de Ramirez de Ramirez • 2204</span>
        </div>
        <p className="text-[10px] text-mexcharcoal/70 font-mono font-extrabold uppercase mt-1 tracking-widest">
          ¡Aprende jugando con mucho gusto! • Viva los Verbos
        </p>
      </footer>
    </div>
  );
}
