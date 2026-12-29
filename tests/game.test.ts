import { describe, expect, test } from 'vitest';
import { answerGuess, answerQuestion, learn, startGame } from '../src/core/game.ts';
import type { Answer, Game } from '../src/core/game.ts';
import { findItem, measure } from '../src/core/tree.ts';
import type { Tree } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { item } from '../src/data/build.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { brokenRules, itemNames, sevenNodeTree } from './helpers.ts';

const startingTrees = [
  { name: 'characters', create: createCharacterTree },
  { name: 'attacks', create: createAttackTree },
];

/** Gives the answers in order, rejecting a guess whenever one comes up between questions. */
function play(tree: Tree, answers: Answer[]): Game {
  let game = startGame(tree);
  for (const answer of answers) game = answerQuestion(game, answer);
  return game;
}

/** Answers "don't know" to everything and rejects every guess. */
function playUnknown(tree: Tree) {
  let game = startGame(tree);
  const guessed: string[] = [];
  let highestStack = 0;
  while (game.phase !== 'learning') {
    if (game.current.kind === 'question') {
      game = answerQuestion(game, 'unknown');
    } else {
      guessed.push(game.current.name);
      game = answerGuess(game, false);
    }
    highestStack = Math.max(highestStack, game.pending.length);
  }
  return { game, guessed, highestStack };
}

describe.each(startingTrees)('guessing in the $name tree', ({ create }) => {
  test('every item is reached by replaying its own path', () => {
    const tree = create();
    for (const name of itemNames(tree)) {
      const { path } = findItem(tree, name);
      const game = play(tree, path.map((step) => step.branch));
      expect(game.phase).toBe('guessing');
      expect(game.current).toMatchObject({ kind: 'item', name });
      expect(game.answers.length).toBe(path.length);
      expect(answerGuess(game, true).phase).toBe('won');
    }
  });

  test('"don\'t know" to everything visits each item exactly once', () => {
    const tree = create();
    const { game, guessed, highestStack } = playUnknown(tree);
    const { height, questions } = measure(tree.root);
    expect([...guessed].sort()).toEqual(itemNames(tree).sort());
    expect(guessed.length).toBe(new Set(guessed).size);
    expect(game.answers.length).toBe(questions);
    expect(highestStack).toBeLessThanOrEqual(height);
  });
});

describe('the pending stack', () => {
  test('a rejected guess goes back to the newest pending branch', () => {
    const tree = sevenNodeTree();
    let game = play(tree, ['unknown', 'unknown']); // at A, with Q1 and Q2 pending
    expect(game.pending.map((branch) => branch.question.text)).toEqual(['Q1', 'Q2']);
    game = answerGuess(game, false);
    expect(game.current).toMatchObject({ name: 'B' });
    expect(game.path.map((entry) => entry.branch)).toEqual(['yes', 'no']);
    game = answerGuess(game, false);
    expect(game.phase).toBe('asking');
    expect(game.current).toMatchObject({ text: 'Q3' });
    expect(game.path.map((entry) => entry.branch)).toEqual(['no']);
    expect(game.pending).toEqual([]);
  });
});

describe('learn', () => {
  const lesson = { name: 'E', question: 'Is it E?', answer: 'yes' as const };

  test('at a normal leaf, the new item is reached by its own path', () => {
    const tree = sevenNodeTree();
    const game = answerGuess(play(tree, ['yes', 'no']), false);
    const result = learn(tree, game, lesson);
    expect(result.kind).toBe('added');
    if (result.kind === 'added') expect(result.unconfirmed).toEqual([]);
    expect(findItem(tree, 'E').path.map((step) => [step.question.text, step.branch]))
      .toEqual([['Q1', 'yes'], ['Q2', 'no'], ['Is it E?', 'yes']]);
    expect(brokenRules(tree)).toEqual([]);
  });

  test('when the root is the only leaf', () => {
    const tree: Tree = { root: item('A') };
    const result = learn(tree, answerGuess(startGame(tree), false), lesson);
    expect(result.kind).toBe('added');
    expect(tree.root).toMatchObject({ kind: 'question', yes: { name: 'E' }, no: { name: 'A' } });
  });

  test('a duplicate name is not inserted, and the first different answer is shown', () => {
    const tree = sevenNodeTree();
    const game = answerGuess(play(tree, ['yes', 'yes']), false); // rejected A
    const result = learn(tree, game, { ...lesson, name: '  d ' });
    expect(result).toMatchObject({
      kind: 'duplicate',
      item: { name: 'D' },
      conflict: { question: { text: 'Q1' }, stored: 'no', given: 'yes' },
    });
    expect(tree).toEqual(sevenNodeTree());
  });

  test('a duplicate that the player rejected has no conflict', () => {
    const tree = sevenNodeTree();
    let game = answerGuess(play(tree, ['yes', 'unknown']), false); // rejected A
    game = answerGuess(game, false); // rejected B
    expect(learn(tree, game, { ...lesson, name: 'a' })).toMatchObject({ kind: 'duplicate', conflict: null });
  });

  test('questions answered with "don\'t know" are reported as unconfirmed', () => {
    const tree = sevenNodeTree();
    let game = play(tree, ['unknown', 'yes']);
    game = answerGuess(game, false); // rejected A, back to Q1's no branch
    game = answerGuess(answerQuestion(game, 'no'), false); // rejected D
    const result = learn(tree, game, lesson);
    expect(result.kind).toBe('added');
    if (result.kind === 'added') expect(result.unconfirmed.map((question) => question.text)).toEqual(['Q1']);
  });

  test('the same game cannot teach twice, because its link has already changed', () => {
    const tree = sevenNodeTree();
    const game = answerGuess(play(tree, ['yes', 'yes']), false);
    expect(learn(tree, game, lesson).kind).toBe('added');
    expect(learn(tree, game, { name: 'F', question: 'Is it F?', answer: 'yes' }).kind).toBe('invalid');
    expect(itemNames(tree)).toEqual(['E', 'A', 'B', 'C', 'D']);
  });

  test('blank text and a question already on the path are refused', () => {
    const tree = sevenNodeTree();
    const game = answerGuess(play(tree, ['yes', 'yes']), false);
    expect(learn(tree, game, { ...lesson, name: '  ' }).kind).toBe('invalid');
    expect(learn(tree, game, { ...lesson, question: '  ' }).kind).toBe('invalid');
    expect(learn(tree, game, { ...lesson, question: ' q2 ' }).kind).toBe('invalid');
    expect(learn(tree, startGame(tree), lesson).kind).toBe('invalid');
    expect(tree).toEqual(sevenNodeTree());
  });
});
