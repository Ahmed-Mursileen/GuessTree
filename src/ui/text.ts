// text.ts - fitting text into the boxes of the drawing.

export const NODE_FONT = '15.5px "Atkinson Hyperlegible Next Variable"';

// Text is measured in bold, the widest case, so the lines do not move when a node is highlighted.
const MEASURE_FONT = `bold ${NODE_FONT}`;

/** "Is your character fictional?" becomes "Fictional?", so that it fits in a box. */
export function shortQuestion(text: string): string {
  const short = text.replace(/^(is|was|does|did|has|can) your character /i, '');
  return short.charAt(0).toUpperCase() + short.slice(1);
}

const pen = document.createElement('canvas').getContext('2d');

export function textWidth(text: string): number {
  if (pen === null) return text.length * 8;
  pen.font = MEASURE_FONT;
  return pen.measureText(text).width;
}

/** Splits text into lines that fit the width. Adds "…" when there are more lines than allowed. */
export function wrapText(text: string, width: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(' ')) {
    const longer = line === '' ? word : `${line} ${word}`;
    if (line !== '' && textWidth(longer) > width) {
      lines.push(line);
      line = word;
    } else {
      line = longer;
    }
  }
  lines.push(line);

  const kept = lines.slice(0, maxLines);
  if (lines.length > maxLines) kept[maxLines - 1] += '…';
  return kept.map((keptLine) => cutToWidth(keptLine, width));
}

/** Cuts letters from the end until the line fits. Only needed for very long words. */
function cutToWidth(line: string, width: number): string {
  if (textWidth(line) <= width) return line;
  let short = line.replace(/…$/, '');
  while (short.length > 1 && textWidth(`${short}…`) > width) short = short.slice(0, -1);
  return `${short.trimEnd()}…`;
}
