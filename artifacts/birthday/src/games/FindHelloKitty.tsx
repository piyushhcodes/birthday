import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';

const EMOJIS = ['🐻', '🐰', '🐶', '🐼', '🦊', '🐨', '🐯', '🐷', '🐱'];

export const FindHelloKitty = ({ onWin }: { onWin: () => void }) => {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [won, setWon] = useState(false);

  const initGame = () => {
    const shuffled = [...EMOJIS].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setWon(false);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleFlip = (index: number) => {
    if (won || flipped.includes(index)) return;
    
    setFlipped([...flipped, index]);
    
    if (cards[index] === '🐱') {
      setWon(true);
      triggerConfetti();
      onWin();
    } else {
      setTimeout(() => {
        setFlipped(prev => prev.filter(i => i !== index));
      }, 800);
    }
  };

  return (
    <div className="w-full h-[400px] bg-[#FFF8F8] rounded-xl border-4 border-[#FFD6E8] flex flex-col items-center justify-center p-4 relative">
      <h3 className="font-display text-2xl text-[#FF4D6D] mb-4">Find Hello Kitty! 🎀</h3>
      
      <div className="grid grid-cols-3 gap-3">
        {cards.map((emoji, i) => (
          <div 
            key={i} 
            className="w-16 h-16 relative cursor-pointer"
            onClick={() => handleFlip(i)}
          >
            <motion.div 
              className="absolute inset-0 bg-[#F8BBD9] rounded-lg border-2 border-[#FF4D6D] flex items-center justify-center shadow-sm"
              animate={{ rotateY: flipped.includes(i) || won ? 180 : 0 }}
              transition={{ duration: 0.4 }}
              style={{ backfaceVisibility: 'hidden' }}
            >
              <span className="text-xl">🎀</span>
            </motion.div>
            
            <motion.div 
              className="absolute inset-0 bg-white rounded-lg border-2 border-[#FFD6E8] flex items-center justify-center text-3xl shadow-sm"
              initial={{ rotateY: 180 }}
              animate={{ rotateY: flipped.includes(i) || won ? 0 : 180 }}
              transition={{ duration: 0.4 }}
              style={{ backfaceVisibility: 'hidden' }}
            >
              {emoji}
            </motion.div>
          </div>
        ))}
      </div>

      {won && (
        <motion.div 
          className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-6xl mb-4">🐱</div>
          <h3 className="font-display text-3xl text-[#FF4D6D] mb-4">Found Her! 🎉</h3>
          <button onClick={initGame} className="px-6 py-2 bg-[#FF4D6D] text-white rounded-full font-sans shadow-md">Play Again</button>
        </motion.div>
      )}
    </div>
  );
};
