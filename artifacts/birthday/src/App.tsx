import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { AnimatePresence, motion } from 'framer-motion';

import { LoadingScene } from './scenes/LoadingScene';
import { GiftOpenScene } from './scenes/GiftOpenScene';
import { CakeScene } from './scenes/CakeScene';
import { CakeCutScene } from './scenes/CakeCutScene';
import { MainApp } from './MainApp';
import { EasterEggContext } from './contexts/EasterEggContext';
import { useEasterEggs } from './hooks/useEasterEggs';

const queryClient = new QueryClient();

type Scene = 'loading' | 'giftOpen' | 'cake' | 'cakeCut' | 'main';

function App() {
  const [scene, setScene] = useState<Scene>('loading');
  const easterEggs = useEasterEggs();

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <EasterEggContext.Provider value={easterEggs}>
          <div className="w-full min-h-[100dvh] bg-[#FFF8F8] text-[#FF4D6D] relative overflow-hidden max-w-[430px] mx-auto shadow-2xl">
            <AnimatePresence mode="wait">
              {scene === 'loading' && <LoadingScene key="loading" onComplete={() => setScene('giftOpen')} />}
              {scene === 'giftOpen' && <GiftOpenScene key="giftOpen" onComplete={() => setScene('cake')} />}
              {scene === 'cake' && <CakeScene key="cake" onComplete={() => setScene('cakeCut')} />}
              {scene === 'cakeCut' && <CakeCutScene key="cakeCut" onComplete={() => setScene('main')} />}
              {scene === 'main' && <MainApp key="main" />}
            </AnimatePresence>

            {/* Global Easter Egg Overlay */}
            <AnimatePresence>
              {easterEggs.showKittySecret && (
                <motion.div 
                  className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border-2 border-[#FFD6E8] text-[#FF4D6D] font-sans text-sm font-medium z-[100] whitespace-nowrap"
                  initial={{ opacity: 0, y: 50, scale: 0.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                >
                  You found the secret! 🐱 She's thinking of you right now...
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {easterEggs.strawberryKisses.map(kiss => (
                <motion.div
                  key={kiss.id}
                  className="fixed text-4xl z-[100] pointer-events-none"
                  style={{ left: kiss.x - 20, top: kiss.y - 20 }}
                  initial={{ scale: 0, opacity: 1, y: 0 }}
                  animate={{ scale: 2, opacity: 0, y: -50 }}
                  transition={{ duration: 1 }}
                >
                  💋
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </EasterEggContext.Provider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
