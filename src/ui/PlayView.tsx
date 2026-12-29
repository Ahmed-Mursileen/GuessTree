// PlayView.tsx - the guessing game beside the live tree.

import { useEffect, useState } from 'react';
import { answerGuess, answerQuestion, learn, startGame } from '../core/game.ts';
import type { Answer, Game, LearnResult, Lesson } from '../core/game.ts';
import { copyTree } from '../core/tree.ts';
import type { Tree, TreeNode } from '../core/tree.ts';
import { LearnForm } from './LearnForm.tsx';
import { marksForGame, marksForLearning, marksForPath } from './marks.ts';
import { Button, Heading, Legend, NodeDetails, Note, PathList, PlayerControls, SidePanel } from './parts.tsx';
import type { Mode } from './storage.ts';
import { TreeView } from './TreeView.tsx';
import { usePlayer } from './usePlayer.ts';

type Props = {
  mode: Mode;
  tree: Tree;
  game: Game;
  setGame: (game: Game) => void;
  onTreeChange: () => void; // saves the tree and starts a new game
};

type Added = Extract<LearnResult, { kind: 'added' }>;
type Duplicate = Extract<LearnResult, { kind: 'duplicate' }>;

export function PlayView({ mode, tree, game, setGame, onTreeChange }: Props) {
  const [inspected, setInspected] = useState<TreeNode | null>(null);
  const [added, setAdded] = useState<{ result: Added; before: Tree } | null>(null);
  const [duplicate, setDuplicate] = useState<Duplicate | null>(null);
  const [message, setMessage] = useState('');
  const player = usePlayer(added === null ? 0 : added.result.steps.length);

  function restart() {
    setAdded(null);
    setDuplicate(null);
    setMessage('');
    setGame(startGame(tree));
  }

  function give(answer: Answer) {
    if (game.phase === 'asking') setGame(answerQuestion(game, answer));
    else if (game.phase === 'guessing' && answer !== 'unknown') setGame(answerGuess(game, answer === 'yes'));
  }

  // Keys: Y, N and D answer. They are ignored while typing in a field.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const typing = event.target instanceof Element && event.target.closest('input, select, textarea') !== null;
      if (typing || event.ctrlKey || event.metaKey || event.altKey || event.repeat || added !== null) return;
      const key = event.key.toLowerCase();
      if (key === 'y') give('yes');
      if (key === 'n') give('no');
      if (key === 'd') give('unknown');
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  function teach(lesson: Lesson) {
    const before = copyTree(tree); // only for the replay
    const result = learn(tree, game, lesson);
    setDuplicate(result.kind === 'duplicate' ? result : null);
    setMessage(result.kind === 'invalid' ? result.message : '');
    if (result.kind === 'added') {
      setAdded({ result, before });
      player.start();
      onTreeChange();
    }
  }

  // Which tree to draw, and how to mark it.
  let shownTree = tree;
  let marks = marksForGame(tree, game);
  let currentId = game.current.id;
  if (added !== null) {
    const { steps } = added.result;
    shownTree = steps[player.index].action === 'link' ? tree : added.before;
    marks = marksForLearning(steps[player.index], added.result.item);
    currentId = steps[player.index].nodeId;
  } else if (duplicate !== null) {
    marks = marksForPath(tree, duplicate.path, duplicate.item);
    currentId = duplicate.item.id;
  }

  return (
    <>
      <SidePanel>
        {added !== null ? (
          <>
            <AddedPanel result={added.result} />
            <PlayerControls player={player} />
            <ol className="flex list-decimal flex-col gap-1 pl-6 text-base leading-snug">
              {added.result.steps.slice(0, player.index + 1).map((step, index) => (
                <li key={index}>{step.text}</li>
              ))}
            </ol>
            <Button look="solid" onClick={restart}>New game</Button>
          </>
        ) : (
          <>
            {game.phase !== 'learning' && <Prompt mode={mode} game={game} give={give} restart={restart} />}
            {game.phase === 'learning' && duplicate === null && (
              <LearnForm mode={mode} game={game} message={message} onSubmit={teach} onCancel={restart} />
            )}
            {duplicate !== null && (
              <DuplicatePanel duplicate={duplicate} onRetry={() => setDuplicate(null)} onRestart={restart} />
            )}
            <Counts game={game} />
            {game.phase !== 'learning' && <PendingStack game={game} />}
            <Legend kind="play" />
          </>
        )}
        <NodeDetails node={inspected} />
      </SidePanel>
      <div className="min-w-0 flex-1 bg-white">
        <TreeView tree={shownTree} marks={marks} currentId={currentId} onInspect={setInspected} />
      </div>
    </>
  );
}

type PromptProps = { mode: Mode; game: Game; give: (answer: Answer) => void; restart: () => void };

