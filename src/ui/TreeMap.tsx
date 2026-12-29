// TreeMap.tsx - the whole tree on one small map, like a map of a city: only lines and dots.
// It uses the same places as TreeView, but every question is open.

import { layoutTree } from '../core/layout.ts';
import type { PlacedNode } from '../core/layout.ts';
import { labelOf } from '../core/tree.ts';
import type { Tree } from '../core/tree.ts';
import type { Marks } from './marks.ts';
import type { Tone } from './TreeView.tsx';

const WIDTH = 1400;
const PADDING = 12;

type Props = { tree: Tree; marks: Marks; currentId: string | null; isTall: boolean };

export function TreeMap({ tree, marks, currentId, isTall }: Props) {
  const pictureHeight = isTall ? 880 : 350;
  const { nodes, rows, height } = layoutTree(tree);
  const x = (placed: PlacedNode) => PADDING + (placed.depth / Math.max(1, height)) * (WIDTH - 2 * PADDING - 190);
  const y = (placed: PlacedNode) => PADDING + ((placed.row + 0.5) / rows) * (pictureHeight - 2 * PADDING);
  const byId = new Map(nodes.map((placed) => [placed.node.id, placed]));

  /** All lines or dots of one tone are one path. That keeps the drawing fast, even with many nodes. */
  function lines(tones: Tone[]): string {
    let path = '';
    for (const child of nodes) {
      const parent = child.parentId === null ? undefined : byId.get(child.parentId);
      if (parent === undefined || !tones.includes(marks.get(child.node.id)?.tone ?? 'plain')) continue;
      path += `M${x(parent).toFixed(1)} ${y(parent).toFixed(1)}V${y(child).toFixed(1)}H${x(child).toFixed(1)}`;
    }
    return path;
  }
  function dots(tones: Tone[]): string {
    return nodes
      .filter((placed) => tones.includes(marks.get(placed.node.id)?.tone ?? 'plain'))
      .map((placed) => `M${x(placed).toFixed(1)} ${y(placed).toFixed(1)}h0`)
      .join('');
  }

  const current = currentId === null ? undefined : byId.get(currentId);
  const round = 'fill-none [stroke-linecap:round]';
  return (
    <svg viewBox={`0 0 ${WIDTH} ${pictureHeight}`} className="h-full w-full" role="img" aria-label={`Map of the whole tree with ${rows} items`} data-testid="map">
      <path d={lines(['plain', 'dim'])} className="fill-none stroke-line stroke-[0.8]" />
      <path d={lines(['done'])} className="fill-none stroke-path stroke-[0.9]" />
      <path d={lines(['waiting'])} className="fill-none stroke-wait stroke-1" />
      <path d={lines(['path', 'current'])} className="fill-none stroke-path stroke-[3]" />
      <path d={dots(['done'])} className={`${round} stroke-path stroke-[3]`} />
      <path d={dots(['waiting'])} className={`${round} stroke-wait stroke-[4]`} />
      <path d={dots(['path'])} className={`${round} stroke-path stroke-[7]`} />
      {current && (
        <g transform={`translate(${x(current)} ${y(current)})`}>
          <circle r={6} className="fill-ink stroke-white stroke-2" />
          <text x={11} y={5} className="fill-ink stroke-white stroke-[5] text-lg font-bold [paint-order:stroke]">
            {current.node.kind === 'item' ? labelOf(current.node) : ''}
          </text>
        </g>
      )}
    </svg>
  );
}
