// report.ts - writes deliverables/GuessTree-Report.docx.
// Run with: npm run report. Names come from team.json and numbers from deliverables/results.json.

import { readFileSync } from 'node:fs';
import { TableOfContents } from 'docx';
import type { FileChild } from 'docx';
import { big, bullet, centred, code, excerpt, h1, h2, p, picture, results, space, table, tableCaption, team, writeDocument } from './docx-kit.ts';

const DIAGRAMS = 'deliverables/diagrams';
const SHOTS = 'deliverables/screenshots';
const TREE = 'src/core/tree.ts';
const GAME = 'src/core/game.ts';

const { characters, attacks, ironMan, afterTenLearned, chain, rotation, tests, browser } = results;
const round = (value: number) => Number(value.toFixed(2)).toString();

const cover: FileChild[] = [
  space(500),
  centred(team.project, 60, true, 60),
  centred(team.subtitle, 28, false, 260),
  centred(`${team.course} group project   |   ${team.courseCode}   |   Section ${team.section}`, 22),
  centred(`Submitted to: ${team.lecturer}`, 22),
  centred(`Date: ${team.submissionDate}`, 22, false, 260),
  table([['Name', 'Roll number'], ...team.members.map((member) => [member.name, member.roll])], [0.6, 0.4]),
  space(200),
  new TableOfContents('Contents', { hyperlink: true, headingStyleRange: '1-1' }),
];

const problem: FileChild[] = [
  h1('1. The problem', true),
  p('Sometimes we have to find one item out of many, and we do not know its name. We cannot look it up. All we can do is ask a question that has a yes or no answer, use the answer, and ask again. The problem is to reach the right item with few questions.'),
  p('This happens in real work:'),
  bullet('**Incident triage.** A security team sees symptoms, not the name of the attack. The NIST guide on incident handling says that handlers are responsible for analysing “ambiguous, contradictory, and incomplete symptoms to determine what has happened” [3].'),
  bullet('**Technical support.** A support agent asks “Is the light on?” or “Can other devices connect?”. Each answer removes some of the possible causes.'),
  bullet('**Guessing games.** In Akinator the player thinks of a character and the program asks questions until it makes a guess. A study of the game calls it a version of the “20 questions” game [2].'),
  p('Our project, GuessTree, is inspired by Akinator, but it is not a copy of it. Akinator accepts five answers: yes, no, don’t know, probably and probably not [2]. So it is not a plain yes/no tree. Its makers say that the algorithm is their own creation, and they keep it secret [1]. For this reason we do not say how it works inside.'),
  p(`GuessTree uses one data structure, a binary decision tree, for two jobs. The first is a character game with ${characters.items} characters, from Pakistani cricketers to anime heroes. The second is a triage helper that goes from symptoms to one of ${attacks.items} cyber attacks. Both run on the same code. Only the starting data is different.`),
];

const why: FileChild[] = [
  h1('2. Why a binary decision tree suits it'),
  h2('The structure'),
  p('A binary tree is a tree in which each node has at most two children [6]. In our tree there are two kinds of node. A **question** always has exactly two children: yes on the left and no on the right. An **item** is always a leaf.'),
  ...code(excerpt(TREE, 'export type QuestionNode', 'export type TreeNode')),
  ...picture(`${DIAGRAMS}/structure.png`, 3.1, 'Figure 1. A small decision tree. Boxes are questions and rounded shapes are items.', 'Root question Fictional, with Superhero and Sport below it, and four items as leaves'),
  p('Because every question has two children, `n` items always need exactly `n - 1` questions, which gives `2n - 1` nodes. Our tests check this rule after every change. The **height** `h` is the number of questions on the longest path from the root to an item.'),
  p('This is not a binary search tree. In a binary search tree the left side holds smaller keys and the right side holds larger keys [6]. Our tree has no keys to compare. It is ordered by questions.'),
  h2('Each answer discards a whole branch'),
  p(`After one answer, everything on the other side can be ignored. Table 1 shows a real run of our program in which the player is thinking of Iron Man. ${ironMan.length} answers reduce ${characters.items} characters to one.`),
  table(
    [['Question', 'Answer', 'Characters left'], ...ironMan.map((step: any) => [step.question, step.answer === 'yes' ? 'Yes' : 'No', String(step.left)])],
    [0.66, 0.14, 0.2], { numbers: [2] },
  ),
  tableCaption('Table 1. Characters that are still possible after each answer.'),
  p(`There is also a limit. One yes/no question has two possible results, two questions have at most four, and \`k\` questions can separate at most \`2^k\` items. So ${characters.items} items need a height of at least ${characters.smallestHeight}. Our character tree has height ${characters.height}, which is ${characters.height - characters.smallestHeight} more than the minimum, because true facts do not always split a group into equal halves.`),
];

