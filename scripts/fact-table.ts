// fact-table.ts - writes docs/fact-check.md: both trees with every answer, for the group to check.
// Run with: npm run facts

import { mkdirSync, writeFileSync } from 'node:fs';
import { findItem, measure, preorder } from '../src/core/tree.ts';
import type { Tree, TreeNode } from '../src/core/tree.ts';
import { createAttackTree } from '../src/data/attacks.ts';
import { createCharacterTree } from '../src/data/characters.ts';

// Answers we are not fully sure about: item name, a part of the question, reason.
const UNSURE: [string, string, string][] = [
  ['Allama Iqbal', 'figure of Pakistan', 'He died in 1938, before Pakistan was created. We say yes because he is honoured there as its national poet.'],
  ['Saadat Hasan Manto', 'figure of Pakistan', 'He wrote most of his work in India and moved to Lahore in 1948. Both countries claim him.'],
  ['Mirza Ghalib', 'figure of Pakistan', 'He lived in Delhi and died in 1869. He is loved in Pakistan too, so a player may say yes.'],
  ['Amir Khan (boxer)', 'figure of Pakistan', 'He is British, from a Pakistani family.'],
  ['Pikachu', 'video game', 'Pokémon began as a video game. We ask about anime first, and he is in the anime too.'],
  ['Burka Avenger', 'cartoon', 'She is a Pakistani cartoon hero, and some players may call her a comic hero.'],
  ['Zuko', 'twelve or younger', 'He is sixteen in the story.'],
  ['Percy Jackson', 'a human', 'He is half human and half god.'],
  ['Darth Vader', 'a robot or an alien', 'He is a human with many machine parts.'],
  ['Vegeta', 'enemy of Goku at first', 'True at the start. Later he fights on the same side.'],
  ['Catwoman', 'created as a villain', 'She is often a hero today.'],
  ['Harley Quinn', 'created as a villain', 'She is often a hero today.'],
  ['Moon Knight', 'supernatural powers', 'This depends on the story. In some comics he has no powers.'],
  ['Abida Parveen', 'mainly for qawwali', 'She sings Sufi poems and ghazals. Some people also call her a qawwali singer.'],
  ['Arooj Aftab', 'famous before 2010', 'Some of her early songs were shared online before 2010.'],
  ['Fahad Mustafa', 'comedian, a TV host', 'He is also a drama actor. We say yes because of Jeeto Pakistan.'],
  ['Humayun Saeed', 'film star before 2000', 'He had one film in 1999, but he became famous later.'],
  ['Imran Khan', 'mainly for sport', 'He later became a politician. We ask only about cricket.'],
  ['Jacques Kallis', 'bowler or an all-rounder', 'He batted more than he bowled, but he is known as an all-rounder.'],
  ['Johan Cruyff', 'a midfielder', 'He played as a forward and sometimes in midfield.'],
  ['Lamine Yamal', 'a midfielder', 'He is a winger, which most people count as a forward.'],
  ['Bob Marley', 'member of a band', 'His band was called the Wailers. We say no because he is known by his own name.'],
  ['Michael Jackson', 'member of a band', 'He began in the Jackson 5. We say no because he is known as a solo singer.'],
  ['Beyoncé', 'member of a band', 'She began in Destiny’s Child. We say no because she is known as a solo singer.'],
  ['Will Smith', 'mainly for action', 'He has made many action films and many others.'],
  ['Dwayne Johnson (The Rock)', 'mainly for sport', 'He was a wrestler first. We say no because he is now known for films.'],
  ['J. Robert Oppenheimer', 'Nobel Prize', 'He was nominated but never won.'],
  ['Ertugrul', 'Ottoman Empire', 'He was the father of its founder. The TV character is based on him.'],
  ['Password spraying', 'reused a password', 'The attacker guesses common passwords, so no leak is needed. A user may still have reused one by chance.'],
  ['Man-in-the-middle', 'certificate warning', 'Not every such attack causes a certificate warning.'],
  ['Man-in-the-middle', 'wrong IP address', 'False DNS records are one way to get in the middle. Then the tree says DNS spoofing.'],
  ['Evil twin Wi-Fi', 'certificate warning', 'Users of a false network can also see a warning.'],
  ['DDoS', 'ordinary page visits', 'The other floods in this group are kinds of DDoS. This name means mixed traffic from many machines.'],
  ['SYN flood', 'more traffic than usual', 'A large SYN flood also brings much traffic. The half-open connections are the clearer sign.'],
  ['SQL injection', 'code or commands', 'Web servers do not always log what was typed in forms.'],
  ['Cross-site scripting', 'visitors or users notice', 'Some scripts run without any visible sign.'],
  ['Keylogger', 'program found on a device', 'A hardware keylogger is a small device on the cable, so a scan finds no program.'],
  ['Trojan', 'steal or record', 'Some trojans also steal data. Then the tree gives the more exact name.'],
  ['Insider data theft', 'website, an online account', 'Data can also be copied out through a website.'],
];

