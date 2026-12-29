// slides.ts - writes deliverables/GuessTree-Slides.pptx.
// Run with: npm run slides. Names come from team.json and numbers from deliverables/results.json.

import { readFileSync } from 'node:fs';
import JSZip from 'jszip';
import PptxGenJSModule from 'pptxgenjs';
import { big, results, team, writeZip } from './docx-kit.ts';

// The package is CommonJS, so Node may put the class one level deeper.
const PptxGenJS = ((PptxGenJSModule as any).default ?? PptxGenJSModule) as typeof PptxGenJSModule;

const FILE = 'deliverables/GuessTree-Slides.pptx';
const DIAGRAMS = 'deliverables/diagrams';
const SHOTS = 'deliverables/screenshots';
const { characters, attacks, ironMan, afterTenLearned } = results;
const round = (value: number) => Number(value.toFixed(2)).toString();

// The same colours as the app.
const THEME: Record<string, string> = {
  dk1: '14202B', lt1: 'FFFFFF', dk2: '465564', lt2: 'EDF1F4', accent1: '0B5CAD', accent2: 'A34A00',
  accent3: '17663A', accent4: 'A3201A', accent5: '8A97A3', accent6: 'DFECF9', hlink: '0B5CAD', folHlink: '465564',
};

const pres = new PptxGenJS();
pres.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 inches
pres.title = 'GuessTree';
pres.author = team.members.map((member) => member.name).join(', ');
pres.theme = { headFontFace: 'Calibri', bodyFontFace: 'Calibri' };
const C = pres.SchemeColor;

const LEFT = 0.6;
const WIDTH = 12.13;

pres.defineSlideMaster({
  title: 'Cover',
  background: { color: C.text1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: LEFT, y: 1.3, w: WIDTH, h: 1.2, fontSize: 66, bold: true, color: C.background1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
    { placeholder: { options: { name: 'subtitle', type: 'body', x: LEFT, y: 2.5, w: WIDTH, h: 0.7, fontSize: 26, color: C.background1, align: 'left', valign: 'top', margin: 0 }, text: '' } },
  ],
});
pres.defineSlideMaster({
  title: 'Content',
  background: { color: C.background1 },
  objects: [
    { placeholder: { options: { name: 'title', type: 'title', x: LEFT, y: 0.4, w: WIDTH, h: 0.8, fontSize: 38, bold: true, color: C.text1, align: 'left', valign: 'middle', margin: 0 }, text: '' } },
  ],
  slideNumber: { x: 12.3, y: 6.98, w: 0.5, h: 0.3, fontSize: 12, color: C.text2, align: 'right' },
});

type Slide = ReturnType<typeof pres.addSlide>;

function contentSlide(title: string, notes: string): Slide {
  const slide = pres.addSlide({ masterName: 'Content' });
  slide.addText(title, { placeholder: 'title' });
  slide.addNotes(notes);
  return slide;
}

/** A diagram or screenshot, scaled to the given width. */
function image(slide: Slide, path: string, x: number, y: number, w: number, alt: string): number {
  const data = readFileSync(path);
  const h = (w * data.readUInt32BE(20)) / data.readUInt32BE(16); // a PNG stores its size at the start
  slide.addImage({ data: `image/png;base64,${data.toString('base64')}`, x, y, w, h, altText: alt, objectName: alt });
  return h;
}

/** A short bold fact with one line below it. */
function fact(slide: Slide, x: number, y: number, w: number, head: string, body: string): void {
  slide.addText(
    [
      { text: head, options: { fontSize: 24, bold: true, color: C.accent1, breakLine: true } },
      { text: body, options: { fontSize: 18, color: C.text1 } },
    ],
    { x, y, w, h: 1.15, margin: 0, valign: 'top', isTextBox: true, objectName: head },
  );
}

