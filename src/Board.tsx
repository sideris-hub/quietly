import {
  closestCorners, DndContext, DragOverlay, KeyboardSensor, MouseSensor, pointerWithin, TouchSensor,
  useDroppable, useSensor, useSensors, type CollisionDetection,
} from '@dnd-kit/core'
import { SortableContext, sortableKeyboardCoordinates, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { Tally } from './Pencil.tsx'
import { sound } from './sound.ts'
import { read, write } from './storage.ts'
import { COLUMNS, isColumn, moveTask, nextColumn, parseTasks, TASKS_KEY, type ColumnId, type Task } from './tasks.ts'

const mark = (column: ColumnId) => COLUMNS.find((c) => c.id === column)!.mark

// The pointer decides; a card under it wins over the column around it. The keyboard has no pointer.
const collisions: CollisionDetection = (args) => {
  const hits = pointerWithin(args)
  const cards = hits.filter((h) => !isColumn(h.id))
  return cards.length ? cards : hits.length ? hits : closestCorners(args)
}

function Field({ value, label, placeholder, onSave, onClose }: {
  value: string; label: string; placeholder?: string; onSave: (text: string) => void; onClose: () => void
}) {
  const [text, setText] = useState(value)
  const closed = useRef(false)
  const close = () => {
    closed.current = true
    onClose()
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return
    if (e.key === 'Escape') close()
    if (e.key === 'Enter') {
      e.preventDefault()
      if (!text.trim()) return close()
      onSave(text.trim())
      setText('')
    }
  }
  return (
    <textarea
      autoFocus
      rows={1}
      maxLength={500}
      value={text}
      aria-label={label}
      placeholder={placeholder}
      onFocus={(e) => e.target.setSelectionRange(text.length, text.length)}
      onChange={(e) => setText(e.target.value)}
      onKeyDown={onKeyDown}
      onBlur={() => {
        if (closed.current) return
        if (text.trim()) onSave(text.trim())
        close()
      }}
    />
  )
}

function Card({ task, state, onMove, onEdit, onRemove }: {
  task: Task; state?: 'fresh' | 'leaving'; onMove: () => void; onEdit: (text: string) => void; onRemove: () => void
}) {
  const [editing, setEditing] = useState(false)
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id, disabled: editing || state === 'leaving' })
  const next = COLUMNS.find((c) => c.id === nextColumn(task.column))!.label

  return (
    <li ref={setNodeRef} style={{ transform: CSS.Translate.toString(transform), transition }} {...(editing ? {} : listeners)}>
      <div className={`card ${task.column} ${state ?? ''}`} data-ghost={isDragging || undefined}>
        <button className="box" onClick={onMove} aria-label={`Move “${task.text}” to ${next}`}>{mark(task.column)}</button>
        {editing
          ? <Field value={task.text} label="Task text" onSave={(text) => { onEdit(text); setEditing(false) }} onClose={() => setEditing(false)} />
          : <button className="words" onClick={() => { setEditing(true); sound.tick() }} aria-label={`Edit “${task.text}”`}><span>{task.text}</span></button>}
        <span className="tools">
          <button ref={setActivatorNodeRef} className="grip" {...attributes} aria-label={`Drag “${task.text}”`}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5.6h10M3 10.4h10" /></svg>
          </button>
          {/* mousedown would blur the field first and the click would miss */}
          <button onMouseDown={(e) => e.preventDefault()} onClick={onRemove} aria-label={`Delete “${task.text}”`}>
            <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 4.5h11M6 4.3V2.8h4v1.5M4 4.8l.6 8.7h6.8l.6-8.7M6.7 7v4M9.3 7v4" /></svg>
          </button>
        </span>
      </div>
    </li>
  )
}

function Column({ id, children }: { id: ColumnId; children: ReactNode }) {
  const { setNodeRef } = useDroppable({ id })
  return <ul ref={setNodeRef}>{children}</ul>
}