// The people below had no article of their own on English Wikipedia, so their answers come from our own knowledge.
const NO_ARTICLE = ['Shahbaz Ahmed', 'Kaleemullah Khan', 'Zaid Ali T', 'Irfan Junejo', 'Ducky Bhai', 'Junaid Akram', 'Nimra Ahmad'];

function outline(tree: Tree): string {
  const lines: string[] = [];
  function visit(node: TreeNode, depth: number, answer: string): void {
    const text = node.kind === 'question' ? node.text : `[${node.name}]`;
    lines.push(`${'  '.repeat(depth)}${answer}${text}`);
    if (node.kind === 'question') {
      visit(node.yes, depth + 1, 'YES  ');
      visit(node.no, depth + 1, 'NO   ');
    }
  }
  visit(tree.root, 0, '');
  return lines.join('\n');
}

function summary(tree: Tree): string {
  const { items, questions, height, totalDepth } = measure(tree.root);
  return `${items} items, ${questions} questions, height ${height} (smallest possible ${Math.ceil(Math.log2(items))}), average depth ${(totalDepth / items).toFixed(2)}.`;
}

function unsureTable(trees: Tree[]): string {
  const lines = ['| Item | Question | Our answer | Why it is unsure |', '|---|---|---|---|'];
  for (const [name, part, reason] of UNSURE) {
    const step = trees.flatMap((tree) => findItem(tree, name).path).find((entry) => entry.question.text.includes(part));
    if (step === undefined) throw new Error(`"${name}" is never asked a question with "${part}". Fix the UNSURE list.`);
    lines.push(`| ${name} | ${step.question.text} | ${step.branch === 'yes' ? 'Yes' : 'No'} | ${reason} |`);
  }
  return lines.join('\n');
}

const characters = createCharacterTree();
const attacks = createAttackTree();
for (const name of NO_ARTICLE) if (findItem(characters, name).item === null) throw new Error(`"${name}" is not in the tree.`);

const notes = preorder(attacks).order
  .flatMap((node) => (node.kind === 'item' ? [`**${node.name}**  \n${(node.note ?? '').replaceAll('\n', '  \n')}`] : []))
  .join('\n\n');

const page = `# Fact check

This file is made by \`npm run facts\`. Do not edit it by hand.

Every answer must be true and must stay true. To read an item's answers, follow the lines up from its name.
The answers were compared with English Wikipedia articles on 30 December 2026, partly by a script that looked for
countries, titles and years on both sides of each question. That finds many mistakes, but not all of them.
Words such as "mainly" and "well-known" are a judgement, not a fact.

These people had no article there, so please check them yourself: ${NO_ARTICLE.join(', ')}.

Politicians are left out on purpose, because our rules do not allow questions about politics.

## Answers we are unsure about

${unsureTable([characters, attacks])}

One more point about names: MITRE ATT&CK lists password spraying (T1110.003) and credential stuffing (T1110.004)
as kinds of brute force (T1110). In our tree "Brute force" means guessing many passwords for one account (T1110.001).

## Characters

${summary(characters)}

\`\`\`text
${outline(characters)}
\`\`\`

## Cyber attacks

${summary(attacks)}

\`\`\`text
${outline(attacks)}
\`\`\`

## Notes shown with each attack

The first steps are short summaries in our own words, based on the source named under each one.

${notes}
`;

mkdirSync('docs', { recursive: true });
writeFileSync('docs/fact-check.md', page);
console.log(`characters: ${summary(characters)}`);
console.log(`attacks:    ${summary(attacks)}`);
console.log(`docs/fact-check.md written, ${UNSURE.length} answers marked as unsure`);