/** The question, the guess, or the result, with the answer buttons. */
function Prompt({ mode, game, give, restart }: PromptProps) {
  const node = game.current;
  const note = node.kind === 'item' ? node.note : undefined;

  if (game.phase === 'won' && node.kind === 'item') {
    return (
      <div className="flex flex-col gap-3" aria-live="polite">
        <p className="text-lg font-semibold text-good">{mode === 'characters' ? 'Guessed it' : 'Match found'}</p>
        <p className="text-3xl font-bold">{node.name}</p>
        {note && <Note text={note} />}
        {mode === 'attacks' && <p className="text-base text-muted">A study aid, not a real response plan.</p>}
        <Button look="solid" onClick={restart}>New game</Button>
      </div>
    );
  }

  const isGuess = node.kind === 'item';
  return (
    <div className="flex flex-col gap-4">
      <div aria-live="polite" className="flex min-h-40 flex-col gap-1">
        <p className="text-lg font-semibold text-path">{isGuess ? 'My guess' : `Question ${game.answers.length + 1}`}</p>
        <p className="text-[28px] leading-tight font-bold" data-testid="prompt">
          {isGuess ? `Is it ${node.name}?` : node.text}
        </p>
        {note && <Note text={note.split('\n')[0]} />}
      </div>
      <div className="flex flex-col gap-2">
        <div className="flex gap-2">
          <AnswerButton name="Yes" hotkey="Y" onClick={() => give('yes')} />
          <AnswerButton name="No" hotkey="N" onClick={() => give('no')} />
        </div>
        {!isGuess && <AnswerButton name="Don't know" hotkey="D" dashed onClick={() => give('unknown')} />}
      </div>
    </div>
  );
}

type AnswerButtonProps = { name: string; hotkey: string; dashed?: boolean; onClick: () => void };

function AnswerButton({ name, hotkey, dashed, onClick }: AnswerButtonProps) {
  const look = dashed
    ? 'border-dashed border-wait bg-wait-soft text-ink hover:border-solid'
    : 'border-ink bg-ink text-white hover:border-path hover:bg-path';
  return (
    <button type="button" onClick={onClick} className={`flex flex-1 items-center justify-center gap-3 rounded-md border-2 py-3 text-xl font-bold ${look}`}>
      {name}
      <kbd className="rounded border border-current px-1.5 font-sans text-base font-semibold">{hotkey}</kbd>
    </button>
  );
}

function Counts({ game }: { game: Game }) {
  const guesses = game.rejected.length + (game.phase === 'won' ? 1 : 0);
  return (
    <p className="text-lg" data-testid="counts">
      Questions asked: <strong>{game.answers.length}</strong>
      <span className="ml-5">
        Guesses: <strong>{guesses}</strong>
      </span>
    </p>
  );
}

/** The pending branches, drawn as a stack: the newest is on top and is used first. */
function PendingStack({ game }: { game: Game }) {
  const fromTop = game.pending.map((branch, index) => ({ ...branch, place: index + 1 })).reverse();
  return (
    <div data-testid="pending">
      <Heading>Pending stack ({game.pending.length})</Heading>
      {fromTop.length === 0 ? (
        <p className="text-base text-muted">Empty. A &ldquo;don&rsquo;t know&rdquo; pushes the No branch here.</p>
      ) : (
        <ol className="mt-1 border-x-4 border-b-4 border-ink px-1 pb-1">
          {fromTop.map(({ question, place }, index) => (
            <li key={question.id} className="mt-1 border-2 border-dashed border-wait bg-wait-soft px-2 py-1 text-base leading-snug">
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

function AddedPanel({ result }: { result: Added }) {
  return (
    <div className="flex flex-col gap-3" aria-live="polite">
      <p className="text-lg font-semibold text-good">Learned</p>
      <p className="text-3xl font-bold">{result.item.name}</p>
      {result.unconfirmed.length > 0 && (
        <div className="border-l-4 border-wait bg-wait-soft p-3 text-base leading-snug" data-testid="unconfirmed">
          <p className="font-semibold">
            You answered &ldquo;don&rsquo;t know&rdquo; on this path, so these answers are not confirmed for {result.item.name}:
          </p>
          <ul className="list-disc pl-5">
            {result.unconfirmed.map((question) => (
              <li key={question.id}>{question.text}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

type DuplicatePanelProps = { duplicate: Duplicate; onRetry: () => void; onRestart: () => void };

function DuplicatePanel({ duplicate, onRetry, onRestart }: DuplicatePanelProps) {
  const { item, path, conflict } = duplicate;
  return (
    <div className="flex flex-col gap-3" aria-live="polite" data-testid="duplicate">
      <p className="text-2xl font-bold">{item.name} is already in the tree</p>
      <div className="bg-bad-soft p-3 text-lg leading-snug">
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
      <Heading>Its stored path</Heading>
      <PathList path={path} highlightId={conflict?.question.id} />
      <div className="flex gap-2">
        <Button look="solid" onClick={onRestart}>New game</Button>
        <Button onClick={onRetry}>Type another name</Button>
      </div>
    </div>
  );
}
