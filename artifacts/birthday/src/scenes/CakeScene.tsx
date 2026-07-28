import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';
import { FloatingHearts } from '../components/FloatingHearts';
import { Strawberry } from '../components/Strawberry';

export const CakeScene = ({ onComplete }: { onComplete: () => void }) => {
  const [candlesLit, setCandlesLit] = useState([true, true, true, true, true]);
  const [blown, setBlown] = useState(false);
  const [showContinue, setShowContinue] = useState(false);

  const handleBlow = () => {
    if (blown) return;
    setBlown(true);

    // Stagger extinguish candles
    [0, 1, 2, 3, 4].forEach((i) => {
      setTimeout(() => {
        setCandlesLit(prev => {
          const next = [...prev];
          next[i] = false;
          return next;
        });
      }, i * 300);
    });

    // After all candles are out, fire confetti and show continue
    setTimeout(() => {
      triggerConfetti();
    }, 1600);

    setTimeout(() => {
      setShowContinue(true);
    }, 2200);
  };

  return (
    <motion.div
      className="fixed inset-0 bg-[#FFF8F8] flex flex-col items-center justify-center overflow-hidden z-30"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingHearts count={15} />

      {/* Kittens */}
      <motion.div
        className="absolute left-4 bottom-[40%] text-5xl z-10"
        animate={blown ? { y: [0, -20, 0], rotate: [-10, 10, -10] } : { y: [0, -5, 0] }}
        transition={blown ? { duration: 0.5, repeat: Infinity } : { duration: 2, repeat: Infinity }}
      >
        🐱
      </motion.div>
      <motion.div
        className="absolute right-4 bottom-[40%] text-5xl z-10"
        animate={blown ? { y: [0, -20, 0], rotate: [10, -10, 10] } : { y: [0, -5, 0] }}
        transition={blown ? { duration: 0.5, repeat: Infinity, delay: 0.1 } : { duration: 2, repeat: Infinity, delay: 0.5 }}
      >
        🐱
      </motion.div>

      {/* Birthday Cake */}
      <div className="relative w-64 h-72 z-20 flex flex-col items-center justify-end">
        {/* Candles */}
        <div className="absolute top-4 w-40 flex justify-between px-2 z-30">
          {candlesLit.map((isLit, i) => (
            <div key={i} className="relative w-2 h-12 bg-white border-2 border-pink-200 rounded-t-sm flex flex-col items-center">
              <AnimatePresence>
                {isLit && (
                  <motion.div
                    className="absolute -top-6 w-4 h-6 bg-orange-400 rounded-[50%_50%_20%_20%] origin-bottom shadow-[0_0_10px_#FFA500]"
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ scale: [1, 1.1, 0.9, 1], rotate: [-5, 5, -3, 3, 0], opacity: [0.8, 1, 0.8] }}
                    exit={{ opacity: 0, scale: 0, y: -10, transition: { duration: 0.4 } }}
                    transition={{ duration: 0.6, repeat: Infinity }}
                  />
                )}
              </AnimatePresence>
              <AnimatePresence>
                {!isLit && (
                  <motion.div
                    className="absolute -top-4 w-2 h-8 rounded-full blur-sm"
                    style={{ background: 'rgba(180,180,180,0.6)' }}
                    initial={{ opacity: 0.8, y: 0, x: 0, scaleX: 1 }}
                    animate={{ opacity: 0, y: -40, x: i % 2 === 0 ? -8 : 8, scaleX: 2 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                )}
              </AnimatePresence>
              <div className="w-full h-2 bg-[#FF4D6D] mt-2 skew-y-6"></div>
              <div className="w-full h-2 bg-[#FF4D6D] mt-2 skew-y-6"></div>
            </div>
          ))}
        </div>

        {/* Top Tier */}
        <div className="w-40 h-16 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-20 shadow-md">
          <div className="absolute -top-4 -left-2 w-10 h-10"><Strawberry /></div>
          <div className="absolute -top-4 right-0 w-10 h-10"><Strawberry /></div>
          <div className="absolute top-0 w-full flex">
            <div className="w-8 h-6 bg-white rounded-b-full"></div>
            <div className="w-10 h-8 bg-white rounded-b-full"></div>
            <div className="w-8 h-5 bg-white rounded-b-full"></div>
            <div className="w-14 h-7 bg-white rounded-b-full"></div>
          </div>
        </div>

        {/* Middle Tier */}
        <div className="w-52 h-20 bg-[#FFD6E8] rounded-[20px] border-4 border-white relative z-10 -mt-4 shadow-md flex items-center justify-center">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-[#FF4D6D]">
            <span className="text-xl">🐱</span>
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="w-64 h-24 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-0 -mt-4 shadow-md">
          <div className="absolute top-1/2 w-full flex justify-around px-4">
            {[0,1,2,3,4].map(i => (
              <div key={i} className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
            ))}
          </div>
        </div>

        {/* Plate */}
        <div className="w-72 h-8 bg-gray-100 rounded-full border-b-4 border-gray-300 -mt-4 z-[-1] shadow-xl"></div>
      </div>

      {/* Happy Birthday text */}
      <AnimatePresence>
        {blown && (
          <motion.div
            className="absolute top-20 text-3xl font-display text-[#FF4D6D] drop-shadow-md z-40 text-center px-4"
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            Happy Birthday!! 🎂
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom action area */}
      <div className="mt-10 flex flex-col items-center gap-4 z-40">

        {/* Blow button — only shown before blown */}
        {!blown && (
          <motion.button
            className="px-8 py-4 bg-[#FF4D6D] text-white font-sans text-xl rounded-full shadow-lg border-2 border-white"
            style={{ animation: 'float-btn 2s ease-in-out infinite' }}
            whileTap={{ scale: 0.93 }}
            onTapStart={handleBlow}
            onClick={handleBlow}
          >
            Blow the Candles 🕯️
          </motion.button>
        )}

        {/* Speech bubble — shown after blow */}
        <AnimatePresence>
          {blown && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center gap-4 mt-2"
            >
              <div className="bg-white p-4 rounded-2xl shadow-md border-2 border-[#FFD6E8] relative mx-6 text-center">
                <p className="font-sans text-[#FF4D6D] font-medium">
                  Yayy!! Now cut the cake with your finger! 🍓
                </p>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-[#FFD6E8] rotate-45"></div>
              </div>

              <AnimatePresence>
                {showContinue && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, type: 'spring' }}
                    className="px-8 py-3 bg-[#FF4D6D] text-white font-sans text-lg rounded-full shadow-lg mt-2"
                    whileTap={{ scale: 0.95 }}
                    onClick={onComplete}
                  >
                    Continue ✨
                  </motion.button>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style>{`
        @keyframes float-btn {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
      `}</style>
    </motion.div>
  );
};
