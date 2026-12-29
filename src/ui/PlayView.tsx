// PlayView.tsx - the guessing game: the friendly tree and the question on top, the decision tree below.

import { useEffect, useMemo, useState } from 'react';
import { answerGuess, answerQuestion, learn, startGame } from '../core/game.ts';
import type { Answer, Game, LearnResult, Lesson } from '../core/game.ts';
import { copyTree, findItem, inorder, labelOf, measure } from '../core/tree.ts';
import type { ItemNode, Tree, TreeNode } from '../core/tree.ts';
import { openAround } from './focus.ts';
import { LeafTree, Confetti } from './LeafTree.tsx';
import type { Leaf, LeafState, Mood } from './LeafTree.tsx';
import { LearnForm } from './LearnForm.tsx';
import { marksForGame, marksForLearning, marksForPath } from './marks.ts';
import { Button, Heading, Legend, Note, PathList, PlayerControls } from './parts.tsx';
import { playSound } from './sound.ts';
import type { Mode } from './storage.ts';
import { TreeView } from './TreeView.tsx';
import { usePlayer } from './usePlayer.ts';

type Props = {
  mode: Mode;
  tree: Tree;
  game: Game;
  setGame: (game: Game) => void;
  found: string[]; // the items that were guessed since the page was opened, newest first
  onFound: (name: string) => void;
  onTreeChange: () => void; // saves the tree and starts a new game
};

type Change = { lost: number; wasRejected: boolean }; // how many leaves fell, and whether it was a wrong guess
type Added = Extract<LearnResult, { kind: 'added' }>;
type Duplicate = Extract<LearnResult, { kind: 'duplicate' }>;

function itemsOf(node: TreeNode): ItemNode[] {
  return inorder({ root: node }).order.filter((item) => item.kind === 'item');
}

/** How many items can still be the answer: below the current node and on the stack. */
function stillPossible(game: Game): number {
  if (game.phase === 'learning') return 0;
  const waiting = game.pending.reduce((sum, branch) => sum + measure(branch.question.no).items, 0);
  return measure(game.current).items + waiting;
}

