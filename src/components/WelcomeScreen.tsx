import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { Logo, Sparkles } from './Florals';
import { WEDDING } from '../config';

interface WelcomeScreenProps {
  guestName?: string;
  onOpen: () => void;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/**
 * Full-screen intro: the wedding video plays (muted, so it can autoplay on phones)
 * with a "You are invited" overlay and the Open Invitation button.
 */
export function WelcomeScreen({ guestName, onOpen }: WelcomeScreenProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    // Some mobile browsers ignore the autoplay attribute until play() is called.
    videoRef.current?.play().catch(() => {
      /* poster/gradient stays visible */
    });
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] overflow-hidden bg-[#3a1a26]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 1.1, ease: 'easeInOut' }}
    >
      {/* Background video (or soft rose gradient if it can't play) */}
      {!videoFailed ? (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src={WEDDING.introVideoUrl}
          autoPlay
          muted
          playsInline
          preload="auto"
          onError={() => setVideoFailed(true)}
        />
      ) : (
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, #F8DCE3 0%, #D98A9F 70%, #8A3D56 100%)' }} />
      )}

      {/* Rose-tinted overlay so the text always reads well */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(58,26,38,0.3) 0%, rgba(58,26,38,0) 28%, rgba(80,32,50,0.35) 50%, rgba(58,20,34,0.78) 72%, rgba(48,16,28,0.92) 100%)',
        }}
      />
      <Sparkles count={20} />

      {/* Thin gold frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-5 rounded-[1.75rem] border border-gold-light/50" />
      <div className="pointer-events-none absolute inset-[18px] sm:inset-[26px] rounded-[1.5rem] border border-gold-light/20" />

      <div className="relative z-10 h-full flex flex-col items-center justify-end text-center px-6 pb-14 sm:pb-20">
        <motion.div {...rise(0.4)}>
          <Logo className="w-20 sm:w-24 mx-auto drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" />
        </motion.div>

        <motion.span
          {...rise(0.8)}
          className="mt-4 font-sans text-[10px] sm:text-xs tracking-[0.45em] uppercase text-gold-light"
        >
          Together with their families
        </motion.span>

        <motion.h1
          {...rise(1.2)}
          className="mt-2 whitespace-nowrap font-display text-[clamp(2.6rem,13vw,6rem)] leading-[1.1] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.5)]"
        >
          You are Invited
        </motion.h1>

        <motion.p {...rise(1.7)} className="mt-3 font-serif italic text-lg sm:text-2xl text-white/90">
          to the wedding of
        </motion.p>
        <motion.p
          {...rise(2)}
          className="font-script text-4xl sm:text-6xl text-rose-light drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)] leading-tight"
        >
          {WEDDING.brideName} <span className="text-gold-light text-3xl sm:text-5xl">&amp;</span> {WEDDING.groomName}
        </motion.p>

        <motion.div {...rise(2.3)} className="mt-2 flex items-center gap-3 font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase text-white/80">
          <span className="h-px w-8 bg-gold-light/70" />
          {WEDDING.dateLabel}
          <span className="h-px w-8 bg-gold-light/70" />
        </motion.div>

        {guestName && (
          <motion.p {...rise(2.6)} className="mt-5 font-serif text-lg sm:text-xl text-white/95">
            Dear <span className="font-semibold">{guestName}</span>
          </motion.p>
        )}

        <motion.button
          {...rise(guestName ? 2.9 : 2.6)}
          onClick={onOpen}
          whileTap={{ scale: 0.96 }}
          className="btn-rose mt-6 inline-flex items-center gap-3 rounded-full px-9 py-4 font-sans text-xs tracking-[0.3em] uppercase"
        >
          <Heart className="w-4 h-4 fill-white" />
          Open Invitation
        </motion.button>
      </div>
    </motion.div>
  );
}
