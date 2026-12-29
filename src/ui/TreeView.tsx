// TreeView.tsx - draws the tree as SVG, from left to right.
// layout.ts gives each node a column (depth) and a row. This file turns those into pixels.
// A closed question is drawn as one box with the number of items below it.

import { useEffect, useRef, useState } from 'react';
import { layoutTree } from '../core/layout.ts';
import type { PlacedNode } from '../core/layout.ts';
import { labelOf } from '../core/tree.ts';
import type { Tree, TreeNode } from '../core/tree.ts';
import { NODE_FONT, shortQuestion, textWidth, wrapText } from './text.ts';

// How a node looks. Each tone also differs in shape, line or label, not only in colour.
export type Tone = 'plain' | 'current' | 'path' | 'waiting' | 'done' | 'dim';
export type Mark = { tone: Tone; badge?: string; crossedOut?: boolean };

type Props = {
  tree: Tree;
  open: Set<string>; // ids of the open questions
  marks: Map<string, Mark>;
  currentId: string | null; // kept in view when the drawing scrolls
  onInspect: (node: TreeNode | null) => void; // called on hover and focus
  onToggle?: (node: TreeNode) => void; // a click opens or closes a question
};

const PADDING = 12;
const GAP = 46; // space between a question and its children, for the lines and the Yes/No labels
const LINE_HEIGHT = 18;
const MIN_ROW = 24;
const MAX_ROW = 58;
const MIN_COLUMN = 196;
const MAX_COLUMN = 300;
const SMALL_COLUMN = 82; // a column that shows only the number of the question
const SIDE = 12; // space between the edge of a round box and its text
const BADGE_SPACE = 66; // room for a badge to the right of the last boxes

const STYLES: Record<Tone, { box: string; text: string }> = {
  plain: { box: 'fill-white stroke-muted stroke-[1.5]', text: 'fill-ink' },
  current: { box: 'fill-ink stroke-ink stroke-[3]', text: 'fill-white font-bold' },
  path: { box: 'fill-path-soft stroke-path stroke-[3]', text: 'fill-ink font-bold' },
  waiting: { box: 'fill-wait-soft stroke-wait stroke-[2.5] [stroke-dasharray:6_4]', text: 'fill-ink' },
  done: { box: 'fill-path-soft stroke-path stroke-[1.5]', text: 'fill-ink' },
  dim: { box: 'fill-white stroke-muted', text: 'fill-ink' },
};