export function PlayView({ mode, tree, game, setGame, found, onFound, onTreeChange }: Props) {
  const [inspected, setInspected] = useState<TreeNode | null>(null);
  const [toggled, setToggled] = useState<Set<string>>(new Set()); // questions that the player opened or closed by hand
  const [change, setChange] = useState<Change>({ lost: 0, wasRejected: false }); // what the last answer did
  const [watching, setWatching] = useState<string | null>(null); // the item of a round that plays by itself
  const [added, setAdded] = useState<{ result: Added; before: Tree } | null>(null);
  const [duplicate, setDuplicate] = useState<Duplicate | null>(null);
  const [message, setMessage] = useState('');
  const player = usePlayer(added === null ? 0 : added.result.steps.length);

  function restart() {
    setAdded(null);
    setDuplicate(null);
    setMessage('');
    setChange({ lost: 0, wasRejected: false });
    setWatching(null);
    setToggled(new Set());
    setGame(startGame(tree));
  }

  function give(answer: Answer) {
    let next = game;
    if (game.phase === 'asking') next = answerQuestion(game, answer);
    else if (game.phase === 'guessing' && answer !== 'unknown') next = answerGuess(game, answer === 'yes');
    if (next === game) return;

    if (next.phase === 'won') {
      playSound('win');
      onFound(labelOf(next.current));
    } else if (game.phase === 'guessing') playSound('wrong');
    else if (next.phase === 'guessing') playSound('guess');
    else playSound(answer === 'unknown' ? 'unknown' : 'answer');

    setChange({ lost: stillPossible(game) - stillPossible(next), wasRejected: game.phase === 'guessing' });
    setToggled(new Set());
    setGame(next);
  }

  // Keys: Y, N and D answer. They are ignored while typing in a field.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const typing = event.target instanceof Element && event.target.closest('input, select, textarea') !== null;
      if (typing || event.ctrlKey || event.metaKey || event.altKey || event.repeat || added !== null || watching !== null) return;
      const key = event.key.toLowerCase();
      if (key === 'y') give('yes');
      if (key === 'n') give('no');
      if (key === 'd') give('unknown');
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  // "Watch a round": the app thinks of an item and gives its true answers by itself.
  useEffect(() => {
    if (watching === null || game.phase === 'won') return;
    const step = findItem(tree, watching).path.find((entry) => entry.question.id === game.current.id);
    const timer = setTimeout(() => give(step?.branch ?? 'yes'), 1300);
    return () => clearTimeout(timer);
  });

  function watch() {
    const items = itemsOf(tree.root);
    restart();
    setWatching(items[Math.floor(Math.random() * items.length)].name);
  }

  function teach(lesson: Lesson) {
    const before = copyTree(tree); // only for the replay
    const result = learn(tree, game, lesson);
    setDuplicate(result.kind === 'duplicate' ? result : null);
    setMessage(result.kind === 'invalid' ? result.message : '');
    if (result.kind === 'added') {
      playSound('win');
      setAdded({ result, before });
      player.start();
      onTreeChange();
    }
  }

  // Which tree to draw, how to mark it, and which part of it to open.
  let shownTree = tree;
  let marks = marksForGame(tree, game);
  let currentId = game.current.id;
  if (added !== null) {
    const step = added.result.steps[player.index];
    shownTree = step.action === 'link' ? tree : added.before;
    marks = marksForLearning(step, added.result.item);
    currentId = step.nodeId;
  } else if (duplicate !== null) {
    marks = marksForPath(tree, duplicate.path, duplicate.item);
    currentId = duplicate.item.id;
  }
  const open = openAround(shownTree, currentId, 3);
  for (const id of toggled) open.has(id) ? open.delete(id) : open.add(id);

  function toggle(node: TreeNode) {
    const next = new Set(toggled);
    next.has(node.id) ? next.delete(node.id) : next.add(node.id);
    setToggled(next);
  }

  // A new game object is made after every answer and every change of the tree, so `game` is enough to watch.
  const leaves = useMemo(() => leavesFor(tree, game), [tree, game]);
  const isFresh = game.answers.length === 0 && game.phase !== 'won' && added === null;

  return (
    <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
      {game.phase === 'won' && <Confetti />}

      <div className="grid h-[43%] min-h-[400px] shrink-0 grid-cols-[minmax(360px,30%)_1fr_minmax(300px,24%)] gap-3">
        <div className="min-h-0 overflow-hidden rounded-3xl bg-sky">
          <LeafTree leaves={leaves} mood={moodOf(game, added !== null)} hasGlasses={mode === 'attacks'} />
        </div>

        <section className="relative flex min-h-0 flex-col rounded-3xl border-4 border-ink bg-white px-7 py-5">
          {/* The tail of the speech bubble. It points at the tree. */}
          <span className="absolute bottom-20 -left-[15px] size-6 rotate-45 border-b-4 border-l-4 border-ink bg-white" aria-hidden="true" />
          {added !== null ? (
            <AddedPanel result={added.result} onRestart={restart} />
          ) : duplicate !== null ? (
            <DuplicatePanel duplicate={duplicate} onRetry={() => setDuplicate(null)} onRestart={restart} />
          ) : game.phase === 'learning' ? (
            <LearnForm mode={mode} tree={tree} game={game} message={message} onSubmit={teach} onCancel={restart} />
          ) : (
            <Prompt mode={mode} tree={tree} game={game} change={change} watching={watching} give={give} restart={restart} />
          )}
          {isFresh && watching === null && (
            <button type="button" onClick={watch} className="absolute top-4 right-5 rounded-full bg-ground px-4 py-1.5 text-base font-semibold hover:bg-line">
              Watch a round
            </button>
          )}
        </section>

        <section className="flex min-h-0 flex-col gap-3 overflow-y-auto rounded-3xl bg-white p-5">
          {added !== null ? (
            <>
              <Heading>What changed in the tree</Heading>
              <PlayerControls player={player} />
              <ol className="flex list-decimal flex-col gap-1 pl-6 text-base leading-snug">
                {added.result.steps.slice(0, player.index + 1).map((step, index) => (
                  <li key={index}>{step.text}</li>
                ))}
              </ol>
            </>
          ) : duplicate !== null ? (
            <>
              <Heading>Its stored path</Heading>
              <PathList path={duplicate.path} highlightId={duplicate.conflict?.question.id} />
            </>
          ) : (
            <>
              <Counts game={game} left={stillPossible(game)} />
              <PendingStack game={game} />
              <FoundShelf names={found} />
            </>
          )}
        </section>
      </div>

      <section className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-3xl bg-white">
        <header className="flex flex-wrap items-center gap-x-6 gap-y-1 border-b-2 border-ground px-5 py-2">
          <Heading>Inside the tree</Heading>
          <Legend kind="play" />
          <p className="ml-auto max-w-[46%] truncate text-base text-muted" data-testid="details">
            {inspected === null ? 'Point at a box to read it. Click a question to open or close it.' : inspected.kind === 'question' ? inspected.text : inspected.name}
          </p>
        </header>
        <div className="min-h-0 flex-1">
          <TreeView tree={shownTree} open={open} marks={marks} currentId={currentId} onInspect={setInspected} onToggle={toggle} />
        </div>
        <SearchStrip leaves={leaves} />
      </section>
    </div>
  );
}

