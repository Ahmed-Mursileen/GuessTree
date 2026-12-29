// parts.tsx - small pieces used by more than one view.

import type { ReactNode } from 'react';
import type { PathStep, TreeNode } from '../core/tree.ts';
import { labelOf } from '../core/tree.ts';
import { SPEEDS } from './usePlayer.ts';
import type { Player, Speed } from './usePlayer.ts';

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  look?: 'solid' | 'outline';
  type?: 'button' | 'submit';
  disabled?: boolean;
};

export function Button({ children, onClick, look = 'outline', type = 'button', disabled }: ButtonProps) {
  const looks = {
    solid: 'border-ink bg-ink text-white hover:bg-path hover:border-path',
    outline: 'border-muted bg-white text-ink hover:border-ink hover:bg-ground',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`rounded-md border-2 px-4 py-2 text-lg font-semibold disabled:opacity-40 ${looks[look]}`}
    >
      {children}
    </button>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  return <h2 className="text-lg font-bold text-ink">{children}</h2>;
}

/** The side panel next to the tree. */
export function SidePanel({ children }: { children: ReactNode }) {
  return <section className="flex min-h-0 w-[410px] shrink-0 flex-col gap-4 overflow-y-auto bg-white p-5">{children}</section>;
}

/** Full text of the node under the pointer or with the keyboard focus. */
export function NodeDetails({ node }: { node: TreeNode | null }) {
  return (
    <div className="mt-auto min-h-28 border-t border-line pt-3">
      <Heading>{node === null ? 'Node details' : node.kind === 'question' ? 'Question' : 'Item'}</Heading>
      {node === null ? (
        <p className="text-base text-muted">Point at a node, or move to it with Tab, to read its full text.</p>
      ) : (
        <>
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
    <ol className="flex list-decimal flex-col gap-1 pl-6 text-base leading-snug">
      {path.map(({ question, branch }) => (
        <li key={question.id} className={question.id === highlightId ? 'bg-bad-soft font-semibold' : ''}>
          {question.text} <strong>{branch === 'yes' ? 'Yes' : 'No'}</strong>
        </li>
      ))}
    </ol>
  );
}

/** Play, pause, single step and speed. */
export function PlayerControls({ player }: { player: Player }) {
  const { index, last, playing, speed, setSpeed, goTo, toggle } = player;
  const small = 'rounded-md border-2 border-muted bg-white px-3 py-1.5 text-base font-semibold hover:border-ink disabled:opacity-40';
  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2">
        <button type="button" className={`${small} w-20`} onClick={toggle}>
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
      </div>
      <div className="flex items-center justify-between text-base">
        <label className="flex items-center gap-2">
          Speed
          <select
            value={speed}
            onChange={(event) => setSpeed(event.target.value as Speed)}
            className="rounded-md border-2 border-muted bg-white px-2 py-1"
          >
            {Object.keys(SPEEDS).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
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
    ['bg-white border-muted opacity-45', 'Ruled out'],
  ],
  search: [
    ['bg-ink border-ink', 'Now'],
    ['bg-path-soft border-path border-[3px]', 'On the stack'],
    ['bg-white border-muted opacity-45', 'Searched, not here'],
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
