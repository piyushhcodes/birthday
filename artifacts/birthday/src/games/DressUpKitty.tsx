import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelloKitty } from '../components/HelloKitty';
import { triggerConfetti } from '../components/Confetti';

const ACCESSORIES = [
  { id: 'bow', emoji: '🎀', x: -10, y: -20 },
  { id: 'flower', emoji: '🌸', x: 20, y: -20 },
  { id: 'crown', emoji: '👑', x: 0, y: -40 },
  { id: 'sunglasses', emoji: '🕶️', x: 5, y: -5 },
  { id: 'heart', emoji: '💝', x: 30, y: 20 },
];

export const DressUpKitty = ({ onWin }: { onWin: () => void }) => {
  const [placed, setPlaced] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const handleDragEnd = (id: string, info: any) => {
    // Simple hit detection around center
    if (info.point.x > 100 && info.point.x < 250 && info.point.y > 100 && info.point.y < 300) {
      if (!placed.includes(id)) {
        setPlaced([...placed, id]);
      }
    }
  };

  const handleSave = () => {
    if (placed.length > 0) {
      setSaved(true);
      triggerConfetti();
      onWin();
    }
  };

  const reset = () => {
    setPlaced([]);
    setSaved(false);
  };

  return (
    <div className="w-full h-[400px] bg-[#FFF8F8] rounded-xl border-4 border-[#FFD6E8] flex flex-col relative overflow-hidden">
      <div className="text-center pt-4 z-10">
        <h3 className="font-display text-2xl text-[#FF4D6D]">Dress Up Kitty! 🎀</h3>
        <p className="font-sans text-xs text-[#FF4D6D] opacity-70">Drag items to her</p>
      </div>

      <div className="flex-1 flex relative">
        {/* Accessories Sidebar */}
        <div className="w-16 bg-[#FFD6E8]/30 border-r border-[#FFD6E8] flex flex-col items-center py-4 space-y-4 z-20">
          {ACCESSORIES.map(acc => (
            !placed.includes(acc.id) && (
              <motion.div
                key={acc.id}
                className="text-3xl cursor-grab active:cursor-grabbing bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-sm"
                drag
                dragMomentum={false}
                onDragEnd={(e, info) => handleDragEnd(acc.id, info)}
                whileDrag={{ scale: 1.5 }}
              >
                {acc.emoji}
              </motion.div>
            )
          ))}
        </div>

        {/* Canvas */}
        <div className="flex-1 relative flex items-center justify-center pointer-events-none">
          <div className="w-48 h-48 relative">
            <HelloKitty />
            
            <AnimatePresence>
              {placed.map(id => {
                const acc = ACCESSORIES.find(a => a.id === id)!;
                return (
                  <motion.div
                    key={id}
                    className="absolute text-4xl"
                    style={{ 
                      top: '50%', left: '50%', 
                      transform: `translate(calc(-50% + ${acc.x}px), calc(-50% + ${acc.y}px))` 
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring" }}
                  >
                    {acc.emoji}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 w-full flex justify-center space-x-4 z-20">
        {!saved ? (
          <button 
            onClick={handleSave} 
            disabled={placed.length === 0}
            className={`px-6 py-2 rounded-full font-sans shadow-md transition-colors ${placed.length > 0 ? 'bg-[#FF4D6D] text-white' : 'bg-gray-200 text-gray-400'}`}
          >
            Save Look
          </button>
        ) : (
          <button onClick={reset} className="px-6 py-2 bg-[#FFD6E8] text-[#FF4D6D] rounded-full font-sans shadow-md">
            Start Over
          </button>
        )}
      </div>

      {saved && (
        <motion.div 
          className="absolute inset-0 bg-white/50 backdrop-blur-sm z-30 flex items-center justify-center flex-col pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
           <h3 className="font-display text-4xl text-[#FF4D6D] bg-white px-6 py-2 rounded-full shadow-lg border-2 border-[#FFD6E8]">
             So Cute! 💖
           </h3>
        </motion.div>
      )}
    </div>
  );
};
