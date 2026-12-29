// viva.ts - writes deliverables/GuessTree-Viva-Sheet.docx.
// Run with: npm run viva. Line numbers and key presses are worked out from the current code and tree.

import { Paragraph, TextRun } from 'docx';
import type { FileChild } from 'docx';
import { findItem } from '../src/core/tree.ts';
import type { Tree } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { big, bullet, centred, h1, h2, lineOf, p, picture, results, table, tableCaption, team, writeDocument } from './docx-kit.ts';

const TREE = 'src/core/tree.ts';
const DIAGRAMS = 'deliverables/diagrams';
const { characters, attacks, afterTenLearned, chain, rotation, tests } = results;
const round = (value: number) => Number(value.toFixed(2)).toString();

/** The answer keys that lead to an item, for example "N Y Y". */
function keys(tree: Tree, name: string): string {
  return findItem(tree, name).path.map((step) => (step.branch === 'yes' ? 'Y' : 'N')).join(' ');
}

const line = (text: string) => String(lineOf(TREE, text));

const summary: FileChild[] = [
  centred('GuessTree: viva sheet', 40, true, 60),
  centred(team.members.map((member) => member.name).join('   |   '), 21, false, 160),
  h1('1. One-minute summary'),
  p('GuessTree finds one item out of many by asking yes/no questions. The data structure is a **binary decision tree**. Every question has exactly two children, yes and no. Every item is a leaf. So `n` items always need `n - 1` questions.'),
  p('To guess, we start at the root and follow the answers to a leaf. This is **O(h)**, where `h` is the height. If the player does not know, we push the no branch onto a **stack** and try the yes branch first. If the last guess is wrong and the stack is empty, the program **learns**: it puts a new question where the wrong leaf was. That changes one link, so the relink is **O(1)**.'),
  p(`We use the same code for ${characters.items} characters and for ${attacks.items} cyber attacks. With the characters, the tree needs ${round(characters.averageTree)} questions on average, and a list needs ${round(characters.averageList)}. The main limits are that a wrong answer cannot be repaired and that learning can make the tree uneven.`),
  p(`**To remember:** guess O(h), search O(n), every traversal O(n). Both relinks are O(1), but finding the item to delete and checking for a duplicate are O(n). There are ${tests.total} unit tests.`),
];

const demo: FileChild[] = [
  h1('2. Demo script'),
  p('**Before the demo:** run `npm run build` and then `npm run preview`, open the address it prints, and press **Reset tree** in both modes. Press F11 for full screen. No internet is needed. If someone names a person that is not in the tree, use it for step 5. If something goes wrong, press **Reset tree** and go back to step 1.'),
  table([
    ['Step', 'Do this', 'Say this'],
    ['1', `Characters, Play. Think of Iron Man: ${keys(createCharacterTree(), 'Iron Man')}, then Y`, 'Each answer removes a whole branch. The grey part is ruled out'],
    ['2', 'Play again. Press N D Y D', 'Two “don’t know” answers put two branches on the stack. Yellow leaves are waiting'],
    ['3', `Press ${keys(createCharacterTree(), 'Wasim Akram').split(' ').slice(4).join(' ')}, then N to reject the guess`, 'The guess was wrong, so we pop the top of the stack and continue there'],
    ['4', `Start again. Think of Hercule Poirot: ${keys(createCharacterTree(), 'Ethan Hunt')}, then N to reject Ethan Hunt`, 'He is not in the tree and the stack is empty, so the program must learn'],
    ['5', 'Teach Hercule Poirot with “Is your character from Belgium?”, answer Yes', 'A new question takes the place of the leaf. One link of the old tree changes'],
    ['6', 'Reload the page', 'The tree was saved as a preorder list, so he is still there'],
    ['7', 'Operations, Search, “hercule poirot”, then End', 'Search visits nodes one by one. It is O(n)'],
    ['8', 'Delete, “Hercule Poirot”, then End', 'The sibling, Ethan Hunt, moves up'],
    ['9', 'Run postorder on the small branch, then level order on the whole tree with Turbo', 'Children come out before their parent. Level order goes from left to right'],
    ['10', `Cyber attacks, Play: ${keys(createAttackTree(), 'Ransomware')}, then Y`, 'Same engine, other data. The note gives a first step and its source'],
    ['11', 'Analysis, Start the race', 'The tree is finished while the list is still asking'],
  ], [0.07, 0.47, 0.46], { size: 19 }),
];

