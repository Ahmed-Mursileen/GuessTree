// diagrams.ts - draws the before-and-after diagrams for the report, slides and viva sheet.
// Run with: npm run diagrams. Each picture is made by running the real operation on a small tree.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { answerGuess, answerQuestion, startGame } from '../src/core/game.ts';
import type { Game } from '../src/core/game.ts';
import { layoutTree } from '../src/core/layout.ts';
import { copyTree, deleteItem, findItem, inorder, insertItem, labelOf, levelOrder, postorder, preorder, toPreorderList } from '../src/core/tree.ts';
import type { ItemNode, Traversal, Tree, TreeNode } from '../src/core/tree.ts';
import { item } from '../src/data/build.ts';
import { openBrowser } from './browser.ts';

const FOLDER = 'deliverables/diagrams';

/** A question with a short id, so that the drawings can name it. */
const ask = (id: string, text: string, yes: TreeNode, no: TreeNode): TreeNode => ({ kind: 'question', id, text, yes, no });

type Look = 'plain' | 'path' | 'now' | 'wait' | 'new' | 'gone' | 'bad';
type NodeLook = { look: Look; badge?: string };
type Looks = Map<string, NodeLook>;

const COLOURS: Record<Look, { fill: string; line: string; text: string; dash?: string; width: number }> = {
  plain: { fill: '#ffffff', line: '#465564', text: '#14202b', width: 2 },
  path: { fill: '#dfecf9', line: '#0b5cad', text: '#14202b', width: 4 },
  now: { fill: '#14202b', line: '#14202b', text: '#ffffff', width: 4 },
  wait: { fill: '#fff1dc', line: '#a34a00', text: '#14202b', width: 3, dash: '8 5' },
  new: { fill: '#e2f3e8', line: '#17663a', text: '#14202b', width: 4 },
  gone: { fill: '#ffffff', line: '#a3201a', text: '#a3201a', width: 3, dash: '3 5' },
  bad: { fill: '#fdeae8', line: '#a3201a', text: '#a3201a', width: 4 },
};

const COLUMN = 134; // pixels between two neighbouring items
const LEVEL = 96; // pixels between two levels
const BOX = 40;
const TOP = 50; // space for the caption

const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

type Panel = { svg: string; width: number; height: number };

/** Draws a small tree from the top down. The places come from the same layout.ts as the app. */
function drawTree(tree: Tree, caption: string, looks: Looks = new Map(), stack?: string[]): Panel {
  const { nodes, rows, height } = layoutTree(tree);
  const x = (row: number) => row * COLUMN + COLUMN / 2;
  const y = (depth: number) => TOP + depth * LEVEL + BOX / 2 + 12;
  const byId = new Map(nodes.map((placed) => [placed.node.id, placed]));
  const parts = [`<text x="4" y="26" font-size="23" font-weight="700" fill="#14202b">${escape(caption)}</text>`];

  for (const child of nodes) {
    const parent = child.parentId === null ? undefined : byId.get(child.parentId);
    if (parent === undefined) continue;
    const look = looks.get(child.node.id)?.look ?? 'plain';
    const colour = COLOURS[look === 'now' ? 'path' : look];
    const fromY = y(parent.depth) + BOX / 2;
    const toY = y(child.depth) - BOX / 2;
    const middleX = (x(parent.row) + x(child.row)) / 2;
    const middleY = (fromY + toY) / 2;
    parts.push(
      `<line x1="${x(parent.row)}" y1="${fromY}" x2="${x(child.row)}" y2="${toY}" stroke="${colour.line}" stroke-width="${colour.width}" stroke-dasharray="${colour.dash ?? ''}"/>`,
      `<text x="${middleX}" y="${middleY + 7}" font-size="19" text-anchor="middle" fill="#14202b" stroke="#ffffff" stroke-width="7" paint-order="stroke">${child.branch === 'yes' ? 'Yes' : 'No'}</text>`,
    );
  }

  for (const { node, row, depth } of nodes) {
    const { look, badge } = looks.get(node.id) ?? { look: 'plain' as Look };
    const colour = COLOURS[look];
    const label = labelOf(node);
    const width = Math.min(COLUMN - 6, label.length * 12 + 24);
    parts.push(
      `<rect x="${x(row) - width / 2}" y="${y(depth) - BOX / 2}" width="${width}" height="${BOX}" rx="${node.kind === 'item' ? BOX / 2 : 5}" fill="${colour.fill}" stroke="${colour.line}" stroke-width="${colour.width}" stroke-dasharray="${colour.dash ?? ''}"/>`,
      `<text x="${x(row)}" y="${y(depth) + 7}" font-size="21" text-anchor="middle" fill="${colour.text}" font-weight="${look === 'plain' ? 500 : 700}">${escape(label)}</text>`,
    );
    if (badge !== undefined) {
      const badgeWidth = badge.length * 10.5 + 14;
      const left = x(row) + width / 2 - badgeWidth / 2 - 4;
      parts.push(
        `<rect x="${left}" y="${y(depth) - BOX / 2 - 15}" width="${badgeWidth}" height="24" rx="4" fill="#14202b" stroke="#ffffff" stroke-width="2"/>`,
        `<text x="${left + badgeWidth / 2}" y="${y(depth) - BOX / 2 + 3}" font-size="17" font-weight="700" text-anchor="middle" fill="#ffffff">${badge}</text>`,
      );
    }
  }

  const width = Math.max(rows * COLUMN, caption.length * 11.5);
  let bottom = y(height) + BOX / 2 + 8;

  if (stack !== undefined) {
    parts.push(`<text x="4" y="${bottom + 32}" font-size="20" font-weight="700" fill="#14202b">Stack:</text>`);
    if (stack.length === 0) parts.push(`<text x="76" y="${bottom + 32}" font-size="20" fill="#14202b">empty</text>`);
    stack.forEach((text, index) => {
      const boxWidth = 196;
      const left = 76 + index * (boxWidth + 8);
      const top = index === stack.length - 1 ? ' (top)' : '';
      parts.push(
        `<rect x="${left}" y="${bottom + 8}" width="${boxWidth}" height="36" fill="#fff1dc" stroke="#a34a00" stroke-width="3" stroke-dasharray="8 5"/>`,
        `<text x="${left + boxWidth / 2}" y="${bottom + 32}" font-size="18" text-anchor="middle" fill="#14202b">${escape(text)}${top}</text>`,
      );
    });
    bottom += 52;
  }
  return { svg: parts.join(''), width, height: bottom };
}

