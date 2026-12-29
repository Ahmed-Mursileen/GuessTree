import { describe, expect, test } from 'vitest';
import {
  copyTree, deleteItem, findItem, fromJson, inorder, insertItem, labelOf, levelOrder,
  measure, normalise, postorder, preorder, similarNames, toJson, toPreorderList,
} from '../src/core/tree.ts';
import type { PathStep, Traversal, Tree } from '../src/core/tree.ts';
import { layoutTree } from '../src/core/layout.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { item, readOutline } from '../src/data/build.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { allNodes, ask, brokenRules, itemNames, sevenNodeTree } from './helpers.ts';

const startingTrees = [
  { name: 'characters', create: createCharacterTree, items: 819, maxHeight: 14 },
  { name: 'attacks', create: createAttackTree, items: 93, maxHeight: 10 },
];

// The 32 characters and 16 attacks from the first version must stay in the trees.
const CHARACTERS = [
  'Muhammad Ali Jinnah', 'Allama Iqbal', 'Abdul Sattar Edhi', 'Abdus Salam', 'Malala Yousafzai',
  'Nusrat Fateh Ali Khan', 'Atif Aslam', 'Fawad Khan', 'Mahira Khan', 'Babar Azam', 'Wasim Akram',
  'Jahangir Khan', 'Arshad Nadeem', 'Lionel Messi', 'Cristiano Ronaldo', 'Virat Kohli', 'Serena Williams',
  'Usain Bolt', 'Muhammad Ali (boxer)', 'Shah Rukh Khan', 'Taylor Swift', 'Michael Jackson', 'Spider-Man',
  'Batman', 'Superman', 'Iron Man', 'Wonder Woman', 'Black Panther', 'Harry Potter', 'Darth Vader',
  'Jack Sparrow', 'James Bond',
];

const ATTACKS = [
  'Phishing', 'Spear phishing', 'Ransomware', 'DDoS', 'SQL injection', 'Cross-site scripting', 'Brute force',
  'Credential stuffing', 'Password spraying', 'Man-in-the-middle', 'DNS spoofing', 'Worm', 'Trojan',
  'Keylogger', 'Cryptojacking', 'Insider data theft',
];

describe.each(startingTrees)('starting tree: $name', ({ create, items, maxHeight }) => {
  test('every question has two children, ids are unique, items = questions + 1', () => {
    expect(brokenRules(create())).toEqual([]);
  });

  test('it has the right number of items and is not too high', () => {
    const size = measure(create().root);
    expect(size.items).toBe(items);
    expect(size.questions).toBe(items - 1);
    expect(size.height).toBeLessThanOrEqual(maxHeight);
  });

  test('each call makes a separate tree', () => {
    const first = create();
    deleteItem(first, itemNames(first)[0]);
    expect(measure(create().root).items).toBe(items);
  });
});

test('the trees still hold every item of the first version', () => {
  expect(itemNames(createCharacterTree())).toEqual(expect.arrayContaining(CHARACTERS));
  expect(itemNames(createAttackTree())).toEqual(expect.arrayContaining(ATTACKS));
});

test.each(startingTrees)('$name: no name is used twice, even with other spelling', ({ create }) => {
  const names = itemNames(create()).map(normalise);
  expect(new Set(names).size).toBe(names.length);
  expect(names).not.toContain('');
});

test.each(startingTrees)('$name: no question is asked twice on one path', ({ create }) => {
  const tree = create();
  for (const name of itemNames(tree)) {
    const texts = findItem(tree, name).path.map((step) => step.question.text);
    expect(new Set(texts).size).toBe(texts.length);
  }
});

describe('the list format of the starting data', () => {
  test('a list becomes a tree: question, yes branch, no branch', () => {
    const root = readOutline('Q1?\n  Q2?\n    A\n    B\n  C');
    expect(preorder({ root }).order.map(labelOf)).toEqual(['Q1?', 'Q2?', 'A', 'B', 'C']);
  });

  test.each([
    ['a missing child', 'Q1?\n  A', /ends too early/],
    ['a line too many', 'Q1?\n  A\n  B\n  C', /after the end/],
    ['a wrong indent', 'Q1?\n  A\n    B', /spaces/],
  ])('%s is found', (_, text, message) => expect(() => readOutline(text)).toThrow(message));
});

