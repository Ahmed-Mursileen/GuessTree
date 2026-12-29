// browser-check.ts - uses the real app like a player would, checks the results and takes the screenshots.
// Run with: npm run check:browser (after npm run build)

import { mkdirSync, writeFileSync } from 'node:fs';
import type { Page } from 'playwright-core';
import { findItem, inorder, insertItem, levelOrder, postorder, preorder, toJson } from '../src/core/tree.ts';
import type { Tree } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { createCharacterTree } from '../src/data/characters.ts';
import { openBrowser, serveApp } from './browser.ts';

const SHOTS = 'deliverables/screenshots';
mkdirSync(SHOTS, { recursive: true });

const results: { check: string; ok: boolean; seen: string }[] = [];

function check(name: string, ok: boolean, seen: string): void {
  results.push({ check: name, ok, seen });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}  (${seen})`);
}

const app = await serveApp();
const browser = await openBrowser();
const context = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
const page = await context.newPage();

// Anything the app asks from another computer is an error, because it must work offline.
const outside: string[] = [];
const errors: string[] = [];
page.on('request', (request) => {
  const url = request.url();
  if (!url.startsWith(app.url) && !url.startsWith('data:') && !url.startsWith('blob:')) outside.push(url);
});
page.on('pageerror', (error) => errors.push(error.message));
page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));

const button = (name: string) => page.getByRole('button', { name, exact: true });
const viewTab = (name: string) => page.getByRole('group', { name: 'View' }).getByRole('button', { name });
const replayButton = (name: string) => page.getByRole('main').getByRole('button', { name, exact: true });
const press = (keys: string) => pressKeys(page, keys);
const prompt = () => page.getByTestId('prompt').innerText();
const shot = async (name: string) => {
  await page.mouse.move(700, 1070); // away from any node
  await page.waitForTimeout(400); // let the colour changes finish
  await page.screenshot({ path: `${SHOTS}/${name}.png` });
};

async function pressKeys(target: Page, keys: string): Promise<void> {
  for (const key of keys) {
    await target.keyboard.press(key);
    await target.waitForTimeout(40);
  }
}

/** The keys that lead to an item, for example "ynny". */
function keysFor(tree: Tree, name: string): string {
  return findItem(tree, name).path.map((step) => step.branch[0]).join('');
}

const itemCount = () => page.locator('[data-node][aria-label^="Item"]').count();
const overflow = () =>
  page.getByTestId('tree').evaluate((frame) => ({
    x: frame.scrollWidth - frame.clientWidth,
    y: frame.scrollHeight - frame.clientHeight,
  }));

await page.goto(app.url);
await page.getByTestId('tree').waitFor();

// ---------- The whole tree fits ----------
const spill = await overflow();
check('32 items fit on 1920x1080 without scrolling', spill.x <= 0 && spill.y <= 0, `${await itemCount()} items, overflow ${spill.x} x ${spill.y}`);

await page.setViewportSize({ width: 1920, height: 900 });
await page.waitForTimeout(200);
const spillWindow = await overflow();
check('32 items also fit when the browser bars take 180 px', spillWindow.x <= 0 && spillWindow.y <= 0, `overflow ${spillWindow.x} x ${spillWindow.y}`);
await page.setViewportSize({ width: 1920, height: 1080 });

// ---------- A normal guess ----------
await press(keysFor(createCharacterTree(), 'Iron Man'));
check('Normal guess reaches Iron Man', (await prompt()) === 'Is it Iron Man?', await prompt());
await shot('play-characters-guess');
await press('y');
const won = await page.getByText('Guessed it').isVisible();
check('Saying yes wins the game', won, await page.getByTestId('counts').innerText());

// ---------- Two "don't know" answers ----------
await button('New game').click();
await press('ddn');
const stackText = await page.getByTestId('pending').innerText();
check("Two don't-knows put two branches on the stack", stackText.includes('Pending stack (2)'), stackText.split('\n')[0]);
await shot('play-characters-stack');
await press('yy'); // singer, famous before 1990
check('It guesses Nusrat Fateh Ali Khan first', (await prompt()) === 'Is it Nusrat Fateh Ali Khan?', await prompt());
await press('n'); // rejected: pops the top of the stack
check('A rejected guess pops the newest branch', (await prompt()) === 'Did your character win a Nobel Prize?', await prompt());
await press('yn');
check('Then it guesses Malala Yousafzai', (await prompt()) === 'Is it Malala Yousafzai?', await prompt());
await press('y');
check('And wins', await page.getByText('Guessed it').isVisible(), await page.getByTestId('counts').innerText());

// ---------- A duplicate is not inserted ----------
await button('New game').click();
await press(`${keysFor(createCharacterTree(), 'Batman')}n`);
await page.getByLabel('Who were you thinking of?').fill('  iron   man ');
await page.locator('[name=question]').fill('Does your character wear metal armour?');
await shot('learn-form');
await button('Add to the tree').click();
const duplicate = await page.getByTestId('duplicate').innerText();
check('A duplicate name shows the first different answer', duplicate.includes('Is your character from Marvel comics?') && duplicate.includes('you said No'), duplicate.replace(/\s+/g, ' ').slice(0, 130));
check('A duplicate is not inserted', (await itemCount()) === 32, `${await itemCount()} items`);
await shot('learn-duplicate');

// ---------- Learn a new item, with one "don't know" on its path ----------
await button('New game').click();
const sherlock = keysFor(createCharacterTree(), 'James Bond');
await press(`d`); // not sure about the first question: the No branch waits on the stack
await press('ynny'); // reaches Allama Iqbal's side and is rejected below
while (!(await page.getByText('I have no more guesses').isVisible())) {
  const text = await prompt();
  // Rejected guesses lead back to the No branch, where the true path of James Bond begins.
  if (text.startsWith('Is it ')) await press('n');
  else if (text === 'Is your character fictional?') await press(sherlock.slice(1));
  else await press('n');
}
await page.getByLabel('Who were you thinking of?').fill('Sherlock Holmes');
await page.locator('[name=question]').fill('Is your character a detective?');
await button('Add to the tree').click();
await page.getByTestId('unconfirmed').waitFor();
const unconfirmed = await page.getByTestId('unconfirmed').innerText();
check('It names the unconfirmed question', unconfirmed.includes('Is your character a well-known figure of Pakistan?'), unconfirmed.split('\n').pop() ?? '');
await button('End').click();
check('The new item is in the tree', (await itemCount()) === 33, `${await itemCount()} items`);
const spillLearned = await overflow();
await shot('learn-added');
check('The tree with 33 items still fits', spillLearned.x <= 0 && spillLearned.y <= 0, `overflow ${spillLearned.x} x ${spillLearned.y}`);

// ---------- Reload ----------
await page.reload();
await page.getByTestId('tree').waitFor();
check('The new item is still there after a reload', (await itemCount()) === 33, `${await itemCount()} items`);

// ---------- Search and delete ----------
await button('Operations').click();
await page.getByRole('group', { name: 'Operation' }).getByRole('button', { name: 'Search' }).click();
await page.getByLabel('Item name').fill('sherlock holmes');
await page.keyboard.press('Enter');
await button('End').click();
check('Search finds it', (await page.getByTestId('summary').innerText()).startsWith('Found'), await page.getByTestId('summary').innerText());
await shot('operations-search');

await page.getByRole('group', { name: 'Operation' }).getByRole('button', { name: 'Delete' }).click();
await page.getByLabel('Item name').fill('Sherlock Holmes');
await page.keyboard.press('Enter');
await button('End').click();
check('Delete removes it', (await itemCount()) === 32, await page.getByTestId('summary').innerText());
const visited = await page.getByTestId('output').locator('li').allInnerTexts();
check('The visited list still names the deleted nodes', visited.length === 44 && visited[0] === '44 Sherlock Holmes', visited.slice(0, 2).join(', '));
await shot('operations-delete');
await page.reload();
await page.getByTestId('tree').waitFor();
const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('guesstree:characters')!).nodes.length);
check('The delete is kept after a reload', (await itemCount()) === 32 && saved === 63, `${await itemCount()} items, ${saved} nodes saved`);

// ---------- Traversals, played to the end ----------
await button('Operations').click();
const traversals = { Preorder: preorder, Inorder: inorder, Postorder: postorder, 'Level order': levelOrder };
for (const [name, traverse] of Object.entries(traversals)) {
  await button(name).click();
  await button(`Run ${name.toLowerCase()}`).click();
  await page.getByLabel('Speed').selectOption('Fast');
  if (name === 'Preorder' || name === 'Level order') {
    await page.waitForTimeout(3200);
    await button('Pause').click();
    await shot(`operations-${name === 'Preorder' ? 'preorder' : 'level-order'}`);
    await replayButton('Play').click();
  }
  await replayButton('Play').waitFor({ timeout: 40000 }); // the button says Play again when it has finished
  // The badge on each node is its place in the output.
  const seen = await page.locator('[data-node]').evaluateAll((nodes) =>
    nodes
      .map((node) => ({ id: node.getAttribute('data-node'), place: Number(node.querySelector(':scope > g text')?.textContent) }))
      .sort((a, b) => a.place - b.place)
      .map((node) => node.id),
  );
  const expected = traverse(createCharacterTree()).order.map((node) => node.id);
  check(`${name} plays all 63 nodes in the right order`, seen.join() === expected.join(), await page.getByTestId('summary').innerText());
}
await button('Analysis').click();
await shot('analysis-characters');

// ---------- Cyber attacks ----------
await button('Cyber attacks').click();
await viewTab('Play').click();
await press(keysFor(createAttackTree(), 'Ransomware').slice(0, 2));
await shot('play-attacks');
await press(keysFor(createAttackTree(), 'Ransomware').slice(2));
check('Triage reaches Ransomware', (await prompt()) === 'Is it Ransomware?', await prompt());
await press('y');
check('The first step and the source are shown', await page.getByText('First step: Disconnect the device').isVisible(), 'note is visible');
await shot('play-attacks-found');
await button('Operations').click();
await button('Postorder').click();
await button('Run postorder').click();
await page.waitForTimeout(6000);
await button('Pause').click();
await shot('operations-attacks-postorder');
await button('Analysis').click();
await shot('analysis-attacks');

// ---------- Export, import, reset ----------
const [download] = await Promise.all([page.waitForEvent('download'), button('Export JSON').click()]);
const exported = await download.path();
check('Export makes a file', download.suggestedFilename() === 'guesstree-attacks.json', download.suggestedFilename());
await page.locator('input[type=file]').setInputFiles({ name: 'bad.json', mimeType: 'application/json', buffer: Buffer.from('{oops') });
check('A bad file is refused with a reason', await page.getByRole('alert').innerText().then((text) => text.includes('not valid JSON')), (await page.getByRole('alert').innerText()).split('\n')[0]);
await page.locator('input[type=file]').setInputFiles(exported);
await page.getByRole('alert').waitFor({ state: 'detached' });
check('The exported file can be imported', true, 'no error shown');
await button('Reset tree').click();
await button('Yes, reset').click();
await viewTab('Play').click();
check('Reset brings back 16 attacks', (await itemCount()) === 16, `${await itemCount()} items`);

// ---------- Keyboard focus, damaged storage, reduced motion ----------
await page.locator('[data-node=a-connection]').focus();
check('Keyboard focus shows the full text', (await page.getByRole('tooltip').innerText()).startsWith('Do users get a certificate warning'), await page.getByRole('tooltip').innerText());

await page.evaluate(() => localStorage.setItem('guesstree:characters', '{broken'));
await page.reload();
await page.getByTestId('tree').waitFor();
check('A damaged saved tree falls back to the original', (await itemCount()) === 32 && (await page.getByRole('alert').isVisible()), (await page.getByRole('alert').innerText()).split('\n')[0]);

// ---------- A small laptop window ----------
await page.setViewportSize({ width: 1366, height: 768 });
await page.locator('[data-node=c-pk-maula]').hover();
const tip = (await page.getByRole('tooltip').boundingBox())!;
check('The hover text stays inside a 1366x768 window', tip.x >= 0 && tip.x + tip.width <= 1366 && tip.y >= 0, `from ${Math.round(tip.x)} to ${Math.round(tip.x + tip.width)} px`);
await page.setViewportSize({ width: 1920, height: 1080 });

// ---------- A much bigger tree scrolls inside its own frame ----------
const big = createCharacterTree();
for (let number = 1; number <= 60; number++) {
  const { item: leaf, path } = findItem(big, number % 3 === 0 ? `Extra ${number - 1}` : 'Batman');
  insertItem(big, leaf!, path[path.length - 1], { name: `Extra ${number}` }, `Is it extra number ${number}?`, 'yes');
}
await page.evaluate((json) => localStorage.setItem('guesstree:characters', json), toJson(big, 'characters'));
await page.reload();
await page.getByTestId('tree').waitFor();
await press(keysFor(big, 'Batman'));
await page.waitForTimeout(900);
const spillBig = await overflow();
const pageScrolls = await page.evaluate(() => document.documentElement.scrollHeight > window.innerHeight);
const inView = await page.locator('[data-tone=current]').evaluate((node) => {
  const box = node.getBoundingClientRect();
  return box.top >= 60 && box.bottom <= innerHeight && box.left >= 410 && box.right <= innerWidth;
});
check('A tree with 92 items scrolls in its frame and follows the current node', spillBig.y > 0 && !pageScrolls && inView, `overflow ${spillBig.x} x ${spillBig.y}`);
await shot('large-tree');

await page.emulateMedia({ reducedMotion: 'reduce' });
const transition = await page.locator('[data-node] rect').first().evaluate((node) => getComputedStyle(node).transitionProperty);
check('Reduced motion turns transitions off', transition === 'none', `transition-property: ${transition}`);

check('No requests to other computers', outside.length === 0, outside.join(', ') || 'none');
check('No errors in the browser console', errors.length === 0, errors.join(' | ') || 'none');

await browser.close();
await app.close();

const failed = results.filter((result) => !result.ok).length;
writeFileSync('deliverables/browser-check.json', JSON.stringify(results, null, 2) + '\n');
console.log(`\n${results.length - failed} of ${results.length} checks passed`);
process.exit(failed === 0 ? 0 : 1);
