import assert from 'node:assert/strict'
import { test } from 'node:test'
import { count, daysIn, monthKey, offset, parseMonth, setEntry, shift } from './moods.ts'
import { FIRST_TASKS, moveTask, nextColumn, parseTasks, type Task } from './tasks.ts'

const board: Task[] = [
  { id: '1', text: 'a', column: 'todo' },
  { id: '2', text: 'b', column: 'todo' },
  { id: '3', text: 'c', column: 'todo' },
  { id: '4', text: 'd', column: 'done' },
]
const order = (tasks: Task[], column: string) => tasks.filter((t) => t.column === column).map((t) => t.id).join('')

test('a task moves down, up, across and to the end of a column', () => {
  assert.equal(order(moveTask(board, '1', '3'), 'todo'), '231')
  assert.equal(order(moveTask(board, '3', '1'), 'todo'), '312')
  assert.equal(order(moveTask(board, '1', '4'), 'done'), '14')
  assert.equal(order(moveTask(board, '1', 'done'), 'done'), '41')
  assert.equal(order(moveTask(board, '1', 'inprogress'), 'inprogress'), '1')
  assert.equal(moveTask(board, '1', '1'), board)
  assert.equal(moveTask(board, '1', 'missing'), board)
})

test('the box walks through the columns and comes back', () => {
  assert.equal(nextColumn('todo'), 'inprogress')
  assert.equal(nextColumn('inprogress'), 'done')
  assert.equal(nextColumn('done'), 'todo')
})

test('an emptied board stays empty, a new one gets the first tasks', () => {
  assert.deepEqual(parseTasks([]), [])
  assert.equal(parseTasks(null), FIRST_TASKS)
  assert.deepEqual(parseTasks([board[0], { id: 5 }, null, { id: '6', text: 'x', column: 'nope' }]), [board[0]])
})

test('a mood changes only its own day', () => {
  const december = { year: 2026, month: 11, day: 28 }
  const book = setEntry(setEntry({}, december, { mood: 'good' }), december, { comment: 'Slow start' })
  assert.deepEqual(book, { [monthKey(2026, 11)]: { 28: { mood: 'good', comment: 'Slow start' } } })
  const both = setEntry(book, { year: 2027, month: 0, day: 1 }, { mood: 'great' })
  assert.deepEqual(both[monthKey(2026, 11)], book[monthKey(2026, 11)])
  assert.deepEqual(setEntry(setEntry(book, december, { mood: null }), december, { comment: '' })[monthKey(2026, 11)], {})
})

test('the calendar knows its days', () => {
  assert.equal(offset(2026, 11), 1) // december 2026 starts on tuesday
  assert.equal(offset(2026, 1), 6) // february 2026 starts on sunday
  assert.equal(daysIn(2028, 1), 29)
  assert.deepEqual(shift(2026, 11, 1), { year: 2027, month: 0 })
  assert.deepEqual(shift(2026, 0, -1), { year: 2025, month: 11 })
})

test('broken data is skipped and the rest is counted', () => {
  const month = parseMonth({ 1: { mood: 'good' }, 2: { mood: 'nope' }, 3: null, 4: { mood: null, comment: 'x' }, 5: { mood: 'good' } })
  assert.deepEqual(Object.keys(month), ['1', '4', '5'])
  assert.equal(count(month).good, 2)
  assert.deepEqual(parseMonth('junk'), {})
})
