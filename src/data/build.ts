// build.ts - helpers that turn the lists in this folder into trees.
//
// A tree is written as its preorder list: a question, then its yes branch, then its no branch.
// A line that ends with "?" is a question. Every other line is an item.
// The spaces at the start of a line show its depth. They make mistakes easy to find.

import type { ItemNode, QuestionNode, Tree, TreeNode } from '../core/tree.ts';

/** A question with its yes child and its no child. The id is filled in later by numberQuestions. */
export function ask(text: string, yes: TreeNode, no: TreeNode): QuestionNode {
  return { kind: 'question', id: '', text, yes, no };
}

/** The id is made from the name: "Iron Man" becomes "i-iron-man". */
export function item(name: string, note?: string): ItemNode {
  const id = 'i-' + name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-');
  return note === undefined ? { kind: 'item', id, name } : { kind: 'item', id, name, note };
}

/** Reads one list. It takes the next line, and for a question it calls itself twice. */
export function readOutline(text: string, notes: Record<string, string> = {}): TreeNode {
  const lines = text.split('\n').filter((line) => line.trim() !== '');
  let next = 0;

  function read(depth: number): TreeNode {
    if (next >= lines.length) throw new Error(`The list ends too early, after "${lines[next - 1].trim()}".`);
    const line = lines[next];
    next += 1;
    const label = line.trim();
    const spaces = line.length - line.trimStart().length;
    if (spaces !== depth * 2) throw new Error(`"${label}" has ${spaces} spaces, but it should have ${depth * 2}.`);

    if (!label.endsWith('?')) return item(label, notes[label]);
    const yes = read(depth + 1);
    const no = read(depth + 1);
    return ask(label, yes, no);
  }

  const root = read(0);
  if (next < lines.length) throw new Error(`"${lines[next].trim()}" comes after the end of the tree.`);
  return root;
}

/** Gives the questions the ids c1, c2, c3 and so on, in preorder. */
export function numberQuestions(root: TreeNode, letter: string): Tree {
  let count = 0;
  function visit(node: TreeNode): void {
    if (node.kind === 'item') return;
    count += 1;
    node.id = `${letter}${count}`;
    visit(node.yes);
    visit(node.no);
  }
  visit(root);
  return { root };
}
