import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GiftCard = ({ index, label }: { index: number, label: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div 
      className="relative w-full aspect-[4/5] bg-white rounded-2xl shadow-md border-2 border-[#FFD6E8] overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div 
            key="gift"
            className="absolute inset-0 bg-[#F8BBD9] cursor-pointer flex items-center justify-center"
            onClick={() => setIsOpen(true)}
            exit={{ opacity: 0, scale: 1.2 }}
            transition={{ duration: 0.5 }}
            style={{
              backgroundImage: 'radial-gradient(#FF4D6D 10%, transparent 11%), radial-gradient(#FF4D6D 10%, transparent 11%)',
              backgroundSize: '20px 20px',
              backgroundPosition: '0 0, 10px 10px'
            }}
          >
            {/* Ribbons */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-white/90 border-x-2 border-[#FF4D6D]"></div>
            <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 bg-white/90 border-y-2 border-[#FF4D6D]"></div>
            
            {/* Tag */}
            <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-sm shadow-sm border border-[#FFD6E8] rotate-[-10deg] font-sans text-xs text-[#FF4D6D] font-bold">
              {label}
            </div>

            {/* Hint */}
            <motion.div 
              className="absolute bottom-4 bg-white/80 px-3 py-1 rounded-full text-xs font-sans text-[#FF4D6D]"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Tap to open 🎀
            </motion.div>
          </motion.div>
        ) : (
          <motion.div 
            key="video"
            className="absolute inset-0 bg-gradient-to-b from-[#FFF8F8] to-[#FFD6E8] flex flex-col items-center justify-center p-4 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
             {/* Replace with: <video src={`video${index+2}.mp4`} autoPlay muted loop playsInline className="w-full h-full object-cover rounded-xl" /> */}
             <div className="w-12 h-12 bg-[#FF4D6D] rounded-full flex items-center justify-center mb-2 opacity-20">
               <span className="text-xl text-white">🎬</span>
             </div>
             <p className="font-display text-xl text-[#FF4D6D]">[ Video {index+2} ]</p>
             <p className="text-[10px] font-sans text-[#FF4D6D] opacity-60 mt-1">// Replace with actual video</p>
             
             {/* Floating hearts inside revealed container */}
             <motion.div className="absolute bottom-2 right-2 text-xl" animate={{ y: [0, -20], opacity: [1, 0] }} transition={{ duration: 2, repeat: Infinity }}>💖</motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export const EditsSection = () => {
  return (
    <div className="min-h-full w-full p-6 pt-10 pb-24">
      <motion.h2 
        className="text-3xl font-display text-[#FF4D6D] text-center mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Surprise Edits 🎬
      </motion.h2>
      <motion.p 
        className="text-center text-[#FF4D6D] opacity-70 font-sans text-sm mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        A few special moments wrapped just for you
      </motion.p>

      <div className="grid grid-cols-2 gap-4 max-w-[360px] mx-auto">
        <GiftCard index={0} label="Surprise #1" />
        <GiftCard index={1} label="Surprise #2" />
        <GiftCard index={2} label="Surprise #3" />
        <GiftCard index={3} label="Surprise #4" />
      </div>
    </div>
  );
};