/** A table with a dark header row. */
function slideTable(slide: Slide, rows: string[][], x: number, y: number, widths: number[], rowHeight: number, fontSize = 18): void {
  const cells = rows.map((row, rowIndex) => row.map((text, column) => ({
    text,
    options: {
      bold: rowIndex === 0 || column === 0,
      color: rowIndex === 0 ? C.background1 : C.text1,
      fill: { color: rowIndex === 0 ? C.text1 : rowIndex % 2 === 0 ? C.background2 : C.background1 },
    },
  })));
  slide.addTable(cells, {
    x, y, w: widths.reduce((sum, width) => sum + width, 0), colW: widths, rowH: rowHeight, fontSize, valign: 'middle',
    margin: [0.06, 0.12, 0.06, 0.12], border: { type: 'solid', pt: 0.75, color: 'B9C4CE' },
  });
}

// 1. Title
{
  const slide = pres.addSlide({ masterName: 'Cover' });
  slide.addText(team.project, { placeholder: 'title' });
  slide.addText(team.subtitle, { placeholder: 'subtitle' });
  team.members.forEach((member, index) => {
    // The names look like the leaves of our tree.
    slide.addText(member.name, {
      shape: pres.ShapeType.roundRect, rectRadius: 0.28, x: LEFT + (index % 3) * 3.45, y: 3.85 + Math.floor(index / 3) * 0.8, w: 3.25, h: 0.58,
      fontSize: 18, color: C.background1, align: 'center', valign: 'middle', line: { color: C.background1, width: 1.5 }, margin: 0, objectName: member.name,
    });
  });
  slide.addText(`${team.course}   |   ${team.courseCode}   |   Section ${team.section}   |   ${team.lecturer}   |   ${team.submissionDate}`, {
    x: LEFT, y: 6.4, w: WIDTH, h: 0.4, fontSize: 16, color: C.background1, margin: 0, isTextBox: true, objectName: 'Course details',
  });
  slide.addNotes('Good morning. We are presenting GuessTree. It finds one item out of many by asking yes or no questions. The data structure is a binary decision tree. Each of us will explain one part, and there is a live demo near the end.');
}

// 2. Problem
{
  const slide = contentSlide('The problem: find one item, without its name', `Sometimes we need one item out of many and we do not know its name. We can only ask yes or no questions. A security team sees symptoms, not the name of the attack. A support agent asks what works and what does not. In a guessing game we ask about a character. The simple way is to go down a list and ask "Is it this one?". For ${characters.items} items that takes ${round(characters.averageList)} questions on average. We want fewer. Our project is inspired by Akinator, but it is not a copy. Akinator accepts five answers and its makers keep the algorithm secret.`);
  slide.addText(round(characters.averageList), { x: LEFT, y: 1.75, w: 4.6, h: 1.9, fontSize: 115, bold: true, color: C.accent1, margin: 0, valign: 'middle', isTextBox: true, objectName: 'Average for a list' });
  slide.addText(`questions on average to find one of ${characters.items} characters by asking “Is it X?” down a list. Our tree needs ${round(characters.averageTree)}`, { x: LEFT, y: 3.8, w: 4.4, h: 1.2, fontSize: 22, color: C.text1, margin: 0, valign: 'top', isTextBox: true, objectName: 'What the number means' });
  const uses = [
    ['Incident triage', 'From symptoms to the name of the attack'],
    ['Technical support', 'From what works and what does not to the cause'],
    ['Guessing games', 'From facts about a person to the name'],
  ];
  uses.forEach(([head, body], index) => {
    slide.addText(
      [{ text: head, options: { fontSize: 24, bold: true, breakLine: true } }, { text: body, options: { fontSize: 18 } }],
      { shape: pres.ShapeType.rect, x: 6.1, y: 1.75 + index * 1.62, w: 6.6, h: 1.35, color: C.text1, fill: { color: C.background2 }, margin: 18, valign: 'middle', objectName: head },
    );
  });
}

