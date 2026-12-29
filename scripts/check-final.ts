// check-final.ts - fails while any placeholder such as [ROLL_NO_1] is still in the deliverables or the README.
// Run with: npm run check:final

import { existsSync, readFileSync } from 'node:fs';
import JSZip from 'jszip';

const FILES = [
  'deliverables/GuessTree-Report.docx',
  'deliverables/GuessTree-Slides.pptx',
  'deliverables/GuessTree-Viva-Sheet.docx',
  'README.md',
];
const PLACEHOLDER = /\[[A-Z][A-Z0-9_]{3,}\]/g;

/** All text of a Word or PowerPoint file. Tags are removed, so a placeholder that is split into parts is still found. */
async function officeText(path: string): Promise<string> {
  const zip = await JSZip.loadAsync(readFileSync(path));
  let text = '';
  for (const [name, entry] of Object.entries(zip.files)) {
    if (!name.endsWith('.xml')) continue;
    const xml = await entry.async('string');
    text += xml.replace(/<\/(w:p|a:p)>/g, '\n').replace(/<[^>]+>/g, '') + '\n';
  }
  return text;
}

let problems = 0;
for (const path of FILES) {
  if (!existsSync(path)) {
    console.log(`${path}: the file is missing`);
    problems += 1;
    continue;
  }
  const text = path.endsWith('.md') ? readFileSync(path, 'utf8') : await officeText(path);
  const found = [...new Set(text.match(PLACEHOLDER) ?? [])].sort();
  problems += found.length;
  console.log(found.length === 0 ? `${path}: no placeholders` : `${path}: ${found.length} left\n  ${found.join('\n  ')}`);
}

if (problems > 0) {
  console.log('\nNot ready. Fill in team.json, then run "npm run documents" and check again.');
  process.exit(1);
}
console.log('\nReady: no placeholders are left.');