const operations: FileChild[] = [
  h1('3. How the main operations work'),
  p('In this section `n` is the number of items and `h` is the height. The diagrams were drawn by running the real operations on a small tree, and the code is copied from our program.'),

  h2('3.1 Guess'),
  p('Start at the root. Ask the question in the node and move to the yes or no child. When the node is an item, guess it. The number of questions is the depth of that item, so a guess takes **O(h)** time.'),
  ...picture(`${DIAGRAMS}/guess.png`, 5.3, 'Figure 2. Guess: two answers lead from the root to a leaf.', 'Before: the root is current. After yes and yes: Batman is current'),
  ...code(excerpt(GAME, "const branch: Branch = answer === 'no'", 'const next = question[branch];')),

  h2('3.2 “Don’t know”'),
  p('When the player does not know, both branches are still possible. We push the no branch onto a stack and continue into the yes branch. If a guess is rejected later, we pop the newest branch and continue from there. A stack is right for this because the newest open question is the deepest one, so we finish one area before we go back up.'),
  ...picture(`${DIAGRAMS}/unknown.png`, 5.5, 'Figure 3. “Don’t know”: a rejected guess pops the top of the stack.', 'Before: Batman is guessed and two branches wait. After: Bond is guessed and one branch waits'),
  ...code(excerpt(GAME, 'const { question, depth } = pending.pop()!;', 'const path = [')),
  p(`Each level of the path can add at most one branch, so the stack never holds more than \`h\` branches. If every answer is “don’t know”, the game visits the whole tree. In our character tree that means ${characters.allUnknown.questions} questions and ${characters.allUnknown.guesses} guesses, with at most ${characters.allUnknown.highestStack} branches on the stack. The worst case is therefore **O(n)**.`),

  h2('3.3 Learn (insert)'),
  p('This runs when a guess is rejected and the stack is empty. The player gives the right item, a question that separates it from the rejected item, and the answer for the new item. We make a question node with the two items as children. Then the parent of the rejected leaf is pointed at the new question. If that leaf was the root, the root itself is changed.'),
  ...picture(`${DIAGRAMS}/learn.png`, 5.9, 'Figure 4. Learn: the rejected leaf is replaced by a question that holds both items.', 'Before: Bond is a leaf. After: the question Detective has Sherlock and Bond as children'),
  ...code(excerpt(TREE, 'const question: QuestionNode = {', 'parent.question[parent.branch] = question;') + '\n}'),
  p('The relink changes one pointer, so it is **O(1)**. Before that, we check whether the name is already in the tree, ignoring capitals, spaces, hyphens and accents. This check is a search, so it is **O(n)**. If the item exists, nothing is inserted. The program shows its stored path and the first question where the player’s answer was different. If the path included a “don’t know”, the program lists the questions that are not confirmed for the new item.'),

  h2('3.4 Search by name'),
  p('To find an item by its name we use a depth-first search. We visit a node, then its yes subtree, then its no subtree, and keep the current path as we go.'),
  ...picture(`${DIAGRAMS}/search.png`, 5.3, 'Figure 5. Search: the numbers show the order in which nodes are visited.', 'Search for Messi visits six of seven nodes'),
  ...code(excerpt(TREE, "path.push({ question: node, branch: 'yes' });", 'path.pop();')),
  p(`Search is **O(n)**. The name tells us nothing about which branch to take, so no branch can be skipped. In the character tree, a search visits ${round(characters.searchAverageVisits)} of the ${characters.nodes} nodes on average, and all ${characters.searchMissingVisits} when the name is missing.`),

  h2('3.5 Delete'),
  p('First find the item. A question with only one child would break our rule, so the parent question must go too. The sibling of the item takes the place of the parent. The sibling may be a single item or a whole subtree. If the parent was the root, the sibling becomes the new root. The last item cannot be deleted.'),
  ...picture(`${DIAGRAMS}/delete.png`, 5.9, 'Figure 6. Delete: Batman and his question leave, and the sibling subtree moves up.', 'Before: Superhero has Batman and the Detective subtree. After: Detective is directly below the root'),
  ...code([
    excerpt(TREE, 'const sibling = branch', 'if (path.length === 1)').split('\n')[0],
    '// when the parent is the root:',
    excerpt(TREE, 'tree.root = sibling;', 'steps.push').split('\n')[0],
    '// otherwise:',
    excerpt(TREE, 'grandparent.question[grandparent.branch] = sibling;', 'steps.push').split('\n')[0],
  ].join('\n')),
  p('Finding the item is **O(n)** and the relink is **O(1)**.'),

  h2('3.6 Traversals'),
  p('A traversal visits every node once, so each one is **O(n)**. Table 2 shows the order for the tree in Figure 1.'),
  table([
    ['Traversal', 'Order for Figure 1', 'What it is good for here'],
    ['Preorder', 'Fictional? Superhero? Batman Bond Sport? Messi Swift', 'Saving the tree'],
    ['Inorder', 'Batman Superhero? Bond Fictional? Messi Sport? Swift', 'Nothing is sorted. It only matches our drawing from top to bottom'],
    ['Postorder', 'Batman Bond Superhero? Messi Swift Sport? Fictional?', 'Height and item counts, because children finish before their parent'],
    ['Level order', 'Fictional? Superhero? Sport? Batman Bond Messi Swift', 'Listing questions in the order they could be asked. It uses a queue'],
  ], [0.15, 0.43, 0.42], { size: 19 }),
  tableCaption('Table 2. The four traversals.'),
  ...picture(`${DIAGRAMS}/traversals.png`, 4.7, 'Figure 7. The number on each node is its place in the output.', 'The same tree four times, numbered in preorder, inorder, postorder and level order'),
  p('This is the preorder code. The other two recursive traversals only move the output line. `callStack` is kept for the display.', { keepNext: true }),
  ...code(excerpt(TREE, 'callStack.push(node.id);', 'callStack.pop();')),

  h2('3.7 Save and load'),
  p('The tree is saved as its preorder list, and each entry is marked as a question or an item. This is enough to rebuild the tree. After a question we know that its yes subtree comes next and then its no subtree, and an item always ends a branch. A general binary tree would also need markers for missing children, but our questions never have missing children. Both directions are **O(n)**.'),
  ...picture(`${DIAGRAMS}/save.png`, 4.7, 'Figure 8. Save: the links are not stored, because the order of the list is enough.', 'A tree with seven nodes and its preorder list with seven entries'),
  ...code(excerpt(TREE, "if (saved.kind === 'item') return { ...saved };", "return { kind: 'question', id: saved.id")),
  p('The tree is kept in the browser and can be exported to a JSON file and imported again. An imported file is checked first, and a damaged file is refused with a reason. Our starting data is written in the same way: each tree is a list of lines in preorder, and a line that ends with a question mark is a question.'),
];

