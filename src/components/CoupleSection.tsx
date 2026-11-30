import React from 'react';
import { motion } from 'motion/react';
import { Bouquet, GoldDivider, ArchFinial, Sparkles, DECOR } from './Florals';
import { WEDDING } from '../config';

export const CoupleSection: React.FC = () => (
  <section className="relative px-5 py-16 sm:py-24 overflow-hidden">
    <Sparkles count={12} />
    <div className="relative max-w-4xl mx-auto grid md:grid-cols-2 gap-12 md:gap-10 items-center">
      {/* Arch framed artwork */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1 }}
        className="relative mx-auto w-64 sm:w-72"
      >
        <ArchFinial className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 z-10" />
        <div className="rounded-t-[999px] rounded-b-2xl p-2 bg-gradient-to-b from-[#E9CB7C] via-gold to-gold-dark shadow-[0_30px_60px_-25px_rgba(110,10,38,0.55)]">
          <div className="rounded-t-[999px] rounded-b-xl p-1.5 bg-cream">
            <img
              src={DECOR.couple}
              alt={`${WEDDING.groomName} and ${WEDDING.brideName}`}
              loading="lazy"
              className="w-full aspect-[420/760] object-cover object-[50%_75%] rounded-t-[999px] rounded-b-lg"
            />
          </div>
        </div>
        <Bouquet className="absolute -bottom-6 -left-12 w-28 sm:w-32" />
        <Bouquet flip className="absolute -bottom-6 -right-12 w-28 sm:w-32" />
      </motion.div>

      {/* Verse & dua */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1, delay: 0.2 }}
        className="text-center md:text-left"
      >
        <span className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase gold-shimmer font-semibold">
          Two hearts, one path
        </span>
        <h2 className="font-display text-5xl sm:text-6xl text-maroon leading-tight mt-2">Together in Love</h2>
        <GoldDivider className="mx-auto md:mx-0 my-4" />

        <blockquote className="font-serif italic text-lg sm:text-xl text-maroon-dark leading-relaxed">
          “And among His signs is that He created for you spouses from among yourselves so that you may find
          tranquillity in them, and He placed between you affection and mercy.”
        </blockquote>
        <p className="mt-2 font-sans text-[10px] sm:text-xs tracking-[0.25em] uppercase text-gold-dark">
          Surah Ar-Rum · 30:21
        </p>

        <div className="mt-8 rounded-2xl border border-gold/50 bg-white/60 px-5 py-5">
          <p className="font-arabic text-xl sm:text-2xl text-maroon leading-loose" dir="rtl" lang="ar">
            بَارَكَ اللّٰهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ
          </p>
          <p className="font-serif italic text-base text-maroon-dark mt-2">
            May Allah bless you both, shower His blessings upon you, and unite you in goodness.
          </p>
        </div>
      </motion.div>
    </div>
  </section>
);
