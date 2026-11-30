import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { CornerGarland, GoldDivider, Lantern, Crescent } from './Florals';
import { WEDDING } from '../config';

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay },
});

export const Hero: React.FC = () => (
  <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-5 py-20">
    <CornerGarland className="absolute top-0 left-0 w-40 sm:w-72 lg:w-80" />
    <CornerGarland flip className="absolute top-0 right-0 w-40 sm:w-72 lg:w-80" />
    <CornerGarland vflip className="absolute bottom-0 left-0 w-32 sm:w-56" />
    <CornerGarland flip vflip className="absolute bottom-0 right-0 w-32 sm:w-56" />

    <Lantern className="absolute top-0 left-[22%] w-6 sm:w-9 hidden sm:block animate-[swing_5s_ease-in-out_infinite] origin-top" />
    <Lantern className="absolute top-0 right-[22%] w-6 sm:w-9 hidden sm:block animate-[swing_6s_ease-in-out_infinite] origin-top" />
    <Crescent className="absolute top-24 right-8 sm:right-[16%] w-10 sm:w-14" />

    {/* Arch frame */}
    <div className="relative z-10 w-full max-w-xl">
      <div className="invite-card rounded-t-[999px] rounded-b-3xl px-6 sm:px-12 pt-16 sm:pt-20 pb-10 text-center">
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
            cordially invite you to the {WEDDING.eventName}
            <br />
            of {WEDDING.groomRelation}
          </p>
        </motion.div>

        <motion.h1 {...fade(0.8)} className="font-display text-7xl sm:text-8xl text-maroon leading-[1.05] mt-4">
          {WEDDING.groomName}
        </motion.h1>

        <motion.div {...fade(1)} className="flex items-center justify-center gap-3 text-gold-dark">
          <span className="h-px w-10 bg-gold" />
          <span className="font-serif italic text-lg sm:text-xl text-maroon">With his wife</span>
          <span className="h-px w-10 bg-gold" />
        </motion.div>

        <motion.h1 {...fade(1.2)} className="font-display text-7xl sm:text-8xl text-maroon leading-[1.05]">
          {WEDDING.brideName}
        </motion.h1>
        <motion.p {...fade(1.4)} className="font-serif italic font-semibold text-base sm:text-lg text-maroon-dark">
          Daughter of {WEDDING.brideParents}
        </motion.p>

        <GoldDivider className="mx-auto my-4" />

        <motion.p {...fade(1.6)} className="font-serif italic text-lg sm:text-xl text-maroon">
          “{WEDDING.quote}”
        </motion.p>
      </div>
    </div>

    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 6, 0] }}
      transition={{ delay: 2, duration: 2, repeat: Infinity }}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 text-maroon"
      aria-label="Scroll down"
    >
      <ChevronDown className="w-7 h-7" />
    </motion.button>

    <style>{`@keyframes swing{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}`}</style>
  </section>
);