const outcome: FileChild[] = [
  h1('4. Results'),
  p('We compared the tree with a linear list. The list asks “Is it X?” for each item in turn, so an item in place `i` needs `i` questions and the average is `(n + 1) / 2`. To be fair, the final “Is it X?” is counted for the tree as well. We assume that every item is equally likely and that every answer is right.'),
  table([
    ['', 'Characters', 'Cyber attacks'],
    ['Items / questions', `${characters.items} / ${characters.questions}`, `${attacks.items} / ${attacks.questions}`],
    ['Height (smallest possible)', `${characters.height} (${characters.smallestHeight})`, `${attacks.height} (${attacks.smallestHeight})`],
    ['Average depth of an item', round(characters.averageDepth), round(attacks.averageDepth)],
    ['**Tree:** average questions, with the final guess', round(characters.averageTree), round(attacks.averageTree)],
    ['**List:** average questions', round(characters.averageList), round(attacks.averageList)],
    ['**Tree:** most questions, with the final guess', String(characters.worstTree), String(attacks.worstTree)],
    ['**List:** most questions', String(characters.worstList), String(attacks.worstList)],
  ], [0.56, 0.22, 0.22], { numbers: [1, 2] }),
  tableCaption('Table 3. Results from the program. One full game was played for every item.'),
  p(`For the ${characters.items} characters the tree needs ${round(characters.averageTree)} questions on average and the list needs ${round(characters.averageList)}. The gap grows with \`n\`, because the list grows with \`n\` and an even tree grows with \`log2 n\`. For very few items the list can win: with the four items of Figure 1, the tree needs 3 questions and the list needs 2.5 on average.`),
  p(`**Testing.** All ${tests.total} unit tests pass. They cover every operation, and one of them runs 1,000 random sequences of inserts and deletes and checks the structure after every step. A second script uses the finished app in a real browser, and all ${browser.total} of its checks pass.`),
  p(`A tree with ${characters.nodes} nodes does not fit on one screen. The app opens only the way to the current question and a few levels below it. Each closed branch is one box that shows how many items it holds.`),
  ...picture(`${SHOTS}/play-characters-stack.png`, 5.1, 'Figure 9. The Play view after two “don’t know” answers. Every item is one leaf: green leaves are possible, yellow leaves wait on the stack, and fallen leaves are ruled out.', 'Screenshot of the Play view with the question panel, the pending stack and the tree'),
  ...picture(`${SHOTS}/analysis-characters.png`, 5.1, 'Figure 10. The Analysis view during a race between the tree and the list.', 'Screenshot of the Analysis view with counts, bars and a table'),
];

