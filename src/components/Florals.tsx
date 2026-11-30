import React from 'react';

/* Palette taken from the printed invitation card */
const CRIMSON = { base: '#A3173F', dark: '#6E0A26', light: '#C7385E' };
const PINK = { base: '#F3B3C1', dark: '#D97A92', light: '#FCD9E1' };
type Palette = typeof CRIMSON;

const Rose = ({ x, y, r, p }: { x: number; y: number; r: number; p: Palette }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 50})`}>
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={`o${i}`} cx={0} cy={-24} rx={22} ry={26} transform={`rotate(${i * 72})`}
        fill={p.base} stroke={p.dark} strokeWidth={1.4} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => (
      <ellipse key={`m${i}`} cx={0} cy={-13} rx={15} ry={17} transform={`rotate(${i * 72 + 36})`}
        fill={p.light} stroke={p.dark} strokeWidth={1.2} />
    ))}
    <circle r={13} fill={p.base} stroke={p.dark} strokeWidth={1} />
    <path d="M0,-2 C6,-4 7,6 0,7 C-8,8 -10,-4 -3,-9 C6,-14 14,-4 11,6"
      fill="none" stroke={p.dark} strokeWidth={2.2} strokeLinecap="round" />
  </g>
);

const Daisy = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <ellipse key={i} cx={0} cy={-4.2} rx={2.4} ry={4} transform={`rotate(${i * 60})`}
        fill="#FFFDF8" stroke="#E8D9C4" strokeWidth={0.5} />
    ))}
    <circle r={2} fill="#D9A441" />
  </g>
);

const Leaf = ({ x, y, a, l = 34 }: { x: number; y: number; a: number; l?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M0,0 Q${l / 2},${-l / 3.6} ${l},0 Q${l / 2},${l / 3.6} 0,0Z`} fill="#B5975A" opacity={0.9} />
    <path d={`M2,0 L${l - 4},0`} stroke="#8A6E37" strokeWidth={0.8} />
  </g>
);

const Bud = ({ x, y, a }: { x: number; y: number; a: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d="M0,0 L0,-14" stroke="#8A6E37" strokeWidth={1.2} />
    <ellipse cx={0} cy={-18} rx={4} ry={6} fill="#D6456E" />
  </g>
);

/** Rose garland that sits in the top-left corner. Mirror with `flip`. */
export const CornerGarland: React.FC<{ className?: string; flip?: boolean; vflip?: boolean }> = ({
  className = '',
  flip,
  vflip,
}) => (
  <svg
    viewBox="0 0 300 300"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
    style={{ transform: `scale(${flip ? -1 : 1}, ${vflip ? -1 : 1})` }}
  >
    {/* leaves first so flowers overlap them */}
    {[
      [60, 20, -10], [140, 14, 10], [200, 18, -5], [235, 10, 15], [18, 70, 95], [12, 150, 80],
      [20, 220, 100], [90, 60, 40], [150, 50, 25], [55, 140, 70], [250, 30, 30], [10, 260, 85],
    ].map(([x, y, a], i) => <Leaf key={`l${i}`} x={x} y={y} a={a} l={30 + (i % 3) * 6} />)}

    {[[255, 22, 40], [215, 40, 80], [30, 265, -20], [62, 210, 20], [180, 60, 120]].map(([x, y, a], i) => (
      <Bud key={`b${i}`} x={x} y={y} a={a} />
    ))}

    <Rose x={175} y={26} r={22} p={CRIMSON} />
    <Rose x={28} y={190} r={24} p={CRIMSON} />
    <Rose x={110} y={32} r={30} p={PINK} />
    <Rose x={34} y={112} r={30} p={PINK} />
    <Rose x={42} y={42} r={40} p={CRIMSON} />
    <Rose x={92} y={92} r={20} p={PINK} />

    {[
      [140, 58], [150, 30], [205, 30], [226, 48], [72, 72], [64, 150], [18, 150], [50, 230],
      [14, 238], [120, 70], [190, 52], [80, 120], [240, 20], [20, 75], [45, 175], [100, 8],
    ].map(([x, y], i) => <Daisy key={`d${i}`} x={x} y={y} s={0.9 + (i % 3) * 0.2} />)}
  </svg>
);

/** Small horizontal flourish used between sections. */
export const GoldDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 24" aria-hidden="true" className={`w-48 sm:w-60 h-6 ${className}`}>
    <defs>
      <linearGradient id="gd" x1="0" x2="1">
        <stop offset="0" stopColor="#C9A04E" stopOpacity="0" />
        <stop offset="0.5" stopColor="#C9A04E" />
        <stop offset="1" stopColor="#C9A04E" stopOpacity="0" />
      </linearGradient>
    </defs>
    <line x1="0" y1="12" x2="240" y2="12" stroke="url(#gd)" strokeWidth="1.2" />
    <path d="M120 4 L127 12 L120 20 L113 12Z" fill="#C9A04E" />
    <path d="M100 12 Q107 4 113 12 Q107 20 100 12Z M140 12 Q133 4 127 12 Q133 20 140 12Z" fill="#C9A04E" opacity="0.75" />
    <circle cx="92" cy="12" r="2" fill="#C9A04E" />
    <circle cx="148" cy="12" r="2" fill="#C9A04E" />
  </svg>
);

export const Lantern: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 40 110" aria-hidden="true" className={`pointer-events-none ${className}`}>
    <line x1="20" y1="0" x2="20" y2="30" stroke="#C9A04E" strokeWidth="1.2" />
    <path d="M12 30 L28 30 L24 36 L16 36Z" fill="#B8893A" />
    <path d="M14 36 L26 36 L31 52 L31 74 L26 86 L14 86 L9 74 L9 52Z" fill="#FCE7B2" stroke="#B8893A" strokeWidth="1.6" />
    <ellipse cx="20" cy="62" rx="7" ry="13" fill="#FFF6D8" opacity="0.95" />
    <path d="M20 36 L20 86 M9 52 L31 52 M9 74 L31 74" stroke="#B8893A" strokeWidth="1" />
    <path d="M14 86 L26 86 L22 94 L18 94Z" fill="#B8893A" />
    <line x1="20" y1="94" x2="20" y2="104" stroke="#C9A04E" strokeWidth="1.2" />
    <circle cx="20" cy="106" r="2.4" fill="#C9A04E" />
  </svg>
);

export const Crescent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 60 60" aria-hidden="true" className={`pointer-events-none ${className}`}>
    <defs>
      <linearGradient id="cg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#E9C97A" />
        <stop offset="1" stopColor="#B8893A" />
      </linearGradient>
      <mask id="cm">
        <rect width="60" height="60" fill="white" />
        <circle cx="38" cy="24" r="22" fill="black" />
      </mask>
    </defs>
    <circle cx="28" cy="30" r="24" fill="url(#cg)" mask="url(#cm)" />
  </svg>
);

/** Falling rose petals (very light, CSS only). */
export const Petals: React.FC = () => (
  <div className="petals pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
    {Array.from({ length: 10 }).map((_, i) => (
      <span
        key={i}
        style={{
          left: `${(i * 37) % 100}%`,
          animationDelay: `${i * 1.7}s`,
          animationDuration: `${12 + (i % 4) * 3}s`,
          background: i % 2 ? '#F3B3C1' : '#C7385E',
        }}
      />
    ))}
  </div>
);
