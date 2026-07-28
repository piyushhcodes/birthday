import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

import { CatchStrawberries } from '../games/CatchStrawberries';
import { FindHelloKitty } from '../games/FindHelloKitty';
import { HeartCollector } from '../games/HeartCollector';
import { DressUpKitty } from '../games/DressUpKitty';
import { MemoryMatch } from '../games/MemoryMatch';

type Game = 'catch' | 'find' | 'hearts' | 'dress' | 'memory';

const GAMES: { id: Game; label: string; icon: string; badge: string }[] = [
  { id: 'catch', label: 'Catch', icon: '🍓', badge: '🍓 Catcher' },
  { id: 'find', label: 'Find', icon: '🐱', badge: '🐱 Finder' },
  { id: 'hearts', label: 'Hearts', icon: '💖', badge: '💖 Collector' },
  { id: 'dress', label: 'Dress', icon: '🎀', badge: '🎀 Stylist' },
  { id: 'memory', label: 'Memory', icon: '🧩', badge: '🧩 Genius' },
];

export const FunSection = () => {
  const [activeGame, setActiveGame] = useState<Game>('catch');
  const [badges, setBadges] = useState<string[]>([]);

  const handleWin = (badge: string) => {
    if (!badges.includes(badge)) {
      setBadges([...badges, badge]);
    }
  };

  return (
    <div className="min-h-full w-full p-6 pt-10 pb-24 flex flex-col items-center">
      <motion.h2 
        className="text-3xl font-display text-[#FF4D6D] text-center mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Mini Games 🎮
      </motion.h2>

      {/* Badges Collection */}
      <div className="w-full max-w-[360px] bg-white rounded-xl p-4 shadow-sm border border-[#FFD6E8] mb-6 min-h-[80px]">
        <div className="text-xs font-sans text-[#FF4D6D] opacity-60 uppercase tracking-wider mb-2">
          Sticker Collection {badges.length}/{GAMES.length}
        </div>
        <div className="flex flex-wrap gap-2">
          {badges.length === 0 && (
            <span className="text-xs font-sans text-gray-400 italic">Win games to earn stickers!</span>
          )}
          <AnimatePresence>
            {badges.map(badge => (
              <motion.div 
                key={badge}
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                className="bg-[#FFF8F8] border border-[#FF4D6D] text-[#FF4D6D] text-[10px] font-sans font-bold px-2 py-1 rounded-full flex items-center shadow-sm"
              >
                {badge}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Game Tabs */}
      <div className="w-full max-w-[360px] flex overflow-x-auto no-scrollbar gap-2 mb-6 pb-2">
        {GAMES.map(game => (
          <button
            key={game.id}
            onClick={() => setActiveGame(game.id)}
            className={`flex-shrink-0 px-4 py-2 rounded-full font-sans text-sm font-medium transition-colors border ${
              activeGame === game.id 
                ? 'bg-[#FF4D6D] text-white border-[#FF4D6D] shadow-md' 
                : 'bg-white text-[#FF4D6D] border-[#FFD6E8]'
            }`}
          >
            {game.icon} {game.label}
          </button>
        ))}
      </div>

      {/* Active Game Area */}
      <div className="w-full max-w-[360px]">
        <AnimatePresence mode="wait">
          {activeGame === 'catch' && <motion.div key="catch" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><CatchStrawberries onWin={() => handleWin('🍓 Catcher')} /></motion.div>}
          {activeGame === 'find' && <motion.div key="find" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><FindHelloKitty onWin={() => handleWin('🐱 Finder')} /></motion.div>}
          {activeGame === 'hearts' && <motion.div key="hearts" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><HeartCollector onWin={() => handleWin('💖 Collector')} /></motion.div>}
          {activeGame === 'dress' && <motion.div key="dress" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><DressUpKitty onWin={() => handleWin('🎀 Stylist')} /></motion.div>}
          {activeGame === 'memory' && <motion.div key="memory" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}><MemoryMatch onWin={() => handleWin('🧩 Genius')} /></motion.div>}
        </AnimatePresence>
      </div>
    </div>
  );
};
