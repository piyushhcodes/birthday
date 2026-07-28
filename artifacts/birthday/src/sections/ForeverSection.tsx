import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TEXT_SEQUENCE = [
  "I know I couldn't be beside you today.",
  "But every pixel on this website was made while thinking about you.",
  "I hope this little world reminds you how deeply you're loved.",
  "Happy Birthday, Princess. 🎀",
  "With all my love, always. 💗"
];

export const ForeverSection = () => {
  const [currentText, setCurrentText] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [starsShower, setStarsShower] = useState(false);

  // Automatically sequence text
  React.useEffect(() => {
    if (currentText < TEXT_SEQUENCE.length) {
      const timer = setTimeout(() => {
        setCurrentText(c => c + 1);
      }, 3500);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setShowHeart(true), 1000);
    }
  }, [currentText]);

  const handleHeartTap = () => {
    if (isEnding) return;
    setIsEnding(true);
  };

  const handleMoonTap = () => {
    setStarsShower(true);
    setTimeout(() => setStarsShower(false), 3000);
  };

  if (isEnding) {
    return (
      <motion.div 
        className="fixed inset-0 z-[100] bg-gradient-to-b from-[#FFF8F8] to-[#FFD6E8] flex items-center justify-center overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
      >
        {/* Thousands of hearts */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 50 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#FF4D6D]"
              style={{ fontSize: `${Math.random() * 20 + 10}px` }}
              initial={{ top: '100vh', left: `${Math.random() * 100}vw`, opacity: 1 }}
              animate={{ top: '-10vh', left: `${Math.random() * 100}vw`, opacity: 0 }}
              transition={{ duration: Math.random() * 3 + 2, ease: "easeOut", delay: Math.random() * 2 }}
            >
              ❤️
            </motion.div>
          ))}
        </div>

        {/* Ending Card */}
        <motion.div 
          className="text-center relative z-10"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 3, duration: 2 }}
        >
          <motion.h1 
            className="text-5xl font-display text-[#FF4D6D] drop-shadow-md mb-4"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            I love you. 🍓💗
          </motion.h1>
          <div className="absolute -inset-10 pointer-events-none">
            {Array.from({ length: 10 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-yellow-400 text-lg"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
                animate={{ opacity: [0, 1, 0], scale: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
              >
                ✨
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="min-h-full w-full bg-gradient-to-b from-[#2A1B38] via-[#5A3A68] to-[#FFD6E8] text-white relative overflow-hidden flex flex-col items-center justify-center p-6 pb-24">
      
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 2 + 1,
              height: Math.random() * 2 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={starsShower ? { top: '100%', left: `${Math.random() * 100}%` } : { opacity: [0.2, 0.8, 0.2] }}
            transition={starsShower ? { duration: 1, ease: "linear" } : { duration: Math.random() * 3 + 2, repeat: Infinity }}
          />
        ))}
      </div>

      {/* Moon (Easter Egg) */}
      <motion.div 
        className="absolute top-12 right-12 w-16 h-16 bg-[#FFF8F8] rounded-full shadow-[0_0_40px_#FFF8F8] cursor-pointer"
        onClick={handleMoonTap}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute top-2 right-2 w-12 h-12 bg-gradient-to-b from-[#2A1B38] via-[#5A3A68] to-transparent rounded-full opacity-30"></div>
      </motion.div>

      {/* Floating Lanterns */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`lantern-${i}`}
            className="absolute w-6 h-8 bg-gradient-to-b from-yellow-100 to-orange-300 rounded-sm shadow-[0_0_20px_#FFB703] border border-yellow-200/50"
            initial={{ 
              top: '100%', 
              left: `${10 + i * 12}%`,
              rotate: Math.random() * 20 - 10
            }}
            animate={{ 
              top: '-10%', 
              x: [0, 20, -20, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              top: { duration: 15 + Math.random() * 10, repeat: Infinity, ease: "linear", delay: i * 2 },
              x: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" }
            }}
          />
        ))}
      </div>

      {/* Text Sequence */}
      <div className="h-[200px] flex items-center justify-center text-center w-full max-w-[320px] relative z-20 mt-10">
        <AnimatePresence mode="wait">
          {TEXT_SEQUENCE.map((text, i) => (
            currentText === i && (
              <motion.h3
                key={i}
                className="text-2xl font-display leading-relaxed drop-shadow-md text-[#FFF8F8]"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 1.5 }}
              >
                {text}
              </motion.h3>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Glowing Heart Interaction */}
      <div className="h-[150px] flex items-center justify-center relative z-20 mt-8">
        <AnimatePresence>
          {showHeart && (
            <motion.div
              className="text-6xl cursor-pointer"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: [1, 1.1, 1], 
                opacity: 1,
                filter: ['drop-shadow(0 0 10px #FF4D6D)', 'drop-shadow(0 0 30px #FF4D6D)', 'drop-shadow(0 0 10px #FF4D6D)']
              }}
              transition={{ 
                scale: { duration: 0.5 },
                filter: { duration: 2, repeat: Infinity }
              }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleHeartTap}
            >
              💖
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Sleeping Kitten */}
      <div className="absolute bottom-[100px] right-10 flex flex-col items-center">
        <motion.div 
          className="text-xs text-white opacity-60 font-display mb-1"
          animate={{ opacity: [0, 1, 0], y: [0, -10, -20], x: [0, 5, 10] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Zzz...
        </motion.div>
        <div className="text-3xl opacity-80 filter brightness-90">🐱💤</div>
      </div>

    </div>
  );
};
