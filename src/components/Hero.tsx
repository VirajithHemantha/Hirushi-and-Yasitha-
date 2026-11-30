import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { FloralTop, Bouquet, GoldDivider, ArchFinial, GoldCorner, Sparkles, Logo } from './Florals';
import { WEDDING } from '../config';

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay },
});

const nameCls =
  'font-display text-[2.7rem] leading-[1.15] min-[400px]:text-5xl sm:text-7xl text-rosewood drop-shadow-[0_3px_6px_rgba(182,90,117,0.18)]';
const smallItalic = 'font-serif italic text-[15px] sm:text-lg text-ink/80 leading-snug';

export const Hero: React.FC = () => (
  <section
    className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden px-4 sm:px-5 pt-24 pb-24 sm:py-24"
    style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(255,252,252,0.95) 0%, rgba(252,235,239,0.7) 60%, rgba(248,220,227,0.8) 100%)' }}
  >
    <Sparkles count={22} />

    {/* Roses */}
    <motion.div initial={{ opacity: 0, x: -40, y: -40 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1.4 }}
      className="absolute top-0 left-0 z-20">
      <FloralTop className="w-32 sm:w-64 lg:w-80" />
    </motion.div>
    <motion.div initial={{ opacity: 0, x: 40, y: -40 }} animate={{ opacity: 1, x: 0, y: 0 }} transition={{ duration: 1.4 }}
      className="absolute top-0 right-0 z-20">
      <FloralTop flip className="w-32 sm:w-64 lg:w-80" />
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3 }}
      className="absolute bottom-0 left-0 z-20">
      <Bouquet className="w-28 sm:w-52 lg:w-64" />
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.3 }}
      className="absolute bottom-0 right-0 z-20">
      <Bouquet flip className="w-28 sm:w-52 lg:w-64" />
    </motion.div>

    {/* Arch card */}
    <div className="relative z-10 w-full max-w-xl">
      <ArchFinial className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 z-10" />
      <div className="invite-card relative rounded-t-[999px] rounded-b-[2rem] px-5 sm:px-12 pt-16 sm:pt-20 pb-12 text-center">
        <div className="absolute inset-2.5 rounded-t-[999px] rounded-b-[1.6rem] border border-gold/50 pointer-events-none" />
        <div className="absolute inset-4 rounded-t-[999px] rounded-b-[1.4rem] border border-gold/25 pointer-events-none" />
        <GoldCorner className="bottom-3 right-3" rotate={180} />
        <GoldCorner className="bottom-3 left-3" rotate={270} />

        <motion.div {...fade(0.1)}>
          <Logo className="w-24 sm:w-28 mx-auto animate-float" />
        </motion.div>

        {/* Hosts */}
        <motion.div {...fade(0.3)} className="mt-5">
          <p className="font-serif font-semibold text-xl sm:text-2xl text-rosewood-dark tracking-wide">
            {WEDDING.brideParents}
          </p>
          <p className={`${smallItalic} mt-2`}>
            joyfully request the pleasure of your company
            <br className="hidden sm:block" /> at the celebration of the marriage of their beloved daughter
          </p>
        </motion.div>

        {/* Couple */}
        <motion.h1 {...fade(0.6)} className={`${nameCls} mt-5`}>
          {WEDDING.brideFullName}
        </motion.h1>

        <motion.div {...fade(0.8)} className="flex items-center justify-center gap-3 my-1">
          <span className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-gold" />
          <span className="font-serif italic text-xl sm:text-2xl gold-shimmer font-semibold">to</span>
          <span className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-gold" />
        </motion.div>

        <motion.h1 {...fade(1)} className={nameCls}>
          {WEDDING.groomFullName}
        </motion.h1>

        <motion.div {...fade(1.2)} className="mt-3">
          <p className={smallItalic}>beloved son of</p>
          <p className="font-serif font-semibold text-lg sm:text-xl text-rosewood-dark tracking-wide mt-1">
            {WEDDING.groomParents}
          </p>
          <p className={`${smallItalic} mt-4 max-w-sm mx-auto`}>{WEDDING.blessingLine}</p>
        </motion.div>

        <GoldDivider className="mx-auto my-6" />

        {/* Date — classic three-column layout */}
        <motion.div {...fade(1.4)} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5 text-rosewood-dark">
          <div className="border-y border-gold/60 py-2 font-sans text-[11px] sm:text-sm tracking-[0.3em] uppercase">
            {WEDDING.dayLabel}
          </div>
          <div className="flex flex-col items-center leading-none">
            <span className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-gold-dark">
              {WEDDING.monthLabel}
            </span>
            <span className="font-serif font-semibold text-6xl sm:text-7xl text-rosewood mt-1">
              {WEDDING.dayNumber}
              <span className="text-xl sm:text-2xl align-top relative top-1 ml-0.5">{WEDDING.daySuffix}</span>
            </span>
          </div>
          <div className="border-y border-gold/60 py-2 font-sans text-[11px] sm:text-sm tracking-[0.3em] uppercase">
            {WEDDING.yearLabel}
          </div>
        </motion.div>

        {/* Venue & ceremony */}
        <motion.div {...fade(1.6)} className="mt-6">
          <p className="font-serif italic text-base text-ink/70">at</p>
          <p className="font-serif font-semibold text-2xl sm:text-3xl text-rosewood-dark tracking-[0.08em] uppercase">
            {WEDDING.venueName}
          </p>
          <p className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-gold-dark mt-1">
            {WEDDING.venueCity}
          </p>
        </motion.div>

        <motion.div {...fade(1.8)} className="mt-7 inline-flex flex-col items-center rounded-2xl border border-gold/50 bg-petal/70 px-7 py-3">
          <span className="font-display text-3xl sm:text-4xl text-rosewood leading-tight">{WEDDING.eventName}</span>
          <span className="font-serif italic text-base sm:text-lg text-ink/80">{WEDDING.eventTime}</span>
        </motion.div>
      </div>
    </div>

    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: [0, 6, 0] }}
      transition={{ delay: 2.2, duration: 2, repeat: Infinity }}
      onClick={() => window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' })}
      className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 w-10 h-10 rounded-full bg-white/85 border border-gold/60 flex items-center justify-center text-rosewood shadow"
      aria-label="Scroll down"
    >
      <ChevronDown className="w-5 h-5" />
    </motion.button>
  </section>
);
