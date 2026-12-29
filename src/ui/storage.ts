// storage.ts - keeps each tree in the browser (localStorage) and moves trees to and from files.
// localStorage can be blocked or full, so every use is inside try/catch.

import { fromJson, measure, toJson } from '../core/tree.ts';
import type { Tree } from '../core/tree.ts';
import { createAttackTree } from '../data/attacks.ts';
import { createCharacterTree } from '../data/characters.ts';

export type Mode = 'characters' | 'attacks';

const MAX_IMPORT_ITEMS = 2000; // a bigger tree would be too slow to draw and replay

// The 2 was added when the starting trees grew, so that an old saved tree does not hide the new data.
const storageKey = (mode: Mode) => `guesstree-2:${mode}`;

export function originalTree(mode: Mode): Tree {
  return mode === 'characters' ? createCharacterTree() : createAttackTree();
}

/** Returns the saved tree, or the original tree with a warning when the saved one is damaged. */
export function loadTree(mode: Mode): { tree: Tree; warning: string | null } {
  try {
    const text = localStorage.getItem(storageKey(mode));
    if (text !== null) return { tree: fromJson(text, mode), warning: null };
    return { tree: originalTree(mode), warning: null };
  } catch (error) {
    const reason = error instanceof Error ? error.message : 'Unknown error.';
    return { tree: originalTree(mode), warning: `The saved ${mode} tree could not be read, so the original is shown. ${reason}` };
  }
}

/** Returns false when the browser refuses to save. */
export function saveTree(mode: Mode, tree: Tree): boolean {
  try {
    localStorage.setItem(storageKey(mode), toJson(tree, mode));
    return true;
  } catch {
    return false;
  }
}

export function exportTree(mode: Mode, tree: Tree): void {
  const url = URL.createObjectURL(new Blob([toJson(tree, mode)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `guesstree-${mode}.json`;
  link.click();
  URL.revokeObjectURL(url);
}

/** Reads a chosen file. Throws an Error with a plain message when the file is not usable. */
export async function importTree(mode: Mode, file: File): Promise<Tree> {
  const tree = fromJson(await file.text(), mode);
  if (measure(tree.root).items > MAX_IMPORT_ITEMS) throw new Error(`The file has more than ${MAX_IMPORT_ITEMS} items.`);
  return tree;
}