const walkthrough: FileChild[] = [
  h1('3. Walkthrough of tree.ts', true),
  p('The file has no React code. Read it in this order.'),
  table([
    ['Line', 'Part', 'What to say'],
    [line('export type QuestionNode'), '`QuestionNode`, `ItemNode`', 'The two kinds of node. `kind` tells them apart. `yes` and `no` are the links'],
    [line('export type Tree ='), '`Tree`', 'A small box with the root in it, so that an operation can replace the root'],
    [line('export type PathStep'), '`PathStep`', 'One move down: the question and the branch. The last step of a path is the parent of the item'],
    [line('export type Step ='), '`Step`', 'A record of what happened, only for the animation'],
    [line('export function newId'), '`newId`, `labelOf`', 'Helpers: a new id that is not used yet, and the text to show for a node'],
    [line('export function normalise'), '`normalise`', 'Makes names equal when only capitals, spaces, hyphens or accents are different'],
    [line('export function findItem'), '`findItem`', 'Depth-first search. Push a step before going down and pop it when nothing was found'],
    [line('export function insertItem'), '`insertItem`', 'Makes the question with both children, then changes the parent link or the root'],
    [line('export function deleteItem'), '`deleteItem`', 'Finds the item, takes its sibling, and links the sibling to the grandparent or the root'],
    [line('function outputStep'), '`outputStep`, `arriveStep`', 'Two short helpers that make the step records for the traversals'],
    [line('export function preorder'), '`preorder`, `inorder`, `postorder`', 'The same recursion. Only the place of the output line changes. `callStack` is only for the display'],
    [line('export function levelOrder'), '`levelOrder`', 'A loop with a queue. `front` moves forward, so taking a node out is O(1)'],
    [line('export function measure'), '`measure`', 'Postorder in use: measure both children, then the parent'],
    [line('export function toPreorderList'), '`toPreorderList`, `fromPreorderList`', 'Save and load. `build` reads one node, and for a question it calls itself twice'],
    [line('export function copyTree'), '`copyTree`', 'Saves and loads in memory. Used to keep the “before” tree for a replay'],
    [line('export function fromJson'), '`fromJson`, `checkNode`', 'Check a file before it is used: format, ids, names, and that the list makes one full tree'],
    [line('export function similarNames'), '`similarNames`', 'Suggestions while typing: “messi” finds Lionel Messi'],
  ], [0.08, 0.32, 0.6], { size: 19 }),
  tableCaption('Line numbers are for the code in this folder.'),
  h2('The other core files'),
  bullet('`game.ts` is one guessing session. `answerQuestion` moves down one level and pushes a branch after a “don’t know”. `answerGuess` ends the game, or pops a branch, or starts learning. `learn` checks for a duplicate and then calls `insertItem`. The first two return a new session and do not change the old one. `learn` changes the tree in place.'),
  bullet('`layout.ts` is an inorder walk. Each item gets the next row, and each question goes half a row below its last yes item.'),
  bullet('`build.ts` in the data folder reads the starting trees. They are written as preorder lists, so `readOutline` works like loading: read one line, and for a question call yourself twice.'),
  bullet('`analysis.ts` works out the numbers for the Analysis view from the current tree.'),
];

const dryRuns: FileChild[] = [
  h1('4. Dry run: insert'),
  p('The program guessed Bond. The player was thinking of Sherlock. The question is “Detective?” and the answer for Sherlock is yes.'),
  ...picture(`${DIAGRAMS}/learn.png`, 5.6, 'The tree before and after the insert.', 'Before and after learning Sherlock'),
  table([
    ['Step', 'What happens', 'Values'],
    ['1', 'The game stopped at a leaf', '`rejected` = Bond, `parent` = (Superhero?, no)'],
    ['2', 'Check for a duplicate', '`findItem` visits all 7 nodes and does not find Sherlock'],
    ['3', 'Make the item', '`item` = Sherlock'],
    ['4', 'Make the question. The answer is yes, so the new item goes left', '`question.yes` = Sherlock, `question.no` = Bond'],
    ['5', '`parent` is not null, so change its link', '`Superhero?.no` was Bond and is now Detective?'],
    ['6', 'Count again', '5 items, 4 questions, 9 nodes. The height went from 2 to 3'],
  ], [0.08, 0.46, 0.46], { size: 19 }),
  tableCaption('If Bond were the only node, parent would be null and step 5 would be tree.root = question.'),

  h1('5. Dry run: delete'),
  p('Delete Batman from the tree that we just made. His sibling is a whole subtree.'),
  ...picture(`${DIAGRAMS}/delete.png`, 5.6, 'The tree before and after the delete.', 'Before and after deleting Batman'),
  table([
    ['Step', 'What happens', 'Values'],
    ['1', 'Find the item', '`path` = (Fictional?, yes), (Superhero?, yes). Three nodes were visited'],
    ['2', 'The last step of the path is the parent', '`parent` = Superhero?, `branch` = yes'],
    ['3', 'The sibling is on the other branch', '`sibling` = `parent.no` = Detective? with Sherlock and Bond'],
    ['4', 'The path has two steps, so there is a grandparent', '`grandparent` = (Fictional?, yes)'],
    ['5', 'Change one link', '`Fictional?.yes` was Superhero? and is now Detective?'],
    ['6', 'Count again', '4 items, 3 questions, 7 nodes. The height went from 3 to 2'],
  ], [0.08, 0.42, 0.5], { size: 19 }),
  tableCaption('If the path had only one step, the parent would be the root and step 5 would be tree.root = sibling.'),
];

