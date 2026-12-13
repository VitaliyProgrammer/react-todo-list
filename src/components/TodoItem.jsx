import { useState } from 'react'
import { CATEGORY_LABELS, PRIORITY_LABELS } from '../constants/todo'

// Human-readable date for the user; the ISO string stays in <time dateTime>.
const formatDate = (isoString) =>
  new Date(isoString).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function TodoItem({ todo, onToggle, onUpdate, onDelete }) {
  const { id, text, completed, priority, category, createdAt } = todo

  // Editing is local UI state: no other component needs to know about it.
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(text)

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

  return (
    <li className={`todo-item ${completed ? 'completed' : ''}`}>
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
          <time className="todo-date" dateTime={createdAt}>
            {formatDate(createdAt)}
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
          ✎
        </button>
      )}
      <button
        type="button"
        className="icon-button delete-button"
        aria-label={`Видалити: ${text}`}
        onClick={() => onDelete(id)}
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
