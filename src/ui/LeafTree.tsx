// LeafTree.tsx - the friendly tree. Every item is one leaf.
// The leaves stand in the same order as the items in the drawing, from left to right.
// So when an answer rules out a branch, one whole side of the tree loses its leaves.

import { memo, useMemo, useState } from 'react';

export type LeafState = 'left' | 'waiting' | 'out' | 'guess';
export type Leaf = { id: string; name: string; state: LeafState };
export type Mood = 'asking' | 'unsure' | 'guessing' | 'happy' | 'sad';

type Props = { leaves: Leaf[]; mood: Mood; hasGlasses: boolean };

const WIDTH = 560;
const HEIGHT = 420;
const CENTRE = { x: 280, y: 158 };
const RADIUS = { x: 262, y: 142 };
const GROUND = 392;

/** The same number between 0 and 1 for the same leaf every time, so nothing jumps when the page is drawn again. */
function steady(index: number, salt: number): number {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
}

/** Spreads the places evenly, like the seeds of a sunflower, then sorts them from left to right around the trunk. */
function leafPlaces(count: number): { x: number; y: number }[] {
  const places = [];
  for (let index = 0; index < count; index++) {
    const distance = Math.sqrt((index + 0.5) / count);
    const turn = index * 2.39996; // the golden angle
    places.push({ x: CENTRE.x + RADIUS.x * distance * Math.cos(turn), y: CENTRE.y + RADIUS.y * distance * Math.sin(turn) });
  }
  const angle = (place: { x: number; y: number }) => Math.atan2(place.x - CENTRE.x, 340 - place.y);
  return places.sort((a, b) => angle(a) - angle(b));
}

const FEW = 6; // with this many leaves or fewer, each one is large and shows its name

/** Places for the last few leaves: from left to right on an arc, every second one lower, so the names do not touch. */
function fewPlaces(count: number): { x: number; y: number }[] {
  return Array.from({ length: count }, (_, index) => {
    const side = count === 1 ? 0 : (2 * index) / (count - 1) - 1; // from -1 to 1
    return { x: CENTRE.x + side * 195, y: 66 + side * side * 74 + (index % 2) * 62 };
  });
}

const FILLS: Record<LeafState, string[]> = {
  left: ['fill-leaf-1', 'fill-leaf-2', 'fill-leaf-3'],
  waiting: ['fill-sun'],
  out: ['fill-leaf-out'],
  guess: ['fill-path'],
};

type OneLeafProps = { name: string; shape: string; x: number; y: number; turn: number; delay: number; look: string; onHover: (name: string | null) => void };

/** One leaf. `memo` means: draw it again only when one of its own values has changed. */
const OneLeaf = memo(function OneLeaf({ name, shape, x, y, turn, delay, look, onHover }: OneLeafProps) {
  return (
    <path
      d={shape}
      className={`transition-transform ease-in ${look}`}
      style={{ transform: `translate(${x}px, ${y}px) rotate(${turn}deg)`, transitionDuration: '900ms', transitionDelay: `${delay}ms` }}
      onMouseEnter={() => onHover(name)}
      onMouseLeave={() => onHover(null)}
    />
  );
});

export const LeafTree = memo(function LeafTree({ leaves, mood, hasGlasses }: Props) {
  const [hovered, setHovered] = useState<string | null>(null);
  const places = useMemo(() => leafPlaces(leaves.length), [leaves.length]);
  const size = Math.min(24, Math.max(7.5, 0.62 * Math.sqrt((Math.PI * RADIUS.x * RADIUS.y) / leaves.length)));
  const count = (state: LeafState) => leaves.filter((leaf) => leaf.state === state).length;
  const onTree = count('left') + count('guess');

  const lastFew = leaves.filter((leaf) => leaf.state === 'left' || leaf.state === 'waiting');
  const isFew = lastFew.length <= FEW && count('guess') === 0;
  const fewPlace = new Map(isFew ? fewPlaces(lastFew.length).map((place, index) => [lastFew[index].id, place]) : []);

  return (
    <div className="relative h-full">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="h-full w-full"
        role="img"
        aria-label={`A tree with ${onTree} leaves left, ${count('waiting')} waiting and ${count('out')} fallen`}
        data-testid="leaf-tree"
      >
        <ellipse cx={CENTRE.x} cy={GROUND + 10} rx={270} ry={18} className="fill-soil opacity-50" />
        <Trunk mood={mood} hasGlasses={hasGlasses} />
        {leaves.map((leaf, index) => {
          const isOut = leaf.state === 'out';
          const isGuess = leaf.state === 'guess';
          const large = fewPlace.get(leaf.id);
          const place = large ?? places[index];
          const x = isOut ? 24 + steady(index, 1) * (WIDTH - 48) : isGuess ? CENTRE.x : place.x;
          const y = isOut ? GROUND + steady(index, 2) * 20 : isGuess ? CENTRE.y : place.y;
          const turn = isOut ? 200 + steady(index, 3) * 300 : isGuess || large ? 0 : steady(index, 3) * 360;
          const fills = FILLS[leaf.state];
          return (
            <OneLeaf
              key={leaf.id}
              name={leaf.name}
              shape={leafShape(isGuess ? 62 : large ? 27 : isOut ? size * 0.8 : size)}
              look={fills[index % fills.length]}
              x={x}
              y={y}
              turn={turn}
              delay={isOut ? steady(index, 4) * 380 : 0}
              onHover={setHovered}
            />
          );
        })}
        {lastFew.map((leaf) => {
          const place = fewPlace.get(leaf.id);
          if (place === undefined) return null;
          return (
            <text
              key={leaf.id}
              x={place.x}
              y={place.y + 45}
              textAnchor="middle"
              className="animate-pop fill-ink stroke-sky stroke-[6] font-fun text-[19px] font-semibold [paint-order:stroke]"
            >
              {shortName(leaf.name)}
            </text>
          );
        })}
      </svg>
      {hovered !== null && (
        <p className="pointer-events-none absolute top-1 left-1/2 -translate-x-1/2 rounded-full bg-ink px-4 py-1 text-lg whitespace-nowrap text-white">
          {hovered}
        </p>
      )}
    </div>
  );
});

