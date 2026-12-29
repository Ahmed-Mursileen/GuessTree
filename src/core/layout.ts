// layout.ts - where each node goes in the drawing.
//
// The tree is drawn from left to right: depth is the column, and each item has its own row.
// This is an inorder walk. When a question is placed, its yes items are already placed,
// so the question goes half a row below the last one, just above its first no item.
// There are n - 1 gaps between n items and n - 1 questions, so each question has its own gap.

import type { Branch, Tree, TreeNode } from './tree.ts';

export type PlacedNode = {
  node: TreeNode;
  depth: number;
  row: number; // whole numbers for items, halves for questions
  parentId: string | null;
  branch: Branch | null; // which branch of the parent leads here
};

export type Layout = { nodes: PlacedNode[]; rows: number; height: number };

export function layoutTree(tree: Tree): Layout {
  const nodes: PlacedNode[] = [];
  let nextRow = 0;
  let height = 0;

  function place(node: TreeNode, depth: number, parentId: string | null, branch: Branch | null): void {
    if (node.kind === 'item') {
      nodes.push({ node, depth, row: nextRow, parentId, branch });
      nextRow += 1;
      height = Math.max(height, depth);
      return;
    }
    place(node.yes, depth + 1, node.id, 'yes');
    nodes.push({ node, depth, row: nextRow - 0.5, parentId, branch });
    place(node.no, depth + 1, node.id, 'no');
  }

  place(tree.root, 0, null, null);
  return { nodes, rows: nextRow, height };
}
