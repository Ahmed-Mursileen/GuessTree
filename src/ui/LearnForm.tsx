// LearnForm.tsx - asks for the right item and a question that separates it from the last wrong guess.

import { useState } from 'react';
import type { Game, Lesson } from '../core/game.ts';
import { labelOf, similarNames } from '../core/tree.ts';
import type { Branch, Tree } from '../core/tree.ts';
import { Button } from './parts.tsx';
import type { Mode } from './storage.ts';

type Props = {
  mode: Mode;
  tree: Tree;
  game: Game;
  message: string; // why the last attempt was refused, or ''
  onSubmit: (lesson: Lesson) => void;
  onCancel: () => void;
};

const field = 'w-full rounded-xl border-2 border-muted bg-white px-3 py-1.5 text-xl';

export function LearnForm({ mode, tree, game, message, onSubmit, onCancel }: Props) {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<Branch>('yes');
  const [note, setNote] = useState('');

  const rejected = labelOf(game.current);
  const newName = name.trim() === '' ? 'the new one' : name.trim();
  const known = similarNames(tree, name, 4); // "messi" finds "Lionel Messi", so it is not taught twice

  return (
    <form
      className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto px-1 pb-0.5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ name, question, answer, note });
      }}
    >
      <p className="font-fun text-[28px] leading-tight font-semibold">You beat me! Please teach me.</p>
      {message !== '' && <p role="alert" className="rounded-xl bg-bad-soft px-3 py-2 text-lg text-bad">{message}</p>}

      <label className="text-lg leading-snug">
        {mode === 'characters' ? 'Who were you thinking of?' : 'Which attack was it?'}
        <input autoFocus autoComplete="off" name="name" value={name} onChange={(event) => setName(event.target.value)} className={field} />
      </label>

      {known.length > 0 && (
        <p className="flex flex-wrap items-center gap-2 text-lg" data-testid="known">
          I already know:
          {known.map((knownName) => (
            <button key={knownName} type="button" onClick={() => setName(knownName)} className="rounded-full bg-wait-soft px-3 py-0.5 font-semibold hover:bg-sun">
              {knownName}
            </button>
          ))}
        </p>
      )}

      <label className="text-lg leading-snug">
        A yes/no question that separates {newName} from {rejected}
        <input autoComplete="off" name="question" value={question} onChange={(event) => setQuestion(event.target.value)} className={field} />
      </label>

      {mode === 'attacks' && (
        <label className="text-lg leading-snug">
          What it is and a safe first step (optional)
          <input autoComplete="off" name="note" value={note} onChange={(event) => setNote(event.target.value)} className={field} />
        </label>
      )}

      <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-2">
        <fieldset className="flex items-center gap-4 text-lg">
          <legend className="float-left mr-4">The answer for {newName}</legend>
          {(['yes', 'no'] as const).map((value) => (
            <label key={value} className="flex items-center gap-2 font-semibold">
              <input type="radio" name="answer" value={value} checked={answer === value} onChange={() => setAnswer(value)} className="size-5 accent-path" />
              {value === 'yes' ? 'Yes' : 'No'}
            </label>
          ))}
        </fieldset>
        <div className="ml-auto flex gap-3">
          <Button onClick={onCancel}>Skip</Button>
          <Button look="solid" type="submit">Add to the tree</Button>
        </div>
      </div>
    </form>
  );
}