const limits: FileChild[] = [
  h1('5. Limitations, improvements and alternatives'),
  h2('Limitations'),
  bullet(`**One wrong answer cannot be repaired.** A wrong yes or no leads into the wrong branch, and the right item is no longer below the current node. If a player who thinks of Iron Man answers No to “${ironMan.find((step: any) => step.question.includes('from Marvel?')).question}”, no later answer can reach him.`),
  bullet(`**Learning can make the tree uneven.** New items are added below one leaf. When we taught ten items one after another in the same place, the height went from ${characters.height} to ${afterTenLearned.height}, although ${afterTenLearned.items} items need only ${afterTenLearned.smallestHeight}. In the worst case the height is \`n - 1\`. We built such a tree with ${chain.items} items: its height was ${chain.height} and it needed ${round(chain.averageDepth + 1)} questions on average, which is worse than the list.`),
  bullet('**The answers must be true.** We compared them with encyclopedia articles and marked the ones we are unsure about, but with this many items some mistakes may be left. Phrases such as “known mainly for” are a judgement, and two attacks can share a symptom. The attack helper is a study aid and not a replacement for a real response plan.'),
  h2('Why AVL rotations do not work here'),
  p('An AVL tree is a balanced binary search tree [6]. It repairs its balance with rotations, which change the depth of nodes but keep their relative order [6]. In a search tree this is safe, because only the order of the keys matters. In our tree a rotation moves items below a question that they were never asked.'),
  ...picture(`${DIAGRAMS}/rotation.png`, 5.2, 'Figure 11. After a rotation, a player who thinks of Messi truthfully answers Yes to “Sport?” and reaches Babar.', 'Before and after a right rotation at the root'),
  p(`We tried this in our real tree with one rotation at “${rotation.at}”. It moved ${rotation.moved} characters from other countries below the first question for people from Pakistan, “${rotation.risen}”. ${rotation.lost} of them are athletes, so they truthfully answer Yes and end in the branch of Pakistani athletes, where they are not stored.`),
  h2('Improvements'),
  bullet(`**Rebuild with the best question first.** We could choose the question that splits the items most evenly, then repeat this for each half. This is the idea of information gain, which is used to build decision trees from data [7]. It needs the answer of every item to every question. For our characters that is ${characters.items} × ${characters.questions} = ${big(characters.items * characters.questions)} answers, but the tree stores only the answers on each item’s own path, which is ${big(characters.averageDepth * characters.items)}. The missing answers would have to be collected first.`),
  bullet('**Let the player go back.** A Back button would allow a wrong answer to be changed during the game. Our program does not have one yet.'),
  h2('Alternatives'),
  table([
    ['Structure', 'Better than our tree', 'Worse than our tree'],
    ['Linear list', 'Very simple. Adding an item needs no question', `Asks ${round(characters.averageList)} questions on average instead of ${round(characters.averageTree)}`],
    ['Scoring every item by how well it matches the answers', 'One wrong answer only lowers the score, so mistakes and “probably” can be handled', 'Needs a table of answers, and O(n) work after each question'],
    ['Hash table', 'Finds an item by name in O(1) on average', 'Cannot choose the next question'],
  ], [0.26, 0.38, 0.36], { size: 20 }),
  tableCaption('Table 4. What could be used instead.'),
  p('A hash table could be added next to the tree, so that search and the duplicate check no longer visit every node. The tree would still be needed to choose the questions.'),
];