/** Puts panels side by side, with an arrow between them when they are "before" and "after". */
function sideBySide(panels: Panel[], arrow = true): Panel {
  const gap = arrow ? 92 : 40;
  const height = Math.max(...panels.map((panel) => panel.height));
  let left = 0;
  const parts: string[] = [];
  panels.forEach((panel, index) => {
    if (index > 0 && arrow) {
      const y = TOP + 80;
      parts.push(`<path d="M ${left - gap + 22} ${y} h 40 m -14 -11 l 14 11 l -14 11" fill="none" stroke="#14202b" stroke-width="5"/>`);
    }
    parts.push(`<g transform="translate(${left} 0)">${panel.svg}</g>`);
    left += panel.width + gap;
  });
  return { svg: parts.join(''), width: left - gap, height };
}

function above(first: Panel, second: Panel): Panel {
  const gap = 22;
  return {
    svg: `${first.svg}<g transform="translate(0 ${first.height + gap})">${second.svg}</g>`,
    width: Math.max(first.width, second.width),
    height: first.height + gap + second.height,
  };
}

/** The preorder list that is saved, one marked entry per line. */
function drawList(tree: Tree, caption: string): Panel {
  const list = toPreorderList(tree);
  const rows = list.map((saved, index) => {
    const isQuestion = saved.kind === 'question';
    const y = TOP + 4 + index * 34;
    return `<rect x="4" y="${y}" width="330" height="30" fill="${isQuestion ? '#dfecf9' : '#ffffff'}" stroke="#465564" stroke-width="1.5"/>
      <text x="16" y="${y + 21}" font-size="19" fill="#14202b"><tspan font-weight="700">${index + 1}  ${saved.kind}</tspan><tspan x="180">${escape(isQuestion ? saved.text : saved.name)}</tspan></text>`;
  });
  const title = `<text x="4" y="26" font-size="23" font-weight="700" fill="#14202b">${escape(caption)}</text>`;
  return { svg: title + rows.join(''), width: 360, height: TOP + 8 + list.length * 34 };
}

// ---------- The small tree used in most diagrams ----------

function smallTree(): Tree {
  return {
    root: ask('q1', 'Fictional?',
      ask('q2', 'Superhero?', item('Batman'), item('Bond')),
      ask('q3', 'Sport?', item('Messi'), item('Swift'))),
  };
}

function gameLooks(game: Game): Looks {
  const looks: Looks = new Map();
  for (const entry of game.path) looks.set(entry.question.id, { look: 'path' });
  for (const branch of game.pending) looks.set(branch.question.no.id, { look: 'wait' });
  for (const rejected of game.rejected) looks.set(rejected.id, { look: 'gone' });
  looks.set(game.current.id, { look: 'now' });
  return looks;
}

const stackOf = (game: Game) => game.pending.map((branch) => `No of ${labelOf(branch.question)}`);

function placesOf(traversal: Traversal): Looks {
  return new Map(traversal.order.map((node, index) => [node.id, { look: 'path' as Look, badge: String(index + 1) }]));
}

const pictures: Record<string, Panel> = {};

pictures.structure = drawTree(smallTree(), '4 items, 3 questions, height 2');

{
  const tree = smallTree();
  const start = startGame(tree);
  const end = answerQuestion(answerQuestion(start, 'yes'), 'yes');
  pictures.guess = sideBySide([
    drawTree(tree, 'Before: at the root', gameLooks(start)),
    drawTree(tree, 'After Yes, Yes: at a leaf', gameLooks(end)),
  ]);
}

{
  const tree = smallTree();
  const before = answerQuestion(answerQuestion(startGame(tree), 'unknown'), 'unknown');
  const after = answerGuess(before, false);
  pictures.unknown = sideBySide([
    drawTree(tree, 'Before: two "don\'t know"', gameLooks(before), stackOf(before)),
    drawTree(tree, 'After: Batman rejected, pop', gameLooks(after), stackOf(after)),
  ]);
}

