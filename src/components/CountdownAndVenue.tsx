import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CalendarDays, Clock, MapPin } from 'lucide-react';
import { GoldDivider } from './Florals';
import { WEDDING } from '../config';

const target = new Date(WEDDING.dateISO).getTime();

function getTimeLeft() {
  const diff = Math.max(0, target - Date.now());
  return {
    Days: Math.floor(diff / 86_400_000),
    Hours: Math.floor((diff / 3_600_000) % 24),
    Minutes: Math.floor((diff / 60_000) % 60),
    Seconds: Math.floor((diff / 1000) % 60),
  };
}

const IconCircle = ({ children }: { children: React.ReactNode }) => (
  <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center text-maroon bg-white/60">
    {children}
  </div>
);

export const CountdownAndVenue: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="px-5 py-14 sm:py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="invite-card max-w-xl mx-auto rounded-3xl px-6 py-12 text-center"
      >
        <h2 className="font-display text-5xl sm:text-6xl text-maroon">Save the Date</h2>
        <GoldDivider className="mx-auto my-5" />

        {/* Date & time */}
        <div className="grid grid-cols-2 divide-x divide-gold/50">
          <div className="flex flex-col items-center gap-3 px-2">
            <IconCircle><CalendarDays className="w-6 h-6" /></IconCircle>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark">Date</span>
            <span className="font-serif font-semibold text-lg sm:text-xl text-maroon-dark leading-tight">
              {WEDDING.dateLabel}
              <span className="block text-sm font-normal italic text-maroon">{WEDDING.dayLabel}</span>
            </span>
          </div>
          <div className="flex flex-col items-center gap-3 px-2">
            <IconCircle><Clock className="w-6 h-6" /></IconCircle>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark">Time</span>
            <span className="font-serif font-semibold text-lg sm:text-xl text-maroon-dark">{WEDDING.timeLabel}</span>
          </div>
        </div>

        {/* Countdown */}
        <div className="mt-10 flex justify-center gap-2 sm:gap-4">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div key={label} className="w-16 sm:w-20 rounded-2xl bg-maroon text-white py-3 shadow-md">
              <div className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums">
                {String(value).padStart(2, '0')}
              </div>
              <div className="font-sans text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-rose-light">
                {label}
              </div>
            </div>
          ))}
        </div>

        <GoldDivider className="mx-auto my-10" />

        {/* Venue */}
        <div className="flex flex-col items-center">
          <IconCircle><MapPin className="w-6 h-6" /></IconCircle>
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark mt-3">Venue</span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-maroon-dark mt-2 leading-tight">
            {WEDDING.venueName},
            <br />
            {WEDDING.venueCity}.
          </h3>

          <div className="w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-gold/50 mt-6">
            <iframe
              src={WEDDING.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Venue location"
            />
          </div>

          <a
            href={WEDDING.mapLinkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-white font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase hover:bg-maroon-dark transition-colors"
          >
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </motion.div>
    </section>
  );
};
