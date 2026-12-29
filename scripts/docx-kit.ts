// docx-kit.ts - helpers shared by the report and the viva sheet, so that both look the same.

import { readFileSync, writeFileSync } from 'node:fs';
import {
  AlignmentType, BorderStyle, Document, Footer, HeadingLevel, ImageRun, LevelFormat, Packer, PageNumber, Paragraph,
  ShadingType, Table, TableCell, TableRow, TextRun, VerticalAlign, WidthType,
} from 'docx';
import type { FileChild } from 'docx';
import { estimatePageNumbers } from 'docx/layout';
import JSZip from 'jszip';

export type Team = {
  project: string; subtitle: string; course: string; courseCode: string; section: string; lecturer: string;
  submissionDate: string; members: { name: string; roll: string; contribution: string }[];
};
export const team: Team = JSON.parse(readFileSync('team.json', 'utf8'));
export const results = JSON.parse(readFileSync('deliverables/results.json', 'utf8'));

/** 669942 becomes 669,942. */
export const big = (value: number) => Math.round(value).toLocaleString('en-GB');

export const TEXT_WIDTH = 9026; // A4 with margins of one inch, in twentieths of a point
const BODY = 'Calibri';
const CODE = 'Courier New';
const INK = '14202B';
const BLUE = '0B5CAD';

/** Turns **bold** and `code` into separate runs. */
function runs(text: string, base: { bold?: boolean; size?: number; color?: string } = {}): TextRun[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/).filter((part) => part !== '').map((part) => {
    if (part.startsWith('**')) return new TextRun({ ...base, text: part.slice(2, -2), bold: true });
    if (part.startsWith('`')) return new TextRun({ ...base, text: part.slice(1, -1), font: CODE, size: (base.size ?? 22) - 2 });
    return new TextRun({ ...base, text: part });
  });
}

export const h1 = (text: string, pageBreakBefore = false) => new Paragraph({ text, heading: HeadingLevel.HEADING_1, pageBreakBefore });
export const h2 = (text: string) => new Paragraph({ text, heading: HeadingLevel.HEADING_2 });
export const p = (text: string, options: { keepNext?: boolean } = {}) =>
  new Paragraph({ children: runs(text), spacing: { after: 120 }, ...options });
export const bullet = (text: string) =>
  new Paragraph({ children: runs(text), numbering: { reference: 'bullets', level: 0 }, spacing: { after: 60 } });

export function centred(text: string, size: number, bold = false, after = 80): Paragraph {
  return new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after }, children: runs(text, { size, bold }) });
}

/** The line under a table. */
export const tableCaption = (text: string) =>
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 60, after: 160 }, children: runs(text, { size: 19, color: '465564' }) });

/** A block of code on a light background. Long lines wrap with an indent. */
export function code(text: string, size = 17): Paragraph[] {
  const lines = text.replace(/\s+$/, '').split('\n');
  return lines.map((line, index) => new Paragraph({
    children: [new TextRun({ text: line === '' ? ' ' : line, font: CODE, size })],
    run: { font: CODE, size }, // the paragraph mark too, or empty lines become taller
    shading: { type: ShadingType.CLEAR, fill: 'EDF1F4' },
    indent: { left: 340, hanging: 260 },
    spacing: { before: 0, after: index === lines.length - 1 ? 140 : 0, line: 240 },
    keepLines: true,
    keepNext: lines.length <= 20 && index < lines.length - 1,
  }));
}

/** Copies lines from a source file, from the line with `from` to the next line with `to`. The report then always matches the program. */
export function excerpt(file: string, from: string, to: string): string {
  const lines = readFileSync(file, 'utf8').split('\n');
  const start = lines.findIndex((line) => line.includes(from));
  const length = lines.slice(start).findIndex((line, index) => index > 0 && line.includes(to));
  if (start === -1 || length === -1) throw new Error(`"${from}" to "${to}" was not found in ${file}`);
  const part = lines.slice(start, start + length + 1);
  const indent = Math.min(...part.filter((line) => line.trim() !== '').map((line) => line.length - line.trimStart().length));
  return part.map((line) => line.slice(indent)).join('\n');
}

