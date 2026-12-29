// AnalysisView.tsx - the numbers for the current tree, and the comparison with a list.

import { analyse, playWorstGame } from '../core/analysis.ts';
import type { Analysis } from '../core/analysis.ts';
import type { Tree } from '../core/tree.ts';

export function AnalysisView({ tree }: { tree: Tree }) {
  const numbers = analyse(tree);
  const worst = playWorstGame(tree);

  return (
    <div className="flex min-h-0 flex-1 gap-8 overflow-y-auto bg-white px-10 py-8">
      <div className="flex min-w-0 flex-1 flex-col gap-9">
        <dl className="flex flex-wrap gap-x-12 gap-y-4 border-b-2 border-ink pb-6">
          <Tile label="Items" value={numbers.items} />
          <Tile label="Questions" value={numbers.questions} note="items − 1" />
          <Tile label="Height" value={numbers.height} note="longest path" />
          <Tile label="Smallest possible height" value={numbers.smallestHeight} note={`ceil(log2 ${numbers.items})`} />
          <Tile label="Average depth" value={round(numbers.averageDepth)} note="questions per item" />
        </dl>

        <Comparison numbers={numbers} />
        <DepthChart numbers={numbers} />

        <p className="max-w-4xl text-lg leading-snug" data-testid="worst">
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

function Tile({ label, value, note }: { label: string; value: number | string; note?: string }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      {note && <dd className="text-base text-muted">{note}</dd>}
      <dd className="text-5xl leading-tight font-bold">{value}</dd>
      <dt className="text-lg">{label}</dt>
    </div>
  );
}

function Comparison({ numbers }: { numbers: Analysis }) {
  const longest = numbers.worstList;
  return (
    <section>
      <h2 className="text-2xl font-bold">Questions needed to find one item</h2>
      <p className="mb-4 text-lg text-muted">
        The list asks &ldquo;Is it X?&rdquo; for each item in turn. Both counts include the final &ldquo;Is it X?&rdquo;.
      </p>
      <div className="flex flex-col gap-5">
        <BarGroup title="Average" tree={numbers.averageTree} list={numbers.averageList} longest={longest} />
        <BarGroup title="Worst case" tree={numbers.worstTree} list={numbers.worstList} longest={longest} />
      </div>
    </section>
  );
}

type BarGroupProps = { title: string; tree: number; list: number; longest: number };

function BarGroup({ title, tree, list, longest }: BarGroupProps) {
  return (
    <div className="grid grid-cols-[8rem_1fr] items-center">
      <h3 className="text-xl font-semibold">{title}</h3>
      <div className="flex flex-col gap-1.5">
        <Bar name="Tree" value={tree} longest={longest} fill="bg-path" />
        <Bar name="List" value={list} longest={longest} fill="bg-[#8a97a3]" />
      </div>
    </div>
  );
}

function Bar({ name, value, longest, fill }: { name: string; value: number; longest: number; fill: string }) {
  return (
    <div className="grid grid-cols-[3.5rem_1fr] items-center text-lg" title={`${name}: ${round(value)} questions`}>
      <span>{name}</span>
      <div className="flex items-center gap-2 border-l border-line pr-16">
        <div className={`h-6 rounded-r ${fill}`} style={{ width: `${(100 * value) / longest}%` }} />
        <strong>{round(value)}</strong>
      </div>
    </div>
  );
}

function DepthChart({ numbers }: { numbers: Analysis }) {
  const most = Math.max(...numbers.depthCounts);
  const shown = numbers.depthCounts.map((count, depth) => ({ count, depth }));
  return (
    <section>
      <h2 className="text-2xl font-bold">How deep the items are</h2>
      <p className="mb-3 text-lg text-muted">Number of items at each depth. An even tree has all its items on one or two levels.</p>
      <div className="flex w-fit max-w-full items-end gap-3 overflow-x-auto border-b border-muted pr-2">
        {shown.map(({ count, depth }) => (
          <div key={depth} className="flex w-14 shrink-0 flex-col items-center" title={`Depth ${depth}: ${count} items`}>
            <strong className="text-lg">{count}</strong>
            <div className="w-6 rounded-t bg-path" style={{ height: `${(110 * count) / most}px` }} />
          </div>
        ))}
      </div>
      <div className="flex w-fit gap-3 pr-2 text-lg">
        {shown.map(({ depth }) => (
          <span key={depth} className="w-14 shrink-0 text-center">{depth}</span>
        ))}
        <span className="text-muted">depth</span>
      </div>
    </section>
  );
}

/** Every number behind the averages, so that they can be checked by hand. */
function CostTable({ numbers }: { numbers: Analysis }) {
  return (
    <section className="flex w-[480px] shrink-0 flex-col">
      <h2 className="mb-1 text-2xl font-bold">Questions for each item</h2>
      <div className="min-h-0 overflow-y-auto border-2 border-line">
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
                <td className="px-3 leading-6 text-right tabular-nums">{cost.tree}</td>
                <td className="px-3 leading-6 text-right tabular-nums">{cost.list}</td>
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
