// OperationsView.tsx - runs search, delete and the four traversals, and replays their steps.

import { useState } from 'react';
import {
  copyTree, deleteItem, findItem, fromPreorderList, inorder, levelOrder, measure, postorder, preorder, toJson, toPreorderList,
} from '../core/tree.ts';
import type { PathStep, QuestionNode, Step, Tree, TreeNode } from '../core/tree.ts';
import { openAround } from './focus.ts';
import { marksForSearch, marksForTraversal } from './marks.ts';
import type { Marks } from './marks.ts';
import { Button, Heading, Legend, NodeDetails, PathList, PlayerControls, SidePanel } from './parts.tsx';
import { shortQuestion } from './text.ts';
import { TreeMap } from './TreeMap.tsx';
import { TreeView } from './TreeView.tsx';
import { usePlayer } from './usePlayer.ts';

type Operation = 'search' | 'delete' | 'preorder' | 'inorder' | 'postorder' | 'level';

const OPERATIONS: Record<Operation, { name: string; about: string; cost: string }> = {
  search: {
    name: 'Search',
    about: 'Depth-first search by name. The tree is ordered by questions, not by names, so no branch can be skipped.',
    cost: 'O(n)',
  },
  delete: {
    name: 'Delete',
    about: 'Finds the item, then its sibling takes the place of the parent question. Only one link changes.',
    cost: 'Find O(n), relink O(1)',
  },
  preorder: {
    name: 'Preorder',
    about: 'Question, yes subtree, no subtree. It saves the tree: every question has two children, so this list alone can rebuild it.',
    cost: 'O(n)',
  },
  inorder: {
    name: 'Inorder',
    about: 'Yes subtree, question, no subtree. It gives no sorted order here. It only matches the drawing from top to bottom.',
    cost: 'O(n)',
  },
  postorder: {
    name: 'Postorder',
    about: 'Yes subtree, no subtree, question. Children finish before their parent, so heights and item counts can be added up.',
    cost: 'O(n)',
  },
  level: {
    name: 'Level order',
    about: 'One level at a time, using a queue. It lists the questions in the order they could be asked.',
    cost: 'O(n)',
  },
};

const TRAVERSALS = { preorder, inorder, postorder, level: levelOrder };
const SMALL = 12; // the most items in the small branch

// One finished operation. The steps are replayed on `before`, then on `after` once a link has changed.
type Run = { operation: Operation; before: Tree; after: Tree; steps: Step[]; path: PathStep[]; summary: string };

/** The first branch, in preorder, that is small enough to show every node. A branch of a tree is a tree too. */
function smallBranch(tree: Tree): Tree {
  const root = preorder(tree).order.find((node) => measure(node).items <= SMALL)!;
  return { root };
}

type Props = { tree: Tree; onTreeChange: () => void };