// 3. Structure
{
  const slide = contentSlide('The structure: a binary decision tree', 'This is a small example. The boxes are questions and the rounded shapes are items. Every question has exactly two children: yes on the left and no on the right. Every item is a leaf. So if there are n items, there are always n minus 1 questions. The height is the number of questions on the longest path, which is 2 here. This is not a binary search tree. A search tree compares keys. Our tree has no keys. It is ordered by questions.');
  image(slide, `${DIAGRAMS}/structure.png`, LEFT, 1.7, 7.0, 'A tree with three questions and four items');
  fact(slide, 8.2, 1.75, 4.5, 'Question = 2 children', 'Yes is left, No is right');
  fact(slide, 8.2, 3.2, 4.5, 'Item = leaf', 'n items need n − 1 questions');
  fact(slide, 8.2, 4.65, 4.5, 'Not a search tree', 'Ordered by questions, not by keys');
}

// 4. Why it suits
{
  const slide = contentSlide('Why it suits: each answer discards a branch', `This is a real run for Iron Man. We start with ${characters.items} characters. After each answer, one whole branch is gone, and after ${ironMan.length} answers only one character is left. In general, k yes or no questions can separate at most 2 to the power k items. So ${characters.items} items need a height of at least ${characters.smallestHeight}. Ours is ${characters.height}. On average the tree needs ${round(characters.averageTree)} questions, and this includes the final guess. The list needs ${round(characters.averageList)}. For the ${attacks.items} attacks it is ${round(attacks.averageTree)} against ${round(attacks.averageList)}.`);
  slide.addChart(pres.ChartType.bar, [{
    name: 'Characters left',
    labels: ['Start', ...ironMan.map((_: unknown, index: number) => String(index + 1))],
    values: [characters.items, ...ironMan.map((step: { left: number }) => step.left)],
  }], {
    x: LEFT, y: 1.45, w: 7.4, h: 5.3, barDir: 'col', barGapWidthPct: 90, chartColors: [THEME.accent1],
    showTitle: true, title: 'Characters still possible after each answer (Iron Man)', titleFontFace: '+mn-lt', titleFontSize: 18, titleColor: THEME.dk1,
    showValue: true, dataLabelPosition: 'outEnd', dataLabelFontFace: '+mn-lt', dataLabelFontSize: 18, dataLabelFontBold: true, dataLabelColor: THEME.dk1,
    catAxisLabelFontFace: '+mn-lt', catAxisLabelFontSize: 14, catAxisLabelColor: THEME.dk2,
    valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, showLegend: false,
  });
  fact(slide, 8.6, 1.75, 4.2, 'k questions, at most 2ᵏ items', `${characters.items} items need height ${characters.smallestHeight} or more. Ours is ${characters.height}`);
  slide.addText('Average questions, with the final guess', { x: 8.6, y: 3.55, w: 4.2, h: 0.4, fontSize: 18, color: C.text1, margin: 0, isTextBox: true, objectName: 'Table heading' });
  slideTable(slide, [['', 'Tree', 'List'], [`${characters.items} characters`, round(characters.averageTree), round(characters.averageList)], [`${attacks.items} attacks`, round(attacks.averageTree), round(attacks.averageList)]], 8.6, 4.05, [2.1, 1.0, 1.0], 0.55);
}

// 5. Guess and don't know
{
  const slide = contentSlide('Guess and “don’t know”', `To guess, we start at the root and follow the answers to a leaf. That is O of h, where h is the height. If the player does not know, both branches are still possible. We push the No branch onto a stack and go into the Yes branch. On the left, two answers were "don't know", so two branches wait. Batman is rejected. We pop the top of the stack and continue at Bond. Each level can add at most one branch, so the stack never holds more than h. If every answer is "don't know", we visit the whole tree, so the worst case is O of n.`);
  image(slide, `${DIAGRAMS}/unknown.png`, LEFT, 1.4, 11.6, 'Before and after a rejected guess, with the pending stack');
  fact(slide, LEFT, 5.7, 3.8, 'Guess: O(h)', 'One question per level');
  fact(slide, 4.75, 5.7, 3.8, 'Stack: at most h', 'Push No, go into Yes');
  fact(slide, 8.9, 5.7, 3.9, 'Worst case: O(n)', 'Every answer is “don’t know”');
}