test('every attack has a note with a first step and a source', () => {
  for (const node of allNodes(createAttackTree())) {
    if (node.kind === 'item') expect(node.note).toMatch(/^.+\nFirst step: .+\nSource: .+$/);
  }
});

describe('search', () => {
  test('returns the path of questions and answers', () => {
    const { item: found, path } = findItem(sevenNodeTree(), 'C');
    expect(found?.name).toBe('C');
    expect(path.map((step) => [step.question.text, step.branch])).toEqual([['Q1', 'no'], ['Q3', 'yes']]);
  });

  test('ignores case and extra spaces', () => {
    expect(findItem(createCharacterTree(), '  iron   MAN ').item?.name).toBe('Iron Man');
  });

  test('ignores accents and hyphens', () => {
    expect(findItem(createCharacterTree(), 'pele').item?.name).toBe('Pelé');
    expect(findItem(createCharacterTree(), 'spiderman').item?.name).toBe('Spider-Man');
  });

  test('keeps Urdu names apart', () => {
    expect(normalise('عمران خان')).not.toBe('');
    expect(normalise('عمران خان')).not.toBe(normalise('بابر اعظم'));
  });

  test('suggests full names for a part of a name', () => {
    expect(similarNames(createCharacterTree(), 'messi', 5)).toEqual(['Lionel Messi']);
    expect(similarNames(createCharacterTree(), 'me', 5)).toEqual([]); // too short to be useful
  });

  test('visits all 2n - 1 nodes when the name is missing', () => {
    const { item: found, path, steps } = findItem(createCharacterTree(), 'Nobody');
    expect(found).toBeNull();
    expect(path).toEqual([]);
    expect(steps.length).toBe(2 * 819 - 1);
  });
});

describe('insert', () => {
  test('at a normal leaf: only the parent link changes', () => {
    const tree = sevenNodeTree();
    const { item: rejected, path } = findItem(tree, 'B');
    const { question } = insertItem(tree, rejected!, path[path.length - 1], { name: 'E' }, 'Is it E?', 'yes');
    expect(toPreorderList(tree).map((node) => (node.kind === 'item' ? node.name : node.text)))
      .toEqual(['Q1', 'Q2', 'A', 'Is it E?', 'E', 'B', 'Q3', 'C', 'D']);
    expect(question.no).toBe(rejected); // the same object, not a copy
    expect(brokenRules(tree)).toEqual([]);
  });

  test('when the root is the only leaf', () => {
    const tree: Tree = { root: item('A') };
    const { question } = insertItem(tree, tree.root as any, null, { name: 'B' }, 'Is it B?', 'no');
    expect(tree.root).toBe(question);
    expect(labelOf(question.yes)).toBe('A');
    expect(labelOf(question.no)).toBe('B');
    expect(brokenRules(tree)).toEqual([]);
  });
});

describe('delete', () => {
  test('the parent is the root: the sibling becomes the root', () => {
    const tree: Tree = { root: ask('q1', 'Q1', item('A'), ask('q2', 'Q2', item('B'), item('C'))) };
    expect(deleteItem(tree, 'A').status).toBe('deleted');
    expect(preorder(tree).order.map(labelOf)).toEqual(['Q2', 'B', 'C']);
  });

  test('the sibling is a subtree: the whole subtree moves up', () => {
    const tree: Tree = {
      root: ask('q1', 'Q1', ask('q2', 'Q2', item('A'), ask('q3', 'Q3', item('B'), item('C'))), item('D')),
    };
    expect(deleteItem(tree, 'A').status).toBe('deleted');
    expect(preorder(tree).order.map(labelOf)).toEqual(['Q1', 'Q3', 'B', 'C', 'D']);
    expect(brokenRules(tree)).toEqual([]);
  });

  test('the last item is refused', () => {
    const tree: Tree = { root: item('A') };
    expect(deleteItem(tree, 'A').status).toBe('last-item');
    expect(itemNames(tree)).toEqual(['A']);
  });

  test('an unknown name changes nothing', () => {
    const tree = sevenNodeTree();
    expect(deleteItem(tree, 'Z').status).toBe('not-found');
    expect(tree).toEqual(sevenNodeTree());
  });
});