/** The state of every item, in the order of the drawing. */
function leavesFor(tree: Tree, game: Game): Leaf[] {
  const states = new Map<string, LeafState>();
  if (game.phase !== 'learning') for (const item of itemsOf(game.current)) states.set(item.id, 'left');
  for (const branch of game.pending) for (const item of itemsOf(branch.question.no)) states.set(item.id, 'waiting');
  if (game.phase === 'guessing' || game.phase === 'won') states.set(game.current.id, 'guess');
  return itemsOf(tree.root).map((item) => ({ id: item.id, name: item.name, state: states.get(item.id) ?? 'out' }));
}

function moodOf(game: Game, hasLearned: boolean): Mood {
  if (hasLearned || game.phase === 'won') return 'happy';
  if (game.phase === 'learning') return 'sad';
  if (game.phase === 'guessing') return 'guessing';
  const last = game.answers[game.answers.length - 1]?.answer;
  return last === 'unknown' ? 'unsure' : 'asking';
}

/** What the tree says above the question. It is always about what really happened. */
function reactionTo(game: Game, change: Change, total: number, mode: Mode): string {
  const last = game.answers[game.answers.length - 1]?.answer;
  if (game.answers.length === 0 && game.rejected.length === 0) {
    return mode === 'characters' ? `Think of someone, real or fictional. I know ${total}.` : `Tell me what you noticed. I know ${total} attacks.`;
  }
  if (game.phase === 'guessing') return game.rejected.length > 0 ? 'Not that one? Then I think I have it now!' : 'I think I have it!';
  if (change.wasRejected) return 'Oh. Then I go back to the branch that I kept.';
  if (last === 'unknown') return 'No problem. I try Yes first and keep No on my stack.';
  return `That shook off ${change.lost} ${change.lost === 1 ? 'leaf' : 'leaves'}!`;
}

type PromptProps = {
  mode: Mode;
  tree: Tree;
  game: Game;
  change: Change;
  watching: string | null;
  give: (answer: Answer) => void;
  restart: () => void;
};