export function TreeView({ tree, open, marks, currentId, onInspect, onToggle }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1880, height: 520 });
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(0); // how far the drawing was scrolled when the hover text opened

  // Follow the size of the space we are given.
  useEffect(() => {
    const element = frame.current;
    if (element === null) return;
    const observer = new ResizeObserver(() => setSize({ width: element.clientWidth, height: element.clientHeight }));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const layout = layoutTree(tree, open);
  const isRound = (placed: PlacedNode) => placed.node.kind === 'item' || placed.hidden > 0;
  const toneOf = (placed: PlacedNode) => marks.get(placed.node.id)?.tone ?? 'plain';

  /** The text in a round box: the name of an item, or a closed question with its number of items. */
  function roundText(placed: PlacedNode): string {
    if (placed.hidden === 0) return labelOf(placed.node);
    const items = `${placed.hidden} items`;
    return toneOf(placed) === 'dim' ? items : `${wrapText(shortQuestion(labelOf(placed.node)), 210, 1)[0]} · ${items}`;
  }
  const roundWidth = (placed: PlacedNode) => textWidth(roundText(placed)) + 2 * SIDE + 4;

  // Rows: fill the space when there are few. Keep a readable minimum and scroll when there are many.
  const rowHeight = clamp((size.height - 2 * PADDING) / layout.rows, MIN_ROW, MAX_ROW);

  // Columns: when the way is long, the first questions show only their number, so that the last ones have room.
  const lastWidth = Math.max(...layout.nodes.filter((placed) => placed.depth === layout.height).map(roundWidth));
  const free = size.width - 2 * PADDING - lastWidth - BADGE_SPACE;
  let small = 0;
  while (small < layout.height - 1 && small * SMALL_COLUMN + (layout.height - small) * MIN_COLUMN > free) small += 1;
  const large = clamp((free - small * SMALL_COLUMN) / Math.max(1, layout.height - small), MIN_COLUMN, MAX_COLUMN);

  const left = (depth: number) => PADDING + Math.min(depth, small) * SMALL_COLUMN + Math.max(0, depth - small) * large;
  const boxWidth = (depth: number) => (depth < small ? SMALL_COLUMN : large) - GAP;
  const middle = (placed: PlacedNode) => PADDING + (placed.row + 0.5) * rowHeight;
  const maxLines = Math.max(2, Math.floor((2 * rowHeight - 12) / LINE_HEIGHT));

  const rightEdges = layout.nodes.map((placed) => left(placed.depth) + (isRound(placed) ? roundWidth(placed) + BADGE_SPACE : boxWidth(placed.depth)));
  const width = Math.max(...rightEdges) + PADDING;
  const height = layout.rows * rowHeight + 2 * PADDING;

  const byId = new Map(layout.nodes.map((placed) => [placed.node.id, placed]));
  const active = activeId === null ? undefined : byId.get(activeId);
  const current = currentId === null ? undefined : byId.get(currentId);

  // Scroll the current node into view, but only when the drawing is larger than its frame.
  const currentX = current ? left(current.depth) : 0;
  const currentY = current ? middle(current) : 0;
  useEffect(() => {
    const element = frame.current;
    if (element === null || currentId === null) return;
    if (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight) return;
    element.scrollTo({ left: currentX - element.clientWidth / 2, top: currentY - element.clientHeight / 2 });
  }, [currentId, currentX, currentY]);

  function inspect(node: TreeNode | null) {
    setActiveId(node?.id ?? null);
    setScrolled(frame.current?.scrollLeft ?? 0);
    onInspect(node);
  }

  return (
    <div ref={frame} className="relative h-full w-full overflow-auto scroll-smooth" data-testid="tree">
      <svg
        width={width}
        height={height}
        role="group"
        aria-label="Decision tree"
        style={{ font: NODE_FONT, marginTop: Math.max(0, (size.height - height) / 2) }}
        className="block"
      >
        {layout.nodes.map((child) => {
          const parent = child.parentId === null ? undefined : byId.get(child.parentId);
          if (parent === undefined) return null;
          return (
            <Edge
              key={`edge-${child.node.id}`}
              fromX={left(parent.depth) + boxWidth(parent.depth)}
              fromY={middle(parent)}
              toX={left(child.depth)}
              toY={middle(child)}
              label={child.branch === 'yes' ? 'Yes' : 'No'}
              tone={toneOf(child)}
            />
          );
        })}

        {layout.nodes.map((placed) => {
          const { node, depth, hidden } = placed;
          const mark = marks.get(node.id) ?? { tone: 'plain' };
          const round = isRound(placed);
          const boxW = round ? roundWidth(placed) : boxWidth(depth);
          let lines = [String(depth + 1)]; // small columns show only the number of the question
          if (round) lines = [roundText(placed)];
          else if (depth >= small) lines = wrapText(shortQuestion(labelOf(node)), boxW - 14, maxLines);
          const boxH = round ? Math.min(rowHeight - 3, 32) : lines.length * LINE_HEIGHT + 8;
          const kind = node.kind === 'item' ? 'Item' : hidden > 0 ? `Closed question with ${hidden} items` : 'Question';
          const canToggle = onToggle !== undefined && node.kind === 'question';
          return (
            <g
              key={node.id}
              transform={`translate(${left(depth)} ${middle(placed)})`}
              tabIndex={0}
              role={canToggle ? 'button' : 'img'}
              aria-label={`${kind}: ${labelOf(node)}${mark.badge ? `, ${mark.badge}` : ''}`}
              data-node={node.id}
              data-tone={mark.tone}
              onMouseEnter={() => inspect(node)}
              onMouseLeave={() => inspect(null)}
              onFocus={() => inspect(node)}
              onBlur={() => inspect(null)}
              onClick={canToggle ? () => onToggle(node) : undefined}
              onKeyDown={canToggle ? (event) => event.key === 'Enter' && onToggle(node) : undefined}
              className={`transition-opacity duration-300 ${canToggle ? 'cursor-pointer' : ''} ${
                mark.tone === 'dim' ? 'opacity-50 hover:opacity-100 focus:opacity-100' : ''
              }`}
            >
              {/* A second box behind a closed question, because there is more inside it. */}
              {hidden > 0 && <rect x={4} y={-boxH / 2 + 3} width={boxW} height={boxH} rx={7} className="fill-ground stroke-muted" />}
              <rect y={-boxH / 2} width={boxW} height={boxH} rx={node.kind === 'item' ? boxH / 2 : 7} className={STYLES[mark.tone].box} />
              <text className={`${STYLES[mark.tone].text} ${mark.crossedOut ? 'line-through' : ''}`} textAnchor={depth < small && !round ? 'middle' : 'start'}>
                {lines.map((line, index) => (
                  <tspan
                    key={index}
                    x={round ? SIDE : depth < small ? boxW / 2 : 8}
                    y={(index - (lines.length - 1) / 2) * LINE_HEIGHT + 5}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
              {mark.badge && <Badge text={mark.badge} x={boxW} y={round ? 0 : -boxH / 2 - 5} isBeside={round} />}
            </g>
          );
        })}
      </svg>

      {active && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 w-max max-w-80 rounded-xl bg-ink px-3 py-2 text-lg leading-snug text-white shadow-lg"
          style={{
            left: Math.max(0, Math.min(left(active.depth), scrolled + size.width - 330)), // stay inside the frame
            ...(middle(active) > 110 ? { top: middle(active) - 34, transform: 'translateY(-100%)' } : { top: middle(active) + 34 }),
          }}
        >
          {labelOf(active.node)}
        </div>
      )}
    </div>
  );
}

function clamp(value: number, low: number, high: number): number {
  return Math.min(high, Math.max(low, value));
}

type EdgeProps = { fromX: number; fromY: number; toX: number; toY: number; label: string; tone: Tone };

/** A line with two corners: right, up or down, right again. The Yes/No label sits on the last part. */
function Edge({ fromX, fromY, toX, toY, label, tone }: EdgeProps) {
  const cornerX = fromX + 9;
  const taken = tone === 'path' || tone === 'current';
  let line = 'stroke-muted stroke-[1.5]';
  if (taken) line = 'stroke-path stroke-[4]';
  if (tone === 'waiting') line = 'stroke-wait stroke-[2.5] [stroke-dasharray:6_4]';
  return (
    <g className={tone === 'dim' ? 'opacity-50' : ''}>
      <path d={`M ${fromX} ${fromY} H ${cornerX} V ${toY} H ${toX}`} fill="none" strokeLinejoin="round" className={line} />
      <text
        x={(cornerX + toX) / 2 + 1}
        y={toY + 5}
        textAnchor="middle"
        className={`fill-ink stroke-white stroke-[5] text-sm [paint-order:stroke] ${taken ? 'font-bold' : ''}`}
      >
        {label}
      </text>
    </g>
  );
}

/** A small label on a node, for example "Stack 2" or the place in the output. */
function Badge({ text, x, y, isBeside }: { text: string; x: number; y: number; isBeside: boolean }) {
  const width = text.length * 7.6 + 12;
  // Beside a round box there is free space. On a question the badge sits on the top right corner.
  const left = isBeside ? x + 8 : x - width + 6;
  return (
    <g transform={`translate(${left} ${y - 9})`}>
      <rect width={width} height={18} rx={5} className="fill-ink stroke-white" />
      <text x={width / 2} y={13.5} textAnchor="middle" className="fill-white text-[13px] font-bold">
        {text}
      </text>
    </g>
  );
}
