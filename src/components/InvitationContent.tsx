import { motion } from 'motion/react';
import { Music, VolumeX, Heart, Download } from 'lucide-react';
import { Hero } from './Hero';
import { InviteeBanner } from './InviteeBanner';
import { CountdownAndVenue } from './CountdownAndVenue';
import { RSVPForm } from './RSVPForm';
import { BestWishes } from './BestWishes';
import { CornerGarland, GoldDivider, Petals } from './Florals';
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
      className="relative font-serif text-maroon-dark selection:bg-rose/50 overflow-x-hidden"
    >
      <Petals />

      <button
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
        className="fixed top-5 right-5 z-50 w-12 h-12 rounded-full bg-white/85 backdrop-blur border border-gold/60 shadow-lg flex items-center justify-center text-maroon hover:scale-105 transition-transform"
      >
        {isMusicPlaying ? <Music className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
      </button>

      <div className="relative z-[2]">
        <Hero />

        {guestName && <InviteeBanner inviteeName={guestName} />}

        <CountdownAndVenue />

        {/* Printed invitation card */}
        <section className="px-5 py-14 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-md mx-auto text-center"
          >
            <h2 className="font-display text-5xl sm:text-6xl text-maroon">Our Invitation</h2>
            <GoldDivider className="mx-auto my-4" />
            <img
              src={WEDDING.invitationCardUrl}
              alt={`${WEDDING.groomName} & ${WEDDING.brideName} ${WEDDING.eventName} invitation card`}
              loading="lazy"
              className="w-full rounded-2xl border border-gold/60 shadow-[0_20px_50px_-20px_rgba(110,10,38,0.45)]"
            />
            <a
              href={WEDDING.invitationCardUrl}
              download={`${WEDDING.groomName}-${WEDDING.brideName}-Invitation.jpg`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-maroon px-8 py-3 text-maroon font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase hover:bg-maroon hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Card
            </a>
          </motion.div>
        </section>

        <RSVPForm inviteeName={guestName} />
        <BestWishes inviteeName={guestName} />

        <footer className="relative text-center px-6 pt-16 pb-40 sm:pb-52 overflow-hidden">
          <p className="font-serif italic text-xl sm:text-2xl text-maroon max-w-sm mx-auto">
            {WEDDING.closingLine}
          </p>
          <Heart className="w-6 h-6 mx-auto my-6 text-maroon fill-maroon" />
          <p className="font-display text-5xl sm:text-6xl text-maroon">
            {WEDDING.groomName} &amp; {WEDDING.brideName}
          </p>
          <span className="block mt-3 font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-gold-dark">
            {WEDDING.dateLabel}
          </span>

          <p className="mt-10 font-sans text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-maroon/50">
            Want a wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074"
              className="font-bold text-gold-dark underline underline-offset-4">
              Invitemint
            </a>
          </p>

          <CornerGarland vflip className="absolute bottom-0 left-0 w-36 sm:w-60" />
          <CornerGarland flip vflip className="absolute bottom-0 right-0 w-36 sm:w-60" />
        </footer>
      </div>
    </motion.main>
  );
}