describe('traversals of the 7-node tree, against orders written by hand', () => {
  const labels = (traversal: Traversal) => traversal.order.map(labelOf).join(' ');

  test('preorder', () => expect(labels(preorder(sevenNodeTree()))).toBe('Q1 Q2 A B Q3 C D'));
  test('inorder', () => expect(labels(inorder(sevenNodeTree()))).toBe('A Q2 B Q1 C Q3 D'));
  test('postorder', () => expect(labels(postorder(sevenNodeTree()))).toBe('A B Q2 C D Q3 Q1'));
  test('level order', () => expect(labels(levelOrder(sevenNodeTree()))).toBe('Q1 Q2 Q3 A B C D'));

  test('the output steps follow the same order as the result', () => {
    for (const traverse of [preorder, inorder, postorder, levelOrder]) {
      const { order, steps } = traverse(createCharacterTree());
      const outputs = steps.filter((step) => step.action === 'output').map((step) => step.nodeId);
      expect(outputs).toEqual(order.map((node) => node.id));
    }
  });

  test('the queue of the level order holds the next nodes', () => {
    expect(levelOrder(sevenNodeTree()).steps[1].waiting).toEqual(['q3', 'i-a', 'i-b']);
  });
});

test('measure: height, counts and total depth', () => {
  expect(measure(sevenNodeTree().root)).toEqual({ items: 4, questions: 3, height: 2, totalDepth: 8 });
  expect(measure(item('A'))).toEqual({ items: 1, questions: 0, height: 0, totalDepth: 0 });
});

describe('save and load', () => {
  test.each(startingTrees)('$name: load(save(tree)) is identical', ({ name, create }) => {
    const tree = create();
    expect(fromJson(toJson(tree, name), name)).toEqual(tree);
  });

  const file = (nodes: unknown) => JSON.stringify({ format: 'guesstree', version: 1, name: 'x', nodes });
  const q = { kind: 'question', id: 'q', text: 'Q?' };
  const a = { kind: 'item', id: 'a', name: 'A' };
  const b = { kind: 'item', id: 'b', name: 'B' };

  test('a small good file is accepted', () => {
    expect(brokenRules(fromJson(file([q, a, b]), 'x'))).toEqual([]);
  });

  test.each([
    ['not JSON', '{oops', /not valid JSON/],
    ['JSON that is null', 'null', /not a GuessTree file/],
    ['another format', '{"nodes":[]}', /not a GuessTree file/],
    ['the wrong tree', JSON.stringify({ format: 'guesstree', version: 1, name: 'y', nodes: [a] }), /is for "y"/],
    ['nodes is not a list', file('abc'), /no list of nodes/],
    ['an empty list', file([]), /ends too early/],
    ['a question with one child', file([q, a]), /ends too early/],
    ['extra nodes', file([q, a, b, { ...a, id: 'c', name: 'C' }]), /extra nodes/],
    ['a repeated id', file([q, a, { ...b, id: 'a' }]), /used twice/],
    ['a repeated name', file([q, a, { ...b, name: ' a ' }]), /in the file twice/],
    ['an unknown kind', file([{ kind: 'cat', id: 'c' }]), /neither/],
    ['a node that is null', file([null]), /no id/],
    ['a blank name', file([{ ...a, name: '  ' }]), /no name/],
    ['a missing question text', file([{ kind: 'question', id: 'q' }, a, b]), /no text/],
    ['a note that is not text', file([{ ...a, note: 5 }]), /not text/],
  ])('rejects %s', (_, text, message) => {
    expect(() => fromJson(text, 'x')).toThrow(message);
  });

  test('a copy shares no nodes with the original', () => {
    const tree = sevenNodeTree();
    const copy = copyTree(tree);
    expect(copy).toEqual(tree);
    deleteItem(copy, 'A');
    expect(tree).toEqual(sevenNodeTree());
  });
});

