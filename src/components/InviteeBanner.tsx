import React from 'react';
import { OrnateCard, GoldDivider, Sparkles } from './Florals';

interface InviteeBannerProps {
  inviteeName: string;
}

/** "We cordially invite Mr. Sanjaya to celebrate our special day with us." */
export const InviteeBanner: React.FC<InviteeBannerProps> = ({ inviteeName }) => (
  <section className="px-5 py-16 sm:py-20">
    <OrnateCard className="text-center">
      <Sparkles count={8} />
      <span className="font-sans text-[10px] sm:text-xs tracking-[0.4em] uppercase gold-shimmer font-semibold">
        Specially Invited
      </span>
      <p className="font-serif italic text-lg sm:text-xl text-ink/80 mt-5">We cordially invite</p>
      <h2 className="font-display text-5xl sm:text-6xl text-rosewood leading-tight my-2 break-words drop-shadow-[0_3px_6px_rgba(182,90,117,0.15)]">
        {inviteeName}
      </h2>
      <p className="font-serif italic text-lg sm:text-xl text-ink/80">to celebrate our special day with us.</p>
      <GoldDivider className="mx-auto mt-6" />
    </OrnateCard>
  </section>
);