// 6. Learn
{
  const slide = contentSlide('Learn: a leaf becomes a question', 'The program guessed Bond, but the player was thinking of Sherlock. The stack is empty, so the program learns. The player gives the name, a question that separates the two, and the answer. We make a new question with both items as children. Then we point the parent of Bond at the new question. Only one link of the old tree changes, so the relink is O of 1. If Bond was the root, we change the root instead. Before this, we check whether the name is already in the tree. That check is a search, so it is O of n.');
  image(slide, `${DIAGRAMS}/learn.png`, LEFT, 1.4, 11.9, 'Before and after learning Sherlock');
  fact(slide, LEFT, 5.7, 3.8, 'Relink: O(1)', 'One link changes');
  fact(slide, 4.75, 5.7, 3.8, 'Duplicate check: O(n)', 'Same name, no insert');
  fact(slide, 8.9, 5.7, 3.9, 'Special case', 'The leaf may be the root');
}

// 7. Search and delete
{
  const slide = contentSlide('Search by name and delete', `Search by name is depth first. The tree is ordered by questions, so a name does not tell us where to go. We may have to visit every node. That is O of n, not O of log n. In our character tree a search visits ${round(characters.searchAverageVisits)} of ${characters.nodes} nodes on average. To delete Batman, we first find him. His question would have only one child left, so it goes too. The sibling takes its place. Here the sibling is a whole subtree. The relink is O of 1. If the parent is the root, the sibling becomes the root. The last item cannot be deleted.`);
  const height = image(slide, `${DIAGRAMS}/search.png`, LEFT, 1.4, 7.9, 'Search for Messi visits six of seven nodes');
  image(slide, `${DIAGRAMS}/delete.png`, LEFT, 1.4 + height + 0.25, 8.3, 'Before and after deleting Batman');
  fact(slide, 9.4, 1.75, 3.4, 'Search: O(n)', 'Names do not guide us, so no branch is skipped');
  fact(slide, 9.4, 4.2, 3.4, 'Delete: O(n) + O(1)', 'Find the item, then the sibling moves up');
}

// 8. Traversals
{
  const slide = contentSlide('Four traversals and what they are for', 'Each traversal visits every node once, so each one is O of n. Preorder gives the question first and then its two subtrees. We use it to save the tree. Because every question has two children, this list alone can rebuild the tree. Postorder finishes the children first, so we use it for the height and the item counts. Level order uses a queue and lists the questions in the order they could be asked. Inorder gives sorted output in a binary search tree, but not here. It only matches our drawing from top to bottom.');
  image(slide, `${DIAGRAMS}/traversals.png`, LEFT, 1.45, 7.2, 'The same tree numbered in four orders');
  slideTable(slide, [
    ['Traversal', 'Use here'],
    ['Preorder', 'Saves the tree'],
    ['Inorder', 'Nothing is sorted. It matches the drawing'],
    ['Postorder', 'Height and item counts'],
    ['Level order', 'Order of the questions, with a queue'],
  ], 8.2, 1.75, [1.5, 3.05], 0.8);
}

