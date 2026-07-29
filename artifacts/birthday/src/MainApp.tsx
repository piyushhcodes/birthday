import React, { useState, useEffect, useRef } from 'react';
import { Home, Film, MailOpen, MapPin, Gamepad2, Heart, Volume2, VolumeX } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { HomeSection } from './sections/HomeSection';
import { EditsSection } from './sections/EditsSection';
import { PromiseSection } from './sections/PromiseSection';
import { DistanceSection } from './sections/DistanceSection';
import { FunSection } from './sections/FunSection';
import { ForeverSection } from './sections/ForeverSection';
import song from '@assets/mygirl_1785296170575.mp3';

type Tab = 'home' | 'edits' | 'promise' | 'distance' | 'fun' | 'forever';

export const MainApp = () => {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialise audio once
  useEffect(() => {
    const audio = new Audio(song);
    audio.loop = true;
    audio.volume = 0.5;
    audioRef.current = audio;

    // Start playing — user has already interacted with the site by this point
    audio.play().catch(() => {
      // Autoplay blocked; we'll try again on next user interaction
      const resume = () => { audio.play().catch(() => {}); document.removeEventListener('touchstart', resume); document.removeEventListener('click', resume); };
      document.addEventListener('touchstart', resume, { once: true });
      document.addEventListener('click', resume, { once: true });
    });

    return () => {
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Pause on Edits tab, resume on others (keeps position)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (activeTab === 'edits') {
      audio.pause();
    } else {
      if (!muted) audio.play().catch(() => {});
    }
  }, [activeTab]);

  // Mute / unmute
  const toggleMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (muted) {
      audio.volume = 0.5;
      if (activeTab !== 'edits') audio.play().catch(() => {});
      setMuted(false);
    } else {
      audio.pause();
      setMuted(true);
    }
  };

  const navItems = [
    { id: 'home',     icon: <Home size={20} />,     label: 'Home'     },
    { id: 'edits',    icon: <Film size={20} />,     label: 'Edits'    },
    { id: 'promise',  icon: <MailOpen size={20} />, label: 'Promise'  },
    { id: 'distance', icon: <MapPin size={20} />,   label: 'Distance' },
    { id: 'fun',      icon: <Gamepad2 size={20} />, label: 'Fun'      },
    { id: 'forever',  icon: <Heart size={20} />,    label: 'Forever'  },
  ] as const;

  return (
    <div className="w-full h-[100dvh] flex flex-col relative bg-[#FFF8F8]">

      {/* ── Music toggle button ── */}
      <motion.button
        className="fixed top-4 left-4 z-[60] w-9 h-9 rounded-full flex items-center justify-center shadow-md border border-[#FFD6E8]"
        style={{ background: 'rgba(255,255,255,0.75)', backdropFilter: 'blur(10px)' }}
        whileTap={{ scale: 0.88 }}
        animate={!muted ? { boxShadow: ['0 0 0px #FF4D6D', '0 0 10px #FF4D6D', '0 0 0px #FF4D6D'] } : {}}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={toggleMute}
        aria-label={muted ? 'Unmute music' : 'Mute music'}
      >
        {muted
          ? <VolumeX size={16} className="text-[#FF4D6D] opacity-50" />
          : <Volume2 size={16} className="text-[#FF4D6D]" />
        }
      </motion.button>

      {/* ── Content area ── */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden pb-24 no-scrollbar">
        <AnimatePresence mode="wait">
          {activeTab === 'home'     && <HomeSection     key="home"     />}
          {activeTab === 'edits'    && <EditsSection    key="edits"    />}
          {activeTab === 'promise'  && <PromiseSection  key="promise"  />}
          {activeTab === 'distance' && <DistanceSection key="distance" />}
          {activeTab === 'fun'      && <FunSection      key="fun"      />}
          {activeTab === 'forever'  && <ForeverSection  key="forever"  />}
        </AnimatePresence>
      </div>

      {/* ── Bottom Nav ── */}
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