const ending: FileChild[] = [
  h1('6. Conclusion'),
  p(`A binary decision tree fits this problem because its shape is the process itself: one node is one question, and one step down is one answer. With ${characters.items} characters it needs ${round(characters.averageTree)} questions on average, and a list needs ${round(characters.averageList)}. Learning and deleting change only one link. The tree has clear limits. It cannot recover from a wrong answer, it can become uneven, and it cannot be balanced by rotations. For a system that must accept mistakes, scoring all items would be a better choice, at a higher cost for each question.`),
  h1('References'),
  p('[1] Akinator. “Everything you’ve always wanted to know about Akinator” (official FAQ). https://en.akinator.com/content/6/everything-you-ve-always-wanted-to-know-about-akinator'),
  p('[2] G. Sasson and Y. N. Kenett. “A Mirror to Human Question Asking: Analyzing the Akinator Online Question Game.” Big Data and Cognitive Computing, 7(1), 26, 2023. https://www.mdpi.com/2504-2289/7/1/26 (accessed 30 December 2026)'),
  p('[3] P. Cichonski, T. Millar, T. Grance and K. Scarfone. Computer Security Incident Handling Guide. NIST SP 800-61 Rev. 2, 2012. Withdrawn in April 2025 and replaced by Rev. 3. https://csrc.nist.gov/pubs/sp/800/61/r2/final (accessed 30 December 2026)'),
  p('[4] MITRE. ATT&CK for Enterprise, the techniques named in the app. https://attack.mitre.org (accessed 30 December 2026)'),
  p('[5] OWASP Foundation. Pages on SQL injection, cross-site scripting, credential stuffing, password spraying and manipulator-in-the-middle attacks. https://owasp.org/www-community/attacks/ (accessed 30 December 2026)'),
  p('[6] P. E. Black (ed.). Dictionary of Algorithms and Data Structures, NIST. Entries “binary tree”, “binary search tree”, “AVL tree” and “rotation”. https://xlinux.nist.gov/dads/ (accessed 30 December 2026)'),
  p('[7] J. R. Quinlan. “Induction of Decision Trees.” Machine Learning, 1(1), 81–106, 1986. https://doi.org/10.1007/BF00116251'),
  p('The questions and notes in the attack helper are based on [4], [5] and NIST guidance. Each note in the app names its own source.'),
  h1('Contributions'),
  table([['Name', 'Roll number', 'Contribution'], ...team.members.map((member) => [member.name, member.roll, member.contribution])], [0.32, 0.22, 0.46]),
];

const listing = (file: string): FileChild[] => [h2(file), ...code(readFileSync(file, 'utf8'), 15)];

const appendix: FileChild[] = [
  h1('Appendix: program code', true),
  p('This is the complete engine and the code that reads the starting data. The interface and the data itself are in the project folder.'),
  ...listing(TREE),
  ...listing(GAME),
  ...listing('src/core/layout.ts'),
  ...listing('src/data/build.ts'),
];

await writeDocument('deliverables/GuessTree-Report.docx', 'GuessTree report', [
  ...cover, ...problem, ...why, ...operations, ...outcome, ...limits, ...ending, ...appendix,
]);