export function lineOf(file: string, text: string): number {
  const index = readFileSync(file, 'utf8').split('\n').findIndex((line) => line.includes(text));
  if (index === -1) throw new Error(`"${text}" was not found in ${file}`);
  return index + 1;
}

/** Reads the width and height that are stored at the start of every PNG file. */
function pngSize(data: Buffer): { width: number; height: number } {
  return { width: data.readUInt32BE(16), height: data.readUInt32BE(20) };
}

export function picture(path: string, widthInches: number, caption: string, alt: string): Paragraph[] {
  const data = readFileSync(path);
  const size = pngSize(data);
  const width = Math.round(widthInches * 96);
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      keepNext: true,
      spacing: { before: 60, after: 40 },
      children: [new ImageRun({
        type: 'png',
        data,
        transformation: { width, height: Math.round((width * size.height) / size.width) },
        altText: { name: caption, title: caption, description: alt },
      })],
    }),
    new Paragraph({ alignment: AlignmentType.CENTER, spacing: { after: 140 }, children: runs(caption, { size: 19, color: '465564' }) }),
  ];
}

/** The first row is the header. Widths are fractions that add up to 1. */
export function table(rows: string[][], widths: number[], options: { numbers?: number[]; size?: number } = {}): Table {
  const columnWidths = widths.map((width) => Math.round(width * TEXT_WIDTH));
  const border = { style: BorderStyle.SINGLE, size: 4, color: 'B9C4CE' };
  return new Table({
    width: { size: columnWidths.reduce((sum, width) => sum + width, 0), type: WidthType.DXA },
    columnWidths,
    borders: { top: border, bottom: border, left: border, right: border, insideHorizontal: border, insideVertical: border },
    rows: rows.map((row, rowIndex) => new TableRow({
      tableHeader: rowIndex === 0,
      cantSplit: true,
      children: row.map((cell, column) => new TableCell({
        width: { size: columnWidths[column], type: WidthType.DXA },
        verticalAlign: VerticalAlign.CENTER,
        margins: { top: 50, bottom: 50, left: 100, right: 100 },
        shading: rowIndex === 0 ? { type: ShadingType.CLEAR, fill: INK } : undefined,
        children: [new Paragraph({
          alignment: options.numbers?.includes(column) ? AlignmentType.RIGHT : AlignmentType.LEFT,
          keepNext: rowIndex < rows.length - 1 && rows.length <= 12,
          children: runs(cell, { size: options.size ?? 20, ...(rowIndex === 0 ? { bold: true, color: 'FFFFFF' } : {}) }),
        })],
      })),
    })),
  });
}

export const space = (after = 120) => new Paragraph({ children: [], spacing: { before: 0, after, line: 120 } });

export async function writeDocument(path: string, title: string, children: FileChild[]): Promise<void> {
  const heading = (size: number, before: number, after: number) => ({
    run: { font: BODY, size, bold: true, color: INK },
    paragraph: { spacing: { before, after }, keepNext: true, keepLines: true },
  });
  const document = new Document({
    title,
    creator: team.members.map((member) => member.name).join(', '),
    pageNumbers: estimatePageNumbers,
    styles: {
      default: {
        document: { run: { font: BODY, size: 22, color: INK }, paragraph: { spacing: { line: 264 } } },
        heading1: { ...heading(32, 280, 120), run: { font: BODY, size: 32, bold: true, color: BLUE } },
        heading2: heading(25, 200, 80),
      },
    },
    numbering: {
      config: [
        { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 500, hanging: 260 } } } }] },
      ],
    },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1300, bottom: 1300, left: 1440, right: 1440 } } },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: `${title}   |   `, size: 18, color: '465564' }),
              new TextRun({ children: ['Page ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES], size: 18, color: '465564' }),
            ],
          })],
        }),
      },
      children,
    }],
  });

  await writeZip(path, await JSZip.loadAsync(await Packer.toBuffer(document)));
}

/** Word and PowerPoint files are ZIP files. Some versions refuse folder entries in them, so only files are written. */
export async function writeZip(path: string, zip: JSZip): Promise<void> {
  const clean = new JSZip();
  for (const [name, entry] of Object.entries(zip.files)) {
    if (!entry.dir) clean.file(name, await entry.async('nodebuffer'), { createFolders: false });
  }
  writeFileSync(path, await clean.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
  console.log(`${path} written`);
}
