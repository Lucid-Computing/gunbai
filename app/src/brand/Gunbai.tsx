import { type CSSProperties, useId } from 'react';

export type FanPose = 'rest' | 'east' | 'west' | 'refused' | 'level';

const OUTLINE =
  'M100 14C152 8 188 38 186 80C185 104 174 120 158 130C180 140 195 162 192 192C188 232 148 252 100 252C52 252 12 232 8 192C5 162 20 140 42 130C26 120 15 104 14 80C12 38 48 8 100 14Z';

/** The east half of the face, top to bottom. The west half is its mirror. */
const PANELS = [
  'M100 130Q66 84 -10 58V-10H100Z',
  'M100 130Q66 84 -10 58V206Q62 182 100 130Z',
  'M100 130Q62 182 -10 206V270H100Z',
];
const SWIRLS = [
  'M88 40C62 30 38 46 42 66C45 82 66 82 67 68C68 58 56 57 55 65',
  'M26 122C44 108 66 116 64 134C62 148 44 147 45 135M22 150C34 156 44 158 56 156',
  'M88 232C58 238 30 222 36 200C41 184 64 187 62 203C61 213 49 212 50 204',
];
/** Panels light from the bottom up, east then west, one for each check. */
const LIGHT_ORDER = [5, 6, 3, 4, 1, 2];

const ANGLE: Record<Exclude<FanPose, 'rest'>, number> = { east: -76, west: 76, refused: 0, level: 0 };

interface Props {
  /** How many of the six checks have passed. */
  lit?: number;
  pose?: FanPose;
  /** Degrees, used at rest. Negative leans east (left). */
  lean?: number;
  className?: string;
}

/** The gunbai. It leans with the odds, lights with the checks and points only for a proof. */
export function Gunbai({ lit = 0, pose = 'rest', lean = 0, className = '' }: Props) {
  const id = useId();
  const angle = pose === 'rest' ? lean : ANGLE[pose];
  return (
    <svg
      className={`gunbai ${className}`}
      data-pose={pose}
      data-lit={lit}
      viewBox="0 0 200 360"
      style={{ '--angle': `${angle}deg` } as CSSProperties}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={`${id}c`}>
          <path d={OUTLINE} />
        </clipPath>
        <radialGradient id={`${id}l`} gradientUnits="userSpaceOnUse" cx="100" cy="130" r="135">
          <stop offset="0" stopColor="#fff6c9" />
          <stop offset="0.5" stopColor="#ffd23f" />
          <stop offset="1" stopColor="#ff9d0a" />
        </radialGradient>
      </defs>
      <g className="gunbai-tassel">
        <path d="M100 326C90 342 108 350 100 366" fill="none" stroke="var(--sumi)" strokeWidth="15" strokeLinecap="round" />
        <path d="M100 326C90 342 108 350 100 366" fill="none" stroke="var(--momo)" strokeWidth="6" strokeLinecap="round" />
        <path d="M89 364H111L120 420Q100 430 80 420Z" fill="var(--momo)" stroke="var(--sumi)" strokeWidth="6" strokeLinejoin="round" />
        <path d="M95 376L92 416M106 376L109 416" stroke="var(--sumi)" strokeWidth="4" strokeLinecap="round" />
      </g>
      <path d="M89 236H111V332Q100 346 89 332Z" fill="var(--momo)" stroke="var(--sumi)" strokeWidth="7" strokeLinejoin="round" />
      <path d="M89 268L111 280M89 288L111 300M89 308L111 320" stroke="var(--sumi)" strokeWidth="6" />
      <g clipPath={`url(#${id}c)`}>
        <rect width="200" height="270" fill="var(--paper)" />
        {[0, 1].map((west) => (
          <g key={west} transform={west ? 'translate(200 0) scale(-1 1)' : undefined}>
            {PANELS.map((d, row) => {
              const order = LIGHT_ORDER.indexOf(row * 2 + west + 1);
              return (
                <g key={d}>
                  <path d={d} className="gunbai-light" fill={`url(#${id}l)`} opacity={order < lit ? 1 : 0} />
                  <path d={SWIRLS[row]} fill="none" stroke="var(--sumi)" strokeWidth="6" strokeLinecap="round" />
                </g>
              );
            })}
            <path d="M100 130Q66 84 -10 58M100 130Q62 182 -10 206" fill="none" stroke="var(--sumi)" strokeWidth="6" />
          </g>
        ))}
      </g>
      <path d={OUTLINE} fill="none" stroke="var(--sumi)" strokeWidth="13" strokeLinejoin="round" />
      <path d={OUTLINE} fill="none" stroke="var(--momo)" strokeWidth="4" strokeLinejoin="round" />
      <path d="M93 6H107V256H93Z" fill="var(--momo)" stroke="var(--sumi)" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}

/** The mark: the same fan, reduced until it holds at 16 px. */
export function FanMark({ lit = false, angle = 0, className = '' }: { lit?: boolean; angle?: number; className?: string }) {
  return (
    <svg
      className={`fan-mark ${className}`}
      data-lit={lit}
      viewBox="0 0 200 360"
      style={{ '--angle': `${angle}deg` } as CSSProperties}
      aria-hidden="true"
    >
      <path d="M88 230H112V340Q100 356 88 340Z" fill="var(--fan-spine, currentColor)" />
      <path
        d="M92 14C44 8 12 38 14 80C15 104 26 120 42 130C20 140 5 162 8 192C12 230 48 250 92 252Z"
        fill="var(--fan-east, currentColor)"
      />
      <path
        d="M108 14C156 8 188 38 186 80C185 104 174 120 158 130C180 140 195 162 192 192C188 230 152 250 108 252Z"
        fill="var(--fan-west, currentColor)"
      />
    </svg>
  );
}
