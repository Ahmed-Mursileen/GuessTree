// browser-check.ts - uses the real app like a player would, checks the results and takes the screenshots.
// Run with: npm run check:browser (after npm run build)
//
// The checks are in scenarios that do not depend on each other. Each one has its own browser window
// and its own storage, so they run at the same time. To run only some of them, name them:
// npm run check:browser -- learning attacks

import { mkdirSync, writeFileSync } from 'node:fs';
import type { Page } from 'playwright-core';
import { deleteItem, findItem, inorder, insertItem, levelOrder, measure, postorder, preorder, toJson } from '../src/core/tree.ts';
import type { Tree } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { openBrowser, serveApp } from './browser.ts';

const SHOTS = 'deliverables/screenshots';
mkdirSync(SHOTS, { recursive: true });

const CHARACTERS = measure(createCharacterTree().root).items;
const ATTACKS = measure(createAttackTree().root).items;

type Result = { check: string; ok: boolean; seen: string };
type Tools = ReturnType<typeof toolsFor>;

const app = await serveApp();
const browser = await openBrowser();
const outside: string[] = []; // anything the app asks from another computer is an error, because it must work offline
const errors: string[] = [];

/** Helpers for one page, and the list of its results. */
function toolsFor(page: Page) {
  const results: Result[] = [];
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  return {
    page,
    results,
    button,
    check: (name: string, ok: boolean, seen: string) => void results.push({ check: name, ok, seen: seen.replace(/\s+/g, ' ').slice(0, 170) }),
    view: (name: string) => page.getByRole('group', { name: 'View' }).getByRole('button', { name }).click(),
    replay: (name: string) => page.getByRole('group', { name: 'Replay' }).getByRole('button', { name, exact: true }),
    prompt: () => page.getByTestId('prompt').innerText(),
    counts: () => page.getByTestId('counts').innerText(),
    summary: () => page.getByTestId('summary').innerText(),
    /** Presses the answer keys, for example "ynny". */
    press: async (keys: string) => {
      for (const key of keys) {
        await page.keyboard.press(key);
        await page.waitForTimeout(15);
      }
    },
    shot: async (name: string) => {
      await page.mouse.move(950, 1076); // away from any node
      await page.waitForTimeout(1500); // let the leaves fall
      await page.screenshot({ path: `${SHOTS}/${name}.png` });
    },
    overflow: () =>
      page.getByTestId('tree').evaluate((frame) => ({ x: frame.scrollWidth - frame.clientWidth, y: frame.scrollHeight - frame.clientHeight })),
    /** Number of items in the saved tree, or 0 when nothing is saved. */
    savedItems: (mode: string) =>
      page.evaluate((key) => {
        const text = localStorage.getItem(key);
        return text === null ? 0 : JSON.parse(text).nodes.filter((node: { kind: string }) => node.kind === 'item').length;
      }, `guesstree-2:${mode}`),
    reload: async () => {
      await page.reload();
      await page.getByTestId('tree').waitFor();
    },
  };
}

/** The keys that lead to an item, for example "ynny". */
function keysFor(tree: Tree, name: string): string {
  return findItem(tree, name).path.map((step) => step.branch[0]).join('');
}

// ---------- The scenarios ----------

async function guessing({ page, check, press, prompt, counts, button, shot }: Tools) {
  check('The start screen shows the number of items', (await counts()).startsWith(String(CHARACTERS)), await counts());
  await shot('play-characters-start');

  await press(keysFor(createCharacterTree(), 'Iron Man'));
  check('A normal guess reaches Iron Man', (await prompt()) === 'Is it Iron Man?', await prompt());
  await shot('play-characters-guess');
  await press('y');
  check('Saying yes wins the game', await page.getByText('Guessed it!').isVisible(), await page.getByTestId('score').innerText());
  await page.waitForTimeout(700);
  await page.screenshot({ path: `${SHOTS}/play-characters-won.png` });

  await button('Play again').click();
  await press('ndyd');
  const stackText = await page.getByTestId('pending').innerText();
  check("Two don't-knows put two branches on the stack", stackText.includes('Pending stack (2)'), stackText);
  await shot('play-characters-stack');
  await press(keysFor(createCharacterTree(), 'Wasim Akram').slice(4));
  check('It guesses Wasim Akram', (await prompt()) === 'Is it Wasim Akram?', await prompt());
  await press('n'); // rejected: pops the top of the stack
  check('A rejected guess pops the newest branch', (await prompt()) === "Does your character's sport use a ball?", await prompt());
  await press(keysFor(createCharacterTree(), 'Arshad Nadeem').slice(4));
  check('Then it guesses Arshad Nadeem', (await prompt()) === 'Is it Arshad Nadeem?', await prompt());
  await press('y');
  check('And it wins with the second guess', (await counts()).includes('2 guesses') || /2\s+guesses/.test(await counts()), await counts());
}

