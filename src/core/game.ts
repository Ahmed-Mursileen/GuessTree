// game.ts - one guessing session: asking, guessing, won, learning.
//
// The functions do not change the session they are given. They return the next one.

import { findItem, insertItem, normalise } from './tree.ts';
import type { Branch, ItemNode, PathStep, QuestionNode, Step, Tree, TreeNode } from './tree.ts';

export type Answer = Branch | 'unknown';

// A move down the tree, plus what the player really said.
// After "don't know" the branch is yes or no, but the answer stays 'unknown'.
export type PathEntry = PathStep & { answer: Answer };

// A no branch that was put aside by a "don't know".
// depth = how many path entries come before its question.
export type PendingBranch = { question: QuestionNode; depth: number };

export type Game = {
  phase: 'asking' | 'guessing' | 'won' | 'learning';
  current: TreeNode; // the question being asked or the item being guessed
  path: PathEntry[]; // from the root to `current`
  pending: PendingBranch[]; // a stack: the last element is the top
  answers: { question: QuestionNode; answer: Answer }[]; // every answer so far, in order
  rejected: ItemNode[]; // wrong guesses so far
};

function phaseFor(node: TreeNode): 'asking' | 'guessing' {
  return node.kind === 'question' ? 'asking' : 'guessing';
}

export function startGame(tree: Tree): Game {
  return { phase: phaseFor(tree.root), current: tree.root, path: [], pending: [], answers: [], rejected: [] };
}

/** Answers the current question and moves one level down. */
export function answerQuestion(game: Game, answer: Answer): Game {
  if (game.phase !== 'asking' || game.current.kind !== 'question') return game;
  const question = game.current;

  // "Don't know": push the no child for later and try the yes child first.
  const pending = [...game.pending];
  if (answer === 'unknown') pending.push({ question, depth: game.path.length });

  const branch: Branch = answer === 'no' ? 'no' : 'yes';
  const next = question[branch];
  return {
    ...game,
    phase: phaseFor(next),
    current: next,
    path: [...game.path, { question, branch, answer }],
    pending,
    answers: [...game.answers, { question, answer }],
  };
}

/** The player says whether the guessed item is right. */
export function answerGuess(game: Game, isRight: boolean): Game {
  if (game.phase !== 'guessing' || game.current.kind !== 'item') return game;
  if (isRight) return { ...game, phase: 'won' };

  const rejected = [...game.rejected, game.current];
  if (game.pending.length === 0) return { ...game, phase: 'learning', rejected };

  // Pop the newest pending branch, go back to its question and take the no child.
  const pending = [...game.pending];
  const { question, depth } = pending.pop()!;
  const path = [...game.path.slice(0, depth), { question, branch: 'no' as Branch, answer: 'unknown' as Answer }];
  return { ...game, phase: phaseFor(question.no), current: question.no, path, pending, rejected };
}

// ---------- Learning a new item ----------

export type Lesson = { name: string; question: string; answer: Branch; note?: string };

export type LearnResult =
  | { kind: 'invalid'; message: string }
  | {
      kind: 'duplicate';
      item: ItemNode;
      path: PathStep[]; // where the item is stored
      conflict: { question: QuestionNode; stored: Branch; given: Branch } | null; // null: it was guessed and rejected
    }
  | { kind: 'added'; item: ItemNode; question: QuestionNode; unconfirmed: QuestionNode[]; steps: Step[] };

/** Runs after a guess is rejected and nothing is pending. Changes the tree only when the item is new. */
export function learn(tree: Tree, game: Game, lesson: Lesson): LearnResult {
  if (game.phase !== 'learning' || game.current.kind !== 'item') {
    return { kind: 'invalid', message: 'There is nothing to learn yet.' };
  }
  const name = lesson.name.trim().replace(/\s+/g, ' ');
  const question = lesson.question.trim().replace(/\s+/g, ' ');
  if (normalise(name) === '') return { kind: 'invalid', message: 'Please type a name.' };

  // Check for a duplicate first. This is a search, so it is O(n).
  const stored = findItem(tree, name);
  if (stored.item !== null) {
    return { kind: 'duplicate', item: stored.item, path: stored.path, conflict: findConflict(stored.path, game) };
  }

  if (normalise(question) === '') return { kind: 'invalid', message: 'Please type a yes/no question.' };
  if (game.path.some((entry) => normalise(entry.question.text) === normalise(question))) {
    return { kind: 'invalid', message: 'That question is already on this path, so it cannot separate the two.' };
  }

  const parent = game.path.length === 0 ? null : game.path[game.path.length - 1];

  // The link we are about to change must still point at the rejected leaf.
  const linked = parent === null ? tree.root : parent.question[parent.branch];
  if (linked !== game.current) {
    return { kind: 'invalid', message: 'The tree has changed since this game began. Please start a new game.' };
  }

  const added = insertItem(tree, game.current, parent, { name, note: lesson.note?.trim() }, question, lesson.answer);
  const unconfirmed = game.path.filter((entry) => entry.answer === 'unknown').map((entry) => entry.question);
  return { kind: 'added', ...added, unconfirmed };
}

/** The first question on the stored path where the player gave the opposite answer. */
function findConflict(path: PathStep[], game: Game) {
  for (const step of path) {
    const given = game.answers.find((entry) => entry.question.id === step.question.id)?.answer;
    if (given !== undefined && given !== 'unknown' && given !== step.branch) {
      return { question: step.question, stored: step.branch, given };
    }
  }
  return null;
}
