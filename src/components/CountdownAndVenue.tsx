import React, { useEffect, useState } from 'react';
import { CalendarDays, Clock, MapPin, CalendarPlus } from 'lucide-react';
import { GoldDivider, OrnateCard, SectionTitle } from './Florals';
import { WEDDING, CALENDAR_URL } from '../config';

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
  <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center text-rosewood bg-white/70">
    {children}
  </div>
);

const btnCls =
  'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase';

export const CountdownAndVenue: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="px-5 py-14 sm:py-20">
      <OrnateCard className="text-center">
        <SectionTitle title="Save the Date" subtitle={WEDDING.eventName} />
        <div className="h-6" />

        {/* Date & time */}
        <div className="grid grid-cols-2 divide-x divide-gold/50">
          <div className="flex flex-col items-center gap-3 px-2">
            <IconCircle><CalendarDays className="w-6 h-6" /></IconCircle>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark">Date</span>
            <span className="font-serif font-semibold text-lg sm:text-xl text-rosewood-dark leading-tight">
              {WEDDING.dateLabel}
              <span className="block text-sm font-normal italic text-rosewood">{WEDDING.dayLabel}</span>
            </span>
          </div>
          <div className="flex flex-col items-center gap-3 px-2">
            <IconCircle><Clock className="w-6 h-6" /></IconCircle>
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark">Poruwa</span>
            <span className="font-serif font-semibold text-lg sm:text-xl text-rosewood-dark leading-tight first-letter:uppercase">
              {WEDDING.eventTime}
            </span>
          </div>
        </div>

        {/* Countdown */}
        <div className="mt-10 flex justify-center gap-2 sm:gap-4">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div
              key={label}
              className="w-16 sm:w-20 rounded-2xl py-3 border border-gold/50 bg-gradient-to-b from-white to-petal shadow-[0_10px_24px_-14px_rgba(138,61,86,0.6)]"
            >
              <div className="font-serif text-2xl sm:text-3xl font-semibold tabular-nums text-rosewood">
                {String(value).padStart(2, '0')}
              </div>
              <div className="font-sans text-[8px] sm:text-[9px] tracking-[0.2em] uppercase text-gold-dark">{label}</div>
            </div>
          ))}
        </div>

        <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer"
          className={`${btnCls} mt-8 border border-rosewood/60 text-rosewood hover:bg-rosewood hover:text-white transition-colors`}>
          <CalendarPlus className="w-4 h-4" />
          Add to Calendar
        </a>

        <GoldDivider className="mx-auto my-10" />

        {/* Venue */}
        <div className="flex flex-col items-center">
          <IconCircle><MapPin className="w-6 h-6" /></IconCircle>
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-gold-dark mt-3">Venue</span>
          <h3 className="font-serif font-bold text-2xl sm:text-3xl text-rosewood-dark mt-2 leading-tight">
            {WEDDING.venueName}
          </h3>
          <p className="font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase text-ink/70 mt-1">{WEDDING.venueCity}</p>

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

          <a href={WEDDING.mapLinkUrl} target="_blank" rel="noopener noreferrer" className={`${btnCls} btn-rose mt-6`}>
            <MapPin className="w-4 h-4" />
            Get Directions
          </a>
        </div>
      </OrnateCard>
    </section>
  );
};
