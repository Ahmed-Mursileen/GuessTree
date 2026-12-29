// App.tsx - the top bar, the two trees and the switch between the three views.

import { useRef, useState } from 'react';
import { startGame } from '../core/game.ts';
import type { Tree } from '../core/tree.ts';
import { AnalysisView } from './AnalysisView.tsx';
import { OperationsView } from './OperationsView.tsx';
import { PlayView } from './PlayView.tsx';
import { playSound, setSound, soundIsOn } from './sound.ts';
import { exportTree, importTree, loadTree, originalTree, saveTree } from './storage.ts';
import type { Mode } from './storage.ts';

type View = 'play' | 'operations' | 'analysis';

const MODES: Record<Mode, string> = { characters: 'Characters', attacks: 'Cyber attacks' };
const VIEWS: Record<View, string> = { play: 'Play', operations: 'Operations', analysis: 'Analysis' };

export function App() {
  const [start] = useState(() => ({ characters: loadTree('characters'), attacks: loadTree('attacks') }));
  const [trees, setTrees] = useState<Record<Mode, Tree>>({ characters: start.characters.tree, attacks: start.attacks.tree });
  const [mode, setMode] = useState<Mode>('characters');
  const [view, setView] = useState<View>('play');
  const [game, setGame] = useState(() => startGame(trees.characters));
  const [message, setMessage] = useState(start.characters.warning ?? start.attacks.warning);
  const [treeNumber, setTreeNumber] = useState(0); // goes up when the whole tree is replaced
  const [confirmReset, setConfirmReset] = useState(false);
  const [found, setFound] = useState<Record<Mode, string[]>>({ characters: [], attacks: [] });
  const [hasSound, setHasSound] = useState(soundIsOn);
  const fileInput = useRef<HTMLInputElement>(null);

  const tree = trees[mode];

  function changeMode(next: Mode) {
    setMode(next);
    setGame(startGame(trees[next]));
    setMessage(null);
    setConfirmReset(false);
  }

  /** Learn and delete change the tree in place, so here it is saved and a new game is started. */
  function treeChanged(changed: Tree = tree) {
    const saved = saveTree(mode, changed);
    setMessage(saved ? null : 'The browser did not save the tree. Export it if you want to keep it.');
    setGame(startGame(changed));
  }

  /** Import and reset put a different tree in place of the current one. */
  function replaceTree(next: Tree) {
    setTrees({ ...trees, [mode]: next });
    setTreeNumber(treeNumber + 1);
    setConfirmReset(false);
    treeChanged(next);
  }

  async function onFile(file: File | undefined) {
    if (file === undefined) return;
    try {
      replaceTree(await importTree(mode, file));
    } catch (error) {
      setMessage(`The file was not imported. ${error instanceof Error ? error.message : ''}`);
    }
  }

  const viewKey = `${mode}-${treeNumber}`; // a new key clears the replay of the old tree
  const barButton = 'rounded-full bg-white/12 px-4 py-1.5 text-base font-semibold hover:bg-white/25';

  function changeSound() {
    setSound(!hasSound);
    setHasSound(!hasSound);
    playSound('answer'); // silent when the sound was just turned off
  }

  return (
    <div data-mode={mode} className="flex h-dvh flex-col bg-ground font-sans text-ink">
      <header className="flex shrink-0 flex-wrap items-center gap-x-7 gap-y-2 bg-ink px-5 py-2.5 text-white [&_:focus-visible]:outline-white">
        <h1 className="flex items-center gap-2 font-fun text-3xl font-semibold">
          <svg viewBox="-12 -12 24 24" className="size-8" aria-hidden="true">
            <path d="M 0 -11 Q 9.5 0 0 11 Q -9.5 0 0 -11 Z" className="fill-leaf-2" />
            <path d="M 0 -6 V 11" className="stroke-ink stroke-2" />
          </svg>
          GuessTree
        </h1>
        <Tabs label="Tree" options={MODES} value={mode} onChange={changeMode} />
        <Tabs label="View" options={VIEWS} value={view} onChange={setView} />
        <div className="ml-auto flex items-center gap-2">
          {confirmReset ? (
            <>
              <span className="text-base">Go back to the original {MODES[mode].toLowerCase()} tree?</span>
              <button type="button" className={barButton} onClick={() => replaceTree(originalTree(mode))}>Yes, reset</button>
              <button type="button" className={barButton} onClick={() => setConfirmReset(false)}>Cancel</button>
            </>
          ) : (
            <>
              <button type="button" className={barButton} onClick={changeSound} aria-pressed={hasSound}>Sound {hasSound ? 'on' : 'off'}</button>
              <button type="button" className={barButton} onClick={() => exportTree(mode, tree)}>Export JSON</button>
              <button type="button" className={barButton} onClick={() => fileInput.current?.click()}>Import JSON</button>
              <button type="button" className={barButton} onClick={() => setConfirmReset(true)}>Reset tree</button>
            </>
          )}
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(event) => {
              onFile(event.target.files?.[0]);
              event.target.value = ''; // so that the same file can be chosen again
            }}
          />
        </div>
      </header>

      {message !== null && (
        <div role="alert" className="flex items-center justify-between gap-4 bg-bad-soft px-5 py-2 text-lg text-bad">
          {message}
          <button type="button" className="font-bold underline" onClick={() => setMessage(null)}>Close</button>
        </div>
      )}

      <main className="flex min-h-0 flex-1 p-3">
        {view === 'play' && <PlayView key={viewKey} mode={mode} tree={tree} game={game} setGame={setGame} found={found[mode]} onFound={(name) => setFound({ ...found, [mode]: [name, ...found[mode]] })} onTreeChange={() => treeChanged()} />}
        {view === 'operations' && <OperationsView key={viewKey} tree={tree} onTreeChange={() => treeChanged()} />}
        {view === 'analysis' && <AnalysisView key={viewKey} tree={tree} />}
      </main>
    </div>
  );
}

type TabsProps<Name extends string> = {
  label: string;
  options: Record<Name, string>;
  value: Name;
  onChange: (name: Name) => void;
};

function Tabs<Name extends string>({ label, options, value, onChange }: TabsProps<Name>) {
  return (
    <div role="group" aria-label={label} className="flex gap-1 rounded-full bg-white/12 p-1">
      {(Object.keys(options) as Name[]).map((name) => (
        <button
          key={name}
          type="button"
          aria-pressed={value === name}
          onClick={() => onChange(name)}
          className={`rounded-full px-5 py-1 font-fun text-lg font-semibold ${value === name ? 'bg-sun text-ink' : 'text-white hover:bg-white/15'}`}
        >
          {options[name]}
        </button>
      ))}
    </div>
  );
}