/** "Ms. Marvel (Kamala Khan)" becomes "Ms. Marvel", so that it fits below a leaf. */
function shortName(name: string): string {
  const short = name.replace(/ \(.*\)$/, '');
  return short.length > 20 ? `${short.slice(0, 19)}…` : short;
}

function leafShape(size: number): string {
  return `M 0 ${-size} Q ${size * 0.85} 0 0 ${size} Q ${-size * 0.85} 0 0 ${-size} Z`;
}

/** The trunk with a face. The mood changes the eyes and the mouth. */
function Trunk({ mood, hasGlasses }: { mood: Mood; hasGlasses: boolean }) {
  const mouths: Record<Mood, string> = {
    asking: 'M 262 353 Q 280 366 298 353',
    unsure: 'M 264 358 Q 272 350 280 358 T 296 358',
    guessing: 'M 268 352 Q 280 374 292 352 Z',
    happy: 'M 258 348 Q 280 384 302 348 Z',
    sad: 'M 264 364 Q 280 350 296 364',
  };
  const look = { asking: 4, unsure: -4, guessing: 0, happy: 0, sad: 0 }[mood];
  return (
    <g>
      <g className="fill-none stroke-[#8a5a33] [stroke-linecap:round]">
        <path d="M 272 300 Q 262 235 186 196" strokeWidth={17} />
        <path d="M 288 300 Q 300 232 376 188" strokeWidth={17} />
        <path d="M 280 300 Q 284 220 278 128" strokeWidth={19} />
        <path d="M 228 222 Q 214 190 218 160" strokeWidth={9} />
        <path d="M 334 214 Q 346 178 338 148" strokeWidth={9} />
        <path d="M 281 200 Q 296 168 312 154" strokeWidth={8} />
      </g>
      <path d="M 226 404 Q 250 372 248 322 Q 247 292 268 268 Q 280 258 292 268 Q 313 292 312 322 Q 310 372 334 404 Q 280 414 226 404 Z" className="fill-[#8a5a33]" />
      <circle cx={251} cy={346} r={6} className="fill-[#e58a6b] opacity-70" />
      <circle cx={309} cy={346} r={6} className="fill-[#e58a6b] opacity-70" />
      <g className="motion-safe:animate-blink" style={{ transformOrigin: '280px 322px' }}>
        {[264, 296].map((x) =>
          mood === 'happy' ? (
            <path key={x} d={`M ${x - 9} 325 Q ${x} 312 ${x + 9} 325`} className="fill-none stroke-white stroke-[4] [stroke-linecap:round]" />
          ) : (
            <g key={x}>
              <circle cx={x} cy={322} r={mood === 'guessing' ? 12 : 10.5} className="fill-white" />
              <circle cx={x + look} cy={322} r={5} className="fill-ink" />
            </g>
          ),
        )}
      </g>
      {mood === 'sad' && <path d="M 253 308 L 270 303 M 307 308 L 290 303" className="stroke-white stroke-[3]" transform="rotate(0)" />}
      {hasGlasses && (
        <path
          d="M 249 322 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0 M 281 322 a 15 15 0 1 0 30 0 a 15 15 0 1 0 -30 0"
          className="fill-none stroke-ink stroke-[4]"
        />
      )}
      <path d={mouths[mood]} className={`stroke-white stroke-[4] [stroke-linecap:round] ${mouths[mood].endsWith('Z') ? 'fill-white' : 'fill-none'}`} />
    </g>
  );
}

/** Leaves that rain over the screen after a win. Not shown to people who ask for less motion. */
export function Confetti() {
  const fills = ['fill-leaf-1', 'fill-leaf-2', 'fill-sun', 'fill-path', 'fill-bad'];
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden motion-reduce:hidden" aria-hidden="true">
      {Array.from({ length: 70 }, (_, index) => (
        <svg
          key={index}
          viewBox="-12 -12 24 24"
          className="absolute top-0 size-7 animate-burst opacity-0"
          style={{ left: `${steady(index, 5) * 100}%`, animationDelay: `${steady(index, 6) * 900}ms` }}
        >
          <path d={leafShape(11)} className={fills[index % fills.length]} />
        </svg>
      ))}
    </div>
  );
}
