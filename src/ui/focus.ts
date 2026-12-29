// focus.ts - chooses which questions are open in the drawing.
// Only the way to one node and a few levels below it are open, so the drawing always fits.

import type { Tree, TreeNode } from '../core/tree.ts';

/** The questions from the root down to the node with this id, and the node itself. Empty when it is not in the tree. */
export function wayTo(tree: Tree, id: string): TreeNode[] {
  const way: TreeNode[] = [];
  function visit(node: TreeNode): boolean {
    way.push(node);
    if (node.id === id) return true;
    if (node.kind === 'question' && (visit(node.yes) || visit(node.no))) return true;
    way.pop();
    return false;
  }
  visit(tree.root);
  return way;
}

/** Ids of the questions to open: the way to one node, and `levels` levels from that node on. */
export function openAround(tree: Tree, id: string, levels: number): Set<string> {
  const open = new Set<string>();
  const way = wayTo(tree, id);
  for (const node of way.slice(0, -1)) open.add(node.id);

  function openBelow(node: TreeNode | undefined, left: number): void {
    if (node === undefined || node.kind === 'item' || left === 0) return;
    open.add(node.id);
    openBelow(node.yes, left - 1);
    openBelow(node.no, left - 1);
  }
  openBelow(way[way.length - 1], levels);
  return open;
}
