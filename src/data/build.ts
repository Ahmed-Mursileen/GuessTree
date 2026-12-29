// build.ts - two short helpers, so that the starting trees can be written as nested calls.

import type { ItemNode, QuestionNode, TreeNode } from '../core/tree.ts';

/** The order is: id, question, yes child, no child. */
export function ask(id: string, text: string, yes: TreeNode, no: TreeNode): QuestionNode {
  return { kind: 'question', id, text, yes, no };
}

/** The id is made from the name: "Iron Man" becomes "i-iron-man". */
export function item(name: string, note?: string): ItemNode {
  const id = 'i-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return note === undefined ? { kind: 'item', id, name } : { kind: 'item', id, name, note };
}