export function OperationsView({ tree, onTreeChange }: Props) {
  const [operation, setOperation] = useState<Operation>('preorder');
  const [scope, setScope] = useState<'small' | 'whole'>('small');
  const [name, setName] = useState('');
  const [run, setRun] = useState<Run | null>(null);
  const [inspected, setInspected] = useState<TreeNode | null>(null);
  const [toggled, setToggled] = useState<Set<string>>(new Set()); // questions opened or closed by hand
  const player = usePlayer(run === null ? 0 : run.steps.length);

  const needsName = operation === 'search' || operation === 'delete';
  const isSmall = !needsName && scope === 'small';
  const chosenTree = isSmall ? smallBranch(tree) : tree;

  function clear() {
    setRun(null);
    setToggled(new Set());
    player.goTo(0);
  }

  function start() {
    setToggled(new Set());
    if (operation === 'search') {
      const { item, path, steps } = findItem(tree, name);
      const visited = steps.filter((step) => step.action === 'visit').length;
      const summary = item ? `Found after visiting ${visited} of ${countNodes(tree)} nodes.` : `Not in the tree. All ${visited} nodes were visited.`;
      setRun({ operation, before: tree, after: tree, steps, path, summary });
    } else if (operation === 'delete') {
      const before = copyTree(tree); // only for the replay
      const { status, steps } = deleteItem(tree, name);
      const size = measure(tree.root);
      const summaries = {
        deleted: `Deleted. The tree now has ${size.items} items and ${size.questions} questions.`,
        'not-found': `Not in the tree. All ${steps.length} nodes were visited and nothing changed.`,
        'last-item': 'Refused. The tree must keep at least one item.',
      };
      setRun({ operation, before, after: tree, steps, path: [], summary: summaries[status] });
      if (status === 'deleted') onTreeChange();
    } else {
      const { steps } = TRAVERSALS[operation](chosenTree);
      setRun({ operation, before: chosenTree, after: chosenTree, steps, path: [], summary: summarise(operation, chosenTree) });
    }
    player.start();
  }

  const step = run?.steps[player.index];
  const shownTree = run === null ? chosenTree : step?.action === 'link' ? run.after : run.before;
  let marks: Marks = new Map();
  if (run !== null) marks = needsName ? marksForSearch(run.steps, player.index) : marksForTraversal(run.steps, player.index);

  // After a delete the removed nodes are only in `before`, but the list of visited nodes still names them.
  const nodes = new Map(preorder(run?.before ?? tree).order.map((node) => [node.id, node]));
  const finished = run !== null && player.index === player.last;

  // A small branch is fully open. In the whole tree only the way to the current node is open.
  const currentId = step?.nodeId ?? null;
  const open = isSmall
    ? new Set(preorder(shownTree).order.filter((node) => node.kind === 'question').map((node) => node.id))
    : openAround(shownTree, currentId ?? shownTree.root.id, currentId === null ? 3 : 2);
  for (const id of toggled) open.has(id) ? open.delete(id) : open.add(id);

  function toggle(node: TreeNode) {
    const next = new Set(toggled);
    next.has(node.id) ? next.delete(node.id) : next.add(node.id);
    setToggled(next);
  }

  // At a high speed the opened part would change too fast to read, so then the map has all the space.
  const mapOnly = !isSmall && player.playing && (player.speed === 'Fast' || player.speed === 'Turbo');
  const branchName = (chosenTree.root as QuestionNode).text ?? '';

  return (
    <div className="flex min-h-0 min-w-0 flex-1 gap-3">
      <SidePanel>
        <div className="grid grid-cols-3 gap-2" role="group" aria-label="Operation">
          {(Object.keys(OPERATIONS) as Operation[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={operation === key}
              onClick={() => {
                setOperation(key);
                clear();
              }}
              className={`rounded-xl border-2 px-1 py-2 font-fun text-lg font-semibold ${
                operation === key ? 'border-path bg-path text-white' : 'border-line bg-white hover:border-ink'
              }`}
            >
              {OPERATIONS[key].name}
            </button>
          ))}
        </div>

        <p className="text-base leading-snug">
          {OPERATIONS[operation].about} <strong>{OPERATIONS[operation].cost}.</strong>
        </p>

        <form
          className="flex flex-wrap items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!needsName || name.trim() !== '') start();
          }}
        >
          {needsName ? (
            <input
              aria-label="Item name"
              placeholder="Item name"
              list="item-names"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="min-w-0 flex-1 rounded-xl border-2 border-muted bg-white px-3 py-2 text-lg"
            />
          ) : (
            <select
              aria-label="Which part of the tree"
              value={scope}
              onChange={(event) => {
                setScope(event.target.value as 'small' | 'whole');
                clear();
              }}
              className="min-w-0 flex-1 rounded-xl border-2 border-muted bg-white px-2 py-2 text-lg"
            >
              <option value="small">Small branch</option>
              <option value="whole">Whole tree</option>
            </select>
          )}
          <datalist id="item-names">
            {preorder(tree).order.map((node) => node.kind === 'item' && <option key={node.id} value={node.name} />)}
          </datalist>
          <Button look="solid" type="submit">
            {needsName ? OPERATIONS[operation].name : `Run ${OPERATIONS[operation].name.toLowerCase()}`}
          </Button>
        </form>
        {isSmall && run === null && (
          <p className="text-base leading-snug text-muted">
            A branch of a tree is a tree too. This one starts at &ldquo;{branchName}&rdquo; and has {measure(chosenTree.root).items} items.
          </p>
        )}

        {run !== null && step !== undefined && (
          <>
            <PlayerControls player={player} />
            <p className="min-h-12 text-lg leading-snug font-semibold" data-testid="summary">
              {finished ? run.summary : step.text}
            </p>
            {finished && run.operation === 'search' && run.path.length > 0 && (
              <div className="max-h-56 shrink-0 overflow-y-auto rounded-xl bg-ground p-2">
                <PathList path={run.path} />
              </div>
            )}
            <div className="grid min-h-44 flex-1 basis-0 grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3">
              <Waiting isQueue={operation === 'level'} isPath={needsName} ids={step.waiting} nodes={nodes} />
              <Output run={run} index={player.index} nodes={nodes} />
            </div>
          </>
        )}

        <Legend kind={needsName ? 'search' : 'traversal'} />
        <NodeDetails node={inspected} />
      </SidePanel>

      <div className="flex min-w-0 flex-1 flex-col gap-3">
        {!isSmall && (
          <section className={`flex flex-col rounded-3xl bg-white px-5 py-3 ${mapOnly ? 'min-h-0 flex-1' : 'h-[42%]'}`}>
            <Heading>Map of the whole tree ({measure(shownTree.root).items} items)</Heading>
            <div className="min-h-0 flex-1">
              <TreeMap tree={shownTree} marks={marks} currentId={currentId} isTall={mapOnly} />
            </div>
          </section>
        )}
        {!mapOnly && (
          <section className="min-h-0 flex-1 overflow-hidden rounded-3xl bg-white">
            <TreeView tree={shownTree} open={open} marks={marks} currentId={currentId} onInspect={setInspected} onToggle={toggle} />
          </section>
        )}
      </div>
    </div>
  );
}