/** The opened part of the tree must always fit. Plays the longest ways and every 30th item, in three equal parts. */
const longGames = (part: number) => async ({ check, press, prompt, button, overflow }: Tools) => {
  const tree = createCharacterTree();
  const height = measure(tree.root).height;
  const names = inorder(tree).order.flatMap((node) => (node.kind === 'item' ? [node.name] : []));
  const sample = names
    .filter((name, index) => index % 30 === 0 || findItem(tree, name).path.length === height)
    .filter((_, index) => index % 3 === part);
  const problems: string[] = [];
  for (const name of sample) {
    await press(keysFor(tree, name));
    if ((await prompt()) !== `Is it ${name}?`) problems.push(`${name} was not reached`);
    const spill = await overflow();
    if (spill.x > 0 || spill.y > 0) problems.push(`${name} ${spill.x} x ${spill.y}`);
    await press('y');
    await button('Play again').click();
  }
  check(`${sample.length} long games (part ${part + 1}) end at the right item and need no scrolling`, problems.length === 0, problems.join(', ') || sample.join(', '));
};

async function learning({ page, check, press, prompt, button, shot, savedItems, reload }: Tools) {
  const tree = createCharacterTree();
  await press(`${keysFor(tree, 'Batman')}n`);
  await page.getByLabel('Who were you thinking of?').fill('messi');
  check('Typing "messi" suggests Lionel Messi', (await page.getByTestId('known').innerText()).includes('Lionel Messi'), await page.getByTestId('known').innerText());
  await page.getByLabel('Who were you thinking of?').fill('  iron   man ');
  await page.locator('[name=question]').fill('Does your character wear metal armour?');
  await shot('learn-form');
  await button('Add to the tree').click();
  const duplicate = await page.getByTestId('duplicate').innerText();
  check('A duplicate shows the first different answer', duplicate.includes('Is your character from Marvel?') && duplicate.includes('you said No'), duplicate);
  check('A duplicate is not inserted', (await savedItems('characters')) === 0, 'nothing was saved');
  await shot('learn-duplicate');

  // Learn Hercule Poirot, with one "don't know". His true answers lead to Ethan Hunt.
  await button('Play again').click();
  const keys = keysFor(tree, 'Ethan Hunt');
  await press(`d${keys.slice(1)}n`); // the first question is answered with "don't know"
  while (!(await page.getByText('You beat me').isVisible())) {
    await press('n'); // answer or reject everything in the branch that was kept
  }
  // The last rejected item is now in the other branch, so play again with the wrong guess at the end of the right way.
  await button('Skip').click();
  await press(`${keys}n`);
  await page.getByLabel('Who were you thinking of?').fill('Hercule Poirot');
  await page.locator('[name=question]').fill('Is your character from Belgium?');
  await button('Add to the tree').click();
  await page.getByText('Step 3 of 3').waitFor(); // the replay plays by itself
  check('The new item is saved', (await savedItems('characters')) === CHARACTERS + 1, `${await savedItems('characters')} items`);
  await shot('learn-added');
  await reload();
  await press(`${keys}`);
  check('After a reload the new question is asked', (await prompt()) === 'Is your character from Belgium?', await prompt());
  await press('y');
  check('And Hercule Poirot is guessed', (await prompt()) === 'Is it Hercule Poirot?', await prompt());

  // A "don't know" on the way of a new item is reported.
  await press('n');
  await button('Skip').click();
  await press('y'); // fictional
  await press('n'); // not from a comic
  await press('d'); // not sure about Harry Potter, Star Wars or The Lord of the Rings
  while (!(await page.getByText('You beat me').isVisible())) await press('n');
  await page.getByLabel('Who were you thinking of?').fill('Test Person');
  await page.locator('[name=question]').fill('Is this a test?');
  await button('Add to the tree').click();
  const unconfirmed = await page.getByTestId('unconfirmed').innerText();
  check('It names the unconfirmed question', unconfirmed.includes('Harry Potter, Star Wars or The Lord of the Rings?'), unconfirmed);
}

