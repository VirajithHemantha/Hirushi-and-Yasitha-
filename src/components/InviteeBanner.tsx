import React from 'react';
import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { GoldDivider } from './Florals';

interface InviteeBannerProps {
  inviteeName: string;
}

/** "We cordially invite Mr. Sanjaya to celebrate our special day with us." */
export const InviteeBanner: React.FC<InviteeBannerProps> = ({ inviteeName }) => (
  <section className="px-5 py-14 sm:py-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="invite-card max-w-xl mx-auto rounded-3xl px-6 py-10 text-center"
    >
      <span className="font-sans text-[10px] sm:text-xs tracking-[0.4em] uppercase text-gold-dark">
        Specially Invited
      </span>
      <p className="font-serif text-lg sm:text-xl text-maroon mt-5 leading-relaxed">We cordially invite</p>
      <h2 className="font-display text-5xl sm:text-6xl text-maroon leading-tight my-2 break-words">
        {inviteeName}
      </h2>
      <p className="font-serif text-lg sm:text-xl text-maroon leading-relaxed">
        to celebrate our special day with us.
      </p>
      <GoldDivider className="mx-auto mt-6" />
      <Heart className="w-5 h-5 mx-auto mt-4 text-maroon fill-maroon/20" />
    </motion.div>
  </section>
);
