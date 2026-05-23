/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Table, Flame, ChevronRight, HelpCircle, CheckCircle } from 'lucide-react';
import { GRAMMAR_INTRODUCTION_AR, REFLEXIVE_VERBS_DATA } from './verbsData';
import { sounds } from './SoundManager';

export const GrammarPanel: React.FC = () => {
  const [selectedVerbId, setSelectedVerbId] = useState<string>(REFLEXIVE_VERBS_DATA[0].id);
  const [activeTab, setActiveTab] = useState<'intro' | 'explorer'>('intro');

  const selectedVerb = REFLEXIVE_VERBS_DATA.find(v => v.id === selectedVerbId) || REFLEXIVE_VERBS_DATA[0];

  const handleVerbSelect = (id: string) => {
    setSelectedVerbId(id);
    sounds.click();
  };

  const handleTabChange = (tab: 'intro' | 'explorer') => {
    setActiveTab(tab);
    sounds.click();
  };

  // Speaks using browser speech synthesis if available and activated
  const speakSpanish = (text: string) => {
    sounds.click();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech Synthesis not supported in this browser.");
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Tab Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-b-4 border-mexcharcoal pb-3">
        <button
          onClick={() => handleTabChange('intro')}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-serif text-sm sm:text-base font-black uppercase transition-all border-4 border-mexcharcoal brutal-shadow-sm active:translate-y-0.5 active:shadow-none ${
            activeTab === 'intro'
              ? 'bg-mexyellow text-mexcharcoal'
              : 'bg-white text-mexcharcoal hover:bg-stone-50'
          }`}
        >
          <BookOpen className="w-4 h-4 text-mexred shrink-0" />
          <span>📖 Ի՞նչ են Անդրադարձ Բայերը</span>
        </button>
        <button
          onClick={() => handleTabChange('explorer')}
          className={`flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-serif text-sm sm:text-base font-black uppercase transition-all border-4 border-mexcharcoal brutal-shadow-sm active:translate-y-0.5 active:shadow-none ${
            activeTab === 'explorer'
              ? 'bg-mexyellow text-mexcharcoal'
              : 'bg-white text-mexcharcoal hover:bg-stone-50'
          }`}
        >
          <Table className="w-4 h-4 text-mexgreen shrink-0" />
          <span>🌵 Խոնարհումներ</span>
        </button>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'intro' ? (
          <motion.div
            key="intro-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="bg-white border-4 border-mexcharcoal rounded-2xl p-6 brutal-shadow flex flex-col gap-6"
          >
            <div>
              <span className="bg-mexred text-white text-xs font-mono font-black uppercase px-2.5 py-1 rounded border-2 border-mexcharcoal inline-block mb-2">ՆԵՐԱԾՈՒԹՅՈՒՆ</span>
              <h2 className="text-3xl sm:text-4xl font-serif font-black text-mexcharcoal uppercase tracking-tight">
                {GRAMMAR_INTRODUCTION_AR.title}
              </h2>
              <p className="mt-3 text-mexcharcoal leading-relaxed text-sm sm:text-base font-black">
                {GRAMMAR_INTRODUCTION_AR.intro}
              </p>
            </div>

            {/* Key Grammar Points */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {GRAMMAR_INTRODUCTION_AR.keyPoints.map((point, index) => (
                <div key={index} className="bg-mexmaiz border-4 border-mexcharcoal rounded-xl p-4 flex flex-col gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-2 text-mexred font-serif font-black text-sm uppercase">
                    <span className="w-6 h-6 rounded-full bg-mexred text-white flex items-center justify-center text-xs font-mono border-2 border-mexcharcoal">
                      {index + 1}
                    </span>
                    {point.title}
                  </div>
                  <p className="text-xs sm:text-sm text-mexcharcoal font-bold leading-relaxed">
                    {point.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Pronoun table */}
            <div className="border-4 border-mexcharcoal rounded-xl overflow-hidden bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-full">
              <div className="bg-mexcharcoal text-white px-4 py-3 font-serif font-black text-xs sm:text-base uppercase tracking-wide flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1.5 border-b-4 border-mexcharcoal">
                <span>Անդրադարձ դերանուններ (Reflexives)</span>
                <span className="text-xs sm:text-sm font-mono text-mexyellow font-black">me, te, se, nos, os, se</span>
              </div>
              <div className="divide-y-4 divide-mexcharcoal">
                {GRAMMAR_INTRODUCTION_AR.pronounTable.map((row, index) => (
                  <div key={index} className="grid grid-cols-3 gap-2 px-3 sm:px-4 py-3.5 items-center text-xs sm:text-sm text-mexcharcoal bg-white hover:bg-mexcream transition-all duration-100">
                    <div className="font-serif font-black text-mexred uppercase text-xs sm:text-sm md:text-base">{row.person}</div>
                    <div className="font-mono font-black bg-mexyellow text-mexcharcoal px-3 py-1 rounded-lg border-2 border-mexcharcoal w-fit text-xs sm:text-sm shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                      {row.pronoun}
                    </div>
                    <div className="font-sans italic font-black text-mexcharcoal/90 text-right sm:text-left text-xs sm:text-sm">{row.example}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Armenian comparison advice container */}
            <div className="bg-mexgreen text-white border-4 border-mexcharcoal rounded-xl p-5 flex gap-4 items-start shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] max-w-full">
              <div className="bg-mexyellow text-mexcharcoal p-2 rounded-lg border-2 border-mexcharcoal text-xl shrink-0">
                💡
              </div>
              <div className="flex flex-col gap-1">
                <h4 className="font-serif font-black text-mexyellow uppercase text-sm sm:text-base tracking-wide">🧙‍♂️ Էռնեստոյի Գաղտնիքը (PRO TIP)</h4>
                <p className="text-xs sm:text-sm text-stone-50 leading-relaxed font-black">
                  Հիշի՛ր. Եթե հայերենում գործողությունը կատարում ես <strong>քո վրա</strong> (օրինակ՝ լվացվում եմ, սանրվում եմ, հագնվում եմ), ապա իսպաներենում դա <strong>100% անդրադարձ բայ է</strong>: Իսկ եթե լվանում ես ափսեները կամ հագցնում ես տիկնիկին, ապա օգտագործիր սովորական բայը՝ առանց <strong>me/te/se</strong> դերանունների:
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="explorer-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6"
          >
            {/* Verb selectors (Left Side) */}
            <div className="md:col-span-4 flex flex-col gap-2 max-w-full">
              <span className="text-xs font-mono text-mexcharcoal/70 uppercase tracking-widest pl-1 font-black">
                Ընտրիր անդրադարձ բայ՝
              </span>
              <div className="flex flex-row md:flex-col gap-2.5 overflow-x-auto pb-3 md:pb-0 max-w-full">
                {REFLEXIVE_VERBS_DATA.map((v) => {
                  const isActive = v.id === selectedVerbId;
                  return (
                    <button
                      key={v.id}
                      onClick={() => handleVerbSelect(v.id)}
                      className={`flex-none md:flex items-center justify-between text-left px-4 py-3 rounded-xl border-4 transition-all font-serif brutal-shadow-sm active:translate-y-0.5 active:shadow-none min-w-[140px] md:min-w-0 ${
                        isActive
                          ? 'bg-mexred text-white border-mexcharcoal'
                          : 'bg-white hover:bg-mexcream text-mexcharcoal border-mexcharcoal'
                      }`}
                    >
                      <div className="flex flex-col">
                        <span className="font-black text-sm md:text-base lg:text-lg tracking-tight">{v.infinitive}</span>
                        <span className={`text-[10px] md:text-xs font-sans font-bold ${isActive ? 'text-mexyellow' : 'text-mexcharcoal/60'}`}>
                          {v.meaningReflexiveAr}
                        </span>
                      </div>
                      <ChevronRight className={`w-4 h-4 hidden md:block opacity-80 ${isActive ? 'translate-x-1 text-mexyellow' : 'text-mexcharcoal'}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verb details (Right Side) */}
            <div className="md:col-span-8 bg-white border-4 border-mexcharcoal rounded-2xl p-5 brutal-shadow flex flex-col gap-5">
              <div className="flex justify-between items-start border-b-4 border-mexcharcoal pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-3xl font-serif font-black text-mexcharcoal uppercase tracking-tight">
                      {selectedVerb.infinitive}
                    </h3>
                    <button
                      onClick={() => speakSpanish(selectedVerb.infinitive)}
                      title="Լսել արտասանությունը"
                      className="p-1 px-2.5 rounded-lg bg-mexyellow text-mexcharcoal hover:bg-amber-400 font-mono font-black border-2 border-mexcharcoal text-xs transition-colors shadow-[2px_2px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none"
                    >
                      🔊 En
                    </button>
                  </div>
                  <p className="text-sm font-sans font-black text-mexred mt-1">
                    📖 {selectedVerb.meaningReflexiveAr}
                  </p>
                </div>
                <div className="bg-mexmaiz text-mexcharcoal px-3 py-1.5 rounded-lg text-xs font-mono font-black border-2 border-mexcharcoal shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  {selectedVerb.rootVerb} → {selectedVerb.infinitive}
                </div>
              </div>

              {/* Contrast Explanation */}
              <div className="bg-mexmaiz rounded-xl p-4 text-xs sm:text-sm border-3 border-mexcharcoal font-sans leading-relaxed text-mexcharcoal shadow-[2px_2px_0px_rgba(0,0,0,1)] max-w-full">
                <div className="font-serif font-black text-mexred uppercase mb-1.5 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Բառիմաստային համեմատություն</span>
                </div>
                <div className="font-black text-xs sm:text-sm">
                  <strong className="text-mexcharcoal bg-mexyellow/30 px-1 rounded">{selectedVerb.rootVerb}</strong>: {selectedVerb.meaningRootAr}
                </div>
                <div className="mt-1 font-black text-xs sm:text-sm">
                  <strong className="text-mexcharcoal bg-mexyellow/30 px-1 rounded">{selectedVerb.infinitive}</strong>: {selectedVerb.meaningReflexiveAr}
                </div>
                <div className="mt-2.5 pl-2.5 border-l-4 border-mexred italic font-black text-mexcharcoal/90 text-[11px] sm:text-xs md:text-sm">
                  {selectedVerb.explanationAr}
                </div>
              </div>

              {/* Conjugation Grid */}
              <div className="flex flex-col gap-2 max-w-full">
                <span className="text-[11px] uppercase tracking-widest font-mono font-black text-mexcharcoal/70 pl-0.5">
                  Խոնարհման աղյուսակ (Ներկա ժամանակ - Presente)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-full">
                  {selectedVerb.conjugations.map((conj, index) => (
                    <div
                      key={index}
                      onClick={() => speakSpanish(conj.spanish)}
                      className="bg-white border-2 border-mexcharcoal hover:bg-mexcream p-3 rounded-xl flex items-center justify-between cursor-pointer group transition-all duration-100 shadow-[2px_2px_0px_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none"
                    >
                      <div className="flex flex-col">
                        <span className="text-[10px] md:text-xs text-mexcharcoal/50 uppercase font-mono font-black">{conj.pronoun}</span>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="font-mono text-xs sm:text-sm font-black text-white bg-mexred border border-mexcharcoal px-2 py-0.5 rounded">
                            {conj.reflexive}
                          </span>
                          <span className="font-serif font-black text-mexcharcoal group-hover:text-mexred text-sm sm:text-base">
                            {conj.spanish.replace(conj.reflexive + ' ', '')}
                          </span>
                        </div>
                      </div>
                      <div className="text-right text-[11px] sm:text-xs font-sans font-black italic max-w-[150px] sm:max-w-none break-all sm:break-normal truncate">
                        {conj.armenian}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage Example Card */}
              <div className="bg-mexgreen text-white border-3 border-mexcharcoal rounded-xl p-4 flex flex-col gap-1 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] max-w-full">
                <div className="text-[10px] uppercase font-black text-mexyellow tracking-wider font-mono">
                  Օրինակ նախադասության մեջ (Ejemplo)
                </div>
                <div className="flex items-center gap-2 mt-1 justify-between max-w-full">
                  <p className="font-serif font-black text-white text-sm sm:text-base italic leading-relaxed">
                    "{selectedVerb.exampleEs}"
                  </p>
                  <button
                    onClick={() => speakSpanish(selectedVerb.exampleEs)}
                    className="p-1 px-2.5 bg-white text-mexcharcoal border-2 border-mexcharcoal rounded-lg hover:bg-mexcream transition-all font-mono text-[10.5px] font-black shadow-[1.5px_1.5px_0_rgba(0,0,0,1)] active:translate-y-0.5 shrink-0"
                    title="Speak example sentence"
                  >
                    🔊 Listen
                  </button>
                </div>
                <p className="text-xs sm:text-sm text-stone-150 font-black mt-1">
                  👉 {selectedVerb.exampleAr}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
