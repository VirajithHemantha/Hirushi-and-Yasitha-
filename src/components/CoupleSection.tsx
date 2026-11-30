import React from 'react';
import { motion } from 'motion/react';
import { GoldDivider, ArchFinial, Sparkles, LogoSeal, FloralCluster } from './Florals';
import { WEDDING } from '../config';

const Person: React.FC<{ role: string; name: string; relation: string; parents: string; delay: number }> = ({
  role,
  name,
  relation,
  parents,
  delay,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 1, delay }}
    className="relative"
  >
    <ArchFinial className="absolute -top-5 left-1/2 -translate-x-1/2 w-12 z-10" />
    <div className="invite-card rounded-t-[999px] rounded-b-3xl px-6 pt-14 pb-9 text-center">
      <span className="font-sans text-[10px] tracking-[0.4em] uppercase gold-shimmer font-semibold">{role}</span>
      <h3 className="font-display text-5xl sm:text-6xl text-rosewood mt-2 leading-tight">{name}</h3>
      <GoldDivider className="mx-auto my-3 !w-40" />
      <p className="font-serif italic text-base text-ink/75">{relation}</p>
      <p className="font-serif font-semibold text-lg text-rosewood-dark mt-1">{parents}</p>
    </div>
  </motion.div>
);

export const CoupleSection: React.FC = () => (
  <section className="relative px-5 py-16 sm:py-24 overflow-hidden">
    <Sparkles count={12} />
    <div className="relative max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 1 }}
        className="text-center"
      >
        <span className="font-sans text-[10px] sm:text-xs tracking-[0.35em] uppercase gold-shimmer font-semibold">
          Two hearts · One journey
        </span>
        <h2 className="font-display text-5xl sm:text-6xl text-rosewood leading-tight mt-2">The Happy Couple</h2>
        <GoldDivider className="mx-auto mt-3" />
      </motion.div>

      <div className="relative mt-14 grid md:grid-cols-[1fr_auto_1fr] gap-10 md:gap-6 items-center">
        <Person
          role="The Bride"
          name={WEDDING.brideName}
          relation="beloved daughter of"
          parents={WEDDING.brideParents}
          delay={0.1}
        />

        <div className="relative flex justify-center">
          <FloralCluster className="absolute -top-10 w-44 opacity-90 hidden md:block" />
          <LogoSeal className="relative" />
        </div>

        <Person
          role="The Groom"
          name={WEDDING.groomName}
          relation="beloved son of"
          parents={WEDDING.groomParents}
          delay={0.3}
        />
      </div>

      <motion.blockquote
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.3 }}
        className="mt-16 max-w-xl mx-auto text-center font-serif italic text-xl sm:text-2xl text-rosewood-dark leading-relaxed"
      >
        “Whatever our souls are made of, his and mine are the same.”
        <footer className="mt-2 font-sans not-italic text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-dark">
          Emily Brontë
        </footer>
      </motion.blockquote>
    </div>
  </section>
);
