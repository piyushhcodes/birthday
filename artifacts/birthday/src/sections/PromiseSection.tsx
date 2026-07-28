import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';

const PROMISES = [
  "I promise to always make time for you.",
  "I promise to protect your smile.",
  "I promise to never stop choosing you.",
  "I promise to celebrate every little victory with you.",
  "I promise to support your dreams.",
  "I promise to always respect you.",
  "I promise to stay honest.",
  "I promise to make ordinary days feel special.",
  "I promise to keep learning how to love you better.",
  "I promise to hold your hand through every season of life."
];

// Helper to generate a scattered layout that feels organic
const ENVELOPE_POSITIONS = [
  { x: 10, y: 10, rotate: -5 },
  { x: 60, y: 15, rotate: 8 },
  { x: 25, y: 30, rotate: -12 },
  { x: 75, y: 35, rotate: 5 },
  { x: 15, y: 50, rotate: 10 },
  { x: 65, y: 55, rotate: -8 },
  { x: 30, y: 70, rotate: -4 },
  { x: 80, y: 75, rotate: 12 },
  { x: 20, y: 85, rotate: -10 },
  { x: 60, y: 90, rotate: 6 },
];

export const PromiseSection = () => {
  const [activePromise, setActivePromise] = useState<number | null>(null);

  return (
    <div className="min-h-[100dvh] w-full bg-gradient-to-b from-[#FFF8F8] to-[#FFD6E8] relative overflow-hidden">
      {/* Background sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-yellow-300 text-xs"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0, 1, 0], 
              scale: [0, 1, 0],
              x: `${Math.random() * 100}vw`,
              y: `${Math.random() * 100}vh`
            }}
            transition={{
              duration: Math.random() * 2 + 2,
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          >
            ✨
          </motion.div>
        ))}
      </div>

      <div className="pt-12 px-6 relative z-10">
        <motion.h2 
          className="text-4xl font-display text-[#FF4D6D] text-center mb-4 drop-shadow-sm"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My Promises to You 💌
        </motion.h2>
        <motion.p 
          className="text-center text-[#FF4D6D] opacity-70 font-sans text-sm mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Tap an envelope to open...
        </motion.p>
      </div>

      {/* Envelopes Area */}
      <div className="relative w-full h-[600px]">
        {PROMISES.map((promise, index) => {
          const pos = ENVELOPE_POSITIONS[index];
          return (
            <motion.div
              key={index}
              className="absolute w-20 h-14 bg-white rounded shadow-sm border border-[#FFD6E8] flex items-center justify-center cursor-pointer"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                rotate: pos.rotate,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: 1, 
                opacity: 1,
                y: [0, -5, 0] // Gentle floating
              }}
              transition={{
                scale: { delay: index * 0.1 },
                y: { duration: 3, repeat: Infinity, delay: index * 0.2 }
              }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActivePromise(index)}
            >
              {/* Envelope flap drawing */}
              <svg viewBox="0 0 100 70" className="absolute inset-0 w-full h-full opacity-50">
                <path d="M 0 0 L 50 35 L 100 0" fill="none" stroke="#FF4D6D" strokeWidth="2" />
                <path d="M 0 70 L 40 40" fill="none" stroke="#FF4D6D" strokeWidth="2" />
                <path d="M 100 70 L 60 40" fill="none" stroke="#FF4D6D" strokeWidth="2" />
              </svg>
              {/* Wax seal */}
              <div className="w-4 h-4 bg-[#FF4D6D] rounded-full flex items-center justify-center shadow-inner z-10">
                <Heart size={8} className="text-white" fill="white" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Active Promise Modal */}
      <AnimatePresence>
        {activePromise !== null && (
          <motion.div 
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFF8F8]/80 backdrop-blur-sm p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="w-full max-w-[320px] bg-white rounded-xl shadow-2xl p-8 border-2 border-[#FFD6E8] relative flex flex-col items-center text-center"
              initial={{ scale: 0.8, y: 50, rotateX: 20 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.8, y: 50, opacity: 0 }}
              transition={{ type: "spring", bounce: 0.4 }}
            >
              <button 
                onClick={() => setActivePromise(null)}
                className="absolute top-4 right-4 text-[#FF4D6D] opacity-50 hover:opacity-100 p-2"
              >
                <X size={20} />
              </button>
              
              <div className="w-12 h-12 bg-[#FFD6E8] rounded-full flex items-center justify-center mb-6">
                <Heart className="text-[#FF4D6D]" fill="#FF4D6D" />
              </div>
              
              <p className="font-display text-3xl text-[#FF4D6D] leading-relaxed">
                {PROMISES[activePromise]}
              </p>
              
              <div className="mt-8 text-xs font-sans text-[#FF4D6D] opacity-40 uppercase tracking-widest">
                Promise #{activePromise + 1}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
