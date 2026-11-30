import React from 'react';
import { motion } from 'motion/react';

/* Real artwork cut from the printed invitation card (public/decor) */
const DECOR = {
  side: '/decor/floral-side.png',
  top: '/decor/floral-top.png',
  cluster: '/decor/floral-cluster.png',
  bouquet: '/decor/floral-bouquet.png',
  lanterns: '/decor/lanterns.png',
  moon: '/decor/moon.png',
  couple: '/decor/couple.jpg',
};
export { DECOR };

type ImgProps = { className?: string; flip?: boolean; vflip?: boolean; style?: React.CSSProperties };

const decoImg = (src: string) =>
  function Deco({ className = '', flip, vflip, style }: ImgProps) {
    return (
      <img
        src={src}
        alt=""
        aria-hidden="true"
        draggable={false}
        className={`pointer-events-none select-none ${className}`}
        style={{ ...style, transform: `scale(${flip ? -1 : 1}, ${vflip ? -1 : 1})` }}
      />
    );
  };

/** Hanging rose garland for a top corner (left by default, `flip` for right). */
export const FloralTop = decoImg(DECOR.top);
/** Rose bouquet for a bottom corner. */
export const Bouquet = decoImg(DECOR.bouquet);
/** Tall rose border (left edge). */
export const FloralSide = decoImg(DECOR.side);
export const Moon = decoImg(DECOR.moon);
/** Rose cluster with soft edges, for card corners. */
export const FloralCluster = decoImg(DECOR.cluster);

/** Pair of gold lanterns that gently sway. */
export const Lanterns: React.FC<{ className?: string; delay?: number }> = ({ className = '', delay = 0 }) => (
  <img
    src={DECOR.lanterns}
    alt=""
    aria-hidden="true"
    className={`pointer-events-none select-none origin-top animate-sway ${className}`}
    style={{ animationDelay: `${delay}s` }}
  />
);

/** Gold filigree corner ornament (top-left; rotate for other corners). */
export const GoldCorner: React.FC<{ className?: string; rotate?: 0 | 90 | 180 | 270 }> = ({
  className = '',
  rotate = 0,
}) => (
  <svg
    viewBox="0 0 80 80"
    aria-hidden="true"
    className={`pointer-events-none absolute w-12 h-12 sm:w-16 sm:h-16 ${className}`}
    style={{ transform: `rotate(${rotate}deg)` }}
  >
    <g fill="none" stroke="#C9A04E" strokeWidth="1.4" strokeLinecap="round">
      <path d="M4 60 V14 Q4 4 14 4 H60" />
      <path d="M10 48 V20 Q10 10 20 10 H48" strokeOpacity="0.6" />
      <path d="M14 4 Q24 20 4 24" />
      <path d="M22 10 C30 14 30 22 22 24 C16 25 15 19 20 18" />
      <path d="M10 22 C14 30 22 30 24 22 C25 16 19 15 18 20" />
    </g>
    <circle cx="4" cy="64" r="2" fill="#C9A04E" />
    <circle cx="64" cy="4" r="2" fill="#C9A04E" />
    <path d="M24 24 l4 -6 l4 6 l-4 6z" fill="#C9A04E" />
  </svg>
);

/** Small horizontal flourish with a heart. */
export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 24" aria-hidden="true" className={`w-52 sm:w-64 h-6 ${className}`}>
    <defs>
      <linearGradient id="gd" x1="0" x2="1">
        <stop offset="0" stopColor="#C9A04E" stopOpacity="0" />
        <stop offset="0.5" stopColor="#C9A04E" />
        <stop offset="1" stopColor="#C9A04E" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="0" y1="12" x2="100" y2="12" stroke="url(#gd)" strokeWidth="1.2" />
    <line x1="140" y1="12" x2="240" y2="12" stroke="url(#gd)" strokeWidth="1.2" />
    <path d="M88 12 Q96 3 104 12 Q96 21 88 12Z M152 12 Q144 3 136 12 Q144 21 152 12Z" fill="#C9A04E" opacity="0.8" />
    <path d="M120 19 C108 11 110 4 115.5 4 C118 4 120 6.5 120 8 C120 6.5 122 4 124.5 4 C130 4 132 11 120 19Z" fill="#9B1C47" />
    <circle cx="80" cy="12" r="1.8" fill="#C9A04E" />
    <circle cx="160" cy="12" r="1.8" fill="#C9A04E" />
  </svg>
);

