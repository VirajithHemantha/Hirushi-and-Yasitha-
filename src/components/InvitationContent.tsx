import { motion } from 'motion/react';
import { Music, VolumeX, Download } from 'lucide-react';
import { Hero } from './Hero';
import { InviteeBanner } from './InviteeBanner';
import { CoupleSection } from './CoupleSection';
import { CountdownAndVenue } from './CountdownAndVenue';
import { RSVPForm } from './RSVPForm';
import { BestWishes } from './BestWishes';
import { Bouquet, FloralSide, GoldDivider, Lanterns, Monogram, Moon, Petals, SectionTitle, Sparkles } from './Florals';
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

      {/* Rose borders down both sides on large screens (like the printed card) */}
      <FloralSide className="side-floral left-0 hidden xl:block" />
      <FloralSide flip className="side-floral right-0 hidden xl:block" />

      <button
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'Pause music' : 'Play music'}
        className="fixed bottom-5 right-5 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur border border-gold shadow-lg flex items-center justify-center text-maroon hover:scale-105 transition-transform"
      >
        {isMusicPlaying ? <Music className="w-5 h-5 animate-pulse" /> : <VolumeX className="w-5 h-5" />}
      </button>

      <div className="relative z-[2]">
        <Hero />

        {guestName && <InviteeBanner inviteeName={guestName} />}

        <CoupleSection />

        <CountdownAndVenue />

        {/* Printed invitation card */}
        <section className="relative px-5 py-16 sm:py-24">
          <SectionTitle title="Our Invitation" subtitle="Save or share the card" />
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 1 }}
            className="relative max-w-sm mx-auto mt-10"
          >
            <div className="rounded-2xl p-2 bg-gradient-to-br from-[#E9CB7C] via-gold to-gold-dark shadow-[0_30px_60px_-25px_rgba(110,10,38,0.55)]">
              <img
                src={WEDDING.invitationCardUrl}
                alt={`${WEDDING.groomName} & ${WEDDING.brideName} ${WEDDING.eventName} invitation card`}
                loading="lazy"
                className="w-full rounded-xl"
              />
            </div>
            <Bouquet className="absolute -bottom-10 -left-14 w-28 sm:w-36" />
            <Bouquet flip className="absolute -bottom-10 -right-14 w-28 sm:w-36" />
          </motion.div>
          <div className="text-center mt-14">
            <a
              href={WEDDING.invitationCardUrl}
              download={`${WEDDING.groomName}-${WEDDING.brideName}-Invitation.jpg`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-maroon-dark via-maroon to-maroon-dark border border-gold/60 px-8 py-3.5 text-white font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase shadow-md hover:brightness-110 transition"
            >
              <Download className="w-4 h-4" />
              Download Card
            </a>
          </div>
        </section>

        <RSVPForm inviteeName={guestName} />
        <BestWishes inviteeName={guestName} />

        <footer className="relative text-center px-6 pt-20 pb-56 sm:pb-72 overflow-hidden">
          <Sparkles count={14} />
          <Lanterns className="absolute top-0 left-[12%] w-8 sm:w-12" />
          <Lanterns className="absolute top-0 right-[12%] w-8 sm:w-12" delay={1.4} />
          <Moon className="absolute top-24 right-[24%] w-10 sm:w-12" />

          <Monogram a={WEDDING.groomName} b={WEDDING.brideName} className="mx-auto" />
          <p className="font-serif italic text-xl sm:text-2xl text-maroon max-w-sm mx-auto mt-8">
            {WEDDING.closingLine}
          </p>
          <GoldDivider className="mx-auto my-6" />
          <p className="font-display text-5xl sm:text-6xl text-maroon">
            {WEDDING.groomName} &amp; {WEDDING.brideName}
          </p>
          <span className="block mt-3 font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase gold-shimmer font-semibold">
            {WEDDING.dateLabel} · {WEDDING.venueCity}
          </span>

          <p className="relative z-30 mt-10 font-sans text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-maroon/50">
            Want a wedding website like this? Create yours with{' '}
            <a target="_blank" rel="noreferrer" href="https://wa.me/94707819074"
              className="font-bold text-gold-dark underline underline-offset-4">
              Invitemint
            </a>
          </p>

          <Bouquet className="absolute bottom-0 left-0 w-36 sm:w-64" />
          <Bouquet flip className="absolute bottom-0 right-0 w-36 sm:w-64" />
        </footer>
      </div>
    </motion.main>
  );
}
