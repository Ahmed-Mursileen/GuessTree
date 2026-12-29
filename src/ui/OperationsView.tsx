// OperationsView.tsx - runs search, delete and the four traversals, and replays their steps.

import { useState } from 'react';
import {
  copyTree, deleteItem, findItem, fromPreorderList, inorder, levelOrder, measure, postorder, preorder,
  toJson, toPreorderList,
} from '../core/tree.ts';
import type { PathStep, Step, Tree, TreeNode } from '../core/tree.ts';
import { marksForSearch, marksForTraversal } from './marks.ts';
import type { Marks } from './marks.ts';
import { Button, Heading, Legend, NodeDetails, PathList, PlayerControls, SidePanel } from './parts.tsx';
import { shortQuestion } from './text.ts';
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

// One finished operation. The steps are replayed on `before`, then on `after` once a link has changed.
type Run = { operation: Operation; before: Tree; after: Tree; steps: Step[]; path: PathStep[]; summary: string };

type Props = { tree: Tree; onTreeChange: () => void };

export function OperationsView({ tree, onTreeChange }: Props) {
  const [operation, setOperation] = useState<Operation>('preorder');
  const [name, setName] = useState('');
  const [run, setRun] = useState<Run | null>(null);
  const [inspected, setInspected] = useState<TreeNode | null>(null);
  const player = usePlayer(run === null ? 0 : run.steps.length);

  const needsName = operation === 'search' || operation === 'delete';

  function choose(next: Operation) {
    setOperation(next);
    setRun(null);
    player.goTo(0);
  }

  function start() {
    if (operation === 'search') {
      const { item, path, steps } = findItem(tree, name);
      const summary = item
        ? `Found after visiting ${steps.length - 1} of ${countNodes(tree)} nodes.`
        : `Not in the tree. All ${steps.length} nodes were visited.`;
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
      const { steps } = TRAVERSALS[operation](tree);
      setRun({ operation, before: tree, after: tree, steps, path: [], summary: summarise(operation, tree) });
    }
    player.start();
  }

  const step = run?.steps[player.index];
  const shownTree = run === null ? tree : step?.action === 'link' ? run.after : run.before;
  let marks: Marks = new Map();
  if (run !== null) {
    marks = needsName ? marksForSearch(run.steps, player.index) : marksForTraversal(shownTree, run.steps, player.index);
  }
  // After a delete the removed nodes are only in `before`, but the list of visited nodes still names them.
  const nodes = new Map(preorder(run?.before ?? tree).order.map((node) => [node.id, node]));
  const finished = run !== null && player.index === player.last;

  return (
    <>
      <SidePanel>
        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Operation">
          {(Object.keys(OPERATIONS) as Operation[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={operation === key}
              onClick={() => choose(key)}
              className={`rounded-md border-2 px-1 py-2 text-base font-semibold ${
                operation === key ? 'border-ink bg-ink text-white' : 'border-muted bg-white hover:border-ink'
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
          className="flex gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            if (!needsName || name.trim() !== '') start();
          }}
        >
          {needsName && (
            <input
              aria-label="Item name"
              placeholder="Item name"
              list="item-names"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="min-w-0 flex-1 rounded-md border-2 border-muted bg-white px-3 py-2 text-lg"
            />
          )}
          <datalist id="item-names">
            {preorder(tree).order.map((node) => node.kind === 'item' && <option key={node.id} value={node.name} />)}
          </datalist>
          <Button look="solid" type="submit">
            {needsName ? OPERATIONS[operation].name : `Run ${OPERATIONS[operation].name.toLowerCase()}`}
          </Button>
        </form>

        {run !== null && step !== undefined && (
          <>
            <PlayerControls player={player} />
            <p className="min-h-12 text-base leading-snug font-semibold" data-testid="summary">
              {finished ? run.summary : step.text}
            </p>
            {finished && run.operation === 'search' && run.path.length > 0 && <PathList path={run.path} />}
            <div className="grid min-h-44 flex-1 basis-0 grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3">
              <Waiting isQueue={operation === 'level'} isPath={needsName} ids={step.waiting} nodes={nodes} />
              <Output run={run} index={player.index} nodes={nodes} />
            </div>
          </>
        )}
        {run === null && <p className="text-base text-muted">Run the operation to see each step in the drawing.</p>}

        <Legend kind={needsName ? 'search' : 'traversal'} />
        <NodeDetails node={inspected} />
      </SidePanel>
      <div className="min-w-0 flex-1 bg-white">
        <TreeView tree={shownTree} marks={marks} currentId={step?.nodeId ?? null} onInspect={setInspected} />
      </div>
    </>
  );
}

function countNodes(tree: Tree): number {
  return preorder(tree).order.length;
}

/** What the finished traversal gives us. Every number is worked out from the current tree. */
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

const listStyle = 'mt-1 min-h-0 flex-1 overflow-y-auto rounded border-2 border-line p-1 text-[15px] leading-snug';

function shortLabel(node: TreeNode | undefined): string {
  if (node === undefined) return '';
  return node.kind === 'question' ? shortQuestion(node.text) : node.name;
}

type WaitingProps = { isQueue: boolean; isPath: boolean; ids: string[]; nodes: Map<string, TreeNode> };

/** The stack (top first) or the queue (front first) at this step. */
function Waiting({ isQueue, isPath, ids, nodes }: WaitingProps) {
  // In a search the open calls are exactly the path, so they look like the path in the drawing.
  const look = isPath ? 'border-path bg-path-soft' : 'border-dashed border-wait bg-wait-soft';
  const shown = isQueue ? ids : [...ids].reverse();
  return (
    <div className="flex min-h-0 flex-col">
      <Heading>{isQueue ? `Queue (${ids.length})` : `Stack (${ids.length})`}</Heading>
      <p className="text-sm text-muted">{isQueue ? 'Front first' : 'Top first'}</p>
      <ol className={listStyle} data-testid="waiting">
        {shown.map((id) => (
          <li key={id} className={`mb-1 border px-1.5 py-0.5 ${look}`}>
            {shortLabel(nodes.get(id))}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Traversals list their output. Search and delete list the nodes they visited. */
function Output({ run, index, nodes }: { run: Run; index: number; nodes: Map<string, TreeNode> }) {
  const isTraversal = run.operation !== 'search' && run.operation !== 'delete';
  const wanted = isTraversal ? 'output' : 'visit';
  const shown = run.steps.slice(0, index + 1).filter((step) => step.action === wanted);

  function extra(node: TreeNode | undefined): string {
    if (run.operation !== 'postorder' || node?.kind !== 'question') return '';
    const { items, height } = measure(node);
    return ` (${items} items, height ${height})`;
  }

  return (
    <div className="flex min-h-0 flex-col">
      <Heading>{isTraversal ? `Output (${shown.length})` : `Visited (${shown.length})`}</Heading>
      <p className="text-sm text-muted">Newest first</p>
      <ol className={listStyle} data-testid="output">
        {shown
          .map((step, place) => (
            <li key={step.nodeId} className="border-b border-line px-1 py-0.5">
              <strong>{place + 1}</strong> {shortLabel(nodes.get(step.nodeId))}
              {extra(nodes.get(step.nodeId))}
            </li>
          ))
          .reverse()}
      </ol>
    </div>
  );
}

