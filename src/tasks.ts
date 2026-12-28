export const COLUMNS = [
  { id: 'todo', label: 'to do', mark: '[ ]', empty: 'nothing waiting' },
  { id: 'inprogress', label: 'in progress', mark: '[~]', empty: 'nothing started' },
  { id: 'done', label: 'done', mark: '[x]', empty: 'nothing yet, no rush' },
] as const

export type ColumnId = (typeof COLUMNS)[number]['id']
export type Task = { id: string; text: string; column: ColumnId }

export const TASKS_KEY = 'quietly-kanban-tasks'

export const FIRST_TASKS: Task[] = [
  { id: 'a', text: 'click the text to change it', column: 'todo' },
  { id: 'b', text: 'drag me to another column', column: 'todo' },
  { id: 'c', text: 'click the box to move me on', column: 'inprogress' },
  { id: 'd', text: 'open quietly', column: 'done' },
]

export const isColumn = (id: unknown): id is ColumnId => COLUMNS.some((c) => c.id === id)

export function parseTasks(raw: unknown): Task[] {
  if (!Array.isArray(raw)) return FIRST_TASKS
  return raw.filter((t): t is Task => typeof t?.id === 'string' && typeof t.text === 'string' && isColumn(t.column))
}

export function nextColumn(column: ColumnId): ColumnId {
  const i = COLUMNS.findIndex((c) => c.id === column)
  return COLUMNS[(i + 1) % COLUMNS.length].id
}

/** Puts a task where another task is, or at the end of a column. */
export function moveTask(tasks: Task[], id: string, over: string): Task[] {
  const from = tasks.findIndex((t) => t.id === id)
  if (from < 0 || id === over) return tasks
  const rest = tasks.filter((t) => t.id !== id)
  if (isColumn(over)) return [...rest, { ...tasks[from], column: over }]

  const to = tasks.findIndex((t) => t.id === over)
  if (to < 0) return tasks
  const sameColumn = tasks[from].column === tasks[to].column
  // going down inside a column, the task lands after the one it covers
  const at = rest.findIndex((t) => t.id === over) + (sameColumn && from < to ? 1 : 0)
  return [...rest.slice(0, at), { ...tasks[from], column: tasks[to].column }, ...rest.slice(at)]
}
