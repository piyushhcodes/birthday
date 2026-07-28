import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';

export const HeartCollector = ({ onWin }: { onWin: () => void }) => {
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hearts, setHearts] = useState<{id: number, x: number, size: number, speed: number}[]>([]);

  const startGame = () => {
    setScore(0);
    setTimeLeft(20);
    setHearts([]);
    setIsPlaying(true);
  };

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsPlaying(false);
          if (score >= 15) {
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
      setHearts(prev => [...prev, { 
        id: Date.now(), 
        x: Math.random() * 80 + 10,
        size: Math.random() * 20 + 20,
        speed: Math.random() * 2 + 2
      }]);
    }, 600);
    return () => clearInterval(spawner);
  }, [isPlaying]);

  const collectHeart = (id: number, e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    setHearts(prev => prev.filter(h => h.id !== id));
    setScore(s => s + 1);
  };

  return (
    <div className="w-full h-[400px] bg-gradient-to-b from-[#FFF8F8] to-[#FFD6E8] rounded-xl border-4 border-white relative overflow-hidden flex flex-col items-center">
      {!isPlaying && timeLeft === 20 && (
        <div className="flex flex-col items-center justify-center h-full space-y-4">
          <div className="text-4xl animate-bounce">💖</div>
          <h3 className="font-display text-2xl text-[#FF4D6D]">Heart Collector!</h3>
          <p className="font-sans text-xs text-[#FF4D6D] opacity-70">Tap 15 hearts in 20s</p>
          <button onClick={startGame} className="px-6 py-2 bg-[#FF4D6D] text-white rounded-full font-sans shadow-md">Start</button>
        </div>
      )}

      {isPlaying && (
        <>
          <div className="absolute top-2 w-full px-4 flex justify-between font-sans text-sm text-[#FF4D6D] font-bold z-10">
            <span>Score: {score}</span>
            <span>Time: {timeLeft}s</span>
          </div>

          <div className="w-full h-full relative">
            <AnimatePresence>
              {hearts.map(h => (
                <motion.div
                  key={h.id}
                  className="absolute cursor-pointer"
                  style={{ left: `${h.x}%`, fontSize: `${h.size}px` }}
                  initial={{ top: '400px', scale: 0 }}
                  animate={{ top: '-50px', scale: 1 }}
                  exit={{ scale: 2, opacity: 0 }}
                  transition={{ duration: h.speed, ease: "linear" }}
                  onPointerDown={(e) => collectHeart(h.id, e)}
                  onAnimationComplete={() => setHearts(prev => prev.filter(heart => heart.id !== h.id))}
                >
                  💖
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </>
      )}

      {!isPlaying && timeLeft === 0 && (
        <div className="flex flex-col items-center justify-center h-full space-y-4 z-10 bg-white/50 inset-0 absolute backdrop-blur-sm">
          <h3 className="font-display text-3xl text-[#FF4D6D]">{score >= 15 ? 'Amazing! 🎉' : 'Time\'s Up!'}</h3>
          <p className="font-sans text-[#FF4D6D]">Collected: {score} 💖</p>
          <button onClick={startGame} className="px-6 py-2 bg-[#FFD6E8] text-[#FF4D6D] rounded-full font-sans">Play Again</button>
        </div>
      )}
    </div>
  );
};
