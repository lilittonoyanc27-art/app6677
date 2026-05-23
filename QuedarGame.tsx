/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, RotateCcw, Check, X, HelpCircle, GraduationCap } from 'lucide-react';
import { QUEDAR_INTRODUCTION_AR, QUEDAR_QUESTIONS } from './quedarData';
import { ErnestoCharacter } from './ErnestoCharacter';
import { ErnestoMood } from './types';
import { sounds } from './SoundManager';

export const QuedarGame: React.FC = () => {
  const [showIntro, setShowIntro] = useState<boolean>(true);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptionIdx, setSelectedOptionIdx] = useState<number | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [ernestoMood, setErnestoMood] = useState<ErnestoMood>('welcome');
  const [ernestoSpeech, setErnestoSpeech] = useState<string>(
    "Hola, amigo! 🌵 Quedar-ն ու Quedarse-ը իսպաներենի ամենախոնարհված ու ամենախորամանկ բայերից են։ Արի՛ պարզենք դրանց տարբերությունը խաղալով!"
  );

  const currentQuestion = QUEDAR_QUESTIONS[currentIdx];

  const handleStartGame = () => {
    sounds.fiestaTrumpet();
    setShowIntro(false);
    setSelectedOptionIdx(null);
    setHasAnswered(false);
    setCurrentIdx(0);
    setScore(0);
    setErnestoMood('thinking');
    setErnestoSpeech("¡Muy bien! Արի՛ սկսենք։ Կարդա՛ նախադասությունը և ընտրի՛ր ճիշտ տարբերակը:");
  };

  const handleSelectOption = (idx: number) => {
    if (hasAnswered) return;
    setSelectedOptionIdx(idx);
    setHasAnswered(true);

    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      sounds.success();
      setScore(prev => prev + 1);
      setErnestoMood('victory');
      setErnestoSpeech(`¡Eso es! 🌟 Ճիշտ է։ Դու հիանալի կատարեցիր այս մեկը։\n👉 "${currentQuestion.sentence.replace('________', currentQuestion.options[idx])}"`);
    } else {
      sounds.fail();
      setErnestoMood('sad');
      setErnestoSpeech(`¡Ay, caramba! 🤠 Ափսոս, սխալ է։\nՃիշտ տարբերակն է՝ "${currentQuestion.options[currentQuestion.correctIndex]}"։ Ինչու՞։ Կարդա՛ ներքևում գրված բացատրությունը:`);
    }
  };

  const handleNext = () => {
    sounds.click();
    if (currentIdx < QUEDAR_QUESTIONS.length - 1) {
      setCurrentIdx(prev => prev + 1);
      setSelectedOptionIdx(null);
      setHasAnswered(false);
      setErnestoMood('thinking');
      setErnestoSpeech("Հաջորդ հարցը։ Ուշադիր եղի՛ր, թե նախադասությունն ինչ իմաստ ունի:");
    } else {
      // Game ended
      sounds.fiestaTrumpet();
      setErnestoMood('happy');
      setErnestoSpeech(
        `¡Felicidades! 🎉 Դու ավարտեցիր խաղը։\nՔո արդյունքը՝ ${score} ${QUEDAR_QUESTIONS.length}-ից։\nԴու իսկական մեքսիկացի մարիաչի ես արդեն!`
      );
      setCurrentIdx(QUEDAR_QUESTIONS.length); // triggers results screen
    }
  };

  const handleRestart = () => {
    sounds.click();
    handleStartGame();
  };

  const speakSentence = (text: string) => {
    sounds.click();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Intro Guide Screen
  if (showIntro) {
    return (
      <div className="bg-white border-4 border-mexcharcoal rounded-2xl p-6 brutal-shadow flex flex-col gap-6">
        <div className="flex flex-col md:flex-row gap-6 items-center">
          <div className="shrink-0 bg-mexmaiz border-4 border-mexcharcoal rounded-2xl p-4 shadow-[4px_4px_0_rgba(0,0,0,1)]">
            <ErnestoCharacter mood="welcome" className="p-0" />
          </div>
          <div className="flex flex-col gap-3">
            <span className="bg-mexred text-white text-xs font-mono font-black uppercase px-2 py-1 rounded border-2 border-mexcharcoal inline-block w-fit">ՄԱՐՏԱՀՐԱՎԵՐ</span>
            <h2 className="text-3xl font-serif font-black text-mexcharcoal uppercase tracking-tight">
              🤠 {QUEDAR_INTRODUCTION_AR.title}
            </h2>
            <p className="text-sm font-sans text-mexcharcoal/90 leading-relaxed font-semibold">
              {QUEDAR_INTRODUCTION_AR.description}
            </p>
            <button
              onClick={handleStartGame}
              className="mt-3 w-fit bg-mexgreen hover:bg-emerald-600 text-white border-4 border-mexcharcoal brutal-shadow active:translate-y-0.5 active:shadow-sm px-6 py-3 rounded-xl text-sm font-serif font-black uppercase transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-mexyellow text-mexcharcoal" />
              <span>ՍԿՍԵԼ ԽԱՂԸ</span>
            </button>
          </div>
        </div>

        {/* Informative Grid comparing Quedar and Quedarse */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 border-t-4 border-mexcharcoal pt-6">
          {/* Quedar Column */}
          <div className="bg-mexmaiz border-4 border-mexcharcoal rounded-xl p-5 flex flex-col gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="font-serif font-black text-mexcharcoal text-lg border-b-2 border-mexcharcoal pb-1 flex items-center gap-1.5">
              <span>🌵</span> QUEDAR (Պարզ բայ)
            </h3>
            <div className="flex flex-col gap-3 divide-y-2 divide-mexcharcoal/10">
              {QUEDAR_INTRODUCTION_AR.quedarPoints.map((pt, i) => (
                <div key={i} className="pt-3 first:pt-0 flex flex-col gap-1 text-xs text-mexcharcoal">
                  <span className="font-serif font-black text-mexred uppercase tracking-wide">{pt.usage}:</span>
                  <span className="font-mono font-black italic bg-white/60 p-1 rounded border border-mexcharcoal/20">"{pt.example}"</span>
                  <span className="font-sans font-bold opacity-90">👉 {pt.translation}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quedarse Column */}
          <div className="bg-mexcream border-4 border-mexcharcoal rounded-xl p-5 flex flex-col gap-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <h3 className="font-serif font-black text-mexred text-lg border-b-2 border-mexcharcoal pb-1 flex items-center gap-1.5 font-sans">
              <span>🌶️</span> QUEDARSE (Անդրադարձ բայ)
            </h3>
            <div className="flex flex-col gap-3 divide-y-2 divide-mexcharcoal/10">
              {QUEDAR_INTRODUCTION_AR.quedarsePoints.map((pt, i) => (
                <div key={i} className="pt-3 first:pt-0 flex flex-col gap-1 text-xs text-mexcharcoal">
                  <span className="font-serif font-black text-mexgreen uppercase tracking-wide">{pt.usage}:</span>
                  <span className="font-mono font-black italic bg-white/60 p-1 rounded border border-mexcharcoal/20">"{pt.example}"</span>
                  <span className="font-sans font-bold opacity-90">👉 {pt.translation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Final Results Screen
  if (currentIdx >= QUEDAR_QUESTIONS.length) {
    const isPassing = score >= QUEDAR_QUESTIONS.length / 2;
    return (
      <div className="bg-white border-4 border-mexcharcoal rounded-2xl p-8 brutal-shadow flex flex-col items-center justify-center text-center gap-6">
        <div className="bg-mexmaiz border-4 border-mexcharcoal rounded-2xl p-4 shadow-[4px_4px_0_rgba(0,0,0,1)] w-full max-w-md">
          <ErnestoCharacter mood={isPassing ? "victory" : "sad"} speechBubble={ernestoSpeech} />
        </div>

        <div className="flex flex-col gap-1 mt-2">
          <h3 className="text-3xl font-serif font-black text-mexcharcoal uppercase tracking-tight">ԽԱՂԻ ԱՎԱՐՏ</h3>
          <p className="text-sm font-sans font-bold text-mexcharcoal/85">
            Դու ճիշտ ես խոնարհել <strong>{score}</strong> հարց հնարավոր <strong>{QUEDAR_QUESTIONS.length}</strong>-ից:
          </p>
        </div>

        {/* Score Ring indicator */}
        <div className="relative w-36 h-36 flex items-center justify-center bg-mexmaiz border-4 border-mexcharcoal rounded-full shadow-[4px_4px_0_rgba(0,0,0,1)]">
          <div className="absolute inset-2 rounded-full border-4 border-dashed border-mexcharcoal opacity-30"></div>
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="72"
              cy="72"
              r="54"
              stroke="#E34234"
              strokeWidth="10"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 54}
              strokeDashoffset={2 * Math.PI * 54 * (1 - score / QUEDAR_QUESTIONS.length)}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute text-2xl font-mono font-black text-mexcharcoal">
            {Math.round((score / QUEDAR_QUESTIONS.length) * 100)}%
          </div>
        </div>

        <button
          onClick={handleRestart}
          className="bg-mexyellow hover:bg-amber-400 border-4 border-mexcharcoal text-mexcharcoal rounded-xl font-serif font-black uppercase px-8 py-3.5 flex items-center gap-2 text-sm brutal-shadow-sm active:translate-y-0.5 active:shadow-none transition-all duration-100"
        >
          <RotateCcw className="w-4 h-4 text-mexred" />
          <span>ՆՈՐԻՑ ՓՈՐՁԵԼ</span>
        </button>
      </div>
    );
  }

  // Active Gameplay Screen
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
      {/* Cartoon host panel */}
      <div className="md:col-span-5 bg-white border-4 border-mexcharcoal rounded-2xl p-4 brutal-shadow flex flex-col items-center justify-center">
        <ErnestoCharacter mood={ernestoMood} speechBubble={ernestoSpeech} />
        {/* Progress label */}
        <div className="mt-3 w-full bg-mexyellow border-3 border-mexcharcoal rounded-xl py-2 px-3 text-center font-mono text-xs text-mexcharcoal font-black uppercase shadow-[2px_2px_0_rgba(0,0,0,1)]">
          Հարց: {currentIdx + 1} / {QUEDAR_QUESTIONS.length}
        </div>
      </div>

      {/* Gameplay panel */}
      <div className="md:col-span-7 bg-white border-4 border-mexcharcoal rounded-2xl p-5 brutal-shadow flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <span className="text-[11px] uppercase tracking-widest font-mono text-mexred font-black pl-0.5">
            ԼՐԱՑՐՈՒ՛ ՆԱԽԱԴԱՍՈՒԹՅՈՒՆԸ (Completar)
          </span>

          {/* Large sentence container */}
          <div className="bg-mexmaiz border-4 border-mexcharcoal rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3.5 shadow-[4px_4px_0_rgba(0,0,0,1)] max-w-full">
            <span className="font-serif font-black text-base sm:text-lg md:text-xl text-mexcharcoal leading-relaxed">
              {currentQuestion.sentence.split('________').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="underline underline-offset-4 decoration-4 decoration-mexred bg-white text-mexred px-2.5 py-1.5 rounded-lg font-mono font-black text-xs sm:text-sm md:text-base mx-1 border-2 border-mexcharcoal shadow-[2px_2px_0_rgba(0,0,0,1)]">
                      {hasAnswered ? currentQuestion.options[currentQuestion.correctIndex] : "________"}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </span>
            <button
              onClick={() => speakSentence(currentQuestion.sentence.replace('________', currentQuestion.options[currentQuestion.correctIndex]))}
              className="py-2.5 px-4 sm:py-1.5 sm:px-3 bg-white text-mexcharcoal border-2 border-mexcharcoal rounded-lg hover:bg-mexcream font-mono font-black text-xs sm:text-[10px] uppercase sm:ml-3 shrink-0 shadow-[2px_2px_0_rgba(0,0,0,1)] active:translate-y-0.5 active:shadow-none transition-all duration-75 text-center"
              title="Լսել բարձրաձայն"
            >
              🔊 Լսել
            </button>
          </div>

          <div className="text-xs sm:text-sm text-mexcharcoal/90 italic font-black font-sans pl-1 mt-1 block">
            👉 {currentQuestion.translationAr}
          </div>
        </div>

        {/* Options grid */}
        <div className="flex flex-col gap-2.5 mt-2">
          {currentQuestion.options.map((option, idx) => {
            const isCorrectOption = idx === currentQuestion.correctIndex;
            const isSelectedOption = idx === selectedOptionIdx;

            let buttonStyle = "bg-white hover:bg-mexcream text-mexcharcoal border-mexcharcoal brutal-shadow-sm active:translate-y-0.5 active:shadow-none";
            let suffixIcon = <span className="text-xs text-mexcharcoal/50 font-mono font-black">[{String.fromCharCode(65 + idx)}]</span>;

            if (hasAnswered) {
              if (isCorrectOption) {
                buttonStyle = "bg-emerald-100 border-mexgreen text-emerald-950 font-black shadow-[2px_2px_0_rgba(0,0,0,1)]";
                suffixIcon = <Check className="w-5 h-5 text-mexgreen stroke-[3.5]" />;
              } else if (isSelectedOption) {
                buttonStyle = "bg-red-100 border-mexred text-red-950 font-black shadow-[2px_2px_0_rgba(0,0,0,1)]";
                suffixIcon = <X className="w-5 h-5 text-mexred stroke-[3.5]" />;
              } else {
                buttonStyle = "bg-white/40 text-mexcharcoal/40 border-mexcharcoal/20 cursor-not-allowed";
              }
            }

            return (
              <button
                key={idx}
                disabled={hasAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`flex items-center justify-between text-left px-4 py-4 rounded-xl border-2 transition-all font-serif ${buttonStyle}`}
              >
                <span className="text-base sm:text-lg font-black uppercase tracking-tight">{option}</span>
                {suffixIcon}
              </button>
            );
          })}
        </div>

        {/* Description / Feedback Explanation toggle after answered */}
        <AnimatePresence>
          {hasAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-mexmaiz border-3 border-mexcharcoal rounded-xl p-4 text-xs sm:text-sm text-mexcharcoal leading-relaxed flex flex-col gap-1.5 mt-2 shadow-[2px_2px_0_rgba(0,0,0,1)] max-w-full"
            >
              <div className="font-serif font-black text-mexred uppercase flex items-center gap-1.5 text-xs sm:text-sm">
                <GraduationCap className="w-4 h-4 text-mexred stroke-[2.5]" />
                <span>ԳՐԱՄԱՏԻԿԱԿԱՆ ՊԱՐԶԱԲԱՆՈՒՄ</span>
              </div>
              <p className="font-sans font-black text-mexcharcoal">{currentQuestion.explanationAr}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next / Continuation button */}
        {hasAnswered && (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={handleNext}
            className="mt-3 bg-mexgreen hover:bg-emerald-600 text-white border-4 border-mexcharcoal px-6 py-3.5 rounded-xl font-serif font-black uppercase text-xs sm:text-sm flex items-center justify-center gap-2 brutal-shadow-sm active:translate-y-0.5 active:shadow-none transition-all duration-100"
          >
            <span>{currentIdx < QUEDAR_QUESTIONS.length - 1 ? "Հաջորդ Հարցը" : "Տեսնել Արդյունքները"}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.5]" />
          </motion.button>
        )}
      </div>
    </div>
  );
};
