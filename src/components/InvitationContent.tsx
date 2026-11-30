import { motion } from 'motion/react';
import { Music, VolumeX } from 'lucide-react';
import { Hero } from './Hero';
import { InviteeBanner } from './InviteeBanner';
import { CoupleSection } from './CoupleSection';
import { CountdownAndVenue } from './CountdownAndVenue';
import { RSVPForm } from './RSVPForm';
import { BestWishes } from './BestWishes';
import { Bouquet, FloralSide, GoldDivider, LogoSeal, Petals, Sparkles } from './Florals';
import { WEDDING } from '../config';

interface InvitationContentProps {
  active: boolean;
  guestName: string;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function InvitationContent({ active, guestName, isMusicPlaying, onToggleMusic }: InvitationContentProps) {
  if (!active) return null;

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="relative font-serif text-ink selection:bg-rose/50 overflow-x-hidden"
    >
      <Petals />

      {/* Rose borders down both sides on large screens */}
      <FloralSide className="side-floral left-0 hidden xl:block" />
      <FloralSide flip className="side-floral right-0 hidden xl:block" />

      {WEDDING.musicUrl && (
        <button
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
          className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur border border-gold shadow-lg flex items-center justify-center text-rosewood hover:scale-105 transition-transform"
        >
          {isMusicPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
        </button>
      )}

      <div className="relative z-[2]">
        <Hero />

        {guestName && <InviteeBanner inviteeName={guestName} />}

        <CoupleSection />

        <CountdownAndVenue />

        <RSVPForm inviteeName={guestName} />
        <BestWishes inviteeName={guestName} />

        <footer className="relative text-center px-6 pt-20 pb-56 sm:pb-72 overflow-hidden">
          <Sparkles count={14} />

          <LogoSeal className="mx-auto" />
          <p className="font-serif italic text-xl sm:text-2xl text-rosewood-dark max-w-sm mx-auto mt-8">
            {WEDDING.closingLine}
          </p>
          <GoldDivider className="mx-auto my-6" />
          <p className="font-display text-5xl sm:text-6xl text-rosewood">
            {WEDDING.brideName} &amp; {WEDDING.groomName}
          </p>
          <span className="block mt-3 font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase gold-shimmer font-semibold">
            {WEDDING.dateLabel} · {WEDDING.venueName}
          </span>

          <p className="relative z-30 mt-10 font-sans text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-ink/50">
            Want a wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074"
              className="font-bold text-gold-dark underline underline-offset-4">
              Invitemint
            </a>
          </p>

          <Bouquet className="absolute bottom-0 left-0 w-36 sm:w-60" />
          <Bouquet flip className="absolute bottom-0 right-0 w-36 sm:w-60" />
        </footer>
      </div>
    </motion.main>
  );
}
