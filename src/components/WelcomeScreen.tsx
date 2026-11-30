import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { CornerGarland, GoldDivider } from './Florals';
import { WEDDING } from '../config';

interface WelcomeScreenProps {
  guestName?: string;
  onOpen: () => void;
}

export function WelcomeScreen({ guestName, onOpen }: WelcomeScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-cream overflow-hidden px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 1, ease: 'easeInOut' }}
      style={{
        background:
          'radial-gradient(ellipse at center, #FFF9F6 0%, #FBE6EA 70%, #F6D3DB 100%)',
      }}
    >
      <CornerGarland className="absolute top-0 left-0 w-44 sm:w-72" />
      <CornerGarland flip className="absolute top-0 right-0 w-44 sm:w-72" />
      <CornerGarland vflip className="absolute bottom-0 left-0 w-44 sm:w-72" />
      <CornerGarland flip vflip className="absolute bottom-0 right-0 w-44 sm:w-72" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        className="relative z-10 flex flex-col items-center text-center max-w-md"
      >
        <p className="font-arabic text-2xl sm:text-3xl text-maroon mb-6" dir="rtl" lang="ar">
          بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ
        </p>

        <span className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-gold-dark mb-4">
          {WEDDING.eventName}
        </span>

        <h1 className="font-display text-6xl sm:text-7xl text-maroon leading-none">
          {WEDDING.groomName}
        </h1>
        <span className="font-display text-3xl text-gold-dark my-1">&amp;</span>
        <h1 className="font-display text-6xl sm:text-7xl text-maroon leading-none">
          {WEDDING.brideName}
        </h1>

        <GoldDivider className="my-6" />

        {guestName && (
          <p className="font-serif italic text-lg sm:text-xl text-maroon-dark mb-6">
            Dear <span className="font-semibold not-italic">{guestName}</span>,
            <br />
            you are warmly invited
          </p>
        )}

        <motion.button
          onClick={onOpen}
          whileTap={{ scale: 0.96 }}
          animate={{ boxShadow: ['0 0 0 0 rgba(155,28,71,0.35)', '0 0 0 14px rgba(155,28,71,0)'] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="inline-flex items-center gap-3 rounded-full bg-maroon px-10 py-4 text-white font-sans text-xs tracking-[0.3em] uppercase hover:bg-maroon-dark transition-colors"
        >
          <Heart className="w-4 h-4 fill-white" />
          Open Invitation
        </motion.button>
        <span className="mt-4 font-sans text-[10px] tracking-[0.2em] uppercase text-maroon/60">
          Tap to open · music will play
        </span>
      </motion.div>
    </motion.div>
  );
}
