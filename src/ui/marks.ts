// marks.ts - decides how each node looks, from the state of a game or of a replay.

import type { Game } from '../core/game.ts';
import { preorder } from '../core/tree.ts';
import type { ItemNode, PathStep, Step, Tree, TreeNode } from '../core/tree.ts';
import type { Mark } from './TreeView.tsx';

export type Marks = Map<string, Mark>;

function markSubtree(marks: Marks, node: TreeNode, mark: Mark): void {
  marks.set(node.id, mark);
  if (node.kind === 'question') {
    markSubtree(marks, node.yes, mark);
    markSubtree(marks, node.no, mark);
  }
}

/** Everything starts as ruled out. Then the parts that are still possible are marked. */
export function marksForGame(tree: Tree, game: Game): Marks {
  const marks: Marks = new Map();
  markSubtree(marks, tree.root, { tone: 'dim' });
  markSubtree(marks, game.current, { tone: 'plain' });

  game.pending.forEach(({ question }, index) => {
    markSubtree(marks, question.no, { tone: 'plain' });
    marks.set(question.no.id, { tone: 'waiting', badge: `Stack ${index + 1}` });
  });

  for (const entry of game.path) marks.set(entry.question.id, { tone: 'path' });
  for (const item of game.rejected) marks.set(item.id, { tone: 'dim', crossedOut: true, badge: '✗' });

  marks.set(game.current.id, { tone: 'current' });
  if (game.phase === 'won') marks.set(game.current.id, { tone: 'current', badge: 'Found' });
  if (game.phase === 'learning') marks.set(game.current.id, { tone: 'current', crossedOut: true, badge: '✗' });
  return marks;
}

/** One path from the root to an item, with the rest of the tree dimmed. */
export function marksForPath(tree: Tree, path: PathStep[], item: ItemNode): Marks {
  const marks: Marks = new Map();
  markSubtree(marks, tree.root, { tone: 'dim' });
  for (const step of path) marks.set(step.question.id, { tone: 'path' });
  marks.set(item.id, { tone: 'current' });
  return marks;
}

/** Steps 0 to `index` of a search or a delete. Finished nodes that led nowhere are dimmed. */
export function marksForSearch(steps: Step[], index: number): Marks {
  const marks: Marks = new Map();
  const step = steps[index];
  if (step.action === 'link') return marks.set(step.nodeId, { tone: 'current', badge: 'Linked' }); // the delete is done

  for (const earlier of steps.slice(0, index)) marks.set(earlier.nodeId, { tone: 'dim' });
  for (const id of step.waiting) marks.set(id, { tone: 'path' });
  marks.set(step.nodeId, { tone: 'current', badge: step.action === 'output' ? 'Found' : undefined });
  return marks;
}

/** The replay of a learned item: first the rejected leaf, then the new question and the new item. */
export function marksForLearning(step: Step, item: ItemNode): Marks {
  if (step.action !== 'link') return new Map([[step.nodeId, { tone: 'current' }]]);
  return new Map([
    [step.nodeId, { tone: 'path', badge: 'New' }],
    [item.id, { tone: 'current', badge: 'New' }],
  ]);
}

/** Steps 0 to `index` of a traversal. Each output node shows its place in the output. */
export function marksForTraversal(tree: Tree, steps: Step[], index: number): Marks {
  const marks: Marks = new Map(preorder(tree).order.map((node) => [node.id, { tone: 'plain' }]));
  const step = steps[index];
  let place = 0;

  for (const id of step.waiting) marks.set(id, { tone: 'waiting' });
  for (const earlier of steps.slice(0, index + 1)) {
    if (earlier.action !== 'output') continue;
    place += 1;
    marks.set(earlier.nodeId, { tone: 'done', badge: String(place) });
  }
  marks.set(step.nodeId, { tone: 'current', badge: marks.get(step.nodeId)?.badge });
  return marks;
}
