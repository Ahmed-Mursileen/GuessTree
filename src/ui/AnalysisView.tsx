// AnalysisView.tsx - the numbers for the current tree, and the comparison with a list.

import { analyse, playWorstGame } from '../core/analysis.ts';
import type { Analysis } from '../core/analysis.ts';
import type { Tree } from '../core/tree.ts';
import { Race } from './Race.tsx';

const card = 'rounded-3xl bg-white p-6';
const title = 'font-fun text-2xl font-semibold';

export function AnalysisView({ tree }: { tree: Tree }) {
  const numbers = analyse(tree);
  const worst = playWorstGame(tree);

  return (
    <div className="flex min-h-0 min-w-0 flex-1 gap-3">
      <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto">
        <dl className="grid shrink-0 grid-cols-5 gap-3">
          <Tile label="Items" value={numbers.items} note="the leaves" />
          <Tile label="Questions" value={numbers.questions} note="items − 1" />
          <Tile label="Height" value={numbers.height} note="longest path" />
          <Tile label="Smallest height" value={numbers.smallestHeight} note={`ceil(log2 ${numbers.items})`} />
          <Tile label="Average depth" value={round(numbers.averageDepth)} note="questions per item" />
        </dl>

        <Race costs={numbers.costs} />

        <div className="grid flex-1 grid-cols-[1.25fr_1fr] gap-3">
          <Comparison numbers={numbers} />
          <DepthChart numbers={numbers} />
        </div>

        <p className={`${card} shrink-0 text-lg leading-snug`} data-testid="worst">
          <strong>If every answer is &ldquo;don&rsquo;t know&rdquo;:</strong> the game asks all {worst.questions} questions and
          makes {worst.guesses} guesses, so the worst case is O(n). The pending stack held at most {worst.highestStack} branches,
          and the height is {numbers.height}.
        </p>
      </div>

      <CostTable numbers={numbers} />
    </div>
  );
}

function round(value: number): string {
  return Number(value.toFixed(2)).toString();
}

function Tile({ label, value, note }: { label: string; value: number | string; note: string }) {
  return (
    <div className="flex flex-col-reverse justify-end rounded-3xl bg-white px-6 py-4">
      <dd className="text-base text-muted">{note}</dd>
      <dd className="font-fun text-5xl leading-tight font-semibold">{value}</dd>
      <dt className="text-lg">{label}</dt>
    </div>
  );
}

function Comparison({ numbers }: { numbers: Analysis }) {
  const longest = numbers.worstList;
  return (
    <section className={card}>
      <h2 className={title}>Questions needed to find one item</h2>
      <p className="mb-4 text-lg leading-snug text-muted">
        The list asks &ldquo;Is it X?&rdquo; for each item in turn. Both counts include the final &ldquo;Is it X?&rdquo;.
      </p>
      <div className="flex flex-col gap-9 pt-3">
        <BarGroup title="Average" tree={numbers.averageTree} list={numbers.averageList} longest={longest} />
        <BarGroup title="Worst case" tree={numbers.worstTree} list={numbers.worstList} longest={longest} />
      </div>
    </section>
  );
}

type BarGroupProps = { title: string; tree: number; list: number; longest: number };

function BarGroup({ title: name, tree, list, longest }: BarGroupProps) {
  return (
    <div className="grid grid-cols-[7rem_1fr] items-center">
      <h3 className="text-xl font-semibold">{name}</h3>
      <div className="flex flex-col gap-1.5">
        <Bar name="Tree" value={tree} longest={longest} fill="bg-path" />
        <Bar name="List" value={list} longest={longest} fill="bg-[#7f8f8a]" />
      </div>
    </div>
  );
}

function Bar({ name, value, longest, fill }: { name: string; value: number; longest: number; fill: string }) {
  return (
    <div className="grid grid-cols-[3.2rem_1fr] items-center text-xl" title={`${name}: ${round(value)} questions`}>
      <span>{name}</span>
      <div className="flex items-center gap-2 border-l border-line pr-16">
        <div className={`h-10 rounded-r-lg ${fill}`} style={{ width: `${(100 * value) / longest}%` }} />
        <strong>{round(value)}</strong>
      </div>
    </div>
  );
}

function DepthChart({ numbers }: { numbers: Analysis }) {
  const most = Math.max(...numbers.depthCounts);
  const first = numbers.depthCounts.findIndex((count) => count > 0); // the empty levels at the top are not drawn
  const shown = numbers.depthCounts.map((count, depth) => ({ count, depth })).slice(first);
  return (
    <section className={card}>
      <h2 className={title}>How deep the items are</h2>
      <p className="mb-3 text-lg leading-snug text-muted">Number of items at each depth. Depths 0 to {first - 1} have none.</p>
      <div className="flex items-end gap-1 border-b border-muted">
        {shown.map(({ count, depth }) => (
          <div key={depth} className="flex min-w-0 flex-1 flex-col items-center" title={`Depth ${depth}: ${count} items`}>
            <strong className="text-base">{count}</strong>
            <div className="w-8 max-w-full rounded-t bg-path" style={{ height: `${Math.max(2, (250 * count) / most)}px` }} />
          </div>
        ))}
      </div>
      <div className="flex gap-1 text-base">
        {shown.map(({ depth }) => (
          <span key={depth} className="min-w-0 flex-1 text-center">{depth}</span>
        ))}
      </div>
      <p className="text-center text-base text-muted">depth</p>
    </section>
  );
}

/** Every number behind the averages, so that they can be checked by hand. */
function CostTable({ numbers }: { numbers: Analysis }) {
  return (
    <section className={`${card} flex w-[430px] shrink-0 flex-col`}>
      <h2 className={`${title} mb-2`}>Questions for each item</h2>
      <div className="min-h-0 overflow-y-auto rounded-xl border-2 border-line">
        <table className="w-full text-base">
          <thead className="sticky top-0 bg-ink text-white">
            <tr>
              <th scope="col" className="px-3 py-1.5 text-left">Item</th>
              <th scope="col" className="px-3 py-1.5 text-right">Tree</th>
              <th scope="col" className="px-3 py-1.5 text-right">List</th>
            </tr>
          </thead>
          <tbody>
            {numbers.costs.map((cost) => (
              <tr key={cost.list} className="border-t border-line">
                <td className="px-3 leading-6">{cost.name}</td>
                <td className="px-3 text-right leading-6 tabular-nums">{cost.tree}</td>
                <td className="px-3 text-right leading-6 tabular-nums">{cost.list}</td>
              </tr>
            ))}
          </tbody>
          <tfoot className="sticky bottom-0 bg-ground font-bold">
            <tr className="border-t-2 border-ink">
              <td className="px-3 py-1.5">Average</td>
              <td className="px-3 py-1.5 text-right tabular-nums">{round(numbers.averageTree)}</td>
              <td className="px-3 py-1.5 text-right tabular-nums">{round(numbers.averageList)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
