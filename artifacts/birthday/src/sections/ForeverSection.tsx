import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { triggerConfetti } from '../components/Confetti';

// ─── Star data ────────────────────────────────────────────────────────────────
const SPECIAL_STARS = [
  { label: 'Your laugh 😄',        msg: 'The best sound I have ever heard.',           color: '#FFD700' },
  { label: 'Your eyes 🥺',         msg: 'I could get lost in them forever.',            color: '#FF9EC4' },
  { label: 'Your stubbornness 🙈', msg: 'Even that — I love it about you.',             color: '#FFB6C1' },
  { label: 'Your kindness 💕',     msg: 'You have the softest heart in the world.',     color: '#FFDAB9' },
  { label: 'The way you care 🤗',  msg: 'You make everyone feel so safe.',              color: '#FFC0CB' },
  { label: 'Your smile 🌸',        msg: "It's the reason I try harder every single day.", color: '#FF85A1' },
  { label: 'My safe place 🏠',     msg: 'With you, I feel like I am home.',             color: '#FFD6E8' },
  { label: 'My Gullu ❤️',         msg: 'My favourite person. My everything. Always.',  color: '#FF4D6D' },
];

// Scattered initial positions (% of container)
const INITIAL_POS = [
  { x: 18, y: 18 }, { x: 72, y: 12 }, { x: 88, y: 50 },
  { x: 68, y: 80 }, { x: 28, y: 82 }, { x: 8,  y: 60 },
  { x: 48, y: 6  }, { x: 52, y: 48 },
];

// Heart-shape constellation positions (% of container)
const HEART_POS = [
  { x: 50, y: 88 }, // 0 – bottom tip
  { x: 22, y: 62 }, // 1 – lower-left
  { x: 10, y: 38 }, // 2 – left
  { x: 26, y: 16 }, // 3 – upper-left
  { x: 44, y: 12 }, // 4 – top-left bump
  { x: 56, y: 12 }, // 5 – top-right bump
  { x: 74, y: 16 }, // 6 – upper-right
  { x: 90, y: 38 }, // 7 – right
  // connect back via lower-right implied by segment 7→0
];
// Draw order for heart outline
const CONNECTIONS = [
  [0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,0],
];

type Phase = 'stars' | 'animating' | 'constellation' | 'text' | 'finale' | 'ending';

const TEXT_LINES = [
  "I know I couldn't be beside you today.",
  "But every pixel on this website was made while thinking about you.",
  "I hope this little world reminds you how deeply you're loved.",
  'Happy Birthday, Princess. 🎀',
  'With all my love, always. 💗',
];

// ─── Ambient twinkling background stars ──────────────────────────────────────
const BG_STARS = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 0.8,
  delay: Math.random() * 4,
  dur: Math.random() * 3 + 2,
}));

