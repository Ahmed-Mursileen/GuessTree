// TreeView.tsx - draws the tree as SVG, from left to right.
// layout.ts gives each node a column (depth) and a row. This file turns those into pixels.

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
  marks: Map<string, Mark>;
  currentId: string | null; // kept in view when the drawing scrolls
  onInspect: (node: TreeNode) => void; // called on hover, focus and click
};

const PADDING = 10;
const GAP = 46; // space between a question and its children, for the lines and the Yes/No labels
const LINE_HEIGHT = 18;
const MIN_ROW = 24;
const MAX_ROW = 64;
const MIN_COLUMN = 176;
const MAX_COLUMN = 300;
const ITEM_PADDING = 11;
const BADGE_SPACE = 62; // room for a badge to the right of the deepest items

const STYLES: Record<Tone, { box: string; text: string }> = {
  plain: { box: 'fill-white stroke-muted', text: 'fill-ink' },
  current: { box: 'fill-ink stroke-ink stroke-[3]', text: 'fill-white font-bold' },
  path: { box: 'fill-path-soft stroke-path stroke-[3]', text: 'fill-ink font-bold' },
  waiting: { box: 'fill-wait-soft stroke-wait stroke-[2.5] [stroke-dasharray:6_4]', text: 'fill-ink' },
  done: { box: 'fill-path-soft stroke-path stroke-[1.5]', text: 'fill-ink' },
  dim: { box: 'fill-white stroke-muted', text: 'fill-ink' },
};

