import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';

export const CatchStrawberries = ({ onWin }: { onWin: () => void }) => {
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [strawberries, setStrawberries] = useState<{id: number, x: number}[]>([]);
  const [basketX, setBasketX] = useState(50);

  const startGame = () => {
    setScore(0);
    setMissed(0);
    setTimeLeft(30);
    setStrawberries([]);
    setIsPlaying(true);
    setGameOver(false);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          setGameOver(true);
          if (score >= 10) {
             triggerConfetti();
             onWin();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, score, onWin]);

  useEffect(() => {
    if (!isPlaying) return;
    const spawner = setInterval(() => {
      setStrawberries(prev => [...prev, { id: Date.now(), x: Math.random() * 80 + 10 }]);
    }, 800);
    return () => clearInterval(spawner);
  }, [isPlaying]);

  useEffect(() => {
    if (missed >= 3) {
      setIsPlaying(false);
      setGameOver(true);
    }
  }, [missed]);

  const catchStrawberry = (id: number) => {
    setStrawberries(prev => prev.filter(s => s.id !== id));
    setScore(s => s + 1);
  };

  const missStrawberry = (id: number) => {
    setStrawberries(prev => prev.filter(s => s.id !== id));
    setMissed(m => m + 1);
  };

  return (
    <div className="w-full h-[400px] bg-[#FFF8F8] rounded-xl border-4 border-[#FFD6E8] relative overflow-hidden flex flex-col items-center">
      {!isPlaying && !gameOver && (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className="text-4xl">🍓</div>
          <h3 className="font-display text-2xl text-[#FF4D6D]">Catch 10 Strawberries!</h3>
          <p className="font-sans text-xs text-[#FF4D6D] opacity-70">Don't miss 3!</p>
          <button onClick={startGame} className="px-6 py-2 bg-[#FF4D6D] text-white rounded-full font-sans shadow-md">Play</button>
        </div>
      )}

      {isPlaying && (
        <>
          <div className="absolute top-2 w-full px-4 flex justify-between font-sans text-sm text-[#FF4D6D] font-bold z-10">
            <span>Score: {score}</span>
            <span>Time: {timeLeft}s</span>
            <span>Missed: {missed}/3</span>
          </div>

          <div 
            className="w-full h-full relative"
            onPointerMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = ((e.clientX - rect.left) / rect.width) * 100;
              setBasketX(Math.max(10, Math.min(90, x)));
            }}
          >
            {strawberries.map(s => (
              <motion.div
                key={s.id}
                className="absolute text-2xl"
                initial={{ top: -40, left: `${s.x}%` }}
                animate={{ top: '400px' }}
                transition={{ duration: 2, ease: "linear" }}
                onUpdate={(latest) => {
                   if (typeof latest.top === 'string' && parseInt(latest.top) > 340 && parseInt(latest.top) < 380) {
                      // Check collision
                      if (Math.abs(s.x - basketX) < 15) {
                         catchStrawberry(s.id);
                      }
                   }
                }}
                onAnimationComplete={() => missStrawberry(s.id)}
              >
                🍓
              </motion.div>
            ))}

            <motion.div 
              className="absolute bottom-4 text-4xl -translate-x-1/2 drop-shadow-md"
              style={{ left: `${basketX}%` }}
            >
              🧺
            </motion.div>
          </div>
        </>
      )}

      {gameOver && (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <h3 className="font-display text-3xl text-[#FF4D6D]">{score >= 10 ? 'You Won! 🎉' : 'Game Over 🥺'}</h3>
          <p className="font-sans text-[#FF4D6D]">Score: {score}</p>
          <button onClick={startGame} className="px-6 py-2 bg-[#FFD6E8] text-[#FF4D6D] rounded-full font-sans">Play Again</button>
        </div>
      )}
    </div>
  );
};
