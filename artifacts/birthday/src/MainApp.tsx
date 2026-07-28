import React, { useState } from 'react';
import { Home, Film, MailOpen, MapPin, Gamepad2, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { HomeSection } from './sections/HomeSection';
import { EditsSection } from './sections/EditsSection';
import { PromiseSection } from './sections/PromiseSection';
import { DistanceSection } from './sections/DistanceSection';
import { FunSection } from './sections/FunSection';
import { ForeverSection } from './sections/ForeverSection';

type Tab = 'home' | 'edits' | 'promise' | 'distance' | 'fun' | 'forever';

export const MainApp = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const navItems = [
    { id: 'home', icon: <Home size={20} />, label: 'Home' },
    { id: 'edits', icon: <Film size={20} />, label: 'Edits' },
    { id: 'promise', icon: <MailOpen size={20} />, label: 'Promise' },
    { id: 'distance', icon: <MapPin size={20} />, label: 'Distance' },
    { id: 'fun', icon: <Gamepad2 size={20} />, label: 'Fun' },
    { id: 'forever', icon: <Heart size={20} />, label: 'Forever' },
  ] as const;

  return (
    <div className="w-full h-[100dvh] flex flex-col relative bg-[#FFF8F8]">
      {/* Content Area */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 no-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && <HomeSection key="home" />}
          {activeTab === 'edits' && <EditsSection key="edits" />}
          {activeTab === 'promise' && <PromiseSection key="promise" />}
          {activeTab === 'distance' && <DistanceSection key="distance" />}
          {activeTab === 'fun' && <FunSection key="fun" />}
          {activeTab === 'forever' && <ForeverSection key="forever" />}
        </AnimatePresence>
      </div>

      {/* Bottom Nav */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] h-16 bg-white/70 backdrop-blur-xl rounded-full shadow-lg border border-[#FFD6E8] flex items-center justify-between px-2 z-50">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center w-14 h-12 rounded-full transition-colors"
            >
              {isActive && (
                <motion.div
                  layoutId="navBubble"
                  className="absolute inset-0 bg-[#FF4D6D] rounded-full shadow-md"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <div className={`relative z-10 flex flex-col items-center justify-center ${isActive ? 'text-white' : 'text-[#FF4D6D] opacity-60'}`}>
                {item.icon}
                <span className="text-[10px] mt-1 font-sans">{item.label}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
