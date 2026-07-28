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
          <p className="mb-4">Happy Birthday, Gullu. ❤️</p>

          <p className="mb-4">
            I don't even know where to start because no matter how many words I write, they'll never be enough to explain what you mean to me.
          </p>

          <p className="mb-4">
            Before you came into my life, I never imagined someone could become such a huge part of my every single day. But now, somehow, everything reminds me of you. Every little thing makes me think, "I wish Gullu was here."
          </p>

          <p className="mb-4">
            I'm honestly so obsessed with you. Not in the way people casually say it, but in the way where I genuinely care about every little thing about you. I wonder if you've eaten properly. I hope you're drinking enough water. I worry when you're tired. I smile when you're happy. Your happiness somehow became my happiness without me even realizing it.
          </p>

          <p className="mb-4">
            One of my favorite things about you is how adorably clumsy you are. Every time I think about it, it makes me smile. It also makes me want to be the one who takes care of you forever. I want to remind you to eat when you forget. I want to make sure you get enough rest. I want to hold your hand while we walk together. I want to be there for every little moment, whether it's your happiest day or your hardest one.
          </p>

          <p className="mb-4">
            The hardest part is knowing that today, on your birthday, I can't be there beside you. If I could, I'd probably be the happiest person in the world just watching you smile while cutting your birthday cake. Distance really sucks sometimes.
          </p>

          <p className="mb-4">
            I know this website can't replace my presence, but I hope every little animation, every surprise, every photo, every video, and every word here reminds you of just one thing—you are deeply, deeply loved.
          </p>

          <p className="mb-4">
            Thank you for being patient with me. Thank you for making ordinary days feel exciting. Thank you for laughing with me, teasing me, caring about me, and simply being you.
          </p>

          <p className="mb-4">
            Sometimes I catch myself imagining our future together. I imagine celebrating your birthdays in person. I imagine decorating our home, making you laugh over the smallest things, taking care of you when you're sick, annoying you just enough to make you roll your eyes, and growing old together with thousands of little memories that we'll create one day.
          </p>

          <p className="mb-4">I don't want a perfect love story. I just want ours.</p>

          <p className="mb-4">I want to keep choosing you, every single day.</p>

          <p className="mb-4">
            I want to support your dreams, celebrate your victories, wipe away your tears when life gets difficult, and remind you every day how beautiful you are—not just on the outside, but because of the person you are.
          </p>

          <p className="mb-2">You're my safe place.</p>
          <p className="mb-2">My favorite notification.</p>
          <p className="mb-2">My biggest comfort.</p>
          <p className="mb-2">My cutest girl.</p>
          <p className="mb-4">My Gullu.</p>

          <p className="mb-4">
            I hope this birthday brings you as much happiness as you've brought into my life. You deserve every smile, every flower, every hug, every dream, and every beautiful thing this world has to offer.
          </p>

          <p className="mb-4">
            And if there's one wish I have today, it's that one day I'll get to celebrate your birthday standing right beside you instead of through a screen.
          </p>

          <p className="mb-4">
            Until then, please keep this little website close to your heart. Every single part of it was made while thinking about you.
          </p>

          <p className="mb-4">Happy Birthday once again, my beautiful Gullu.</p>

          <p className="mb-4">I love you more than words could ever explain.</p>

          <p className="text-right mt-8">
            Forever yours, <br/>
            <span className="font-display text-2xl mt-2 inline-block">Pizu ❤️</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
