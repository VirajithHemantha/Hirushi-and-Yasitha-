import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FloralTop, Bouquet, Lanterns, Moon, GoldDivider, ArchFinial, GoldCorner, Sparkles } from './Florals';
import { WEDDING } from '../config';

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay },
});

export const Hero: React.FC = () => (
  <section
    className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-5 pt-28 pb-24 sm:py-24"
    style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(255,250,246,0.9) 0%, rgba(251,230,234,0.6) 60%, rgba(246,211,219,0.7) 100%)' }}
  >
    <Sparkles count={22} />

    {/* Rose garlands */}
    <motion.div initial={{ opacity: 0, x: -40, y: -40 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1.4 }}
      className="absolute top-0 left-0 z-20">
      <FloralTop className="w-40 sm:w-72 lg:w-96" />
    </motion.div>
    <motion.div initial={{ opacity: 0, x: 40, y: -40 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1.4 }}
      className="absolute top-0 right-0 z-20">
      <FloralTop flip className="w-40 sm:w-72 lg:w-96" />
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3 }}
      className="absolute bottom-0 left-0 z-20">
      <Bouquet className="w-32 sm:w-56 lg:w-72" />
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3 }}
      className="absolute bottom-0 right-0 z-20">
      <Bouquet flip className="w-32 sm:w-56 lg:w-72" />
    </motion.div>

    {/* Lanterns & crescent */}
    <Lanterns className="absolute top-0 left-[20%] sm:left-[19%] lg:left-[26%] w-9 sm:w-14 lg:w-16 z-10 hidden sm:block" />
    <Lanterns className="absolute top-0 right-[20%] sm:right-[19%] lg:right-[26%] w-9 sm:w-14 lg:w-16 z-10 hidden sm:block" delay={1.2} />
    <Lanterns className="absolute -top-10 left-[36%] w-7 z-10 sm:hidden" />
    <Moon className="absolute top-20 right-[30%] w-10 z-10 sm:hidden opacity-90" />
    <Moon className="absolute top-40 right-[8%] lg:right-[16%] w-16 lg:w-20 z-10 hidden sm:block" />

    {/* Arch */}
    <div className="relative z-10 w-full max-w-xl">
      <ArchFinial className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 z-10" />
      <div className="invite-card relative rounded-t-[999px] rounded-b-[2rem] px-6 sm:px-12 pt-20 sm:pt-24 pb-12 text-center">
        <div className="absolute inset-2.5 rounded-t-[999px] rounded-b-[1.6rem] border border-gold/50 pointer-events-none" />
        <div className="absolute inset-4 rounded-t-[999px] rounded-b-[1.4rem] border border-gold/25 pointer-events-none" />
        <GoldCorner className="bottom-3 right-3" rotate={180} />
        <GoldCorner className="bottom-3 left-3" rotate={270} />

        <motion.p {...fade(0.2)} className="font-arabic text-2xl sm:text-3xl text-maroon" dir="rtl" lang="ar">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </motion.p>
        <motion.p {...fade(0.35)} className="font-serif italic text-maroon text-sm sm:text-base mt-2 leading-snug">
          In the Name of Allah The Most Merciful
          <br />
          The Most Gracious
        </motion.p>

        <GoldDivider className="mx-auto my-4" />

        <motion.div {...fade(0.5)}>
          <p className="font-serif font-bold text-xl sm:text-2xl text-maroon-dark">{WEDDING.hosts}</p>
          <p className="font-serif text-base sm:text-lg text-maroon mt-1 leading-snug">
            cordially invite you to the <span className="font-semibold">{WEDDING.eventName}</span>
            <br />
            of {WEDDING.groomRelation}
          </p>
        </motion.div>

        <motion.h1
          {...fade(0.8)}
          className="font-display text-7xl sm:text-8xl text-maroon leading-[1.1] mt-4 drop-shadow-[0_3px_6px_rgba(155,28,71,0.18)]"
        >
          {WEDDING.groomName}
        </motion.h1>

        <motion.div {...fade(1)} className="flex items-center justify-center gap-3">
          <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-gold" />
          <span className="font-serif italic text-lg sm:text-xl gold-shimmer font-semibold">With his wife</span>
          <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.h1
          {...fade(1.2)}
          className="font-display text-7xl sm:text-8xl text-maroon leading-[1.1] drop-shadow-[0_3px_6px_rgba(155,28,71,0.18)]"
        >
          {WEDDING.brideName}
        </motion.h1>
        <motion.p {...fade(1.4)} className="font-serif italic font-semibold text-base sm:text-lg text-maroon-dark">
          Daughter of {WEDDING.brideParents}
        </motion.p>

        <GoldDivider className="mx-auto my-4" />

        <motion.p {...fade(1.6)} className="font-serif italic text-lg sm:text-xl text-maroon">
          “{WEDDING.quote}”
        </motion.p>

        <motion.div {...fade(1.8)} className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-gold/60 bg-white/60 px-5 py-2 font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-maroon-dark">
          <span>{WEDDING.dateLabel}</span>
          <span className="text-gold">✦</span>
          <span>{WEDDING.timeLabel}</span>
        </motion.div>
      </div>
    </div>

    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 6, 0] }}
      transition={{ delay: 2.2, duration: 2, repeat: Infinity }}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
      className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 w-10 h-10 rounded-full bg-white/80 border border-gold/60 flex items-center justify-center text-maroon shadow"
      aria-label="Scroll down"
    >
      <ChevronDown className="w-5 h-5" />
    </motion.button>
  </section>
);