/** Ornament for the apex of an arch. */
export const ArchFinial: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 60 40" aria-hidden="true" className={`pointer-events-none ${className}`}>
    <g fill="#C9A04E">
      <path d="M30 2 L35 14 L30 26 L25 14Z" />
      <circle cx="30" cy="32" r="3" />
      <path d="M2 30 Q16 30 22 18 Q20 28 26 32 Q14 36 2 30Z" opacity="0.75" />
      <path d="M58 30 Q44 30 38 18 Q40 28 34 32 Q46 36 58 30Z" opacity="0.75" />
    </g>
  </svg>
);

/** "S | I" monogram in a gold ring. */
export const Monogram: React.FC<{ a: string; b: string; className?: string }> = ({ a, b, className = '' }) => (
  <div className={`relative w-24 h-24 sm:w-28 sm:h-28 ${className}`}>
    <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_40s_linear_infinite]" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="none" stroke="#C9A04E" strokeWidth="1" strokeDasharray="2 4" />
      <circle cx="50" cy="50" r="41" fill="none" stroke="#C9A04E" strokeWidth="1.4" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={i} cx={50 + 46 * Math.cos((i * Math.PI) / 4)} cy={50 + 46 * Math.sin((i * Math.PI) / 4)} r="2" fill="#C9A04E" />
      ))}
    </svg>
    <div className="absolute inset-3 rounded-full bg-white/70 flex items-center justify-center font-display text-maroon text-3xl sm:text-4xl">
      {a[0]}
      <span className="text-gold-dark text-xl mx-0.5">&amp;</span>
      {b[0]}
    </div>
  </div>
);

/** Twinkling gold stars. */
export const Sparkles: React.FC<{ count?: number; className?: string }> = ({ count = 18, className = '' }) => (
  <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
    {Array.from({ length: count }).map((_, i) => {
      const size = 6 + ((i * 7) % 10);
      return (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="absolute animate-twinkle"
          style={{
            left: `${(i * 53) % 100}%`,
            top: `${(i * 31 + 7) % 100}%`,
            width: size,
            height: size,
            animationDelay: `${(i % 6) * 0.6}s`,
            animationDuration: `${2.5 + (i % 4)}s`,
          }}
        >
          <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8Z" fill="#D9B565" />
        </svg>
      );
    })}
  </div>
);

/** Falling rose petals. */
export const Petals: React.FC = () => (
  <div className="petals pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
    {Array.from({ length: 14 }).map((_, i) => (
      <span
        key={i}
        style={{
          left: `${(i * 37) % 100}%`,
          animationDelay: `${i * 1.3}s`,
          animationDuration: `${11 + (i % 5) * 3}s`,
          background: i % 3 === 0 ? '#C7385E' : i % 3 === 1 ? '#F3B3C1' : '#E57C97',
        }}
      />
    ))}
  </div>
);

/** Section card with gold corners and rose garlands peeking from the top corners. */
export const OrnateCard: React.FC<{ children: React.ReactNode; className?: string; florals?: boolean }> = ({
  children,
  className = '',
  florals = true,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.9 }}
    className={`relative max-w-xl mx-auto ${className}`}
  >
    {florals && (
      <>
        <FloralCluster className="absolute -top-12 -left-10 w-28 sm:w-40 z-20" />
        <FloralCluster flip className="absolute -top-12 -right-10 w-28 sm:w-40 z-20" />
      </>
    )}
    <div className="invite-card relative rounded-[2rem] px-6 sm:px-10 pt-16 pb-12 overflow-hidden">
      <div className="absolute inset-2.5 rounded-[1.6rem] border border-gold/40 pointer-events-none" />
      <GoldCorner className="top-3 left-3" />
      <GoldCorner className="top-3 right-3" rotate={90} />
      <GoldCorner className="bottom-3 right-3" rotate={180} />
      <GoldCorner className="bottom-3 left-3" rotate={270} />
      <div className="relative">{children}</div>
    </div>
  </motion.div>
);

/** Script title + small caps subtitle + divider. */
export const SectionTitle: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="text-center">
    <h2 className="font-display text-5xl sm:text-6xl text-maroon leading-tight">{title}</h2>
    <GoldDivider className="mx-auto my-3" />
    {subtitle && (
      <p className="font-sans text-[10px] sm:text-xs tracking-[0.3em] uppercase text-gold-dark">{subtitle}</p>
    )}
  </div>
);
