// tree.ts - the binary decision tree and its operations.
//
// Every question has exactly two children: yes (left) and no (right).
// Every item is a leaf. So n items always means n - 1 questions.
//
// Operations change the links of the existing tree in place.
// Each one also returns a list of steps, so the screen can replay what happened.

export type QuestionNode = { kind: 'question'; id: string; text: string; yes: TreeNode; no: TreeNode };
export type ItemNode = { kind: 'item'; id: string; name: string; note?: string };
export type TreeNode = QuestionNode | ItemNode;

// The root sits in a small box, so that an operation can replace the root itself.
export type Tree = { root: TreeNode };

export type Branch = 'yes' | 'no';

// One move down the tree: which question, and which branch was followed.
export type PathStep = { question: QuestionNode; branch: Branch };

// One step of an operation, for the animation.
// waiting = ids of the nodes in the stack or queue at that moment, oldest first.
export type Step = {
  action: 'visit' | 'output' | 'link';
  nodeId: string;
  text: string;
  waiting: string[];
};

// ---------- Small helpers ----------

let idCounter = 0;

/** Makes an id that is not used yet. The time keeps ids different after a page reload. */
export function newId(): string {
  idCounter += 1;
  return `n${Date.now()}-${idCounter}`;
}

/** The words shown for a node: the question text or the item name. */
export function labelOf(node: TreeNode): string {
  return node.kind === 'question' ? node.text : node.name;
}

/**
 * "  Iron   MAN ", "iron-man" and "IronMan" must count as the same name, and "Pelé" the same as "Pele".
 * NFD splits a letter from its accent. Then everything except letters (\p{L}) and numbers (\p{N}) is removed.
 * This works for every alphabet, so Urdu names are kept too.
 */