/** The question, the guess, or the result, with the answer buttons. */
function Prompt({ mode, tree, game, change, watching, give, restart }: PromptProps) {
  const node = game.current;
  const note = node.kind === 'item' ? node.note : undefined;

  if (game.phase === 'won' && node.kind === 'item') {
    const place = itemsOf(tree.root).findIndex((item) => item.id === node.id) + 1;
    const asked = game.answers.length + game.rejected.length + 1; // every "Is it X?" is a question too
    return (
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto" aria-live="polite">
        <p className="font-fun text-2xl font-semibold text-good">{mode === 'characters' ? 'Guessed it!' : 'Match found!'}</p>
        <p className="animate-pop font-fun text-5xl leading-tight font-semibold">{node.name}</p>
        <p className="text-xl" data-testid="score">
          I needed <strong>{asked}</strong> questions. Going down a list, I would have asked <strong>{place}</strong>.
        </p>
        {note && <Note text={note} />}
        {mode === 'attacks' && <p className="text-base text-muted">A study aid, not a real response plan.</p>}
        <div className="mt-auto pt-1">
          <Button look="solid" size="big" onClick={restart}>Play again</Button>
        </div>
      </div>
    );
  }

  const isGuess = node.kind === 'item';
  return (
    <>
      <div aria-live="polite" className="min-h-0 flex-1 overflow-y-auto">
        <p className="pr-40 text-2xl text-muted">{reactionTo(game, change, measure(tree.root).items, mode)}</p>
        {/* The key starts the small pop again for each new question. */}
        <p key={node.id} className="mt-2 animate-pop font-fun text-[42px] leading-[1.12] font-semibold" data-testid="prompt">
          {isGuess ? `Is it ${node.name}?` : node.text}
        </p>
        {note && <Note text={note.split('\n')[0]} />}
      </div>
      {watching !== null ? (
        <p className="flex items-center gap-4 pt-3 text-xl">
          I am thinking of <strong>{watching}</strong> and answering by myself.
          <Button onClick={restart}>Stop</Button>
        </p>
      ) : (
        <div className="flex flex-wrap gap-3 pt-3">
          <Button look="yes" size="big" onClick={() => give('yes')}>Yes <Key name="Y" /></Button>
          <Button look="no" size="big" onClick={() => give('no')}>No <Key name="N" /></Button>
          {!isGuess && <Button look="unknown" size="big" onClick={() => give('unknown')}>Don&rsquo;t know <Key name="D" /></Button>}
        </div>
      )}
    </>
  );
}

function Key({ name }: { name: string }) {
  return <kbd className="ml-2 rounded-lg border-2 border-current px-2 font-sans text-lg font-bold opacity-85">{name}</kbd>;
}

function Counts({ game, left }: { game: Game; left: number }) {
  const guesses = game.rejected.length + (game.phase === 'won' ? 1 : 0);
  const cell = 'flex flex-col rounded-2xl bg-ground px-4 py-2 text-base leading-tight';
  return (
    <div className="grid grid-cols-[1.4fr_1fr_1fr] gap-2" data-testid="counts">
      <p className={cell}><strong className="font-fun text-4xl">{left}</strong> still possible</p>
      <p className={cell}><strong className="font-fun text-4xl">{game.answers.length}</strong> questions</p>
      <p className={cell}><strong className="font-fun text-4xl">{guesses}</strong> guesses</p>
    </div>
  );
}

