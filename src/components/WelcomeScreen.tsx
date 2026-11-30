import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { FloralTop, Bouquet, Lanterns, Moon, GoldDivider, Monogram, Sparkles, ArchFinial } from './Florals';
import { WEDDING } from '../config';

interface WelcomeScreenProps {
  guestName?: string;
  onOpen: () => void;
}

export function WelcomeScreen({ guestName, onOpen }: WelcomeScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.06 }}
      transition={{ duration: 1.1, ease: 'easeInOut' }}
      style={{ background: 'radial-gradient(ellipse at center, #FFF9F6 0%, #FBE6EA 65%, #F3C9D3 100%)' }}
    >
      <Sparkles count={24} />

      <FloralTop className="absolute top-0 left-0 w-40 sm:w-72 lg:w-80" />
      <FloralTop flip className="absolute top-0 right-0 w-40 sm:w-72 lg:w-80" />
      <Bouquet className="absolute bottom-0 left-0 w-32 sm:w-56 lg:w-64" />
      <Bouquet flip className="absolute bottom-0 right-0 w-32 sm:w-56 lg:w-64" />
      <Lanterns className="absolute top-0 left-[24%] w-8 sm:w-12 hidden min-[420px]:block" />
      <Lanterns className="absolute top-0 right-[24%] w-8 sm:w-12 hidden min-[420px]:block" delay={1} />
      <Moon className="absolute top-[18%] right-[12%] w-10 sm:w-14 opacity-90" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2 }}
        className="relative z-10 w-full max-w-sm"
      >
        <ArchFinial className="absolute -top-6 left-1/2 -translate-x-1/2 w-14 z-10" />
        <div className="relative rounded-t-[999px] rounded-b-[2rem] border border-gold/60 bg-white/55 backdrop-blur-sm px-6 pt-16 pb-10 text-center shadow-[0_25px_60px_-25px_rgba(110,10,38,0.45)]">
          <div className="absolute inset-2 rounded-t-[999px] rounded-b-[1.7rem] border border-gold/30 pointer-events-none" />

          <Monogram a={WEDDING.groomName} b={WEDDING.brideName} className="mx-auto" />

          <p className="font-arabic text-xl sm:text-2xl text-maroon mt-5" dir="rtl" lang="ar">
            بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
          </p>

          <span className="block mt-3 font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase gold-shimmer font-semibold">
            {WEDDING.eventName}
          </span>

          <h1 className="font-display text-5xl sm:text-6xl text-maroon leading-tight mt-2">
            {WEDDING.groomName} <span className="text-gold-dark text-3xl">&amp;</span> {WEDDING.brideName}
          </h1>

          <GoldDivider className="mx-auto my-4" />

          {guestName ? (
            <p className="font-serif italic text-lg text-maroon-dark mb-6">
              Dear <span className="font-semibold not-italic">{guestName}</span>,
              <br />
              you are warmly invited
            </p>
          ) : (
            <p className="font-serif italic text-lg text-maroon-dark mb-6">You are warmly invited</p>
          )}

          <motion.button
            onClick={onOpen}
            whileTap={{ scale: 0.96 }}
            animate={{ boxShadow: ['0 0 0 0 rgba(155,28,71,0.4)', '0 0 0 16px rgba(155,28,71,0)'] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark px-9 py-4 text-white font-sans text-xs tracking-[0.3em] uppercase border border-gold/60"
          >
            <Heart className="w-4 h-4 fill-white" />
            Open Invitation
          </motion.button>
          <span className="block mt-4 font-sans text-[10px] tracking-[0.2em] uppercase text-maroon/60">
            Tap to open · with nasheed
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