export function TreeView({ tree, marks, currentId, onInspect }: Props) {
  const frame = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 1480, height: 980 });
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

  const layout = layoutTree(tree);
  const itemWidth = (placed: PlacedNode) => textWidth(labelOf(placed.node)) + 2 * ITEM_PADDING + 4;

  // Fill the space when the tree is small. Keep a readable minimum and scroll when it is large.
  const rowHeight = clamp((size.height - 2 * PADDING) / layout.rows, MIN_ROW, MAX_ROW);
  const deepest = layout.nodes.filter((placed) => placed.depth === layout.height);
  const lastColumn = Math.max(...deepest.map(itemWidth));
  const free = size.width - 2 * PADDING - lastColumn - BADGE_SPACE;
  const columnWidth = layout.height === 0 ? MAX_COLUMN : clamp(free / layout.height, MIN_COLUMN, MAX_COLUMN);
  const boxWidth = columnWidth - GAP;
  const maxLines = Math.max(2, Math.floor((2 * rowHeight - 12) / LINE_HEIGHT));

  const left = (placed: PlacedNode) => PADDING + placed.depth * columnWidth;
  const middle = (placed: PlacedNode) => PADDING + (placed.row + 0.5) * rowHeight;

  const rightEdges = layout.nodes.map((placed) => left(placed) + (placed.node.kind === 'item' ? itemWidth(placed) + BADGE_SPACE : boxWidth));
  const width = Math.max(...rightEdges) + PADDING;
  const height = layout.rows * rowHeight + 2 * PADDING;

  const byId = new Map(layout.nodes.map((placed) => [placed.node.id, placed]));
  const active = activeId === null ? undefined : byId.get(activeId);
  const current = currentId === null ? undefined : byId.get(currentId);

  // Scroll the current node into view, but only when the drawing is larger than its frame.
  const currentX = current ? left(current) : 0;
  const currentY = current ? middle(current) : 0;
  useEffect(() => {
    const element = frame.current;
    if (element === null || currentId === null) return;
    if (element.scrollWidth <= element.clientWidth && element.scrollHeight <= element.clientHeight) return;
    element.scrollTo({ left: currentX - element.clientWidth / 2, top: currentY - element.clientHeight / 2 });
  }, [currentId, currentX, currentY]);

  function inspect(node: TreeNode) {
    setActiveId(node.id);
    setScrolled(frame.current?.scrollLeft ?? 0);
    onInspect(node);
  }

  return (
    <div ref={frame} className="relative h-full w-full overflow-auto scroll-smooth" data-testid="tree">
      <svg width={width} height={height} role="group" aria-label="Decision tree" style={{ font: NODE_FONT }} className="block">
        {layout.nodes.map((child) => {
          const parent = child.parentId === null ? undefined : byId.get(child.parentId);
          if (parent === undefined) return null;
          return (
            <Edge
              key={`edge-${child.node.id}`}
              fromX={left(parent) + boxWidth}
              fromY={middle(parent)}
              toX={left(child)}
              toY={middle(child)}
              label={child.branch === 'yes' ? 'Yes' : 'No'}
              tone={marks.get(child.node.id)?.tone ?? 'plain'}
            />
          );
        })}

        {layout.nodes.map((placed) => {
          const { node } = placed;
          const mark = marks.get(node.id) ?? { tone: 'plain' };
          const isItem = node.kind === 'item';
          const lines = isItem ? [node.name] : wrapText(shortQuestion(node.text), boxWidth - 14, maxLines);
          const boxHeight = isItem ? Math.min(rowHeight - 3, 34) : lines.length * LINE_HEIGHT + 8;
          return (
            <g
              key={node.id}
              transform={`translate(${left(placed)} ${middle(placed)})`}
              tabIndex={0}
              role="img"
              aria-label={`${isItem ? 'Item' : 'Question'}: ${labelOf(node)}${mark.badge ? `, ${mark.badge}` : ''}`}
              data-node={node.id}
              data-tone={mark.tone}
              onMouseEnter={() => inspect(node)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => inspect(node)}
              onBlur={() => setActiveId(null)}
              className={`transition-opacity duration-300 ${mark.tone === 'dim' ? 'opacity-45 hover:opacity-100 focus:opacity-100' : ''}`}
            >
              <rect
                y={-boxHeight / 2}
                width={isItem ? itemWidth(placed) : boxWidth}
                height={boxHeight}
                rx={isItem ? boxHeight / 2 : 4}
                className={`transition-colors duration-300 ${STYLES[mark.tone].box}`}
              />
              <text className={`${STYLES[mark.tone].text} ${mark.crossedOut ? 'line-through' : ''}`}>
                {lines.map((line, index) => (
                  <tspan
                    key={index}
                    x={isItem ? ITEM_PADDING : 8}
                    y={(index - (lines.length - 1) / 2) * LINE_HEIGHT + 5}
                  >
                    {line}
                  </tspan>
                ))}
              </text>
              {mark.badge && <Badge text={mark.badge} x={isItem ? itemWidth(placed) : boxWidth} y={isItem ? 0 : -boxHeight / 2 - 5} isItem={isItem} />}
            </g>
          );
        })}
      </svg>

      {active && (
        <div
          role="tooltip"
          className="pointer-events-none absolute z-10 w-max max-w-80 rounded bg-ink px-3 py-2 text-base text-white shadow-lg"
          style={{
            left: Math.max(0, Math.min(left(active), scrolled + size.width - 330)), // stay inside the frame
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
    <g className={tone === 'dim' ? 'opacity-45' : ''}>
      <path d={`M ${fromX} ${fromY} H ${cornerX} V ${toY} H ${toX}`} fill="none" className={line} />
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
function Badge({ text, x, y, isItem }: { text: string; x: number; y: number; isItem: boolean }) {
  const width = text.length * 7.6 + 12;
  // Beside an item there is free space. On a question the badge sits on the top right corner.
  const left = isItem ? x + 5 : x - width + 6;
  return (
    <g transform={`translate(${left} ${y - 9})`}>
      <rect width={width} height={18} rx={3} className="fill-ink stroke-white" />
      <text x={width / 2} y={13.5} textAnchor="middle" className="fill-white text-[13px] font-bold">
        {text}
      </text>
    </g>
  );
}