function learnSherlock(tree: Tree) {
  const { item: bond, path } = findItem(tree, 'Bond');
  return insertItem(tree, bond as ItemNode, path[path.length - 1], { name: 'Sherlock' }, 'Detective?', 'yes');
}

{
  const tree = smallTree();
  const before = copyTree(tree);
  const { question, item: added } = learnSherlock(tree);
  pictures.learn = sideBySide([
    drawTree(before, 'Before: Bond is rejected', new Map([['i-bond', { look: 'now' }]])),
    drawTree(tree, 'After: a new question holds both', new Map([[question.id, { look: 'new', badge: 'new' }], [added.id, { look: 'new', badge: 'new' }]])),
  ]);
}

{
  const tree = smallTree();
  const { question } = learnSherlock(tree);
  const before = copyTree(tree);
  deleteItem(tree, 'Batman');
  pictures.delete = sideBySide([
    drawTree(before, 'Before: delete Batman', new Map([['i-batman', { look: 'gone' }], ['q2', { look: 'gone' }], [question.id, { look: 'new' }]])),
    drawTree(tree, 'After: the sibling subtree moves up', new Map([[question.id, { look: 'new' }]])),
  ]);
}

{
  const tree = smallTree();
  const { steps } = findItem(tree, 'Messi');
  const visits = steps.filter((step) => step.action === 'visit');
  const looks: Looks = new Map(visits.map((step, index) => [step.nodeId, { look: 'path' as Look, badge: String(index + 1) }]));
  looks.set('i-messi', { look: 'now', badge: String(visits.length) });
  pictures.search = sideBySide([
    drawTree(tree, 'Before: find "messi"'),
    drawTree(tree, `After: found on visit ${visits.length} of 7`, looks),
  ]);
}

{
  const tree = smallTree();
  const panel = (name: string, traversal: Traversal) => drawTree(tree, name, placesOf(traversal));
  pictures.traversals = above(
    sideBySide([panel('Preorder', preorder(tree)), panel('Inorder', inorder(tree))], false),
    sideBySide([panel('Postorder', postorder(tree)), panel('Level order', levelOrder(tree))], false),
  );
}

pictures.save = sideBySide([drawTree(smallTree(), 'Before: a tree with links'), drawList(smallTree(), 'After: a list without links')]);

{
  // An AVL-style right rotation at the root. Messi was never asked "Sport?" on his stored path.
  const tree: Tree = {
    root: ask('p', 'Pakistani?',
      ask('s', 'Sport?', item('Babar'), item('Iqbal')),
      ask('f', 'Fictional?', item('Batman'), item('Messi'))),
  };
  const before = copyTree(tree);
  const oldRoot = tree.root as Extract<TreeNode, { kind: 'question' }>;
  const newRoot = oldRoot.yes as Extract<TreeNode, { kind: 'question' }>;
  oldRoot.yes = newRoot.no;
  newRoot.no = oldRoot;
  tree.root = newRoot;
  // Play Messi with true answers: he is known for sport, so the first answer is Yes.
  const played = answerQuestion(startGame(tree), 'yes');
  if (labelOf(played.current) !== 'Babar') throw new Error('The rotation example no longer goes wrong.');
  pictures.rotation = sideBySide([
    drawTree(before, 'Before: Messi is never asked "Sport?"', new Map([['i-messi', { look: 'new' }]])),
    drawTree(tree, 'After: Messi says Yes and meets Babar', new Map([['s', { look: 'path' }], ['i-babar', { look: 'now' }], ['i-messi', { look: 'bad' }]])),
  ]);
}

// ---------- Turn each drawing into a PNG ----------

const font = readFileSync('node_modules/@fontsource-variable/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2').toString('base64');
const figures = Object.entries(pictures).map(
  ([name, { svg, width, height }]) => `<svg id="${name}" xmlns="http://www.w3.org/2000/svg" width="${width + 12}" height="${height + 6}" viewBox="-6 0 ${width + 12} ${height + 6}">${svg}</svg>`,
);

const browser = await openBrowser();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1600, height: 900 } });
await page.setContent(`<style>
  @font-face { font-family: Diagram; font-weight: 200 800; src: url(data:font/woff2;base64,${font}); }
  body { margin: 0; background: white; font-family: Diagram; } svg { display: block; }
</style>${figures.join('')}`);
await page.evaluate(() => document.fonts.ready);

mkdirSync(FOLDER, { recursive: true });
const sizes: Record<string, { width: number; height: number }> = {};
for (const name of Object.keys(pictures)) {
  await page.locator(`#${name}`).screenshot({ path: `${FOLDER}/${name}.png` });
  sizes[name] = { width: pictures[name].width + 12, height: pictures[name].height + 6 };
}
writeFileSync(`${FOLDER}/sizes.json`, JSON.stringify(sizes, null, 2) + '\n');
await browser.close();
console.log(`${Object.keys(pictures).length} diagrams written to ${FOLDER}`);