async function searchAndDelete({ page, check, view, button, replay, summary, shot, savedItems, reload }: Tools) {
  const tree = createCharacterTree();
  await view('Operations');
  await button('Search').first().click();
  await page.getByLabel('Item name').fill('alan turing');
  await page.keyboard.press('Enter');
  await replay('End').click();
  const visits = findItem(tree, 'Alan Turing').steps.filter((step) => step.action === 'visit').length;
  check('Search finds Alan Turing', (await summary()) === `Found after visiting ${visits} of ${2 * CHARACTERS - 1} nodes.`, await summary());
  await shot('operations-search');

  await button('Delete').first().click();
  await page.getByLabel('Item name').fill('Alan Turing');
  await page.keyboard.press('Enter');
  await replay('End').click();
  check('Delete removes him', (await savedItems('characters')) === CHARACTERS - 1, await summary());
  const visited = await page.getByTestId('output').locator('li').first().innerText();
  check('The visited list still names the deleted item', visited === `${visits} Alan Turing`, visited);
  await shot('operations-delete');
  await reload();
  check('The delete is kept after a reload', (await page.getByTestId('counts').innerText()).startsWith(String(CHARACTERS - 1)), await page.getByTestId('counts').innerText());

  await view('Operations');
  await button('Search').first().click();
  await page.getByLabel('Item name').fill('Alan Turing');
  await page.keyboard.press('Enter');
  await replay('End').click();
  deleteItem(tree, 'Alan Turing');
  check('Then a search visits every node and finds nothing', (await summary()) === `Not in the tree. All ${2 * CHARACTERS - 3} nodes were visited.`, await summary());
}

async function traversals({ page, check, view, button, replay, summary, shot }: Tools) {
  await view('Operations');
  const kinds = { Preorder: preorder, Inorder: inorder, Postorder: postorder, 'Level order': levelOrder };

  // The small branch: every node is on the screen, so read the place of each node from its badge.
  const whole = createCharacterTree();
  const small: Tree = { root: preorder(whole).order.find((node) => measure(node).items <= 12)! };
  for (const [name, traverse] of Object.entries(kinds)) {
    await button(name).click();
    await button(`Run ${name.toLowerCase()}`).click();
    await page.getByLabel('Speed').selectOption('Fast');
    if (name === 'Postorder') {
      await page.waitForTimeout(1100);
      await replay('Pause').click();
      await shot('operations-postorder');
      await replay('Play').click();
    }
    await replay('Play').waitFor({ timeout: 9000 }); // the button says Play again when it has finished
    const seen = await page.locator('[data-node]').evaluateAll((nodes) =>
      nodes
        .map((node) => ({ id: node.getAttribute('data-node'), place: Number(node.querySelector(':scope > g text')?.textContent) }))
        .sort((a, b) => a.place - b.place)
        .map((node) => node.id),
    );
    const expected = traverse(small).order.map((node) => node.id);
    check(`${name} of the small branch plays all ${expected.length} nodes in the right order`, seen.join() === expected.join(), await summary());
    await page.getByLabel('Speed').selectOption('Normal');
  }

  // The whole tree: compare the end of the output list and the number of outputs.
  await page.getByLabel('Which part of the tree').selectOption('whole');
  for (const [name, traverse] of Object.entries(kinds)) {
    await button(name).click();
    await button(`Run ${name.toLowerCase()}`).click();
    if (name === 'Level order') {
      await page.getByLabel('Speed').selectOption('Turbo');
      await page.waitForTimeout(2500);
      await page.screenshot({ path: `${SHOTS}/operations-map.png` });
      await replay('Play').waitFor({ timeout: 30000 });
    } else {
      await replay('End').click();
    }
    const order = traverse(whole).order;
    const lastOutput = (await page.getByTestId('output').locator('li').first().innerText()).split(' ')[0];
    const lastNode = await page.locator('[data-tone=current]').first().getAttribute('data-node');
    check(`${name} of the whole tree ends at the right node`, Number(lastOutput) === order.length && lastNode === order[order.length - 1].id, `${lastOutput} outputs. ${await summary()}`);
  }
}

