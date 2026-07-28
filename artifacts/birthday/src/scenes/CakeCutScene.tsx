import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerSideConfetti } from '../components/Confetti';
import { FloatingHearts } from '../components/FloatingHearts';

export const CakeCutScene = ({ onComplete }: { onComplete: () => void }) => {
  const [isCut, setIsCut] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [cutLineX, setCutLineX] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const cakeRef = useRef<HTMLDivElement>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent | React.TouchEvent) => {
    if (isCut) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.PointerEvent).clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : (e as React.PointerEvent).clientY;
    startXRef.current = clientX;
    startYRef.current = clientY;
    setIsDragging(true);
  }, [isCut]);

  const handlePointerMove = useCallback((e: React.PointerEvent | React.TouchEvent) => {
    if (!isDragging || isCut) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : (e as React.PointerEvent).clientX;
    const rect = cakeRef.current?.getBoundingClientRect();
    if (rect) {
      const relX = ((clientX - rect.left) / rect.width) * 100;
      setCutLineX(Math.max(5, Math.min(95, relX)));
    }
  }, [isDragging, isCut]);

  const handlePointerUp = useCallback((e: React.PointerEvent | React.TouchEvent) => {
    if (!isDragging || isCut) return;
    const clientX = 'changedTouches' in e ? e.changedTouches[0].clientX : (e as React.PointerEvent).clientX;
    const dx = clientX - startXRef.current;
    setIsDragging(false);

    // Trigger cut if swiped at least 50px horizontally
    if (Math.abs(dx) > 50) {
      setIsCut(true);
      setCutLineX(null);
      triggerSideConfetti();
      setTimeout(() => setShowContinue(true), 2800);
    } else {
      setCutLineX(null);
    }
  }, [isDragging, isCut]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#FFF8F8] flex flex-col items-center justify-center overflow-hidden z-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingHearts count={20} />

      {/* Instruction */}
      <AnimatePresence>
        {!isCut && (
          <motion.div
            className="absolute top-16 z-40 text-center px-6"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
            exit={{ opacity: 0 }}
          >
            <p className="text-2xl font-display text-[#FF4D6D] drop-shadow-sm">
              Swipe across the cake ✂️
            </p>
            <p className="text-sm font-sans text-[#FF4D6D]/70 mt-1">
              Drag your finger left → right
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cake with touch zone */}
      <div
        ref={cakeRef}
        className="relative w-72 h-80 z-20 select-none"
        style={{ touchAction: 'none' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
      >
        {/* Swipe cut line indicator */}
        <AnimatePresence>
          {cutLineX !== null && !isCut && (
            <motion.div
              className="absolute top-0 bottom-0 w-1 z-50 pointer-events-none rounded-full"
              style={{
                left: `${cutLineX}%`,
                background: 'linear-gradient(to bottom, transparent, #FF4D6D, #FF4D6D, transparent)',
                boxShadow: '0 0 12px 4px rgba(255,77,109,0.5)',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
          )}
        </AnimatePresence>

        {/* Left cake half */}
        <motion.div
          className="absolute left-0 top-0 w-36 h-full overflow-hidden flex flex-col justify-end items-end z-20"
          animate={isCut ? { x: -90, rotate: -3 } : { x: 0, rotate: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <div className="w-72 h-full relative right-[-144px] flex flex-col justify-end items-center">
            {/* Top tier */}
            <div className="w-40 h-16 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-20 shadow-md">
              <div className="absolute top-0 w-full flex overflow-hidden rounded-t-[16px]">
                <div className="w-8 h-6 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-10 h-8 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-8 h-5 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-14 h-7 bg-white rounded-b-full flex-shrink-0"></div>
              </div>
              <div className="absolute top-2 left-2 text-lg">🍓</div>
            </div>
            {/* Middle tier */}
            <div className="w-52 h-20 bg-[#FFD6E8] rounded-[20px] border-4 border-white relative z-10 -mt-4 shadow-md flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-[#FF4D6D]">
                <span className="text-xl">🐱</span>
              </div>
            </div>
            {/* Bottom tier */}
            <div className="w-64 h-24 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-0 -mt-4 shadow-md flex items-center justify-around px-4">
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
            </div>
          </div>
        </motion.div>

        {/* Right cake half */}
        <motion.div
          className="absolute right-0 top-0 w-36 h-full overflow-hidden flex flex-col justify-end items-start z-20"
          animate={isCut ? { x: 90, rotate: 3 } : { x: 0, rotate: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        >
          <div className="w-72 h-full relative left-[-144px] flex flex-col justify-end items-center">
            {/* Top tier */}
            <div className="w-40 h-16 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-20 shadow-md">
              <div className="absolute top-0 w-full flex overflow-hidden rounded-t-[16px]">
                <div className="w-8 h-6 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-10 h-8 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-8 h-5 bg-white rounded-b-full flex-shrink-0"></div>
                <div className="w-14 h-7 bg-white rounded-b-full flex-shrink-0"></div>
              </div>
              <div className="absolute top-2 right-2 text-lg">🍓</div>
            </div>
            {/* Middle tier */}
            <div className="w-52 h-20 bg-[#FFD6E8] rounded-[20px] border-4 border-white relative z-10 -mt-4 shadow-md flex items-center justify-center">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border-2 border-[#FF4D6D]">
                <span className="text-xl">🐱</span>
              </div>
            </div>
            {/* Bottom tier */}
            <div className="w-64 h-24 bg-[#F8BBD9] rounded-[20px] border-4 border-[#FFD6E8] relative z-0 -mt-4 shadow-md flex items-center justify-around px-4">
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D]"></div>
            </div>
          </div>
        </motion.div>

        {/* Cream filling revealed after cut */}
        <AnimatePresence>
          {isCut && (
            <motion.div
              className="absolute inset-x-1/4 top-8 bottom-8 z-10 flex flex-col items-center justify-center gap-1 pointer-events-none"
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <div className="w-full h-6 bg-white rounded"></div>
              <div className="w-full h-6 bg-[#FFD6E8] rounded"></div>
              <div className="w-full h-6 bg-white rounded"></div>
              <div className="text-2xl">🍓</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Plate */}
        <div className="w-80 h-8 bg-gray-100 rounded-full border-b-4 border-gray-300 absolute -bottom-4 left-1/2 -translate-x-1/2 z-0 shadow-xl"></div>
      </div>

      {/* Swipe arrow hint when not yet cut */}
      {!isCut && (
        <motion.div
          className="mt-8 text-4xl pointer-events-none"
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          👉
        </motion.div>
      )}

      {/* Celebration elements */}
      <AnimatePresence>
        {isCut && (
          <>
            <motion.div className="absolute bottom-0 left-8 text-6xl z-0 pointer-events-none" initial={{ y: '100vh' }} animate={{ y: '-110vh' }} transition={{ duration: 5, ease: 'linear' }}>🎈</motion.div>
            <motion.div className="absolute bottom-0 right-16 text-6xl z-0 pointer-events-none" initial={{ y: '100vh' }} animate={{ y: '-110vh' }} transition={{ duration: 6, ease: 'linear', delay: 0.4 }}>🎀</motion.div>
            <motion.div className="absolute bottom-0 left-1/2 text-6xl z-0 pointer-events-none" initial={{ y: '100vh' }} animate={{ y: '-110vh' }} transition={{ duration: 5.5, ease: 'linear', delay: 0.8 }}>🎈</motion.div>
            <motion.div
              className="absolute top-24 text-3xl font-display text-[#FF4D6D] z-40 text-center pointer-events-none"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: 'spring', delay: 0.4 }}
            >
              Yayyyy! 🎉✨
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Continue button */}
      <div className="absolute bottom-16 z-50">
        <AnimatePresence>
          {showContinue && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, type: 'spring' }}
              className="px-10 py-4 bg-[#FF4D6D] text-white font-sans text-xl rounded-full shadow-xl border-2 border-white"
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
