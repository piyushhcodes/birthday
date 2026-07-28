import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { HelloKitty } from '../components/HelloKitty';
import { Strawberry } from '../components/Strawberry';
import { FloatingHearts } from '../components/FloatingHearts';

export const LoadingScene = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 3000;
    const interval = 30;
    const steps = duration / interval;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      setProgress(Math.min(Math.round((currentStep / steps) * 100), 100));
      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 500); // Wait a beat before transition
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      className="fixed inset-0 bg-[#FFD6E8] flex flex-col items-center justify-center overflow-hidden z-50"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <FloatingHearts count={20} />

      {/* Floating strawberries */}
      <motion.div 
        className="absolute top-20 left-10 w-12 h-12"
        animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Strawberry />
      </motion.div>
      <motion.div 
        className="absolute bottom-40 right-10 w-16 h-16 opacity-70"
        animate={{ y: [15, -15, 15], rotate: [-15, 5, -15] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      >
        <Strawberry />
      </motion.div>

      {/* Center group */}
      <div className="relative flex flex-col items-center justify-center">
        <div className="flex items-end justify-center mb-8 relative">
          {/* Gift Box CSS Art */}
          <motion.div 
            className="w-32 h-32 relative z-10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute inset-0 bg-white rounded-md shadow-lg overflow-hidden border-2 border-[#FF4D6D]">
              <div className="absolute left-1/2 -translate-x-1/2 w-6 h-full bg-[#FF4D6D]"></div>
              <div className="absolute top-1/2 -translate-y-1/2 w-full h-6 bg-[#FF4D6D]"></div>
            </div>
            {/* Gift lid */}
            <div className="absolute -top-3 -inset-x-1 h-8 bg-white rounded shadow border-2 border-[#FF4D6D] z-10">
               <div className="absolute left-1/2 -translate-x-1/2 w-6 h-full bg-[#FF4D6D]"></div>
            </div>
            {/* Bow */}
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-10 z-20 flex justify-center">
              <div className="w-8 h-8 rounded-full border-4 border-[#FF4D6D] bg-[#F8BBD9] absolute -left-2 -rotate-12"></div>
              <div className="w-8 h-8 rounded-full border-4 border-[#FF4D6D] bg-[#F8BBD9] absolute -right-2 rotate-12"></div>
              <div className="w-4 h-4 rounded-full bg-[#FF4D6D] absolute top-2 z-10"></div>
            </div>
          </motion.div>

          {/* Hello Kitty beside it */}
          <motion.div 
            className="w-24 h-24 absolute -right-16 -bottom-2"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <HelloKitty />
          </motion.div>
        </div>

        <motion.h2 
          className="text-3xl font-display text-[#FF4D6D] mb-6 mt-4 drop-shadow-sm text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Preparing your surprise...
        </motion.h2>

        {/* Progress Bar */}
        <div className="w-64 h-3 bg-white/50 rounded-full overflow-hidden shadow-inner p-[2px]">
          <motion.div 
            className="h-full bg-[#FF4D6D] rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
        <motion.div className="mt-2 text-sm text-[#FF4D6D] font-medium font-sans">
          {progress}%
        </motion.div>
      </div>
    </motion.div>
  );
};