async function attacks({ page, check, press, prompt, view, button, shot, counts }: Tools) {
  await button('Cyber attacks').click();
  const keys = keysFor(createAttackTree(), 'Ransomware');
  await press(keys.slice(0, 2));
  await shot('play-attacks');
  await press(keys.slice(2));
  check('Triage reaches Ransomware', (await prompt()) === 'Is it Ransomware?', await prompt());
  await press('y');
  check('The first step and the source are shown', await page.getByText('First step: Disconnect the device').isVisible(), 'note is visible');
  await shot('play-attacks-found');
  await view('Analysis');
  await shot('analysis-attacks');

  const [download] = await Promise.all([page.waitForEvent('download'), button('Export JSON').click()]);
  check('Export makes a file', download.suggestedFilename() === 'guesstree-attacks.json', download.suggestedFilename());
  const file = page.locator('input[type=file]');
  await file.setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{oops') });
  const refused = await page.getByRole('alert').innerText();
  check('A bad file is refused with a reason', refused.includes('not valid JSON'), refused);
  await file.setInputFiles(await download.path());
  await page.getByRole('alert').waitFor({ state: 'detached' });
  check('The exported file can be imported', true, 'no error shown');
  await button('Reset tree').click();
  await button('Yes, reset').click();
  await view('Play');
  check('Reset brings back every attack', (await counts()).startsWith(String(ATTACKS)), await counts());
}

async function everythingElse({ page, check, press, prompt, view, button, shot, counts, overflow, reload }: Tools) {
  // Keyboard, hover text and closed branches
  await page.locator('[data-node=c1]').focus();
  const focused = await page.getByRole('tooltip').innerText();
  check('Keyboard focus shows the full text', focused === 'Is your character fictional (not a real person)?', focused);
  const closed = page.locator('[aria-label^="Closed question"]').first();
  const nodesBefore = await page.locator('[data-node]').count();
  await closed.click();
  const nodesAfter = await page.locator('[data-node]').count();
  check('A click opens a closed question', nodesAfter === nodesBefore + 2, `${nodesBefore} then ${nodesAfter} nodes`);

  await page.setViewportSize({ width: 1366, height: 768 });
  await page.locator('[aria-label^="Closed question"]').last().hover();
  const tip = (await page.getByRole('tooltip').boundingBox())!;
  check('The hover text stays inside a 1366x768 window', tip.x >= 0 && tip.x + tip.width <= 1366, `from ${Math.round(tip.x)} to ${Math.round(tip.x + tip.width)} px`);
  const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  check('A small window has no sideways scrolling', pageWidth <= 1366, `${pageWidth} px wide`);
  await page.setViewportSize({ width: 1920, height: 1080 });

  // A round that plays by itself
  await button('Watch a round').click();
  await page.getByText('Guessed it!').waitFor({ timeout: 25000 });
  check('"Watch a round" plays to the end by itself', true, await page.getByTestId('score').innerText());
  await button('Play again').click();

  // The race
  await view('Analysis');
  await button('Start the race').click();
  await page.waitForTimeout(2300);
  await shot('analysis-characters');
  await page.waitForFunction(() => [...document.querySelectorAll('main span')].filter((node) => node.textContent === 'Found!').length >= 2, null, { timeout: 15000 });
  const lanes = `${await page.getByTestId('race-tree').innerText()} and ${await page.getByTestId('race-list').innerText()}`;
  check('The race ends for the tree and the list', true, lanes);
  await view('Play');

  // The sound button keeps its choice
  await button('Sound on').click();
  await reload();
  check('The sound stays off after a reload', await button('Sound off').isVisible(), 'Sound off');

  // A tree that grew a lot in one place
  const big = createCharacterTree();
  for (let number = 1; number <= 60; number++) {
    const { item: leaf, path } = findItem(big, 'Batman');
    insertItem(big, leaf!, path[path.length - 1], { name: `Extra ${number}` }, `Is it extra number ${number}?`, 'yes');
  }
  await page.evaluate((json) => localStorage.setItem('guesstree-2:characters', json), toJson(big, 'characters'));
  await reload();
  await press(keysFor(big, 'Batman'));
  await page.waitForTimeout(900);
  const spill = await overflow();
  const inView = await page.locator('[data-tone=current]').evaluate((node) => {
    const box = node.getBoundingClientRect();
    return box.top >= 60 && box.bottom <= innerHeight && box.left >= 0 && box.right <= innerWidth;
  });
  check('A way of 70 questions scrolls in its frame and follows the current node', (await prompt()) === 'Is it Batman?' && spill.x > 0 && inView, `overflow ${spill.x} x ${spill.y}`);

  // Damaged storage and reduced motion
  await page.evaluate(() => localStorage.setItem('guesstree-2:characters', '{broken'));
  await reload();
  const warning = await page.getByRole('alert').innerText();
  check('A damaged saved tree falls back to the original', (await counts()).startsWith(String(CHARACTERS)), warning);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const motion = await page.getByTestId('leaf-tree').locator('path[style]').first().evaluate((node) => getComputedStyle(node).transitionProperty);
  check('Reduced motion turns movement off', motion === 'none', `transition-property: ${motion}`);
}

// ---------- Run them all at the same time ----------

const all = {
  guessing, learning, searchAndDelete, traversals, attacks, everythingElse,
  games1: longGames(0), games2: longGames(1), games3: longGames(2),
};
const chosen = process.argv.slice(2);
const scenarios = Object.entries(all).filter(([name]) => chosen.length === 0 || chosen.includes(name));
const TIME_LIMIT = 45000; // milliseconds for one scenario, so that a stuck one is reported and does not hide the others

const finished = await Promise.all(
  scenarios.map(async ([name, scenario]) => {
    const start = Date.now();
    // The long games only look at places and text, so they do not wait for falling leaves.
    const reducedMotion = name.startsWith('games') ? 'reduce' : 'no-preference';
    const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, reducedMotion });
    context.setDefaultTimeout(10000);
    const page = await context.newPage();
    page.on('request', (request) => {
      const url = request.url();
      if (!url.startsWith(app.url) && !url.startsWith('data:') && !url.startsWith('blob:')) outside.push(url);
    });
    page.on('pageerror', (error) => errors.push(`${name}: ${error.message}`));
    page.on('console', (message) => message.type() === 'error' && errors.push(`${name}: ${message.text()}`));
    const tools = toolsFor(page);
    try {
      await page.goto(app.url);
      await page.getByTestId('tree').waitFor();
      await Promise.race([
        scenario(tools),
        new Promise((_, reject) => setTimeout(() => reject(new Error(`stopped after ${TIME_LIMIT / 1000} s`)), TIME_LIMIT)),
      ]);
    } catch (error) {
      tools.check(`Scenario "${name}" ran to the end`, false, String(error));
    }
    await context.close();
    console.log(`${name}: ${tools.results.length} checks in ${((Date.now() - start) / 1000).toFixed(1)} s`);
    return tools.results;
  }),
);

const results = finished.flat();
results.push({ check: 'No requests to other computers', ok: outside.length === 0, seen: outside.join(', ') || 'none' });
results.push({ check: 'No errors in the browser console', ok: errors.length === 0, seen: errors.join(' | ').slice(0, 300) || 'none' });

await browser.close();
await app.close();

for (const { check, ok, seen } of results) console.log(`${ok ? 'PASS' : 'FAIL'}  ${check}  (${seen})`);
const failed = results.filter((result) => !result.ok).length;
if (chosen.length === 0) writeFileSync('deliverables/browser-check.json', JSON.stringify(results, null, 2) + '\n');
console.log(`\n${results.length - failed} of ${results.length} checks passed`);
process.exit(failed === 0 ? 0 : 1);
