import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { triggerConfetti } from '../components/Confetti';
import { FloatingHearts } from '../components/FloatingHearts';

export const GiftOpenScene = ({ onComplete }: { onComplete: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const boxRef = useRef<HTMLDivElement>(null);
  const lidRef = useRef<HTMLDivElement>(null);
  const bowRef = useRef<HTMLDivElement>(null);
  const ribbonBoxRef = useRef<HTMLDivElement>(null);
  const ribbonLidRef = useRef<HTMLDivElement>(null);
  
  const handleTap = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // GSAP Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        triggerConfetti();
        setTimeout(onComplete, 1200);
      }
    });

    // 1. Bow wiggles
    tl.to(bowRef.current, {
      rotate: -15, duration: 0.1
    })
    .to(bowRef.current, {
      rotate: 15, duration: 0.1
    })
    .to(bowRef.current, {
      rotate: -10, duration: 0.1
    })
    .to(bowRef.current, {
      rotate: 10, duration: 0.1
    })
    .to(bowRef.current, {
      rotate: 0, duration: 0.1
    })
    
    // 2. Untie / slide ribbon
    .to(bowRef.current, {
      scale: 0, opacity: 0, duration: 0.3
    })
    .to([ribbonBoxRef.current, ribbonLidRef.current], {
      x: '-100%', opacity: 0, duration: 0.4
    }, "-=0.2")
    
    // 3 & 4. Lid up, box down
    .to(lidRef.current, {
      y: -500, opacity: 0, duration: 0.8, ease: "power2.in"
    })
    .to(boxRef.current, {
      y: 500, opacity: 0, duration: 0.8, ease: "power2.in"
    }, "-=0.8");
  };

  return (
    <motion.div 
      className="fixed inset-0 bg-[#FFD6E8] flex items-center justify-center overflow-hidden z-40"
      exit={{ scale: 1.5, opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingHearts count={10} />

      <div className="relative w-[300px] h-[300px] cursor-pointer" onClick={handleTap}>
        {/* Shadow */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-[280px] h-10 bg-black/10 rounded-full blur-md" />
        
        {/* Bottom Box */}
        <div 
          ref={boxRef}
          className="absolute bottom-0 w-[300px] h-[220px] bg-[#F8BBD9] rounded-b-xl border-4 border-[#FF4D6D] overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(#FF4D6D 10%, transparent 11%), radial-gradient(#FF4D6D 10%, transparent 11%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px'
          }}
        >
          {/* Vertical Ribbon */}
          <div 
            ref={ribbonBoxRef}
            className="absolute left-1/2 -translate-x-1/2 w-12 h-full bg-white border-x-4 border-[#FF4D6D]"
          />
        </div>

        {/* Lid */}
        <div 
          ref={lidRef}
          className="absolute top-[20px] -left-2 w-[316px] h-[60px] bg-[#F8BBD9] rounded-lg border-4 border-[#FF4D6D] z-10 overflow-hidden"
          style={{
            backgroundImage: 'radial-gradient(#FF4D6D 10%, transparent 11%), radial-gradient(#FF4D6D 10%, transparent 11%)',
            backgroundSize: '20px 20px',
            backgroundPosition: '0 0, 10px 10px'
          }}
        >
          {/* Vertical Ribbon on Lid */}
          <div 
            ref={ribbonLidRef}
            className="absolute left-1/2 -translate-x-1/2 w-12 h-full bg-white border-x-4 border-[#FF4D6D]"
          />
        </div>

        {/* Big Bow */}
        <div 
          ref={bowRef}
          className="absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-20 z-20 flex justify-center origin-bottom"
        >
          {/* Left loop */}
          <div className="w-16 h-16 rounded-[40px_10px_10px_40px] border-4 border-[#FF4D6D] bg-white absolute -left-6 -rotate-12 origin-right shadow-sm"></div>
          {/* Right loop */}
          <div className="w-16 h-16 rounded-[10px_40px_40px_10px] border-4 border-[#FF4D6D] bg-white absolute -right-6 rotate-12 origin-left shadow-sm"></div>
          {/* Center knot */}
          <div className="w-8 h-8 rounded-full border-4 border-[#FF4D6D] bg-white absolute top-4 z-10 shadow-sm"></div>
        </div>
        
        {/* Particles explosion placeholder */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
            >
              <div className="w-32 h-32 rounded-full bg-white blur-xl" />
            </motion.div>
          )}
        </AnimatePresence>

      </div>

      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            className="absolute bottom-20 text-center w-full text-[#FF4D6D] font-sans font-medium text-lg pointer-events-none drop-shadow-sm"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            exit={{ opacity: 0 }}
          >
            Tap the ribbon to open your gift ✨
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
