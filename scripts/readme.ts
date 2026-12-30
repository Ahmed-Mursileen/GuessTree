// readme.ts - writes README.md. Run with: npm run readme.
// It stops with an error when the README would name a file or a command that does not exist.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { results, team } from './docx-kit.ts';

const REPOSITORY = 'https://github.com/Ahmed-Mursileen/GuessTree';

const COMMANDS: [string, string][] = [
  ['dev', 'Start the app for development'],
  ['build', 'Check the types and build the app into `dist/`'],
  ['preview', 'Serve the built app on this computer. Use this for the demo'],
  ['test', 'Run the unit tests'],
  ['typecheck', 'Check the types only'],
  ['facts', 'Write `docs/fact-check.md`, the table of every item and its answers'],
  ['check:browser', 'Use the built app in Chrome, check it, and take the screenshots'],
  ['results', 'Run the engine and tests, and write the numbers for the documents'],
  ['diagrams', 'Draw the before-and-after diagrams'],
  ['report', 'Write the report'],
  ['slides', 'Write the slides'],
  ['viva', 'Write the viva sheet'],
  ['readme', 'Write this README'],
  ['documents', 'Write the report, slides, viva sheet and README. Use this after a change in `team.json`'],
  ['deliverables', 'Do everything from the build to the documents'],
  ['check:final', 'Fail and list every placeholder that is still in the documents'],
];

const FILES: [string, string][] = [
  ['src/core/tree.ts', 'The tree and its operations'],
  ['src/core/game.ts', 'One guessing session: asking, guessing, won, learning'],
  ['src/core/layout.ts', 'The place of each node in the drawing'],
  ['src/core/analysis.ts', 'The numbers for the Analysis view'],
  ['src/data/', 'The two starting trees, written as lists of questions and names'],
  ['src/ui/', 'The interface: three views, the tree drawing and saving'],
  ['tests/', 'The unit tests'],
  ['scripts/', 'The scripts that make the documents and check the app'],
  ['docs/fact-check.md', 'Every item with its answers, for the group to check'],
  ['deliverables/', 'Report, slides, viva sheet, screenshots, diagrams and numbers'],
  ['team.json', 'Names, roll numbers, contributions and course details'],
];

const scripts = JSON.parse(readFileSync('package.json', 'utf8')).scripts;
for (const [name] of COMMANDS) if (!(name in scripts)) throw new Error(`There is no command "${name}".`);
for (const name of Object.keys(scripts)) if (!COMMANDS.some((command) => command[0] === name)) throw new Error(`The README does not explain "${name}".`);
for (const [path] of FILES) if (!existsSync(path)) throw new Error(`There is no file "${path}".`);

const table = (head: string[], rows: string[][]) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.join(' | ')} |`).join('\n');

writeFileSync('README.md', `# ${team.project}

${team.subtitle}. A ${team.course} group project.

The app asks yes/no questions and finds one item. It uses a binary decision tree in two ways:
a character game with ${results.characters.items} characters, and a helper that goes from symptoms to one of ${results.attacks.items} cyber attacks.
The game is inspired by Akinator. It is not connected to it and does not copy how it works.

## Run it

You need Git and Node.js 22.18 or newer (https://nodejs.org). We tested it on Linux. It should also run on Windows and Mac.
The first and third commands need the internet. After that the app works offline.

\`\`\`
git clone ${REPOSITORY}.git
cd GuessTree
npm install
npm run build
npm run preview
\`\`\`

Then open the address that is printed. In the Play view, the keys Y, N and D answer the questions.

The repository is private, so Git asks you to sign in to a GitHub account that was invited to it.
Without Git, open the repository page, choose Code, then Download ZIP. Unzip it, open a terminal in that folder and start from \`npm install\`.
On Windows, if PowerShell says that running scripts is disabled, use Command Prompt instead.

## Commands

${table(['Command', 'What it does'], COMMANDS.map(([name, text]) => [`\`npm run ${name}\``, text]))}

\`check:browser\`, \`diagrams\` and \`deliverables\` need Google Chrome or Chromium. If it is not found, set \`CHROME_PATH\`.

## Files

${table(['Path', 'What it is'], FILES.map(([path, text]) => [`\`${path}\``, text]))}

## Add your own items

The easy way is to play and teach the app. To change the starting data, edit the lists in \`src/data/characters/\` or
\`src/data/attacks/\`. A question ends with "?". Under it comes its yes branch and then its no branch, each two spaces deeper.
Then run \`npm test\`, which finds a wrong list.

## Limits

- One wrong yes/no answer leads to the wrong branch, and the game cannot recover from it.
- Learning adds depth in one place, so the tree can become uneven.
- The tree is kept in this browser only. Use Export JSON to keep a copy.
- Some answers in the starting data may be wrong. \`docs/fact-check.md\` lists the ones we are unsure about.
- The cyber attack helper is a study aid. It is not a real response plan.

## Team

${table(['Name', 'Roll number', 'Contribution'], team.members.map((member) => [member.name, member.roll, member.contribution]))}

Course code: ${team.courseCode}. Section: ${team.section}. Lecturer: ${team.lecturer}. Submission date: ${team.submissionDate}.
`);
console.log('README.md written');
