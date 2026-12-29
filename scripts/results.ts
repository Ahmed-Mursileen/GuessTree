// results.ts - runs the engine and the tests, and writes every number the documents use.
// Run with: npm run results. The report, slides and viva sheet read deliverables/results.json.

import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { analyse, playPerfectGame, playWorstGame } from '../src/core/analysis.ts';
import { answerGuess, answerQuestion, learn, startGame } from '../src/core/game.ts';
import { deleteItem, findItem, insertItem, measure, preorder } from '../src/core/tree.ts';
import type { QuestionNode, Tree, TreeNode } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { item } from '../src/data/build.ts';
import { createCharacterTree } from '../src/data/characters.ts';

const average = (numbers: number[]) => numbers.reduce((sum, number) => sum + number, 0) / numbers.length;

function resultsFor(tree: Tree) {
  const numbers = analyse(tree);
  const names = numbers.costs.map((cost) => cost.name);

  // Play one real game per item and count the questions, instead of trusting the formula.
  const played = names.map((name) => playPerfectGame(tree, findItem(tree, name).path));

  // Search for every item by name. The last step only reports the find, so it is not a visit.
  const visited = names.map((name) => findItem(tree, name).steps.filter((step) => step.action === 'visit').length);

  return {
    items: numbers.items,
    questions: numbers.questions,
    nodes: numbers.items + numbers.questions,
    height: numbers.height,
    smallestHeight: numbers.smallestHeight,
    averageDepth: numbers.averageDepth,
    depthCounts: numbers.depthCounts,
    averageTree: average(played),
    worstTree: Math.max(...played),
    averageList: numbers.averageList,
    worstList: numbers.worstList,
    allUnknown: playWorstGame(tree),
    searchAverageVisits: average(visited),
    searchMissingVisits: findItem(tree, 'not in the tree').steps.length,
  };
}

/** How many items are still possible after each right answer on the way to `name`. */
function candidatesLeft(tree: Tree, name: string): { question: string; answer: string; left: number }[] {
  return findItem(tree, name).path.map(({ question, branch }) => ({
    question: question.text,
    answer: branch,
    left: measure(question[branch]).items,
  }));
}

/** Teaches items one after another. Each time the newest item is the last wrong guess. */
function learnMany(tree: Tree, count: number, firstLeaf: string): Tree {
  let leaf = firstLeaf;
  for (let number = 1; number <= count; number++) {
    let game = startGame(tree);
    for (const step of findItem(tree, leaf).path) game = answerQuestion(game, step.branch);
    game = answerGuess(game, false);
    const name = `New ${number}`;
    const result = learn(tree, game, { name, question: `Is it new item ${number}?`, answer: 'yes' });
    if (result.kind !== 'added') throw new Error(`Learning failed: ${result.kind}`);
    leaf = name; // the next player rejects the newest item, so the tree grows in one place
  }
  return tree;
}

function sizeOf(tree: Tree) {
  const { items, height, totalDepth } = measure(tree.root);
  return { items, height, smallestHeight: Math.ceil(Math.log2(items)), averageDepth: totalDepth / items };
}

/**
 * Rotates the question about Pakistan to the right, as an AVL tree would.
 * The people from other countries then stand below the first question about people from Pakistan.
 */
function rotate(tree: Tree) {
  const isPakistan = (node: TreeNode) => node.kind === 'question' && node.text.includes('figure of Pakistan');
  const parent = preorder(tree).order.find((node) => node.kind === 'question' && (isPakistan(node.yes) || isPakistan(node.no))) as QuestionNode;
  const side = isPakistan(parent.yes) ? 'yes' : 'no';
  const old = parent[side] as QuestionNode;
  const risen = old.yes as QuestionNode;
  const world = old.no as QuestionNode;
  if (world.text !== risen.text) throw new Error('Both sides must begin with the same question for this example.');

  // The rotation: three links change.
  old.yes = risen.no;
  risen.no = old;
  parent[side] = risen;

  // Play every person from another country with true answers, and count who is no longer found.
  // Their true answer to the risen question is known, because their own branch begins with the same question.
  let lost = 0;
  for (const answer of ['yes', 'no'] as const) {
    for (const node of preorder({ root: world[answer] }).order) {
      if (node.kind === 'item' && risen[answer] !== old) lost += 1;
    }
  }
  return { at: old.text, risen: risen.text, moved: measure(world).items, lost };
}

// The numbers of the unit tests come from a real run of Vitest.
const testFile = '.vitest-results.json';
execFileSync('npx', ['vitest', 'run', '--reporter=json', `--outputFile=${testFile}`], { stdio: 'ignore' });
const tests = JSON.parse(readFileSync(testFile, 'utf8'));

const browserChecks: { ok: boolean }[] = JSON.parse(readFileSync('deliverables/browser-check.json', 'utf8'));

const results = {
  characters: resultsFor(createCharacterTree()),
  attacks: resultsFor(createAttackTree()),
  ironMan: candidatesLeft(createCharacterTree(), 'Iron Man'),
  ransomware: candidatesLeft(createAttackTree(), 'Ransomware'),
  afterTenLearned: sizeOf(learnMany(createCharacterTree(), 10, 'Batman')),
  chain: sizeOf(learnMany({ root: item('Start') }, 31, 'Start')),
  rotation: rotate(createCharacterTree()),
  tests: { passed: tests.numPassedTests, total: tests.numTotalTests },
  browser: { passed: browserChecks.filter((check) => check.ok).length, total: browserChecks.length },
};

// Undo test: learning an item and deleting it again gives back the tree we started with.
const tree = createCharacterTree();
const before = JSON.stringify(preorder(tree).order[0]);
const { item: hunt, path } = findItem(tree, 'Ethan Hunt');
insertItem(tree, hunt!, path[path.length - 1], { name: 'Hercule Poirot' }, 'Is your character from Belgium?', 'yes');
deleteItem(tree, 'Hercule Poirot');
if (JSON.stringify(preorder(tree).order[0]) !== before) throw new Error('Learn then delete did not restore the tree.');

mkdirSync('deliverables', { recursive: true });
writeFileSync('deliverables/results.json', JSON.stringify(results, null, 2) + '\n');
console.log(`deliverables/results.json written, ${results.tests.passed} of ${results.tests.total} tests passed`);
if (results.tests.passed !== results.tests.total) throw new Error('Some tests failed.');
