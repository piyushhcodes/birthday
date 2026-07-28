import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';

const SYMBOLS = ['🍓', '🎂', '🐱', '🎀', '❤️', '🌸', '🎁', '💫'];

export const MemoryMatch = ({ onWin }: { onWin: () => void }) => {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const initGame = () => {
    const deck = [...SYMBOLS, ...SYMBOLS].sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleFlip = (index: number) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(index)) return;
    
    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);
    
    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, ...newFlipped]);
        setFlipped([]);
        if (matched.length + 2 === cards.length) {
          setTimeout(() => {
            triggerConfetti();
            onWin();
          }, 500);
        }
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full h-[400px] bg-[#FFF8F8] rounded-xl border-4 border-[#FFD6E8] flex flex-col items-center p-4">
      <div className="flex justify-between w-full mb-4 px-2">
        <h3 className="font-display text-2xl text-[#FF4D6D]">Memory Match 🧩</h3>
        <span className="font-sans text-sm text-[#FF4D6D] font-bold mt-2">Moves: {moves}</span>
      </div>

      <div className="grid grid-cols-4 gap-2 w-full max-w-[280px]">
        {cards.map((symbol, i) => {
          const isRevealed = flipped.includes(i) || matched.includes(i);
          return (
            <div 
              key={i} 
              className="aspect-square relative cursor-pointer"
              onClick={() => handleFlip(i)}
            >
              <motion.div 
                className="absolute inset-0 bg-[#F8BBD9] rounded-lg border-2 border-[#FF4D6D] flex items-center justify-center shadow-sm"
                animate={{ rotateY: isRevealed ? 180 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ backfaceVisibility: 'hidden' }}
              >
                <span className="text-[#FF4D6D] font-display text-lg opacity-50">?</span>
              </motion.div>
              
              <motion.div 
                className={`absolute inset-0 bg-white rounded-lg border-2 border-[#FFD6E8] flex items-center justify-center text-3xl shadow-sm ${matched.includes(i) ? 'opacity-50' : ''}`}
                initial={{ rotateY: 180 }}
                animate={{ rotateY: isRevealed ? 0 : 180 }}
                transition={{ duration: 0.4 }}
                style={{ backfaceVisibility: 'hidden' }}
              >
                {symbol}
              </motion.div>
            </div>
          );
        })}
      </div>

      {matched.length === cards.length && matched.length > 0 && (
        <motion.div 
          className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 rounded-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <h3 className="font-display text-4xl text-[#FF4D6D] mb-4">You did it! 🎀</h3>
          <p className="font-sans text-[#FF4D6D] mb-4">Moves: {moves}</p>
          <button onClick={initGame} className="px-6 py-2 bg-[#FF4D6D] text-white rounded-full font-sans shadow-md">Play Again</button>
        </motion.div>
      )}
    </div>
  );
};
