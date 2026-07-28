import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// CUSTOMIZE: Replace with your actual anniversary date
const ANNIVERSARY_DATE = new Date('2024-01-01T00:00:00');

export const DistanceSection = () => {
  const [timeTogether, setTimeTogether] = useState({
    years: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      const diff = now.getTime() - ANNIVERSARY_DATE.getTime();
      
      const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
      const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeTogether({ years, days, hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-full w-full bg-gradient-to-b from-[#1A1A3A] to-[#4A2B4D] text-white p-6 pb-24 relative overflow-hidden">
      {/* Soft overlay to keep it dreamy, not harsh */}
      <div className="absolute inset-0 bg-[#FFD6E8] mix-blend-overlay opacity-20 pointer-events-none"></div>
      
      {/* Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: Math.random() * 3 + 1,
              height: Math.random() * 3 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center pt-8">
        
        {/* Map / Connection visualization */}
        <div className="w-full max-w-[340px] h-40 relative flex items-center justify-between mt-8 mb-12">
          
          {/* Left City: Aurangabad */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm relative z-10">
               {/* Simple Building Shapes */}
               <div className="flex items-end h-8 space-x-1">
                 <div className="w-2 h-6 bg-[#FFD6E8] rounded-t-sm"></div>
                 <div className="w-3 h-8 bg-[#F8BBD9] rounded-t-sm"></div>
                 <div className="w-2 h-5 bg-[#FFD6E8] rounded-t-sm"></div>
               </div>
            </div>
            <p className="font-display text-xl mt-2 text-[#FFD6E8]">Aurangabad</p>
          </div>

          {/* Connection Path */}
          <div className="absolute left-8 right-8 top-8 h-20 pointer-events-none">
            <svg viewBox="0 0 100 50" preserveAspectRatio="none" className="w-full h-full overflow-visible">
              <path 
                id="flightPath"
                d="M 10 10 Q 50 -20 90 10" 
                fill="none" 
                stroke="rgba(255, 214, 232, 0.3)" 
                strokeWidth="2" 
                strokeDasharray="4 4"
              />
              <motion.text className="text-xl">
                <textPath href="#flightPath" startOffset="0%">
                  💖
                  <animate 
                    attributeName="startOffset" 
                    from="0%" 
                    to="100%" 
                    begin="0s" 
                    dur="4s" 
                    repeatCount="indefinite" 
                  />
                </textPath>
              </motion.text>
            </svg>
            <div className="absolute -top-4 w-full text-center">
              <span className="bg-[#FF4D6D] text-white text-[10px] font-sans px-2 py-1 rounded-full shadow-lg">
                ~ 657 km apart
              </span>
            </div>
          </div>

          {/* Right City: Ahmedabad */}
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm relative z-10">
               <div className="flex items-end h-8 space-x-1">
                 <div className="w-2 h-5 bg-[#FFD6E8] rounded-t-sm"></div>
                 <div className="w-3 h-7 bg-[#F8BBD9] rounded-t-sm"></div>
                 <div className="w-2 h-6 bg-[#FFD6E8] rounded-t-sm"></div>
               </div>
            </div>
            <p className="font-display text-xl mt-2 text-[#FFD6E8]">Ahmedabad</p>
          </div>
        </div>

        {/* Text */}
        <motion.div 
          className="text-center space-y-2 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-3xl font-display text-white">Different cities.</h3>
          <h3 className="text-3xl font-display text-[#FFD6E8]">One heart.</h3>
          <h3 className="text-3xl font-display text-[#FF4D6D]">One forever.</h3>
        </motion.div>

        <div className="w-full max-w-[200px] h-[1px] bg-white/20 mb-8"></div>

        <motion.p 
          className="text-center font-sans text-sm text-[#FFD6E8] opacity-80 italic mb-12 px-4 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          "No matter how many kilometers separate us today, you're always the closest person to my heart."
        </motion.p>

        {/* Anniversary Timer */}
        <motion.div 
          className="w-full max-w-[340px] bg-[#FFF8F8] rounded-2xl p-6 text-center shadow-[0_0_30px_rgba(255,77,109,0.2)] border-2 border-[#FFD6E8]"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="text-[#FF4D6D] text-sm uppercase tracking-widest font-sans font-bold mb-4 flex items-center justify-center gap-2">
            <span>❤️</span> Together For <span>❤️</span>
          </div>
          
          <div className="grid grid-cols-4 gap-2 text-[#FF4D6D]">
            <div className="flex flex-col">
              <span className="font-display text-3xl">{timeTogether.years > 0 ? timeTogether.years : timeTogether.days}</span>
              <span className="text-[10px] font-sans uppercase">{timeTogether.years > 0 ? 'Years' : 'Days'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl">{timeTogether.years > 0 ? timeTogether.days : timeTogether.hours}</span>
              <span className="text-[10px] font-sans uppercase">{timeTogether.years > 0 ? 'Days' : 'Hours'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl">{timeTogether.years > 0 ? timeTogether.hours : timeTogether.minutes}</span>
              <span className="text-[10px] font-sans uppercase">{timeTogether.years > 0 ? 'Hours' : 'Mins'}</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-3xl">{timeTogether.years > 0 ? timeTogether.minutes : timeTogether.seconds}</span>
              <span className="text-[10px] font-sans uppercase">{timeTogether.years > 0 ? 'Mins' : 'Secs'}</span>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