export function Board() {
  const [tasks, setTasks] = useState(() => parseTasks(read(TASKS_KEY)))
  const [adding, setAdding] = useState<ColumnId | null>(null)
  const [fresh, setFresh] = useState<string | null>(null)
  const [leaving, setLeaving] = useState<string | null>(null)
  const [removed, setRemoved] = useState<{ task: Task; at: number } | null>(null)
  const [active, setActive] = useState<string | null>(null)
  const before = useRef(tasks)

  useEffect(() => write(TASKS_KEY, tasks), [tasks])
  useEffect(() => {
    if (!leaving) return
    const timer = setTimeout(() => {
      setTasks((all) => all.filter((t) => t.id !== leaving))
      setLeaving(null)
    }, 200)
    return () => clearTimeout(timer)
  }, [leaving])
  useEffect(() => {
    if (!removed) return
    const timer = setTimeout(() => setRemoved(null), 7000)
    return () => clearTimeout(timer)
  }, [removed])

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 220, tolerance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  const add = (text: string, column: ColumnId) => {
    const id = crypto.randomUUID()
    setTasks((all) => [...all, { id, text, column }])
    setFresh(id)
    sound.pop()
  }
  const remove = (task: Task) => {
    if (leaving) setTasks((all) => all.filter((t) => t.id !== leaving))
    setRemoved({ task, at: tasks.indexOf(task) })
    setLeaving(task.id)
    sound.puff()
  }
  const undo = () => {
    if (!removed) return
    const { task, at } = removed
    setTasks((all) => {
      const rest = all.filter((t) => t.id !== task.id)
      return [...rest.slice(0, at), task, ...rest.slice(at)]
    })
    setLeaving(null)
    setRemoved(null)
    setFresh(task.id)
    sound.pop()
  }

  const dragged = tasks.find((t) => t.id === active)

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisions}
      onDragStart={({ active }) => {
        before.current = tasks
        setActive(String(active.id))
        setFresh(null)
        sound.lift()
      }}
      onDragOver={({ active, over }) => {
        if (!over) return
        setTasks((all) => {
          const from = all.find((t) => t.id === active.id)?.column
          const to = isColumn(over.id) ? over.id : all.find((t) => t.id === over.id)?.column
          return from === to ? all : moveTask(all, String(active.id), String(over.id))
        })
      }}
      onDragEnd={({ active, over }) => {
        if (over) setTasks((all) => moveTask(all, String(active.id), String(over.id)))
        setActive(null)
        sound.drop()
      }}
      onDragCancel={() => {
        setTasks(before.current)
        setActive(null)
      }}
    >
      <div className="board">
        {COLUMNS.map(({ id, label, empty }) => {
          const list = tasks.filter((t) => t.column === id)
          return (
            <section key={id} className="column" data-target={dragged?.column === id || undefined} aria-labelledby={`h-${id}`}>
              <div className="heading">
                <h2 id={`h-${id}`}><span className="md" aria-hidden="true">## </span>{label}</h2>
                <Tally n={list.length} />
              </div>
              <SortableContext items={list.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                <Column id={id}>
                  {list.map((task) => (
                    <Card
                      key={task.id}
                      task={task}
                      state={leaving === task.id ? 'leaving' : fresh === task.id ? 'fresh' : undefined}
                      onMove={() => {
                        const column = nextColumn(task.column)
                        setTasks((all) => moveTask(all, task.id, column))
                        setFresh(task.id)
                        column === 'done' ? sound.mood('great') : sound.pop()
                      }}
                      onEdit={(text) => setTasks((all) => all.map((t) => (t.id === task.id ? { ...t, text } : t)))}
                      onRemove={() => remove(task)}
                    />
                  ))}
                  {!list.length && adding !== id && <li className="empty">{empty}</li>}
                </Column>
              </SortableContext>
              {adding === id
                ? <div className="card new"><span className="box" aria-hidden="true">{mark(id)}</span><Field value="" label={`New task in ${label}`} placeholder="type a task, press enter" onSave={(text) => add(text, id)} onClose={() => setAdding(null)} /></div>
                : <button className="add" onClick={() => { setAdding(id); sound.tick() }}>+ add a task</button>}
            </section>
          )
        })}
      </div>
      <DragOverlay>
        {/* the plain outer div is what dnd-kit measures: a tilted one breaks the arrow keys */}
        {dragged && <div><div className={`card held ${dragged.column}`}><span className="box">{mark(dragged.column)}</span><span className="words"><span>{dragged.text}</span></span></div></div>}
      </DragOverlay>
      <div className="toast" role="status">
        {removed && <p key={removed.task.id}>deleted <button onClick={undo}>undo</button></p>}
      </div>
    </DndContext>
  )
}
