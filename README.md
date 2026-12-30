# GuessTree

Identifying one item out of many with a binary decision tree. A Data Structures group project.

The app asks yes/no questions and finds one item. It uses a binary decision tree in two ways:
a character game with 819 characters, and a helper that goes from symptoms to one of 93 cyber attacks.
The game is inspired by Akinator. It is not connected to it and does not copy how it works.

## Run it

You need Git and Node.js 22.18 or newer (https://nodejs.org). We tested it on Linux. It should also run on Windows and Mac.
The first and third commands need the internet. After that the app works offline.

```
git clone https://github.com/Ahmed-Mursileen/GuessTree.git
cd GuessTree
npm install
npm run build
npm run preview
```

Then open the address that is printed. In the Play view, the keys Y, N and D answer the questions.

The repository is private, so Git asks you to sign in to a GitHub account that was invited to it.
Without Git, open the repository page, choose Code, then Download ZIP. Unzip it, open a terminal in that folder and start from `npm install`.
On Windows, if PowerShell says that running scripts is disabled, use Command Prompt instead.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app for development |
| `npm run build` | Check the types and build the app into `dist/` |
| `npm run preview` | Serve the built app on this computer. Use this for the demo |
| `npm run test` | Run the unit tests |
| `npm run typecheck` | Check the types only |
| `npm run facts` | Write `docs/fact-check.md`, the table of every item and its answers |
| `npm run check:browser` | Use the built app in Chrome, check it, and take the screenshots |
| `npm run results` | Run the engine and tests, and write the numbers for the documents |
| `npm run diagrams` | Draw the before-and-after diagrams |
| `npm run report` | Write the report |
| `npm run slides` | Write the slides |
| `npm run viva` | Write the viva sheet |
| `npm run readme` | Write this README |
| `npm run documents` | Write the report, slides, viva sheet and README. Use this after a change in `team.json` |
| `npm run deliverables` | Do everything from the build to the documents |
| `npm run check:final` | Fail and list every placeholder that is still in the documents |

`check:browser`, `diagrams` and `deliverables` need Google Chrome or Chromium. If it is not found, set `CHROME_PATH`.

## Files

| Path | What it is |
| --- | --- |
| `src/core/tree.ts` | The tree and its operations |
| `src/core/game.ts` | One guessing session: asking, guessing, won, learning |
| `src/core/layout.ts` | The place of each node in the drawing |
| `src/core/analysis.ts` | The numbers for the Analysis view |
| `src/data/` | The two starting trees, written as lists of questions and names |
| `src/ui/` | The interface: three views, the tree drawing and saving |
| `tests/` | The unit tests |
| `scripts/` | The scripts that make the documents and check the app |
| `docs/fact-check.md` | Every item with its answers, for the group to check |
| `deliverables/` | Report, slides, viva sheet, screenshots, diagrams and numbers |
| `team.json` | Names, roll numbers, contributions and course details |

## Add your own items

The easy way is to play and teach the app. To change the starting data, edit the lists in `src/data/characters/` or
`src/data/attacks/`. A question ends with "?". Under it comes its yes branch and then its no branch, each two spaces deeper.
Then run `npm test`, which finds a wrong list.

## Limits

- One wrong yes/no answer leads to the wrong branch, and the game cannot recover from it.
- Learning adds depth in one place, so the tree can become uneven.
- The tree is kept in this browser only. Use Export JSON to keep a copy.
- Some answers in the starting data may be wrong. `docs/fact-check.md` lists the ones we are unsure about.
- The cyber attack helper is a study aid. It is not a real response plan.

## Team

| Name | Roll number | Contribution |
| --- | --- | --- |
| Ahmed Mursileen Baloch | [ROLL_NO_1] | [CONTRIBUTION_1] |
| Anbreen | [ROLL_NO_2] | [CONTRIBUTION_2] |
| Zaid Rizwan | [ROLL_NO_3] | [CONTRIBUTION_3] |
| Faraz | [ROLL_NO_4] | [CONTRIBUTION_4] |
| M Ahsan | [ROLL_NO_5] | [CONTRIBUTION_5] |

Course code: [COURSE_CODE]. Section: [SECTION]. Lecturer: [LECTURER_NAME]. Submission date: [SUBMISSION_DATE].