/** The pending branches, drawn as a stack: the newest is on top and is used first. */
function PendingStack({ game }: { game: Game }) {
  const fromTop = game.pending.map((branch, index) => ({ ...branch, place: index + 1 })).reverse();
  return (
    <div data-testid="pending" className="flex min-h-0 flex-1 flex-col">
      <Heading>Pending stack ({game.pending.length})</Heading>
      {fromTop.length === 0 ? (
        <p className="text-base leading-snug text-muted">Empty. When you don&rsquo;t know, the No branch waits here.</p>
      ) : (
        <ol className="mt-1 min-h-0 overflow-y-auto rounded-b-xl border-x-4 border-b-4 border-ink px-1 pb-1">
          {fromTop.map(({ question, place }, index) => (
            <li key={question.id} className="mt-1 animate-pop rounded-lg border-2 border-dashed border-wait bg-wait-soft px-2 py-1 text-base leading-snug">
              <strong>
                {place}
                {index === 0 ? ' (top)' : ''}
              </strong>{' '}
              No branch of: {question.text}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

/** The items that were guessed so far. */
function FoundShelf({ names }: { names: string[] }) {
  if (names.length === 0) return null;
  return (
    <div className="shrink-0" data-testid="found">
      <Heading>Guessed so far ({names.length})</Heading>
      <ul className="mt-1 flex max-h-20 flex-wrap gap-1.5 overflow-y-auto">
        {names.map((name, index) => (
          <li key={names.length - index} className="rounded-full bg-good-soft px-3 py-0.5 text-base font-semibold">{name}</li>
        ))}
      </ul>
    </div>
  );
}

/** All items on one line. After each answer, the green part gets shorter. */
function SearchStrip({ leaves }: { leaves: Leaf[] }) {
  const colours: Record<LeafState, string> = { left: 'var(--color-leaf-1)', waiting: 'var(--color-sun)', guess: 'var(--color-path)', out: 'var(--color-line)' };
  const total = leaves.length;

  // Neighbours with the same state become one part of the line.
  const parts: { state: LeafState; from: number; count: number }[] = [];
  leaves.forEach((leaf, index) => {
    const last = parts[parts.length - 1];
    if (last !== undefined && last.state === leaf.state) last.count += 1;
    else parts.push({ state: leaf.state, from: index, count: 1 });
  });

  return (
    <div className="flex items-center gap-3 border-t-2 border-ground px-5 py-2 text-base">
      <span className="shrink-0">All {total} in one line</span>
      <svg viewBox={`0 0 ${total} 10`} preserveAspectRatio="none" className="h-4 flex-1 rounded-full" aria-hidden="true">
        {parts.map((part) => (
          <rect key={part.from} x={part.from} y={part.state === 'out' ? 3 : 0} width={part.count} height={part.state === 'out' ? 4 : 10} fill={colours[part.state]} />
        ))}
      </svg>
    </div>
  );
}

function AddedPanel({ result, onRestart }: { result: Added; onRestart: () => void }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto" aria-live="polite">
      <p className="font-fun text-2xl font-semibold text-good">Thank you! I learned a new leaf.</p>
      <p className="animate-pop font-fun text-5xl leading-tight font-semibold">{result.item.name}</p>
      {result.unconfirmed.length > 0 && (
        <div className="rounded-2xl bg-wait-soft p-4 text-lg leading-snug" data-testid="unconfirmed">
          <p className="font-semibold">You said &ldquo;don&rsquo;t know&rdquo; here, so these answers are not confirmed for {result.item.name}:</p>
          <ul className="list-disc pl-6">
            {result.unconfirmed.map((question) => (
              <li key={question.id}>{question.text}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-auto">
        <Button look="solid" size="big" onClick={onRestart}>Play again</Button>
      </div>
    </div>
  );
}

type DuplicatePanelProps = { duplicate: Duplicate; onRetry: () => void; onRestart: () => void };

function DuplicatePanel({ duplicate, onRetry, onRestart }: DuplicatePanelProps) {
  const { item, conflict } = duplicate;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto" aria-live="polite" data-testid="duplicate">
      <p className="font-fun text-[34px] leading-tight font-semibold">{item.name} is already in the tree</p>
      <div className="rounded-2xl bg-bad-soft p-4 text-xl leading-snug">
        {conflict === null ? (
          <p>You rejected it when it was guessed.</p>
        ) : (
          <p>
            Your first different answer was at &ldquo;{conflict.question.text}&rdquo; The tree says{' '}
            <strong>{conflict.stored === 'yes' ? 'Yes' : 'No'}</strong>, you said{' '}
            <strong>{conflict.given === 'yes' ? 'Yes' : 'No'}</strong>.
          </p>
        )}
      </div>
      <div className="mt-auto flex gap-3">
        <Button look="solid" onClick={onRestart}>Play again</Button>
        <Button onClick={onRetry}>Type another name</Button>
      </div>
    </div>
  );
}
