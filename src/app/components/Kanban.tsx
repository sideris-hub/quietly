import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
  closestCorners,
  useDroppable,
} from '@dnd-kit/core';
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

type ColumnId = 'todo' | 'inprogress' | 'done';

interface Task {
  id: string;
  text: string;
  column: ColumnId;
}

const COLUMNS: { id: ColumnId; label: string }[] = [
  { id: 'todo', label: 'to do' },
  { id: 'inprogress', label: 'in progress' },
  { id: 'done', label: 'done' },
];

const DEFAULT_TASKS: Task[] = [
  { id: '1', text: 'write readme', column: 'todo' },
  { id: '2', text: 'fix toggle animation', column: 'inprogress' },
  { id: '3', text: 'review color palette', column: 'done' },
];

const STORAGE_KEY = 'quietly-kanban-tasks';

function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as Task[];
  } catch {
    // ignore
  }
  return DEFAULT_TASKS;
}

function saveTasks(tasks: Task[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // ignore
  }
}

function TrashIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="4" width="8" height="8" rx="1" stroke="currentColor" strokeWidth="1.2" fill="none" />
      <line x1="2" y1="4" x2="12" y2="4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="5" y1="6" x2="5" y2="10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="7" y1="6" x2="7" y2="10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <line x1="9" y1="6" x2="9" y2="10" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      <path d="M5.5 4V3H8.5V4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

// Droppable wrapper — makes empty columns accept card drops
function DroppableColumn({ id, children }: { id: string; children: React.ReactNode }) {
  const { setNodeRef, isOver } = useDroppable({ id });
  return (
    <div
      ref={setNodeRef}
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        minHeight: '60px',
        borderRadius: '8px',
        transition: 'background 200ms ease',
        background: isOver ? 'var(--border-subtle)' : 'transparent',
        padding: '4px',
      }}
    >
      {children}
    </div>
  );
}

function SortableCard({
  task,
  isEditing,
  editText,
  onEditStart,
  onEditChange,
  onEditSave,
  onDelete,
}: {
  task: Task;
  isEditing: boolean;
  editText: string;
  onEditStart: (task: Task) => void;
  onEditChange: (text: string) => void;
  onEditSave: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  return (
    <motion.div
      ref={setNodeRef}
      style={{
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1,
        marginBottom: '8px',
      }}
      layout
      initial={{ scale: 0.75, opacity: 0 }}
      animate={{ scale: 1, opacity: isDragging ? 0.3 : 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '8px',
          backgroundColor: 'var(--card)',
          borderRadius: '10px',
          padding: '10px 12px',
          border: '1px solid var(--border-subtle)',
          boxShadow: isDragging ? '0 8px 24px rgba(0,0,0,0.15)' : 'none',
          transition: 'box-shadow 200ms ease',
        }}
      >
        {/* Drag grip */}
        <div
          {...attributes}
          {...listeners}
          style={{
            cursor: 'grab',
            color: 'var(--placeholder)',
            paddingTop: '2px',
            flexShrink: 0,
            touchAction: 'none',
          }}
        >
          <svg width="10" height="14" viewBox="0 0 10 14" fill="none">
            <circle cx="3" cy="3" r="1.2" fill="currentColor" />
            <circle cx="7" cy="3" r="1.2" fill="currentColor" />
            <circle cx="3" cy="7" r="1.2" fill="currentColor" />
            <circle cx="7" cy="7" r="1.2" fill="currentColor" />
            <circle cx="3" cy="11" r="1.2" fill="currentColor" />
            <circle cx="7" cy="11" r="1.2" fill="currentColor" />
          </svg>
        </div>

        {/* Text / edit */}
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e) => onEditChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === 'Escape') onEditSave(task.id);
            }}
            onBlur={() => onEditSave(task.id)}
            autoFocus
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid var(--border)',
              outline: 'none',
              fontSize: '13px',
              color: 'var(--foreground)',
              caretColor: 'var(--foreground)',
              paddingBottom: '2px',
              fontFamily: 'inherit',
            }}
          />
        ) : (
          <span
            onClick={() => onEditStart(task)}
            style={{
              flex: 1,
              fontSize: '13px',
              color: 'var(--foreground)',
              cursor: 'text',
              wordBreak: 'break-word',
            }}
          >
            {task.text}
          </span>
        )}

        {/* Delete */}
        <button
          onClick={() => onDelete(task.id)}
          style={{
            flexShrink: 0,
            color: 'var(--placeholder)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '1px',
            paddingTop: '2px',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--placeholder)')}
        >
          <TrashIcon />
        </button>
      </div>
    </motion.div>
  );
}

function DragCard({ task }: { task: Task }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--card)',
        borderRadius: '10px',
        padding: '10px 12px',
        border: '1px solid var(--border)',
        boxShadow: '0 12px 32px rgba(0,0,0,0.18)',
        fontSize: '13px',
        color: 'var(--foreground)',
        transform: 'rotate(2deg) scale(1.04)',
        cursor: 'grabbing',
        fontFamily: 'inherit',
      }}
    >
      {task.text}
    </div>
  );
}

