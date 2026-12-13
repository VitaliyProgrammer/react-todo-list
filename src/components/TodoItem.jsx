import { useState } from 'react'
import { CATEGORY_LABELS, PRIORITY_LABELS } from '../constants/todo'
import {
  formatDateOnly,
  formatDateTime,
  getDeadlineStatus,
  getLocalISODate,
} from '../utils/date'

const DEADLINE_HINTS = {
  overdue: 'прострочено',
  today: 'сьогодні',
}

function TodoItem({
  todo,
  dragProps,
  isDragging,
  dropPosition,
  onToggle,
  onUpdate,
  onDelete,
}) {
  const { id, text, completed, priority, category, deadline, createdAt } = todo
  const deadlineStatus = getDeadlineStatus(
    deadline,
    completed,
    getLocalISODate(),
  )

  // Editing is local UI state: no other component needs to know about it.
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(text)
  // true while the "fade out" animation plays; the todo is deleted after it
  const [isRemoving, setIsRemoving] = useState(false)

  const startEditing = () => {
    setDraft(text) // always start from the current text
    setIsEditing(true)
  }

  const saveEdit = () => {
    const trimmed = draft.trim()
    // Empty text cancels the edit instead of silently deleting the todo.
    if (trimmed && trimmed !== text) {
      onUpdate(id, { text: trimmed })
    }
    setIsEditing(false)
  }

  const handleEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      saveEdit()
    }
    if (e.key === 'Escape') {
      setIsEditing(false)
    }
  }

  // The browser tells us when the CSS animation is over — no timers needed.
  const handleAnimationEnd = (e) => {
    // The appear animation also fires animationend, so check which one ended.
    if (isRemoving && e.animationName === 'todo-out') {
      onDelete(id)
    }
  }

  const className = [
    'todo-item',
    completed && 'completed',
    deadlineStatus === 'overdue' && 'overdue',
    isRemoving && 'removing',
    isDragging && 'dragging',
    dropPosition && `drop-${dropPosition}`,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <li
      className={className}
      onAnimationEnd={handleAnimationEnd}
      {...dragProps}
      // Dragging would make it impossible to select text in the edit input
      draggable={Boolean(dragProps) && !isEditing}
    >
      {dragProps && (
        <span className="drag-handle" aria-hidden="true" title="Перетягніть">
          ⠿
        </span>
      )}

      {/* Text is NOT inside a <label>: a double click on it would toggle the checkbox twice */}
      <input
        type="checkbox"
        className="todo-checkbox"
        aria-label={text}
        checked={completed}
        onChange={() => onToggle(id)}
      />

      <div className="todo-body">
        {isEditing ? (
          <input
            type="text"
            className="todo-edit-input"
            aria-label="Редагування завдання"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleEditKeyDown}
            onBlur={saveEdit}
            autoFocus // plain HTML attribute: no useRef/useEffect needed
          />
        ) : (
          <span
            className="todo-text"
            title="Двічі клацніть, щоб редагувати"
            onDoubleClick={startEditing}
          >
            {text}
          </span>
        )}

        <div className="todo-meta">
          <span className={`badge priority-${priority}`}>
            {PRIORITY_LABELS[priority]}
          </span>
          {category && (
            <span className="badge category-badge">
              {CATEGORY_LABELS[category]}
            </span>
          )}
          {deadline && (
            <span className={`todo-deadline deadline-${deadlineStatus}`}>
              📅 до <time dateTime={deadline}>{formatDateOnly(deadline)}</time>
              {DEADLINE_HINTS[deadlineStatus] &&
                ` · ${DEADLINE_HINTS[deadlineStatus]}`}
            </span>
          )}
          <time
            className="todo-date"
            dateTime={createdAt}
            title="Дата створення"
          >
            {formatDateTime(createdAt)}
          </time>
        </div>
      </div>

      {!isEditing && (
        <button
          type="button"
          className="icon-button edit-button"
          aria-label={`Редагувати: ${text}`}
          onClick={startEditing}
        >
          {/* SVG instead of the ✎ character: some system fonts draw it as a
              black emoji that ignores CSS color and disappears in dark theme */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" />
          </svg>
        </button>
      )}
      <button
        type="button"
        className="icon-button delete-button"
        aria-label={`Видалити: ${text}`}
        onClick={() => setIsRemoving(true)}
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