// ─── Component ───────────────────────────────────────────────────────────────
export const ForeverSection = () => {
  const [phase, setPhase] = useState<Phase>('stars');
  const [unlocked, setUnlocked] = useState<boolean[]>(Array(8).fill(false));
  const [activePopup, setActivePopup] = useState<number | null>(null);
  const [linesDrawn, setLinesDrawn] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [showHeart, setShowHeart] = useState(false);
  const [moonMsg, setMoonMsg] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const totalUnlocked = unlocked.filter(Boolean).length;

  // Advance text sequence in 'text' phase
  useEffect(() => {
    if (phase !== 'text') return;
    if (textIndex < TEXT_LINES.length) {
      const t = setTimeout(() => setTextIndex(i => i + 1), 3200);
      return () => clearTimeout(t);
    }
    setTimeout(() => setShowHeart(true), 800);
  }, [phase, textIndex]);

  // Draw constellation lines one by one
  useEffect(() => {
    if (phase !== 'constellation') return;
    if (linesDrawn >= CONNECTIONS.length) {
      setTimeout(() => setPhase('text'), 2800);
      return;
    }
    const t = setTimeout(() => setLinesDrawn(n => n + 1), 380);
    return () => clearTimeout(t);
  }, [phase, linesDrawn]);

  const handleStarTap = (i: number) => {
    if (phase !== 'stars') return;
    setActivePopup(i);
    if (!unlocked[i]) {
      const next = [...unlocked];
      next[i] = true;
      setUnlocked(next);
    }
  };

  const handleReveal = () => {
    setActivePopup(null);
    setPhase('animating');
    setTimeout(() => {
      setPhase('constellation');
      triggerConfetti();
    }, 1600);
  };

  if (phase === 'ending') return <EndingScreen />;

  return (
    <div className="min-h-full w-full relative overflow-hidden pb-24 flex flex-col items-center"
      style={{ background: 'linear-gradient(to bottom, #0d0620 0%, #1e0a35 35%, #3a1155 65%, #7b2d6e 85%, #FFD6E8 100%)' }}>

      {/* ── Background twinkling stars ── */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
        {BG_STARS.map(s => (
          <motion.circle
            key={s.id} cx={`${s.x}%`} cy={`${s.y}%`}
            r={s.size} fill="white"
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{ duration: s.dur, repeat: Infinity, delay: s.delay }}
          />
        ))}
      </svg>

      {/* ── Shooting star ── */}
      <ShootingStar />

      {/* ── Hello Kitty Moon ── */}
      <motion.div
        className="absolute top-10 right-6 cursor-pointer z-10"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
        onClick={() => { setMoonMsg(true); setTimeout(() => setMoonMsg(false), 3000); }}
      >
        <svg width="56" height="56" viewBox="0 0 56 56">
          {/* glow */}
          <circle cx="28" cy="28" r="26" fill="rgba(255,248,240,0.12)" />
          {/* moon body */}
          <circle cx="28" cy="28" r="22" fill="#FFF8F0" />
          {/* shadow crescent */}
          <ellipse cx="34" cy="24" rx="13" ry="18" fill="rgba(200,160,220,0.22)" />
          {/* HK ears */}
          <ellipse cx="17" cy="11" rx="5" ry="6" fill="#FFF8F0" />
          <ellipse cx="39" cy="11" rx="5" ry="6" fill="#FFF8F0" />
          {/* bow */}
          <polygon points="36,8 39,5 42,8 39,11" fill="#FF4D6D" opacity="0.9"/>
          <circle cx="39" cy="8" r="2" fill="#FF85A1" />
          {/* eyes */}
          <circle cx="22" cy="27" r="2" fill="#222" />
          <circle cx="34" cy="27" r="2" fill="#222" />
          {/* nose */}
          <ellipse cx="28" cy="31" rx="2.5" ry="1.8" fill="#FFD700" />
          {/* whiskers */}
          <line x1="14" y1="30" x2="20" y2="31" stroke="#aaa" strokeWidth="0.8"/>
          <line x1="14" y1="33" x2="20" y2="33" stroke="#aaa" strokeWidth="0.8"/>
          <line x1="36" y1="31" x2="42" y2="30" stroke="#aaa" strokeWidth="0.8"/>
          <line x1="36" y1="33" x2="42" y2="33" stroke="#aaa" strokeWidth="0.8"/>
        </svg>
        <AnimatePresence>
          {moonMsg && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute right-16 top-0 bg-white text-[#FF4D6D] text-xs font-sans px-3 py-2 rounded-2xl shadow-lg w-40 text-center"
            >
              She's loved beyond the stars 🌙✨
              <div className="absolute -right-2 top-3 w-3 h-3 bg-white rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ── Floating lanterns ── */}
      {[...Array(6)].map((_, i) => <Lantern key={i} index={i} />)}

      {/* ── Header ── */}
      <AnimatePresence>
        {phase === 'stars' && (
          <motion.div
            className="relative z-10 text-center mt-16 px-6"
            initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            <p className="font-display text-2xl text-[#FFD6E8] drop-shadow-lg leading-snug">
              The night sky has a secret, Gullu... ✨
            </p>
            <motion.p
              className="font-sans text-sm text-[#FFD6E8]/70 mt-2"
              animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
            >
              Tap each star to unlock it
            </motion.p>
            <div className="mt-2 flex justify-center gap-1">
              {unlocked.map((u, i) => (
                <motion.div key={i} animate={{ scale: u ? 1.3 : 1 }}
                  className={`w-2 h-2 rounded-full ${u ? 'bg-yellow-300' : 'bg-white/20'}`}
                />
              ))}
            </div>
          </motion.div>
        )}
        {(phase === 'animating' || phase === 'constellation') && (
          <motion.div
            className="relative z-10 text-center mt-16 px-6"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          >
            <motion.p
              className="font-display text-2xl text-yellow-200 drop-shadow-lg"
              animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.5, repeat: Infinity }}
            >
              {phase === 'animating' ? 'Unlocking your constellation... 🌟' : 'Your constellation, Gullu 💫'}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Star field (interactive) ── */}
      {(phase === 'stars' || phase === 'animating' || phase === 'constellation') && (
        <div ref={containerRef}
          className="relative z-20 mt-6 mx-auto"
          style={{ width: 280, height: 320 }}
        >
          {/* SVG lines for constellation */}
          {(phase === 'constellation') && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
              {CONNECTIONS.slice(0, linesDrawn).map(([a, b], idx) => {
                const pa = HEART_POS[a], pb = HEART_POS[b];
                return (
                  <motion.line key={idx}
                    x1={`${pa.x}%`} y1={`${pa.y}%`}
                    x2={`${pb.x}%`} y2={`${pb.y}%`}
                    stroke="rgba(255,215,0,0.7)" strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    style={{ filter: 'drop-shadow(0 0 4px gold)' }}
                  />
                );
              })}
              {/* Gullu text in heart center */}
              {linesDrawn >= CONNECTIONS.length && (
                <motion.text
                  x="50%" y="48%" textAnchor="middle" dominantBaseline="middle"
                  fontFamily="'Dancing Script', cursive"
                  fontSize="22" fill="#FFD700"
                  initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 1.2, type: 'spring' }}
                  style={{ filter: 'drop-shadow(0 0 8px gold)' }}
                >
                  Gullu ❤️
                </motion.text>
              )}
            </svg>
          )}

          {/* The 8 special stars */}
          {SPECIAL_STARS.map((star, i) => {
            const pos = phase === 'stars' ? INITIAL_POS[i] : HEART_POS[i] ?? INITIAL_POS[i];
            const isUnlocked = unlocked[i];
            return (
              <motion.div key={i}
                className="absolute cursor-pointer"
                animate={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
                style={{ transform: 'translate(-50%, -50%)' }}
                onTapStart={() => handleStarTap(i)}
                onClick={() => handleStarTap(i)}
              >
                {/* Star glow ring */}
                <motion.div
                  className="absolute -inset-4 rounded-full"
                  animate={{ scale: [1, 1.5, 1], opacity: [0, 0.3, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3 }}
                  style={{ background: `radial-gradient(circle, ${star.color}, transparent)` }}
                />
                {/* Star body */}
                <motion.div
                  animate={{
                    scale: isUnlocked ? [1, 1.3, 1] : [1, 1.1, 1],
                    opacity: 1,
                  }}
                  transition={{ duration: isUnlocked ? 0.4 : 2, repeat: isUnlocked ? 0 : Infinity }}
                  style={{
                    width: isUnlocked ? 18 : 10,
                    height: isUnlocked ? 18 : 10,
                    borderRadius: '50%',
                    background: isUnlocked ? star.color : 'rgba(255,255,220,0.9)',
                    boxShadow: `0 0 ${isUnlocked ? 16 : 6}px ${isUnlocked ? star.color : '#ffffffaa'}`,
                    transition: 'all 0.4s ease',
                  }}
                />
                {/* Star label */}
                {isUnlocked && phase === 'stars' && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap"
                  >
                    <span className="font-display text-[11px] text-yellow-200 drop-shadow">
                      {star.label}
                    </span>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}

      {/* ── Popup card ── */}
      <AnimatePresence>
        {activePopup !== null && phase === 'stars' && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-8"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setActivePopup(null)}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.div
              className="relative bg-white rounded-3xl p-6 text-center shadow-2xl max-w-[280px] w-full border-2"
              style={{ borderColor: SPECIAL_STARS[activePopup].color }}
              initial={{ scale: 0.6, y: 40 }} animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.6, y: 40 }}
              onClick={e => e.stopPropagation()}
            >
              {/* Glowing star icon */}
              <motion.div className="text-5xl mb-3"
                animate={{ rotate: [0, 20, -20, 0] }} transition={{ duration: 2, repeat: Infinity }}
              >⭐</motion.div>
              <p className="font-display text-xl mb-2" style={{ color: SPECIAL_STARS[activePopup].color }}>
                {SPECIAL_STARS[activePopup].label}
              </p>
              <p className="font-sans text-sm text-gray-500 italic">
                "{SPECIAL_STARS[activePopup].msg}"
              </p>
              <motion.button
                className="mt-4 px-5 py-2 rounded-full text-white text-sm font-sans shadow"
                style={{ background: SPECIAL_STARS[activePopup].color }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActivePopup(null)}
              >
                Back to sky ✨
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Reveal button ── */}
      <AnimatePresence>
        {phase === 'stars' && totalUnlocked === 8 && (
          <motion.div className="relative z-30 mt-4 flex flex-col items-center gap-2"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring' }}
          >
            <p className="font-display text-[#FFD6E8] text-lg text-center">
              You found all 8 stars! 🌟
            </p>
            <motion.button
              className="px-8 py-3 rounded-full text-white font-sans text-base shadow-xl border-2 border-yellow-300"
              style={{ background: 'linear-gradient(135deg, #FF4D6D, #FFB347)' }}
              animate={{ boxShadow: ['0 0 0px gold', '0 0 24px gold', '0 0 0px gold'] }}
              transition={{ duration: 2, repeat: Infinity }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReveal}
            >
              ✨ Reveal Our Constellation ✨
            </motion.button>
          </motion.div>
        )}
        {phase === 'stars' && totalUnlocked < 8 && totalUnlocked > 0 && (
          <motion.button
            className="relative z-30 mt-4 px-6 py-2 rounded-full text-[#FFD6E8] font-sans text-xs border border-white/20 backdrop-blur-sm"
            initial={{ opacity: 0 }} animate={{ opacity: 0.7 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleReveal}
          >
            skip → reveal constellation
          </motion.button>
        )}
      </AnimatePresence>

      {/* ── Text sequence (after constellation) ── */}
      {phase === 'text' && (
        <div className="relative z-20 mt-12 px-8 flex flex-col items-center gap-8">
          <div className="h-40 flex items-center justify-center w-full max-w-sm">
            <AnimatePresence mode="wait">
              {TEXT_LINES.map((line, i) =>
                textIndex === i ? (
                  <motion.p key={i}
                    className="font-display text-2xl text-[#FFF8F8] text-center drop-shadow leading-snug"
                    initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }} transition={{ duration: 1.2 }}
                  >
                    {line}
                  </motion.p>
                ) : null
              )}
            </AnimatePresence>
          </div>

          {/* Glowing heart finale */}
          <AnimatePresence>
            {showHeart && (
              <motion.button
                className="text-6xl mt-4 cursor-pointer select-none"
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', duration: 0.8 }}
                style={{ filter: 'drop-shadow(0 0 24px #FF4D6D)', animation: 'pulse-heart 2s ease-in-out infinite' }}
                whileTap={{ scale: 0.85 }}
                onClick={() => setPhase('ending')}
              >
                💖
              </motion.button>
            )}
          </AnimatePresence>
          {showHeart && (
            <motion.p className="font-sans text-sm text-[#FFD6E8]/60 text-center"
              animate={{ opacity: [0.4, 1, 0.4] }} transition={{ duration: 2, repeat: Infinity }}
            >
              tap the heart 💗
            </motion.p>
          )}
        </div>
      )}

      {/* ── Sleeping kitten ── */}
      <div className="absolute bottom-28 right-6 flex flex-col items-center pointer-events-none">
        <motion.div className="text-[10px] text-white/50 font-sans mb-1"
          animate={{ opacity: [0, 0.8, 0], y: [0, -12, -22] }} transition={{ duration: 3, repeat: Infinity }}
        >Zzz...</motion.div>
        <div className="text-3xl opacity-70">🐱💤</div>
      </div>

      <style>{`
        @keyframes pulse-heart { 0%,100%{transform:scale(1)} 50%{transform:scale(1.12)} }
      `}</style>
    </div>
  );
};

// ── Ending screen ─────────────────────────────────────────────────────────────
const EndingScreen = () => (
  <motion.div
    className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
    style={{ background: 'linear-gradient(to bottom, #FFF8F8, #FFD6E8)' }}
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 2 }}
  >
    {/* Rising hearts */}
    {Array.from({ length: 60 }).map((_, i) => (
      <motion.div key={i}
        className="absolute pointer-events-none select-none"
        style={{ fontSize: `${Math.random() * 22 + 10}px`, left: `${Math.random() * 100}%`, bottom: '-5%' }}
        animate={{ y: `-${110 + Math.random() * 30}vh`, x: [0, Math.random() * 40 - 20], opacity: [1, 0] }}
        transition={{ duration: Math.random() * 3 + 2.5, ease: 'easeOut', delay: Math.random() * 3 }}
      >
        {['❤️','💕','💗','💖','🍓'][Math.floor(Math.random() * 5)]}
      </motion.div>
    ))}
    {/* Main text */}
    <motion.div className="text-center relative z-10 px-8"
      initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2.5, duration: 1.5, type: 'spring' }}
    >
      <motion.h1 className="font-display text-5xl text-[#FF4D6D] mb-4 drop-shadow-md leading-tight"
        animate={{ scale: [1, 1.04, 1] }} transition={{ duration: 3, repeat: Infinity }}
      >
        I love you, Gullu. 🍓💗
      </motion.h1>
      <motion.p className="font-sans text-[#FF4D6D]/70 text-base"
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
      >
        Forever and always. ✨
      </motion.p>
      {/* Sparkles */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div key={i}
          className="absolute text-lg pointer-events-none"
          style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%` }}
          animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0] }}
          transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
        >✨</motion.div>
      ))}
    </motion.div>
  </motion.div>
);

// ── Floating lantern ──────────────────────────────────────────────────────────
const Lantern = ({ index }: { index: number }) => (
  <motion.div className="absolute pointer-events-none z-10"
    initial={{ bottom: '-10%', left: `${8 + index * 15}%` }}
    animate={{ bottom: '110%', x: [0, 18, -18, 0] }}
    transition={{
      bottom: { duration: 18 + index * 2, repeat: Infinity, ease: 'linear', delay: index * 3 },
      x: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
    }}
  >
    <div className="w-5 h-7 rounded-sm border border-yellow-200/60 flex items-center justify-center"
      style={{ background: 'linear-gradient(to bottom, #fffde0, #ffa500)', boxShadow: '0 0 18px 6px rgba(255,180,0,0.35)' }}>
      <div className="w-3 h-1 bg-yellow-900/30 rounded-full" />
    </div>
    <div className="w-px h-2 bg-yellow-200/60 mx-auto" />
  </motion.div>
);

// ── Shooting star ─────────────────────────────────────────────────────────────
const ShootingStar = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const loop = () => {
      setTimeout(() => {
        setVisible(true);
        setTimeout(() => { setVisible(false); loop(); }, 900);
      }, 5000 + Math.random() * 8000);
    };
    loop();
  }, []);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div className="absolute z-20 pointer-events-none"
          style={{ top: `${10 + Math.random() * 25}%`, left: '-10%',
            width: 120, height: 2,
            background: 'linear-gradient(to right, transparent, white, transparent)',
            borderRadius: 2,
          }}
          initial={{ x: 0, opacity: 0 }} animate={{ x: '130vw', opacity: [0, 1, 0] }}
          exit={{ opacity: 0 }} transition={{ duration: 0.8, ease: 'easeIn' }}
        />
      )}
    </AnimatePresence>
  );
};