export function normalise(text: string): string {
  return text.normalize('NFD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}

// ---------- Search by name: O(n) ----------

export type SearchResult = {
  item: ItemNode | null; // null when the name is not in the tree
  path: PathStep[]; // the questions and answers from the root to the item
  steps: Step[];
};

/**
 * Depth-first search. The tree is ordered by questions, not by name,
 * so no branch can be skipped. In the worst case every node is visited.
 */
export function findItem(tree: Tree, name: string): SearchResult {
  const wanted = normalise(name);
  const path: PathStep[] = [];
  const steps: Step[] = [];

  function visit(node: TreeNode): ItemNode | null {
    const waiting = path.map((step) => step.question.id);
    steps.push({ action: 'visit', nodeId: node.id, text: `Visit "${labelOf(node)}"`, waiting });

    if (node.kind === 'item') {
      return normalise(node.name) === wanted ? node : null;
    }

    path.push({ question: node, branch: 'yes' });
    const foundInYes = visit(node.yes);
    if (foundInYes) return foundInYes;
    path.pop();

    path.push({ question: node, branch: 'no' });
    const foundInNo = visit(node.no);
    if (foundInNo) return foundInNo;
    path.pop();

    return null;
  }

  const item = visit(tree.root);
  if (item) {
    const waiting = path.map((step) => step.question.id);
    steps.push({ action: 'output', nodeId: item.id, text: `Found "${item.name}"`, waiting });
  }
  return { item, path, steps };
}

// ---------- Insert (learn): the relink is O(1) ----------

export type InsertResult = { item: ItemNode; question: QuestionNode; steps: Step[] };

/**
 * Puts a new question where the leaf `rejected` was.
 * The new item and the rejected item become its two children.
 * `parent` is the last step on the path to the rejected leaf, or null when that leaf is the root.
 */
export function insertItem(
  tree: Tree,
  rejected: ItemNode,
  parent: PathStep | null,
  newItem: { name: string; note?: string },
  questionText: string,
  answerForNewItem: Branch,
): InsertResult {
  const item: ItemNode = { kind: 'item', id: newId(), name: newItem.name };
  if (newItem.note) item.note = newItem.note;

  const question: QuestionNode = {
    kind: 'question',
    id: newId(),
    text: questionText,
    yes: answerForNewItem === 'yes' ? item : rejected,
    no: answerForNewItem === 'yes' ? rejected : item,
  };

  // The relink: one pointer changes, whatever the size of the tree.
  if (parent === null) {
    tree.root = question;
  } else {
    parent.question[parent.branch] = question;
  }

  const from = parent === null ? 'the root' : `the ${parent.branch} branch of "${parent.question.text}"`;
  const steps: Step[] = [
    { action: 'visit', nodeId: rejected.id, text: `Stop at the rejected leaf "${rejected.name}"`, waiting: [] },
    {
      action: 'visit',
      nodeId: rejected.id,
      text: `Make the question "${questionText}" with yes child "${labelOf(question.yes)}" and no child "${labelOf(question.no)}"`,
      waiting: [],
    },
    { action: 'link', nodeId: question.id, text: `Point ${from} at the new question`, waiting: [] },
  ];
  return { item, question, steps };
}

// ---------- Delete: finding is O(n), the relink is O(1) ----------

export type DeleteResult = {
  status: 'deleted' | 'not-found' | 'last-item';
  steps: Step[];
};

/** Removes an item and its parent question. The sibling, which may be a whole subtree, moves up. */
export function deleteItem(tree: Tree, name: string): DeleteResult {
  const { item, path, steps } = findItem(tree, name);
  if (item === null) return { status: 'not-found', steps };
  if (path.length === 0) return { status: 'last-item', steps }; // the root is the only leaf

  const { question: parent, branch } = path[path.length - 1];
  const sibling = branch === 'yes' ? parent.no : parent.yes;

  if (path.length === 1) {
    // The parent is the root, so the sibling becomes the new root.
    tree.root = sibling;
    steps.push({ action: 'link', nodeId: sibling.id, text: `Point the root at "${labelOf(sibling)}"`, waiting: [] });
  } else {
    const grandparent = path[path.length - 2];
    grandparent.question[grandparent.branch] = sibling;
    steps.push({
      action: 'link',
      nodeId: sibling.id,
      text: `Point the ${grandparent.branch} branch of "${grandparent.question.text}" at "${labelOf(sibling)}"`,
      waiting: [],
    });
  }
  return { status: 'deleted', steps };
}

// ---------- Traversals: each one visits all 2n - 1 nodes, O(n) ----------

export type Traversal = { order: TreeNode[]; steps: Step[] };

function outputStep(node: TreeNode, waiting: string[]): Step {
  return { action: 'output', nodeId: node.id, text: `Output "${labelOf(node)}"`, waiting: [...waiting] };
}

function arriveStep(node: TreeNode, waiting: string[]): Step {
  return { action: 'visit', nodeId: node.id, text: `Arrive at "${labelOf(node)}", output it later`, waiting: [...waiting] };
}

/** Question, then its yes subtree, then its no subtree. Used to save the tree. */
export function preorder(tree: Tree): Traversal {
  const order: TreeNode[] = [];
  const steps: Step[] = [];
  const callStack: string[] = []; // the calls that are still open, only kept for the screen

  function visit(node: TreeNode): void {
    callStack.push(node.id);
    order.push(node);
    steps.push(outputStep(node, callStack));
    if (node.kind === 'question') {
      visit(node.yes);
      visit(node.no);
    }
    callStack.pop();
  }

  visit(tree.root);
  return { order, steps };
}

/** Yes subtree, then the question, then its no subtree. Matches the drawing from top to bottom. */
export function inorder(tree: Tree): Traversal {
  const order: TreeNode[] = [];
  const steps: Step[] = [];
  const callStack: string[] = [];

  function visit(node: TreeNode): void {
    callStack.push(node.id);
    if (node.kind === 'question') {
      steps.push(arriveStep(node, callStack));
      visit(node.yes);
    }
    order.push(node);
    steps.push(outputStep(node, callStack));
    if (node.kind === 'question') {
      visit(node.no);
    }
    callStack.pop();
  }

  visit(tree.root);
  return { order, steps };
}

/** Yes subtree, then its no subtree, then the question. Children finish before their parent. */
export function postorder(tree: Tree): Traversal {
  const order: TreeNode[] = [];
  const steps: Step[] = [];
  const callStack: string[] = [];

  function visit(node: TreeNode): void {
    callStack.push(node.id);
    if (node.kind === 'question') {
      steps.push(arriveStep(node, callStack));
      visit(node.yes);
      visit(node.no);
    }
    order.push(node);
    steps.push(outputStep(node, callStack));
    callStack.pop();
  }

  visit(tree.root);
  return { order, steps };
}

/** One level at a time, from the root down, using a queue. */
export function levelOrder(tree: Tree): Traversal {
  const order: TreeNode[] = [];
  const steps: Step[] = [];
  const queue: TreeNode[] = [tree.root];
  let front = 0; // index of the front of the queue, so that taking a node out is O(1)

  while (front < queue.length) {
    const node = queue[front];
    front += 1;
    if (node.kind === 'question') {
      queue.push(node.yes);
      queue.push(node.no);
    }
    order.push(node);
    const waiting = queue.slice(front).map((waitingNode) => waitingNode.id);
    steps.push(outputStep(node, waiting));
  }

  return { order, steps };
}

// ---------- Measuring: postorder in use, O(n) ----------

export type Measures = {
  items: number;
  questions: number;
  height: number; // questions on the longest path from the root to an item
  totalDepth: number; // the depths of all items added together
};

/** Both children are measured before their parent, which is postorder. */
export function measure(node: TreeNode): Measures {
  if (node.kind === 'item') return { items: 1, questions: 0, height: 0, totalDepth: 0 };

  const yes = measure(node.yes);
  const no = measure(node.no);
  const items = yes.items + no.items;
  return {
    items,
    questions: yes.questions + no.questions + 1,
    height: Math.max(yes.height, no.height) + 1,
    totalDepth: yes.totalDepth + no.totalDepth + items, // every item below is one question deeper
  };
}

// ---------- Save and load: preorder in use, O(n) ----------

export type SavedNode =
  | { kind: 'question'; id: string; text: string }
  | { kind: 'item'; id: string; name: string; note?: string };

/** The preorder list of nodes without their links. */
export function toPreorderList(tree: Tree): SavedNode[] {
  return preorder(tree).order.map((node) => {
    if (node.kind === 'question') return { kind: 'question', id: node.id, text: node.text };
    return { ...node };
  });
}

/**
 * Rebuilds the tree from its preorder list. No null markers are needed:
 * a question is always followed by its yes subtree and then its no subtree,
 * and an item always ends a branch.
 */
export function fromPreorderList(list: SavedNode[]): Tree {
  let next = 0;

  function build(): TreeNode {
    if (next >= list.length) throw new Error('The list ends too early: a question is missing a child.');
    const saved = list[next];
    next += 1;
    if (saved.kind === 'item') return { ...saved };
    const yes = build();
    const no = build();
    return { kind: 'question', id: saved.id, text: saved.text, yes, no };
  }

  const root = build();
  if (next < list.length) throw new Error('The list has extra nodes after the tree is complete.');
  return { root };
}

/** A separate copy of the whole tree, with the same ids. */
export function copyTree(tree: Tree): Tree {
  return fromPreorderList(toPreorderList(tree));
}

/** Turns the tree into JSON text. `name` says which tree it is, for example "characters". */
export function toJson(tree: Tree, name: string): string {
  return JSON.stringify({ format: 'guesstree', version: 1, name, nodes: toPreorderList(tree) }, null, 2);
}

/** Reads JSON text back into a tree. Throws an Error with a plain message when anything is wrong. */
export function fromJson(text: string, expectedName: string): Tree {
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('This is not valid JSON.');
  }

  if (data?.format !== 'guesstree' || data.version !== 1) throw new Error('This is not a GuessTree file.');
  if (data.name !== expectedName) throw new Error(`This file is for "${data.name}", not for "${expectedName}".`);
  if (!Array.isArray(data.nodes)) throw new Error('The file has no list of nodes.');

  const ids = new Set<string>();
  const names = new Set<string>();
  const list: SavedNode[] = data.nodes.map((node: any) => checkNode(node, ids, names));
  return fromPreorderList(list);
}

function isFilled(value: unknown): value is string {
  return typeof value === 'string' && value.trim() !== '';
}

/** Checks one node from a file and returns a clean copy with only the fields we know. */
function checkNode(node: any, ids: Set<string>, names: Set<string>): SavedNode {
  if (!isFilled(node?.id)) throw new Error('A node has no id.');
  if (ids.has(node.id)) throw new Error(`The id "${node.id}" is used twice.`);
  ids.add(node.id);

  if (node.kind === 'question') {
    if (!isFilled(node.text)) throw new Error('A question has no text.');
    return { kind: 'question', id: node.id, text: node.text };
  }

  if (node.kind === 'item') {
    if (!isFilled(node.name)) throw new Error('An item has no name.');
    if (names.has(normalise(node.name))) throw new Error(`The item "${node.name}" is in the file twice.`);
    names.add(normalise(node.name));
    if (node.note === undefined) return { kind: 'item', id: node.id, name: node.name };
    if (typeof node.note !== 'string') throw new Error(`The note of "${node.name}" is not text.`);
    return { kind: 'item', id: node.id, name: node.name, note: node.note };
  }

  throw new Error('A node is neither a question nor an item.');
}

// ---------- Suggestions while typing a name: O(n) ----------

/** Items whose name contains the typed text, so that "messi" suggests "Lionel Messi". */
export function similarNames(tree: Tree, typed: string, limit: number): string[] {
  const wanted = normalise(typed);
  if (wanted.length < 3) return [];
  const names = preorder(tree).order.flatMap((node) => (node.kind === 'item' ? [node.name] : []));
  return names.filter((name) => normalise(name).includes(wanted)).slice(0, limit);
}
