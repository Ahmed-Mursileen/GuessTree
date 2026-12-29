// parts.tsx - small pieces used by more than one view.

import type { ReactNode } from 'react';
import type { PathStep, TreeNode } from '../core/tree.ts';
import { labelOf } from '../core/tree.ts';
import { SPEEDS } from './usePlayer.ts';
import type { Player, Speed } from './usePlayer.ts';

// Every big button looks like a real key: it has a darker lower edge and goes down when it is pressed.
const KEY = 'rounded-2xl border-b-[6px] font-fun font-semibold transition-transform active:translate-y-1 active:border-b-2 disabled:opacity-40';

const LOOKS = {
  yes: 'border-[#0d4a28] bg-good text-white hover:brightness-110',
  no: 'border-[#7a1711] bg-bad text-white hover:brightness-110',
  unknown: 'border-[#d79a00] bg-sun text-ink hover:brightness-105',
  solid: 'border-[#3a2590] bg-path text-white hover:brightness-110',
  outline: 'border-line bg-white text-ink ring-2 ring-line hover:ring-ink',
};

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  look?: keyof typeof LOOKS;
  size?: 'normal' | 'big';
  type?: 'button' | 'submit';
  disabled?: boolean;
};

export function Button({ children, onClick, look = 'outline', size = 'normal', type = 'button', disabled }: ButtonProps) {
  const sizes = { normal: 'px-5 py-2 text-lg', big: 'px-8 py-3.5 text-2xl' };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${KEY} ${sizes[size]} ${LOOKS[look]}`}>
      {children}
    </button>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className="font-fun text-xl font-semibold text-ink">{children}</h2>;
}

/** The side panel next to the tree. */
export function SidePanel({ children }: { children: ReactNode }) {
  return <section className="flex min-h-0 w-[420px] shrink-0 flex-col gap-3.5 overflow-y-auto rounded-3xl bg-white p-5">{children}</section>;
}

/** Full text of the node under the pointer or with the keyboard focus. */
export function NodeDetails({ node }: { node: TreeNode | null }) {
  return (
    <div className="mt-auto min-h-24 border-t-2 border-line pt-3">
      {node === null ? (
        <p className="text-base text-muted">Point at a box, or move to it with Tab, to read its full text. Click a question to open or close it.</p>
      ) : (
        <>
          <Heading>{node.kind === 'question' ? 'Question' : 'Item'}</Heading>
          <p className="text-lg leading-snug">{labelOf(node)}</p>
          {node.kind === 'item' && node.note && <Note text={node.note} />}
        </>
      )}
    </div>
  );
}

export function Note({ text }: { text: string }) {
  return <p className="mt-1 text-base leading-snug whitespace-pre-line text-muted">{text}</p>;
}

/** The questions and answers that lead to an item. */
export function PathList({ path, highlightId }: { path: PathStep[]; highlightId?: string }) {
  return (
    <ol className="flex list-decimal flex-col gap-1 pl-7 text-base leading-snug">
      {path.map(({ question, branch }) => (
        <li key={question.id} className={question.id === highlightId ? 'rounded bg-bad-soft px-1 font-semibold' : ''}>
          {question.text} <strong>{branch === 'yes' ? 'Yes' : 'No'}</strong>
        </li>
      ))}
    </ol>
  );
}

/** Play, pause, single step and speed. */
export function PlayerControls({ player }: { player: Player }) {
  const { index, last, playing, speed, setSpeed, goTo, toggle } = player;
  const small = 'rounded-xl border-2 border-line bg-white px-3 py-1.5 text-base font-semibold hover:border-ink disabled:opacity-40';
  return (
    <div className="flex flex-col gap-2" role="group" aria-label="Replay">
      <div className="flex gap-2">
        <button type="button" className={`${small} w-20 border-path bg-path-soft`} onClick={toggle}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button type="button" className={small} onClick={() => goTo(index - 1)} disabled={index === 0}>
          Back
        </button>
        <button type="button" className={small} onClick={() => goTo(index + 1)} disabled={index === last}>
          Step
        </button>
        <button type="button" className={small} onClick={() => goTo(last)} disabled={index === last}>
          End
        </button>
        <select
          aria-label="Speed"
          value={speed}
          onChange={(event) => setSpeed(event.target.value as Speed)}
          className="min-w-0 flex-1 rounded-xl border-2 border-line bg-white px-2 text-base"
        >
          {Object.keys(SPEEDS).map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <div className="flex items-center gap-3 text-base">
        <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-ground">
          <div className="h-full rounded-full bg-path" style={{ width: `${(100 * (index + 1)) / (last + 1)}%` }} />
        </div>
        <span data-testid="step-count">
          Step {index + 1} of {last + 1}
        </span>
      </div>
    </div>
  );
}

const LEGENDS = {
  play: [
    ['bg-ink border-ink', 'Now'],
    ['bg-path-soft border-path border-[3px]', 'Path taken'],
    ['bg-wait-soft border-wait border-dashed', 'On the stack'],
    ['bg-white border-muted opacity-50', 'Ruled out'],
  ],
  search: [
    ['bg-ink border-ink', 'Now'],
    ['bg-path-soft border-path border-[3px]', 'On the stack'],
    ['bg-white border-muted opacity-50', 'Searched, not here'],
  ],
  traversal: [
    ['bg-ink border-ink', 'Now'],
    ['bg-wait-soft border-wait border-dashed', 'Waiting'],
    ['bg-path-soft border-path', 'Output, with its place'],
  ],
};

export function Legend({ kind }: { kind: keyof typeof LEGENDS }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-base" aria-label="Key to the drawing">
      {LEGENDS[kind].map(([look, name]) => (
        <li key={name} className="flex items-center gap-1.5">
          <span className={`inline-block h-4 w-6 rounded-sm border-2 ${look}`} />
          {name}
        </li>
      ))}
    </ul>
  );
}