function countNodes(tree: Tree): number {
  return preorder(tree).order.length;
}

/** What the finished traversal gives us. Every number is worked out from the tree that was used. */
function summarise(operation: 'preorder' | 'inorder' | 'postorder' | 'level', tree: Tree): string {
  const size = measure(tree.root);
  if (operation === 'preorder') {
    const rebuilt = fromPreorderList(toPreorderList(tree));
    const same = toJson(rebuilt, '') === toJson(tree, '');
    return `The tree was rebuilt from this list and is ${same ? 'identical' : 'DIFFERENT'}.`;
  }
  if (operation === 'inorder') return 'This is the drawing read from top to bottom. It is not sorted by name.';
  if (operation === 'postorder') return `The root comes last: ${size.items} items, height ${size.height}.`;
  return `${size.questions} questions on ${size.height} levels, the earliest first.`;
}

const listStyle = 'mt-1 min-h-0 flex-1 overflow-y-auto rounded-xl border-2 border-line p-1 text-[15px] leading-snug';
const MOST_ROWS = 60; // long lists show only their newest part, so that a fast replay stays smooth

function shortLabel(node: TreeNode | undefined): string {
  if (node === undefined) return '';
  return node.kind === 'question' ? shortQuestion(node.text) : node.name;
}

type WaitingProps = { isQueue: boolean; isPath: boolean; ids: string[]; nodes: Map<string, TreeNode> };

/** The stack (top first) or the queue (front first) at this step. */
function Waiting({ isQueue, isPath, ids, nodes }: WaitingProps) {
  // In a search the open calls are exactly the path, so they look like the path in the drawing.
  const look = isPath ? 'border-path bg-path-soft' : 'border-dashed border-wait bg-wait-soft';
  const shown = (isQueue ? ids : [...ids].reverse()).slice(0, MOST_ROWS);
  return (
    <div className="flex min-h-0 flex-col">
      <Heading>{isQueue ? `Queue (${ids.length})` : `Stack (${ids.length})`}</Heading>
      <p className="text-sm text-muted">{isQueue ? 'Front first' : 'Top first'}</p>
      <ol className={listStyle} data-testid="waiting">
        {shown.map((id) => (
          <li key={id} className={`mb-1 rounded border px-1.5 py-0.5 ${look}`}>
            {shortLabel(nodes.get(id))}
          </li>
        ))}
        {ids.length > MOST_ROWS && <li className="px-1.5 text-muted">and {ids.length - MOST_ROWS} more</li>}
      </ol>
    </div>
  );
}

/** Traversals list their output. Search and delete list the nodes they visited. */
function Output({ run, index, nodes }: { run: Run; index: number; nodes: Map<string, TreeNode> }) {
  const isTraversal = run.operation !== 'search' && run.operation !== 'delete';
  const wanted = isTraversal ? 'output' : 'visit';
  const all = run.steps.slice(0, index + 1).filter((step) => step.action === wanted);
  const newest = all.map((step, place) => ({ id: step.nodeId, place: place + 1 })).slice(-MOST_ROWS).reverse();

  function extra(node: TreeNode | undefined): string {
    if (run.operation !== 'postorder' || node?.kind !== 'question') return '';
    const { items, height } = measure(node);
    return ` (${items} items, height ${height})`;
  }

  return (
    <div className="flex min-h-0 flex-col">
      <Heading>{isTraversal ? `Output (${all.length})` : `Visited (${all.length})`}</Heading>
      <p className="text-sm text-muted">Newest first</p>
      <ol className={listStyle} data-testid="output">
        {newest.map(({ id, place }) => (
          <li key={id} className="border-b border-line px-1 py-0.5">
            <strong>{place}</strong> {shortLabel(nodes.get(id))}
            {extra(nodes.get(id))}
          </li>
        ))}
        {all.length > MOST_ROWS && <li className="px-1 text-muted">and {all.length - MOST_ROWS} before</li>}
      </ol>
    </div>
  );
}
