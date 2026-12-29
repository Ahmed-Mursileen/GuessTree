// LearnForm.tsx - asks for the right item and a question that separates it from the last wrong guess.

import { useState } from 'react';
import type { Game, Lesson } from '../core/game.ts';
import { labelOf } from '../core/tree.ts';
import type { Branch } from '../core/tree.ts';
import { Button } from './parts.tsx';
import type { Mode } from './storage.ts';

type Props = {
  mode: Mode;
  game: Game;
  message: string; // why the last attempt was refused, or ''
  onSubmit: (lesson: Lesson) => void;
  onCancel: () => void;
};

const field = 'w-full rounded-md border-2 border-muted bg-white px-3 py-2 text-lg';

export function LearnForm({ mode, game, message, onSubmit, onCancel }: Props) {
  const [name, setName] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<Branch>('yes');
  const [note, setNote] = useState('');

  const rejected = labelOf(game.current);
  const newName = name.trim() === '' ? 'the new one' : name.trim();

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit({ name, question, answer, note });
      }}
    >
      <p className="text-2xl leading-tight font-bold">I have no more guesses. Please teach me.</p>
      {message !== '' && <p role="alert" className="bg-bad-soft p-3 text-lg text-bad">{message}</p>}

      <label className="flex flex-col gap-1 text-lg">
        {mode === 'characters' ? 'Who were you thinking of?' : 'Which attack was it?'}
        <input autoFocus name="name" value={name} onChange={(event) => setName(event.target.value)} className={field} />
      </label>

      <label className="flex flex-col gap-1 text-lg leading-snug">
        A yes/no question that separates {newName} from {rejected}
        <input name="question" value={question} onChange={(event) => setQuestion(event.target.value)} className={field} />
      </label>

      <fieldset className="flex flex-col gap-1 text-lg">
        <legend>The answer for {newName}</legend>
        <div className="flex gap-6">
          {(['yes', 'no'] as const).map((value) => (
            <label key={value} className="flex items-center gap-2 font-semibold">
              <input type="radio" name="answer" value={value} checked={answer === value} onChange={() => setAnswer(value)} className="size-5" />
              {value === 'yes' ? 'Yes' : 'No'}
            </label>
          ))}
        </div>
      </fieldset>

      {mode === 'attacks' && (
        <label className="flex flex-col gap-1 text-lg">
          What it is and a safe first step (optional)
          <textarea name="note" rows={2} value={note} onChange={(event) => setNote(event.target.value)} className={field} />
        </label>
      )}

      <div className="flex gap-2">
        <Button look="solid" type="submit">Add to the tree</Button>
        <Button onClick={onCancel}>Skip</Button>
      </div>
    </form>
  );
}