// 9. Demo
{
  const slide = contentSlide('Live demo', 'Follow the demo script in the viva sheet. First a normal guess for Iron Man. Then a game with two "don\'t know" answers, and point at the stack. Then teach Hercule Poirot, reload the page to show that he was kept, and delete him. Then play one traversal, first on the small branch and then on the whole tree. Then switch to cyber attacks and find ransomware. Finally start the race in the Analysis view. If someone in the room names a person that we do not have, that is good: teach it. If something goes wrong, press Reset tree and start again. The app works without the internet.');
  image(slide, `${SHOTS}/play-characters-stack.png`, LEFT, 1.5, 8.9, 'The Play view with two branches on the stack');
  slide.addText(
    ['Guess Iron Man', 'Two “don’t know” answers', 'Teach Hercule Poirot', 'Reload, then delete him', 'Play a traversal', 'Find ransomware', 'Start the race'].map((text, index, all) => ({
      text, options: { bullet: { type: 'number' as const }, breakLine: index < all.length - 1 },
    })),
    { x: 9.85, y: 1.5, w: 3.0, h: 5.0, fontSize: 20, color: C.text1, paraSpaceAfter: 14, margin: 0, valign: 'top', isTextBox: true, objectName: 'Demo steps' },
  );
}

// 10. Improvements and alternatives
{
  const slide = contentSlide('Limits, improvements and alternatives', `One wrong answer leads into the wrong branch, and the tree cannot recover. Learning adds depth in one place. When we taught ten items in the same place, the height went from ${characters.height} to ${afterTenLearned.height}. We cannot fix this with AVL rotations. In the picture, Messi was never asked "Sport?". After the rotation he answers yes and reaches Babar. We could rebuild the tree with the best splitting question first, but that needs every item's answer to every question. Scoring all items accepts mistakes, but costs O of n after each question. A hash table finds a name quickly, but it cannot choose the next question.`);
  fact(slide, LEFT, 1.45, 5.9, 'One wrong answer cannot be repaired', 'The right item is in the branch we left');
  fact(slide, LEFT, 2.6, 5.9, 'Learning can make it uneven', `Ten items in one place: height ${characters.height} became ${afterTenLearned.height}`);
  fact(slide, LEFT, 3.75, 5.9, 'Rotations break the facts', 'Messi says Yes to “Sport?” and meets Babar');
  image(slide, `${DIAGRAMS}/rotation.png`, LEFT, 4.75, 5.9, 'A rotation puts Messi below a question he was never asked');
  slideTable(slide, [
    ['Instead', 'Gain', 'Cost'],
    ['Rebuild with the best question first', 'An even tree', `Needs ${big(characters.items * characters.questions)} answers. We store ${big(characters.averageDepth * characters.items)}`],
    ['Score every item', 'Accepts mistakes', 'O(n) after each question'],
    ['Hash table', 'Finds a name fast', 'Cannot choose a question'],
  ], 6.95, 1.55, [2.05, 1.65, 2.1], 1.05);
}

// 11. Team
{
  const slide = contentSlide('Team', 'Each member says in one sentence what they did. Then we take questions.');
  slideTable(slide, [['Name', 'Roll number', 'Contribution'], ...team.members.map((member) => [member.name, member.roll, member.contribution])], LEFT, 1.6, [3.6, 2.4, 6.1], 0.62, 20);
  slide.addText('Thank you. Questions?', { x: LEFT, y: 5.7, w: WIDTH, h: 0.7, fontSize: 28, bold: true, color: C.accent1, margin: 0, isTextBox: true, objectName: 'Closing line' });
}

await pres.writeFile({ fileName: FILE });

// PptxGenJS writes the Office colours into the theme, so put ours there instead.
const zip = await JSZip.loadAsync(readFileSync(FILE));
const themePath = 'ppt/theme/theme1.xml';
const colours = Object.entries(THEME).map(([name, value]) => `<a:${name}><a:srgbClr val="${value}"/></a:${name}>`).join('');
const xml = await zip.file(themePath)!.async('string');
const changed = xml.replace(/<a:clrScheme[\s\S]*?<\/a:clrScheme>/, `<a:clrScheme name="GuessTree">${colours}</a:clrScheme>`);
if (changed === xml) throw new Error('The theme colours were not found.');
zip.file(themePath, changed);
await writeZip(FILE, zip);
