import type { Tree, TreeNode } from '../src/core/tree.ts';
import { preorder } from '../src/core/tree.ts';
import { item } from '../src/data/build.ts';

/** A question with an id that is easy to read in a test. */
export function ask(id: string, text: string, yes: TreeNode, no: TreeNode): TreeNode {
  return { kind: 'question', id, text, yes, no };
}

export function allNodes(tree: Tree): TreeNode[] {
  return preorder(tree).order;
}

export function itemNames(tree: Tree): string[] {
  return allNodes(tree).flatMap((node) => (node.kind === 'item' ? [node.name] : []));
}

/** Returns a list of broken rules. An empty list means that the tree is correct. */
export function brokenRules(tree: Tree): string[] {
  const problems: string[] = [];
  const ids = new Set<string>();
  let questions = 0;
  let items = 0;

  function visit(node: TreeNode | undefined): void {
    if (node === undefined) {
      problems.push('a question is missing a child');
      return;
    }
    if (ids.has(node.id)) {
      problems.push(`id ${node.id} is used twice`);
      return; // also stops an endless loop if a link ever points back up
    }
    ids.add(node.id);
    if (node.kind === 'item') {
      items += 1;
      return;
    }
    questions += 1;
    visit(node.yes);
    visit(node.no);
  }

  visit(tree.root);
  if (items !== questions + 1) problems.push(`${items} items but ${questions} questions`);
  return problems;
}

/**
 * The 7-node tree used for the traversals:
 *
 *            Q1
 *          /    \
 *        Q2      Q3
 *       /  \    /  \
 *      A    B  C    D
 */
export function sevenNodeTree(): Tree {
  return { root: ask('q1', 'Q1', ask('q2', 'Q2', item('A'), item('B')), ask('q3', 'Q3', item('C'), item('D'))) };
}
