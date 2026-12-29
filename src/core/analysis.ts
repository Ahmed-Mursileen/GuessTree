// analysis.ts - compares the tree with asking "Is it X?" down a list.
// Every number is worked out from the tree that is passed in.

import { answerGuess, answerQuestion, startGame } from './game.ts';
import { inorder, measure } from './tree.ts';
import type { Branch, Tree } from './tree.ts';

export type ItemCost = {
  name: string;
  depth: number; // questions on the path
  tree: number; // depth + 1, because the final guess "Is it X?" is also a question
  list: number; // place in the list, because the list asks "Is it X?" once per item
};

export type Analysis = {
  items: number;
  questions: number;
  height: number;
  smallestHeight: number; // ceil(log2 n)
  averageDepth: number;
  averageTree: number;
  averageList: number;
  worstTree: number;
  worstList: number;
  depthCounts: number[]; // depthCounts[d] = how many items are at depth d
  costs: ItemCost[];
};

export function analyse(tree: Tree): Analysis {
  const { items, questions, height, totalDepth } = measure(tree.root);

  // The list uses the items in the order of the drawing. Any other order gives the same average.
  const costs: ItemCost[] = [];
  const depths = itemDepths(tree);
  for (const node of inorder(tree).order) {
    if (node.kind !== 'item') continue;
    const depth = depths.get(node.id)!;
    costs.push({ name: node.name, depth, tree: depth + 1, list: costs.length + 1 });
  }

  const depthCounts = new Array<number>(height + 1).fill(0);
  for (const cost of costs) depthCounts[cost.depth] += 1;

  return {
    items,
    questions,
    height,
    smallestHeight: Math.ceil(Math.log2(items)),
    averageDepth: totalDepth / items,
    averageTree: average(costs.map((cost) => cost.tree)),
    averageList: average(costs.map((cost) => cost.list)),
    worstTree: Math.max(...costs.map((cost) => cost.tree)),
    worstList: Math.max(...costs.map((cost) => cost.list)),
    depthCounts,
    costs,
  };
}

function average(numbers: number[]): number {
  return numbers.reduce((sum, number) => sum + number, 0) / numbers.length;
}

function itemDepths(tree: Tree): Map<string, number> {
  const depths = new Map<string, number>();
  function visit(node: Tree['root'], depth: number): void {
    if (node.kind === 'item') {
      depths.set(node.id, depth);
      return;
    }
    visit(node.yes, depth + 1);
    visit(node.no, depth + 1);
  }
  visit(tree.root, 0);
  return depths;
}

/** Plays one real game with the right answers. Returns the questions asked, with the final guess. */
export function playPerfectGame(tree: Tree, path: { branch: Branch }[]): number {
  let game = startGame(tree);
  for (const step of path) game = answerQuestion(game, step.branch);
  game = answerGuess(game, true);
  return game.phase === 'won' ? game.answers.length + 1 : -1;
}

/** Plays one real game that answers "don't know" to everything and rejects every guess. */
export function playWorstGame(tree: Tree): { questions: number; guesses: number; highestStack: number } {
  let game = startGame(tree);
  let highestStack = 0;
  while (game.phase !== 'learning') {
    game = game.phase === 'asking' ? answerQuestion(game, 'unknown') : answerGuess(game, false);
    highestStack = Math.max(highestStack, game.pending.length);
  }
  return { questions: game.answers.length, guesses: game.rejected.length, highestStack };
}