export function Kanban() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [newTaskColumn, setNewTaskColumn] = useState<ColumnId | null>(null);
  const [newTaskText, setNewTaskText] = useState('');
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  // Persist to localStorage on every change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } })
  );

  const addTask = (column: ColumnId) => {
    if (newTaskText.trim()) {
      setTasks((prev) => [
        ...prev,
        { id: Date.now().toString(), text: newTaskText.trim().toLowerCase(), column },
      ]);
      setNewTaskText('');
      setNewTaskColumn(null);
    }
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
    if (editingTaskId === id) setEditingTaskId(null);
  };

  const startEditing = (task: Task) => {
    setEditingTaskId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id: string) => {
    if (editText.trim()) {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, text: editText.trim().toLowerCase() } : t))
      );
    }
    setEditingTaskId(null);
    setEditText('');
  };

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const task = tasks.find((t) => t.id === event.active.id);
      if (task) setActiveTask(task);
    },
    [tasks]
  );

  const handleDragOver = useCallback((event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;
    const activeId = active.id as string;
    const overId = over.id as string;

    setTasks((prev) => {
      const activeTask = prev.find((t) => t.id === activeId);
      if (!activeTask) return prev;

      // Dropped over a column droppable (empty column)
      const overColumn = COLUMNS.find((c) => c.id === overId);
      if (overColumn && activeTask.column !== overColumn.id) {
        return prev.map((t) => (t.id === activeId ? { ...t, column: overColumn.id } : t));
      }

      // Dropped over another task — move to that task's column
      const overTask = prev.find((t) => t.id === overId);
      if (overTask && activeTask.column !== overTask.column) {
        return prev.map((t) => (t.id === activeId ? { ...t, column: overTask.column } : t));
      }

      return prev;
    });
  }, []);

  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    setActiveTask(null);
    if (!over || active.id === over.id) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    setTasks((prev) => {
      const activeTask = prev.find((t) => t.id === activeId);
      if (!activeTask) return prev;

      // If dropped on a column id — column already set in handleDragOver, nothing to reorder
      const overColumn = COLUMNS.find((c) => c.id === overId);
      if (overColumn) return prev;

      // If dropped on another task in same column — reorder
      const overTask = prev.find((t) => t.id === overId);
      if (!overTask || activeTask.column !== overTask.column) return prev;

      const columnTasks = prev.filter((t) => t.column === activeTask.column);
      const oldIndex = columnTasks.findIndex((t) => t.id === activeId);
      const newIndex = columnTasks.findIndex((t) => t.id === overId);
      const reordered = arrayMove(columnTasks, oldIndex, newIndex);
      return [...prev.filter((t) => t.column !== activeTask.column), ...reordered];
    });
  }, []);

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div
        style={{
          flex: 1,
          display: 'flex',
          gap: '16px',
          padding: '16px 32px 24px',
          overflowX: 'auto',
        }}
      >
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((t) => t.column === column.id);
          return (
            <div
              key={column.id}
              style={{
                flex: 1,
                minWidth: '260px',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'var(--surface)',
                borderRadius: '12px',
                padding: '16px',
                minHeight: '480px',
                position: 'relative',
              }}
            >
              <div
                style={{
                  fontSize: '11px',
                  color: 'var(--secondary)',
                  marginBottom: '14px',
                  letterSpacing: '0.04em',
                }}
              >
                {column.label}
              </div>

              <SortableContext
                items={columnTasks.map((t) => t.id)}
                strategy={verticalListSortingStrategy}
              >
                <DroppableColumn id={column.id}>
                  <AnimatePresence mode="popLayout">
                    {columnTasks.map((task) => (
                      <SortableCard
                        key={task.id}
                        task={task}
                        isEditing={editingTaskId === task.id}
                        editText={editText}
                        onEditStart={startEditing}
                        onEditChange={setEditText}
                        onEditSave={saveEdit}
                        onDelete={deleteTask}
                      />
                    ))}
                  </AnimatePresence>

                  {columnTasks.length === 0 && newTaskColumn !== column.id && (
                    <motion.div
                      style={{
                        position: 'absolute',
                        top: '40%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                      }}
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                      <div
                        style={{
                          width: '6px',
                          height: '6px',
                          borderRadius: '50%',
                          border: '1.5px solid var(--border)',
                        }}
                      />
                    </motion.div>
                  )}

                  {newTaskColumn === column.id ? (
                    <motion.div
                      initial={{ scale: 0.75, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                      style={{
                        backgroundColor: 'var(--card)',
                        borderRadius: '10px',
                        padding: '10px 12px',
                        border: '1px solid var(--border-subtle)',
                        marginBottom: '8px',
                      }}
                    >
                      <input
                        type="text"
                        value={newTaskText}
                        onChange={(e) => setNewTaskText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') addTask(column.id);
                          if (e.key === 'Escape') {
                            setNewTaskColumn(null);
                            setNewTaskText('');
                          }
                        }}
                        onBlur={() => {
                          if (newTaskText.trim()) addTask(column.id);
                          else { setNewTaskColumn(null); setNewTaskText(''); }
                        }}
                        autoFocus
                        placeholder="type task..."
                        style={{
                          width: '100%',
                          background: 'transparent',
                          border: 'none',
                          outline: 'none',
                          fontSize: '13px',
                          color: 'var(--foreground)',
                          caretColor: 'var(--foreground)',
                          fontFamily: 'inherit',
                        }}
                      />
                    </motion.div>
                  ) : (
                    <button
                      onClick={() => setNewTaskColumn(column.id)}
                      style={{
                        textAlign: 'left',
                        marginTop: '8px',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: '12px',
                        color: 'var(--placeholder)',
                        transition: 'color 150ms ease',
                        fontFamily: 'inherit',
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
                      onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--placeholder)')}
                    >
                      + add a task
                    </button>
                  )}
                </DroppableColumn>
              </SortableContext>
            </div>
          );
        })}
      </div>
      <DragOverlay>
        {activeTask ? <DragCard task={activeTask} /> : null}
      </DragOverlay>
    </DndContext>
  );
}
