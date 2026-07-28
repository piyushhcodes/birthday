import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerSideConfetti } from '../components/Confetti';
import { FloatingHearts } from '../components/FloatingHearts';

export const CakeCutScene = ({ onComplete }: { onComplete: () => void }) => {
  const [isCut, setIsCut] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const handleDrag = (event: any, info: any) => {
    if (!isCut && info.offset.x > 100) {
      setIsCut(true);
      triggerSideConfetti();
      setTimeout(() => setShowContinue(true), 2500);
    }
  };

  return (
    <motion.div 
      className="fixed inset-0 bg-[#FFF8F8] flex flex-col items-center justify-center overflow-hidden z-20 touch-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      ref={containerRef}
    >
      <FloatingHearts count={25} />

      <AnimatePresence>
        {!isCut && (
          <motion.div 
            className="absolute top-20 text-2xl font-display text-[#FF4D6D] drop-shadow-md z-40 text-center px-4"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            exit={{ opacity: 0 }}
          >
            Swipe across the cake to cut it!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Birthday Cake Container (Interactive) */}
      <div className="relative w-64 h-72 z-20 flex flex-col items-center justify-end">
        
        {/* Left Half */}
        <motion.div 
          className="absolute left-0 w-32 h-full overflow-hidden flex flex-col justify-end items-end z-20"
          animate={isCut ? { x: -80, opacity: 0.8 } : { x: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          {/* Inner Cake Filling reveal via background layer behind it, or just slide apart */}
          <div className="w-64 h-full relative right-[-128px] flex flex-col justify-end items-center">
            {/* Top Tier */}
            <div className="w-40 h-16 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-20 shadow-md">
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
            <div className="w-64 h-24 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-0 -mt-4 shadow-md flex items-center justify-center overflow-hidden">
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
            </div>
          </div>
        </motion.div>

        {/* Right Half */}
        <motion.div 
          className="absolute right-0 w-32 h-full overflow-hidden flex flex-col justify-end items-start z-20"
          animate={isCut ? { x: 80, opacity: 0.8 } : { x: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <div className="w-64 h-full relative left-[-128px] flex flex-col justify-end items-center">
            {/* Top Tier */}
            <div className="w-40 h-16 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-20 shadow-md">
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
            <div className="w-64 h-24 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-0 -mt-4 shadow-md flex items-center justify-center overflow-hidden">
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
               <div className="w-4 h-4 rounded-full bg-[#FF4D6D] mx-2"></div>
            </div>
          </div>
        </motion.div>

        {/* Drag Target Overlay */}
        {!isCut && (
          <motion.div 
            className="absolute inset-0 z-50 flex items-center"
            drag="x"
            dragConstraints={{ left: 0, right: 200 }}
            dragElastic={0}
            dragMomentum={false}
            onDrag={handleDrag}
          >
            <motion.div 
              className="w-16 h-16 rounded-full bg-white/50 backdrop-blur-sm border-2 border-[#FF4D6D] flex items-center justify-center shadow-lg -ml-8"
              animate={{ x: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              👉
            </motion.div>
          </motion.div>
        )}

        {/* Plate */}
        <div className="w-72 h-8 bg-gray-100 rounded-full border-b-4 border-gray-300 z-10 shadow-xl absolute bottom-0"></div>
        
        {/* Inside filling reveal */}
        <motion.div 
          className="absolute bottom-4 w-16 h-32 bg-[#FFD6E8] z-10 flex flex-col items-center justify-center overflow-hidden opacity-0"
          animate={isCut ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="w-full h-8 bg-[#FF4D6D] mb-2"></div>
          <div className="w-full h-8 bg-[#FF4D6D] mb-2"></div>
          <div className="text-xl">🍓</div>
        </motion.div>

      </div>

      {/* Balloons */}
      <AnimatePresence>
        {isCut && (
          <>
            <motion.div className="absolute bottom-0 left-10 text-6xl z-0" initial={{ y: '100vh' }} animate={{ y: '-100vh' }} transition={{ duration: 6, ease: "linear" }}>🎈</motion.div>
            <motion.div className="absolute bottom-0 right-20 text-6xl z-0" initial={{ y: '100vh' }} animate={{ y: '-100vh' }} transition={{ duration: 5, ease: "linear", delay: 0.5 }}>🎈</motion.div>
            <motion.div className="absolute bottom-0 left-32 text-6xl z-0" initial={{ y: '100vh' }} animate={{ y: '-100vh' }} transition={{ duration: 7, ease: "linear", delay: 0.2 }}>🎈</motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="absolute bottom-20 z-50">
        <AnimatePresence>
          {showContinue && (
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="px-8 py-4 bg-[#FF4D6D] text-white font-sans text-xl rounded-full shadow-lg border-2 border-white"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onComplete}
            >
              Enter My World ✨
            </motion.button>
          )}
        </AnimatePresence>
      </div>

    </motion.div>
  );
};
