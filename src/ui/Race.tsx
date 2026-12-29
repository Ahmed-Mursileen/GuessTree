// Race.tsx - the tree and the list look for the same item. Both ask one question at a time.

import { useEffect, useState } from 'react';
import type { ItemCost } from '../core/analysis.ts';
import { Button } from './parts.tsx';

const PICTURES = 90; // the race is shown in about this many pictures

export function Race({ costs }: { costs: ItemCost[] }) {
  const [goal, setGoal] = useState<ItemCost>(costs[Math.floor(costs.length * 0.7)]);
  const [asked, setAsked] = useState<number | null>(null); // questions asked so far, or null before the race

  const longest = Math.max(goal.tree, goal.list);
  const running = asked !== null && asked < longest;

  useEffect(() => {
    if (!running) return;
    // Go slowly while the tree is still asking, then faster, so that a long list does not take minutes.
    const isEarly = asked < goal.tree;
    const next = asked + (isEarly ? 1 : Math.max(1, Math.ceil(longest / PICTURES)));
    const timer = setTimeout(() => setAsked(Math.min(longest, next)), isEarly ? 160 : 50);
    return () => clearTimeout(timer);
  }, [running, asked, goal, longest]);

  function start() {
    setGoal(costs[Math.floor(Math.random() * costs.length)]);
    setAsked(0);
  }

  return (
    <section className="rounded-3xl bg-white p-6">
      <div className="mb-3 flex flex-wrap items-center gap-4">
        <h2 className="font-fun text-2xl font-semibold">Race: find {goal.name}</h2>
        <Button look="solid" onClick={start}>{asked === null ? 'Start the race' : 'Race again'}</Button>
      </div>
      <Lane name="Tree" need={goal.tree} asked={asked ?? 0} longest={longest} now="Following the answers down" fill="bg-path" />
      <Lane
        name="List"
        need={goal.list}
        asked={asked ?? 0}
        longest={longest}
        now={`Is it ${costs[Math.min(costs.length, Math.max(1, asked ?? 1)) - 1].name}?`}
        fill="bg-[#7f8f8a]"
      />
    </section>
  );
}

type LaneProps = { name: string; need: number; asked: number; longest: number; now: string; fill: string };

function Lane({ name, need, asked, longest, now, fill }: LaneProps) {
  const done = asked >= need;
  const count = Math.min(asked, need);
  return (
    <div className="mb-3 grid grid-cols-[4rem_1fr_11rem] items-center gap-3 text-xl">
      <strong className="font-fun font-semibold">{name}</strong>
      <div className="relative h-11 overflow-hidden rounded-full bg-ground">
        <div className={`h-full rounded-full ${fill}`} style={{ width: `max(2.75rem, ${(100 * count) / longest}%)` }} />
        <span className="absolute inset-y-0 right-4 flex items-center text-base">
          <span className="rounded-full bg-white/85 px-3">{done ? 'Found!' : asked === 0 ? 'Ready' : now}</span>
        </span>
      </div>
      <span data-testid={`race-${name.toLowerCase()}`}>
        <strong>{count}</strong> {count === 1 ? 'question' : 'questions'}
      </span>
    </div>
  );
}
