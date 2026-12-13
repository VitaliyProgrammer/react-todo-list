// Human-readable date for the user; the ISO string stays in <time dateTime>.
const formatDate = (isoString) =>
  new Date(isoString).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function TodoItem({ todo, onToggle, onDelete }) {
  const { id, text, completed, createdAt } = todo

  return (
    <li className={`todo-item ${completed ? 'completed' : ''}`}>
      {/* Label wraps both, so clicking the text toggles the checkbox too */}
      <label className="todo-label">
        <input
          type="checkbox"
          className="todo-checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        <span className="todo-text">{text}</span>
      </label>
      <time className="todo-date" dateTime={createdAt}>
        {formatDate(createdAt)}
      </time>
      <button
        type="button"
        className="delete-button"
        aria-label={`Видалити: ${text}`}
        onClick={() => onDelete(id)}
      >
        ✕
      </button>
    </li>
  )
}

export default TodoItem
