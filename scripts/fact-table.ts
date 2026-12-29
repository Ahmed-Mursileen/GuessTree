// fact-table.ts - writes docs/fact-check.md: every item with its full list of answers.
// Run with: npm run facts

import { mkdirSync, writeFileSync } from 'node:fs';
import { findItem, measure, preorder } from '../src/core/tree.ts';
import type { ItemNode, Tree } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { createCharacterTree } from '../src/data/characters.ts';

// Answers we are not fully sure about: item name, question id, reason.
const UNSURE: [string, string, string][] = [
  ['Allama Iqbal', 'c-pakistan', 'He died in 1938, before Pakistan was created. We say yes because he is widely honoured there as its national poet.'],
  ['Fawad Khan', 'c-pk-singer', 'He has also worked as a singer. We say no because he is known mainly for acting.'],
  ['Nusrat Fateh Ali Khan', 'c-pk-era', 'He was well known in Pakistan before 1990, but some players may think of his later fame abroad.'],
  ['Usain Bolt', 'c-team', 'He also ran relays, which are a team event. We say no because sprinting is an individual sport.'],
  ['Darth Vader', 'c-novelist', 'The novel of the film came out in 1976, before the film. The character was still created by a film-maker.'],
  ['Password spraying', 'a-reused', 'The attacker guesses common passwords, so no leak is needed. A user may still have reused a password by chance.'],
  ['Credential stuffing', 'a-reused', 'True by definition, but an administrator may only learn it by asking the users or checking a breach list.'],
  ['Man-in-the-middle', 'a-connection', 'Not every such attack causes a certificate warning.'],
  ['Man-in-the-middle', 'a-wrong-ip', 'False DNS records are one way to get in the middle. Then both names are correct and the tree says DNS spoofing.'],
  ['SQL injection', 'a-sql', 'Web servers usually log addresses. They do not always log what was typed in forms.'],
  ['Cross-site scripting', 'a-connection', 'An injected script can also send visitors to another site.'],
  ['Cryptojacking', 'a-program', 'Mining can also run inside a web page, with no program on the device.'],
  ['Worm', 'a-visible', 'Some worms slow the device down, and some also lock files (then the tree says ransomware).'],
  ['Keylogger', 'a-program', 'A hardware keylogger is a small device on the cable, so a scan finds no program.'],
  ['Trojan', 'a-keys', 'Some trojans carry a keylogger. Then the tree gives the more exact name, keylogger.'],
  ['Insider data theft', 'a-online', 'Data can also be copied out through a website.'],
];

function itemsOf(tree: Tree): ItemNode[] {
  return preorder(tree).order.filter((node) => node.kind === 'item');
}

function unsureReason(name: string, questionId: string): string | undefined {
  return UNSURE.find((entry) => entry[0] === name && entry[1] === questionId)?.[2];
}

function table(tree: Tree): string {
  const lines = ['| # | Item | Depth | Answers from the root |', '|---|---|---|---|'];
  itemsOf(tree).forEach((item, index) => {
    const { path } = findItem(tree, item.name);
    const answers = path.map(({ question, branch }) => {
      const mark = unsureReason(item.name, question.id) ? ' **(UNSURE)**' : '';
      return `${question.text} **${branch === 'yes' ? 'Yes' : 'No'}**${mark}`;
    });
    lines.push(`| ${index + 1} | ${item.name} | ${path.length} | ${answers.join('<br>')} |`);
  });
  return lines.join('\n');
}

function summary(tree: Tree): string {
  const { items, questions, height, totalDepth } = measure(tree.root);
  const smallest = Math.ceil(Math.log2(items));
  return `${items} items, ${questions} questions, height ${height} (smallest possible ${smallest}), average depth ${(totalDepth / items).toFixed(3)}.`;
}

function unsureTable(trees: Tree[]): string {
  const lines = ['| Item | Question | Our answer | Why it is unsure |', '|---|---|---|---|'];
  for (const [name, questionId, reason] of UNSURE) {
    const step = trees.flatMap((tree) => findItem(tree, name).path).find((entry) => entry.question.id === questionId);
    if (step === undefined) throw new Error(`"${name}" is never asked question ${questionId}. Fix the UNSURE list.`);
    lines.push(`| ${name} | ${step.question.text} | ${step.branch === 'yes' ? 'Yes' : 'No'} | ${reason} |`);
  }
  return lines.join('\n');
}

const characters = createCharacterTree();
const attacks = createAttackTree();

const notes = itemsOf(attacks)
  .map((item) => `**${item.name}**  \n${(item.note ?? '').replaceAll('\n', '  \n')}`)
  .join('\n\n');

const page = `# Fact check

This file is made by \`npm run facts\`. Do not edit it by hand.

Please check every answer. Each one must be true and must stay true.
The answers about characters were compared with the introduction of each character's English Wikipedia article on 30 December 2026.
Words such as "mainly" and "well-known" are a judgement, not a fact.

## Answers we are unsure about

${unsureTable([characters, attacks])}

One more point about names: MITRE ATT&CK lists password spraying (T1110.003) and credential stuffing (T1110.004)
as kinds of brute force (T1110). In our tree "Brute force" means guessing many passwords for one account (T1110.001).

## Characters

${summary(characters)}

${table(characters)}

## Cyber attacks

${summary(attacks)}

${table(attacks)}

## Notes shown with each attack

The first steps are short summaries in our own words, based on the source named under each one.

${notes}
`;

mkdirSync('docs', { recursive: true });
writeFileSync('docs/fact-check.md', page);
console.log(`characters: ${summary(characters)}`);
console.log(`attacks:    ${summary(attacks)}`);
console.log(`docs/fact-check.md written, ${UNSURE.length} answers marked as unsure`);