const QUESTIONS: [string, string][] = [
  ['Why is this not a binary search tree?', 'A binary search tree compares keys: smaller keys go left and larger keys go right. Our nodes hold questions and items, and there is nothing to compare. Left means yes and right means no.'],
  ['Why is searching by name O(n) and not O(log n)?', 'The tree is ordered by questions. A name does not tell us which branch to take, so we may have to visit every node. Even in a perfectly even tree it is O(n).'],
  ['Why can you not balance it with AVL rotations?', `A rotation moves items below a question that they were never asked. In our tree, one rotation at the Pakistan question moves ${rotation.moved} people from other countries below “${rotation.risen}”. ${rotation.lost} of them, such as Messi, say yes and end in the Pakistani branch. In a search tree this is safe because the order of the keys does not change.`],
  ['What happens after a wrong answer?', 'The game goes into the wrong branch and cannot come back, because we only keep branches after a “don’t know”. It makes wrong guesses and then asks to learn. If the player types a name that exists, we show the first answer that was different.'],
  ['What is the complexity of a guess?', `O(h), one question per level. The height is between ceil(log2 n) for an even tree and n − 1 for a chain. Ours is ${characters.height} for ${characters.items} characters, and the minimum is ${characters.smallestHeight}.`],
  ['Why do n items always need n − 1 questions?', 'Start with one item and no questions. Every insert adds one item and one question. Every delete removes one of each. So the difference is always one.'],
  ['Why do you use a stack for “don’t know” and not a queue?', 'The newest open question is the deepest one. With a stack we finish the area we are in before we go back up. A queue would jump back to the top first.'],
  ['How large can the stack get, and what is the worst case?', `At most h branches, one for each level of the path. If every answer is “don’t know”, the whole tree is visited, which is O(n). In our test it was ${characters.allUnknown.questions} questions and ${characters.allUnknown.guesses} guesses.`],
  ['If the relink is O(1), is learning O(1)?', 'Only the relink is. Before it, we search for a duplicate name, and that is O(n).'],
  ['What if the rejected leaf is the root?', 'Then there is no parent. The parent is null and we set tree.root to the new question. A test covers this case.'],
  ['When you delete an item, why does the parent question go too?', 'It would have only one child, and that breaks our rule that every question has two. It would also be useless, because it separates nothing. The sibling takes its place, even when it is a whole subtree.'],
  ['What if you delete a child of the root, or the last item?', 'For a child of the root, the sibling becomes the new root. The last item is refused, because a tree with no items has nothing to guess.'],
  ['Why is preorder alone enough to rebuild the tree?', 'Each entry says if it is a question or an item. A question is always followed by its two subtrees, and an item always ends a branch. A general binary tree can have missing children, so it needs null markers or a second traversal.'],
  ['What do you use postorder for?', 'Height and item counts. A parent needs the results of both children, and in postorder the children finish first. The function measure works this way.'],
  ['Does inorder give sorted output?', 'Not here. That is true for a binary search tree. In our tree, inorder only matches the drawing from top to bottom.'],
  ['Where is the stack in your recursive traversals?', 'The language keeps a call stack, and its depth is at most h + 1. We copy it into callStack only to show it on the screen. Level order does not use recursion. It uses a queue.'],
  ['What happens to the tree after a lot of learning?', `It can become uneven. Ten items taught in one place took the height from ${characters.height} to ${afterTenLearned.height}. The worst case is n − 1. We built a chain of ${chain.items} items with height ${chain.height}, and on average it was slower than a list.`],
  ['How could you make the tree even again?', `Rebuild it with the question that splits the items best, then repeat for each half. This is information gain. It needs every item’s answer to every question, which is ${big(characters.items * characters.questions)} answers. We store only ${big(characters.averageDepth * characters.items)}.`],
  ['Why not use a hash table or a list?', 'A hash table finds a name in O(1) on average, but it cannot choose the next question. A list has to ask “Is it X?” for each item. Scoring every item would accept mistakes, but it costs O(n) after each question.'],
  ['Is this how Akinator works?', 'We do not know. Its makers keep the algorithm secret. It also accepts five answers, so it is not a plain yes/no tree. Our project is only inspired by it.'],
];
if (QUESTIONS.length !== 20) throw new Error(`There are ${QUESTIONS.length} questions, not 20.`);

const questions: FileChild[] = [
  h1('6. Twenty likely questions'),
  ...QUESTIONS.flatMap(([question, answer], index) => [
    new Paragraph({ keepNext: true, spacing: { before: 100, after: 20 }, children: [new TextRun({ text: `${index + 1}. ${question}`, bold: true })] }),
    p(answer),
  ]),
];

await writeDocument('deliverables/GuessTree-Viva-Sheet.docx', 'GuessTree viva sheet', [...summary, ...demo, ...walkthrough, ...dryRuns, ...questions]);