describe('layout', () => {
  test.each(startingTrees)('$name: top to bottom is the inorder, and no two nodes share a place', ({ create }) => {
    const tree = create();
    const { nodes, rows, height } = layoutTree(tree);
    const topToBottom = [...nodes].sort((a, b) => a.row - b.row).map((placed) => placed.node.id);
    expect(topToBottom).toEqual(inorder(tree).order.map((node) => node.id));
    expect(new Set(nodes.map((placed) => placed.row)).size).toBe(nodes.length);
    expect(rows).toBe(measure(tree.root).items);
    expect(height).toBe(measure(tree.root).height);
  });

  test('a closed question takes one row and counts the items below it', () => {
    const { nodes, rows } = layoutTree(sevenNodeTree(), new Set(['q1', 'q3'])); // Q2 is closed
    expect(nodes.map((placed) => [labelOf(placed.node), placed.row, placed.hidden]))
      .toEqual([['Q2', 0, 2], ['Q1', 0.5, 0], ['C', 1, 0], ['Q3', 1.5, 0], ['D', 2, 0]]);
    expect(rows).toBe(3);
  });

  test('nodes in the same column are far enough apart for boxes two rows high', () => {
    const { nodes } = layoutTree(createCharacterTree());
    const lowest = new Map<number, (typeof nodes)[number]>(); // the last node seen in each column, from top to bottom
    for (const node of nodes) {
      const above = lowest.get(node.depth);
      if (above !== undefined) {
        const halfHeights = (above.node.kind === 'question' ? 1 : 0.5) + (node.node.kind === 'question' ? 1 : 0.5);
        expect(node.row - above.row).toBeGreaterThanOrEqual(halfHeights);
      }
      lowest.set(node.depth, node);
    }
  });
});

test('1,000 random insert and delete sequences keep the tree correct', () => {
  // A small random number generator with a fixed seed, so a failure can be repeated.
  let seed = 2024;
  const random = (limit: number) => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return Math.floor((seed / 2147483648) * limit);
  };

  let inserts = 0;
  let deletes = 0;
  let refused = 0;
  for (let sequence = 0; sequence < 1000; sequence++) {
    const tree: Tree = sequence % 2 === 0 ? { root: item('Start') } : sevenNodeTree();
    let expected = measure(tree.root).items;

    for (let step = 0; step < 20; step++) {
      const names = itemNames(tree);
      const target = names[random(names.length)];
      if (random(2) === 0) {
        const { item: leaf, path } = findItem(tree, target);
        const parent: PathStep | null = path.length === 0 ? null : path[path.length - 1];
        const name = `New ${sequence}-${step}`;
        insertItem(tree, leaf!, parent, { name }, `Is it ${name}?`, random(2) === 0 ? 'yes' : 'no');
        expected += 1;
        inserts += 1;
        expect(findItem(tree, name).item).not.toBeNull();
      } else {
        const { status } = deleteItem(tree, target);
        if (names.length === 1) {
          expect(status).toBe('last-item');
          refused += 1;
        } else {
          expect(status).toBe('deleted');
          expect(findItem(tree, target).item).toBeNull();
          expected -= 1;
          deletes += 1;
        }
      }
      expect(brokenRules(tree)).toEqual([]);
      expect(measure(tree.root).items).toBe(expected);
    }
  }
  console.log(`random test: ${inserts} inserts, ${deletes} deletes, ${refused} refused deletes of the last item`);
  expect(inserts + deletes + refused).toBe(20000);
  expect(refused).toBeGreaterThan(0);
});
