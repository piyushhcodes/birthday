import React, { useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { FloatingHearts } from '../components/FloatingHearts';

export const HomeSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pullY, setPullY] = useState(0);

  const handleDrag = (e: any, info: any) => {
    if (info.offset.y > 0) {
      setPullY(info.offset.y);
    }
  };

  const handleDragEnd = () => {
    setPullY(0);
  };

  return (
    <motion.div 
      ref={containerRef}
      className="min-h-full w-full p-6 pt-10 flex flex-col items-center relative"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <FloatingHearts count={8} />

      {/* Pull to reveal Easter Egg */}
      <motion.div 
        className="absolute top-0 left-0 w-full flex justify-center pt-2 overflow-hidden z-0"
        style={{ height: pullY > 0 ? Math.min(pullY, 100) : 0 }}
      >
        <span className="text-[#FF4D6D] font-display text-lg opacity-70">
          P.S. You are so incredibly loved. Never forget that. 💕
        </span>
      </motion.div>

      {/* Draggable Area for Pull-to-reveal */}
      <motion.div 
        className="w-full h-full absolute inset-0 z-50 pointer-events-none"
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        onDrag={handleDrag}
        onDragEnd={handleDragEnd}
        style={{ touchAction: 'none' }}
      />

      {/* Video Frame */}
      <div className="w-full aspect-[4/5] max-w-[320px] rounded-3xl p-3 bg-gradient-to-br from-[#FFD6E8] to-[#F8BBD9] shadow-lg relative mb-8 mt-4 z-10 pointer-events-auto">
        <div className="absolute -top-3 -left-3 text-3xl">🍓</div>
        <div className="absolute -bottom-3 -right-3 text-3xl">🎀</div>
        <div className="w-full h-full bg-white rounded-2xl overflow-hidden flex flex-col items-center justify-center border-4 border-white shadow-inner relative">
          {/* Replace with: <video src="video1.mp4" autoPlay muted loop playsInline className="w-full h-full object-cover" /> */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF8F8] to-[#FFD6E8] flex flex-col items-center justify-center p-6 text-center">
             <div className="w-16 h-16 bg-[#FF4D6D] rounded-full flex items-center justify-center mb-4 opacity-20">
               <span className="text-3xl text-white">🎬</span>
             </div>
             <p className="font-display text-2xl text-[#FF4D6D]">[ Your Video Here 🎀 ]</p>
             <p className="text-xs font-sans text-[#FF4D6D] opacity-60 mt-2">Replace with video1.mp4</p>
          </div>
        </div>
      </div>

      <motion.h1 
        className="text-4xl font-display text-[#FF4D6D] text-center mb-8 drop-shadow-sm leading-tight z-10"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, type: 'spring' }}
      >
        Eepyy Birthdayy <br/>Princessss 🍓🎀
      </motion.h1>

      {/* Diary Letter */}
      <motion.div 
        className="w-full max-w-[360px] bg-[#FFF8F8] rounded-md p-6 shadow-xl border border-[#FFD6E8] relative z-10 mb-20 pointer-events-auto"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        style={{
          backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #FFD6E8 31px, #FFD6E8 32px)',
          backgroundAttachment: 'local'
        }}
      >
        {/* Subtle paper texture shadow overlay */}
        <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(255,214,232,0.3)] pointer-events-none rounded-md"></div>
        
        {/* Animated sparkles on corners */}
        <motion.div className="absolute -top-2 -left-2 text-[#FF4D6D]" animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>✨</motion.div>
        <motion.div className="absolute -bottom-2 -right-2 text-[#FF4D6D]" animate={{ rotate: -360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }}>✨</motion.div>
        
        <div className="font-display text-xl text-[#FF4D6D] leading-[32px] pt-1">
          <p className="mb-4">My Dearest Princess,</p>
          
          <p className="mb-4">
            Happy birthday to the girl who brings so much magic into my world. I wish I could be right there beside you today, to see your smile and hold your hand.
          </p>
          
          <p className="mb-4">
            Every moment with you feels like stepping into a beautiful dream. You have this incredible way of making everything brighter, warmer, and endlessly cute.
          </p>
          
          <p className="mb-4">
            Even though we're apart today, I wanted to create a little world just for you. A place where you can feel how much you mean to me, filled with all the things you love.
          </p>
          
          <p className="mb-4">
            I hope your day is as sweet as strawberries, as bright as sparkles, and as perfect as you are. I'm counting down the days until I can celebrate with you in person.
          </p>
          
          <p className="mb-4">
            Keep smiling that gorgeous smile. I love you more than words or pixels could ever say.
          </p>
          
          <p className="text-right mt-8">
            Forever yours, <br/>
            <span className="text-2xl mt-2 inline-block">❤️</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
