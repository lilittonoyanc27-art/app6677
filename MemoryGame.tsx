/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Trophy, Sparkles, AlertCircle, HelpCircle } from 'lucide-react';
import { REFLEXIVE_VERBS_DATA } from './verbsData';
import { ErnestoCharacter } from './ErnestoCharacter';
import { sounds } from './SoundManager';

interface CardItem {
  id: string;
  pairId: string; // The common verb/conjugation key
  type: 'spanish' | 'armenian';
  text: string;
  isFlipped: boolean;
  isMatched: boolean;
  verbInfinitive: string;
}

export function MemoryGame() {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [turns, setTurns] = useState(0);
  const [matchesCount, setMatchesCount] = useState(0);
  const [ernestoMood, setErnestoMood] = useState<'welcome' | 'happy' | 'sad' | 'thinking' | 'victory'>('welcome');
  const [ernestoSpeech, setErnestoSpeech] = useState(
    "¡Hola! 🤠 Սա խաղաքարտերի համընկնման խաղն է։ Գտի՛ր իսպաներեն անդրադարձ բայի ձևի և դրա ճիշտ հայերեն թարգմանության զույգը։"
  );
  const [gameCompleted, setGameCompleted] = useState(false);

  // Initialize the game
  const restartGame = () => {
    // Select 6 random distinct conjugations from across our database
    const pool: { spanish: string; armenian: string; infinitive: string; pairId: string }[] = [];
    
    // Shuffle the verbs array
    const shuffledVerbs = [...REFLEXIVE_VERBS_DATA].sort(() => Math.random() - 0.5);
    
    // For each verb, pick a random conjugation
    shuffledVerbs.forEach((verb) => {
      const randomConj = verb.conjugations[Math.floor(Math.random() * verb.conjugations.length)];
      pool.push({
        spanish: `${randomConj.pronoun} ${randomConj.reflexive} ${randomConj.spanish.replace(randomConj.reflexive + ' ', '')}`,
        armenian: randomConj.armenian,
        infinitive: verb.infinitive,
        pairId: `${verb.id}_${randomConj.pronoun}`,
      });
    });

    // Take upper 6 unique items to keep it compact and fun
    const selectedPairs = pool.slice(0, 6);

    const newCards: CardItem[] = [];
    selectedPairs.forEach((pair, idx) => {
      // Spanish version
      newCards.push({
        id: `es_${idx}_${pair.pairId}`,
        pairId: pair.pairId,
        type: 'spanish',
        text: pair.spanish,
        isFlipped: false,
        isMatched: false,
        verbInfinitive: pair.infinitive,
      });
      // Armenian version
      newCards.push({
        id: `hy_${idx}_${pair.pairId}`,
        pairId: pair.pairId,
        type: 'armenian',
        text: pair.armenian,
        isFlipped: false,
        isMatched: false,
        verbInfinitive: pair.infinitive,
      });
    });

    // Shuffle cards
    const shuffledCards = newCards.sort(() => Math.random() - 0.5);
    
    setCards(shuffledCards);
    setSelectedIndices([]);
    setTurns(0);
    setMatchesCount(0);
    setGameCompleted(false);
    setErnestoMood('welcome');
    setErnestoSpeech(
      "🤠 Գերազանց է։ Քարտերը խառնված են։ Ընտրի՛ր առաջին քարտը և սկսի՛ր փնտրել զույգը։ ¡Que tengas suerte!"
    );
  };

  useEffect(() => {
    restartGame();
  }, []);

  const handleCardClick = (index: number) => {
    // If we've already selected two, or clicking already flipped/matched card -> do nothing
    if (selectedIndices.length >= 2 || cards[index].isFlipped || cards[index].isMatched) return;

    sounds.pop();
    
    // Flip card
    const updatedCards = [...cards];
    updatedCards[index].isFlipped = true;
    setCards(updatedCards);

    const nextSelected = [...selectedIndices, index];
    setSelectedIndices(nextSelected);

    if (nextSelected.length === 2) {
      setTurns(prev => prev + 1);
      const [firstIdx, secondIdx] = nextSelected;
      const firstCard = cards[firstIdx];
      const secondCard = cards[secondIdx];

      // Check for match
      if (firstCard.pairId === secondCard.pairId && firstCard.type !== secondCard.type) {
        // MATCH SUCCESS
        setTimeout(() => {
          sounds.success();
          const matchedCards = updatedCards.map((c, i) => {
            if (i === firstIdx || i === secondIdx) {
              return { ...c, isMatched: true };
            }
            return c;
          });
          setCards(matchedCards);
          setSelectedIndices([]);
          
          const newMatchesCount = matchesCount + 1;
          setMatchesCount(newMatchesCount);

          // Custom fun compliments
          const compliments = [
            `¡Increíble! 🎉 «${firstCard.type === 'spanish' ? firstCard.text : secondCard.text}»-ը ճիշտ զուգորդվեց:`,
            "¡Excelente! 🤩 Դուք հիանալի հիշողություն ունեք:",
            "¡Eso es! 🍬 Դու արդեն իսկական վարպետ ես դառնում:",
            "¡Muy bien! 🤠 Էռնեստոն հիանում է քո արդյունքներով:"
          ];
          setErnestoSpeech(compliments[Math.floor(Math.random() * compliments.length)]);
          setErnestoMood('happy');

          if (newMatchesCount === 6) {
            setGameCompleted(true);
            setErnestoMood('victory');
            setErnestoSpeech(
              `📖 ¡Victoria total! 🏆 Դու գտար բոլոր 6 զույգերը ընդամենը ${turns + 1} քայլով։ Դու հիանալի տիրապետում ես անդրադարձ բայերի խոնարհմանը։`
            );
            setTimeout(() => {
              sounds.fiestaTrumpet();
            }, 200);
          }
        }, 600);
      } else {
        // MATCH FAIL
        setErnestoMood('thinking');
        setTimeout(() => {
          sounds.fail();
          
          // Unflip cards
          const clearedCards = [...cards];
          clearedCards[firstIdx].isFlipped = false;
          clearedCards[secondIdx].isFlipped = false;
          setCards(clearedCards);
          setSelectedIndices([]);

          const fails = [
            "¡Ay caramba! 🤠 Սրանք զույգ չեն։ Փորձի՛ր նորից։",
            "Մոտ էր, բայց ոչ։ 💡 Կենտրոնացի՛ր դերանունների վրա (me, te, se, nos, os, se):",
            "😔 Ուշադիր եղի՛ր նշանակությանը։ Փորձի՛ր այլ քարտեր:",
          ];
          setErnestoSpeech(fails[Math.floor(Math.random() * fails.length)]);
          setErnestoMood('sad');
        }, 1200);
      }
    }
  };

  if (gameCompleted) {
    return (
      <div className="bg-white border-4 border-mexcharcoal rounded-2xl p-8 brutal-shadow flex flex-col items-center justify-center text-center gap-6 max-w-full">
        <div className="text-7xl animate-bounce drop-shadow-[2px_2px_0_rgba(0,0,0,1)]">🏆🥳🇲🇽</div>
        <h3 className="text-4xl font-serif font-black text-mexcharcoal uppercase tracking-tight">¡FIESTA COMPLETA!</h3>
        
        <div className="bg-mexmaiz border-4 border-mexcharcoal rounded-2xl p-4 shadow-[4px_4px_0_rgba(0,0,0,1)] w-full max-w-md">
          <ErnestoCharacter mood="victory" speechBubble={ernestoSpeech} />
        </div>

        <p className="text-base font-sans font-black text-mexcharcoal/90 max-w-md leading-relaxed mt-2">
          Շնորհավորո՛ւմ ենք։ Դուք բոլոր խաղաքարտերը ճիշտ զուգակցեցիք <span className="bg-mexyellow text-mexred border-2 border-mexcharcoal px-2 py-0.5 rounded-lg font-mono font-black">{turns}</span> քայլում:
        </p>

        <button
          onClick={restartGame}
          className="bg-mexyellow hover:bg-amber-400 border-4 border-mexcharcoal text-mexcharcoal rounded-xl font-serif font-black uppercase px-8 py-3.5 text-sm brutal-shadow active:translate-y-0.5 active:shadow-none transition-all duration-100"
        >
          Խաղալ Նորից (Reestablecer)
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 max-w-full">
      {/* Cartoon Host Panel (Left on Desktop, Top on Mobile) */}
      <div className="md:col-span-4 flex flex-col items-center justify-start gap-4 bg-white border-4 border-mexcharcoal rounded-2xl p-4 brutal-shadow h-fit">
        <ErnestoCharacter mood={ernestoMood} speechBubble={ernestoSpeech} />
        
        {/* Game Stats */}
        <div className="w-full flex md:flex-col justify-between gap-3 text-xs font-mono font-black border-t-3 border-mexcharcoal/10 pt-4 mt-2">
          <div className="flex-1 bg-mexyellow border-3 border-mexcharcoal rounded-xl py-2.5 px-3 text-center uppercase shadow-[2.5px_2.5px_0_rgba(0,0,0,1)]">
            <div className="text-[10px] text-mexcharcoal/60">Քայլեր</div>
            <div className="text-base text-mexcharcoal font-black">{turns}</div>
          </div>
          <div className="flex-1 bg-mexcream border-3 border-mexcharcoal rounded-xl py-2.5 px-3 text-center uppercase shadow-[2.5px_2.5px_0_rgba(0,0,0,1)]">
            <div className="text-[10px] text-mexred">Գտնված զույգեր</div>
            <div className="text-base text-mexred font-black">{matchesCount} / 6</div>
          </div>
        </div>

        <button
          onClick={restartGame}
          className="w-full bg-mexgreen hover:bg-emerald-600 text-white border-4 border-mexcharcoal py-3 rounded-xl font-serif font-black uppercase text-xs tracking-wider brutal-shadow-sm active:translate-y-0.5 active:shadow-none flex items-center justify-center gap-2 transition-all mt-1"
        >
          <RefreshCw className="w-4 h-4" />
          <span>ՆՈՐԻՑ ԽԱՌՆԵԼ</span>
        </button>
      </div>

      {/* Matching Grid Panel (Right) */}
      <div className="md:col-span-8 bg-white border-4 border-mexcharcoal rounded-2xl p-4 md:p-6 brutal-shadow flex flex-col gap-4 max-w-full overflow-hidden">
        <div className="flex justify-between items-center">
          <span className="text-xs uppercase tracking-widest font-mono text-mexred font-black flex items-center gap-1.5 pl-0.5">
            <Sparkles className="w-4 h-4 fill-mexyellow text-mexcharcoal" />
            <span>ԶՈՒՅԳԵՐԻ ՈՐՈՆՈՒՄ (EMPAREJAR)</span>
          </span>
          <span className="text-[10px] bg-mexcharcoal text-white font-mono font-black uppercase px-2 py-1 rounded border-2 border-mexcharcoal">
            12 քարտ
          </span>
        </div>

        {/* The Card Grid - responsive layout */}
        <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-3 bg-mexmaiz border-4 border-mexcharcoal rounded-2xl p-3 md:p-5 shadow-[4px_4px_0_rgba(0,0,0,1)] relative select-none">
          {cards.map((card, idx) => {
            const isSelected = selectedIndices.includes(idx);
            const isFlippedOrMatched = card.isFlipped || card.isMatched;

            return (
              <motion.div
                key={card.id}
                whileHover={!isFlippedOrMatched ? { scale: 1.03 } : {}}
                whileTap={!isFlippedOrMatched ? { scale: 0.97 } : {}}
                onClick={() => handleCardClick(idx)}
                className={`relative aspect-[4/3] cursor-pointer rounded-xl border-3 border-mexcharcoal transition-all font-sans duration-150 shadow-[3px_3px_0_rgba(0,0,0,1)] ${
                  card.isMatched
                    ? 'bg-emerald-100/70 border-emerald-700/50 opacity-40 cursor-default shadow-none pointer-events-none'
                    : isFlippedOrMatched
                    ? card.type === 'spanish'
                      ? 'bg-white'
                      : 'bg-mexcream'
                    : 'bg-mexred hover:bg-mexred/90'
                }`}
              >
                {/* Back card design (Flipped = False) */}
                {!isFlippedOrMatched ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-1">
                    <span className="text-2xl md:text-3xl text-mexyellow filter drop-shadow-[1px_1px_0_rgba(0,0,0,0.8)]">🇲🇽</span>
                    <span className="text-[9px] font-mono font-black text-white uppercase tracking-wider mt-1 opacity-90 hidden sm:inline">
                      VERBOS
                    </span>
                  </div>
                ) : (
                  /* Front card design (Flipped = True / Matched) */
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
                    <span className={`text-[10px] md:text-xs font-serif font-black ${card.type === 'spanish' ? 'text-mexred' : 'text-mexgreen'} uppercase tracking-tighter mb-0.5 opacity-70`}>
                      {card.type === 'spanish' ? 'испанский' : 'армянский'}
                    </span>
                    <div className="font-sans font-black text-xs md:text-sm lg:text-base text-mexcharcoal break-words w-full px-1 line-clamp-3 uppercase leading-tight tracking-tight">
                      {card.text}
                    </div>
                    {card.isMatched && (
                      <span className="text-xs mt-1 text-mexgreen font-sans font-black inline-block">✓</span>
                    )}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Simple Grammar Helper Tooltip */}
        <div className="bg-mexcream/40 border-2 border-dashed border-mexcharcoal/30 rounded-xl p-3 flex gap-2.5 items-start mt-1">
          <HelpCircle className="w-5 h-5 text-mexcharcoal/60 shrink-0 mt-0.5" />
          <p className="text-[11px] font-sans font-semibold text-mexcharcoal/80 leading-relaxed md:text-xs">
            <strong>ՕԳՆՈՒԹՅՈՒՆ:</strong> Իսպաներեն բայերն ունեն 6 խոնարհման ձևեր՝ համապատասխանաբար անդրադարձ դերանուններով։ Օրինակ՝ <strong>me</strong> (ես), <strong>te</strong> (դու), <strong>se</strong> (նա/նրանք/Usted), <strong>nos</strong> (մենք), <strong>os</strong> (դուք)։ Ոլորի՛ր քարտերը զույգ առ զույգ:
          </p>
        </div>
      </div>
    </div>
  );
}
