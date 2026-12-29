import { expect, test } from 'vitest';
import { analyse, playPerfectGame, playWorstGame } from '../src/core/analysis.ts';
import { findItem } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { item } from '../src/data/build.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { sevenNodeTree } from './helpers.ts';

test('the 7-node tree, against numbers worked out by hand', () => {
  expect(analyse(sevenNodeTree())).toMatchObject({
    items: 4, questions: 3, height: 2, smallestHeight: 2, averageDepth: 2,
    averageTree: 3, averageList: 2.5, worstTree: 3, worstList: 4, depthCounts: [0, 0, 4],
  });
});

test('a tree with one item', () => {
  expect(analyse({ root: item('A') })).toMatchObject({ height: 0, smallestHeight: 0, averageTree: 1, averageList: 1 });
});

test.each([['characters', createCharacterTree], ['attacks', createAttackTree]])('%s: real games agree with the numbers', (_, create) => {
  const tree = create();
  const numbers = analyse(tree);
  for (const cost of numbers.costs) {
    expect(playPerfectGame(tree, findItem(tree, cost.name).path)).toBe(cost.tree);
  }
  expect(numbers.averageTree).toBeCloseTo(numbers.averageDepth + 1);
  expect(numbers.averageList).toBe((numbers.items + 1) / 2);

  const worst = playWorstGame(tree);
  expect(worst.questions).toBe(numbers.questions);
  expect(worst.guesses).toBe(numbers.items);
  expect(worst.highestStack).toBeLessThanOrEqual(numbers.height);
});
