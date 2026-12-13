// Human-readable date for the user; the ISO string stays in <time dateTime>.
const formatDate = (isoString) =>
  new Date(isoString).toLocaleString('uk-UA', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })

function TodoItem({ todo }) {
  const { text, createdAt } = todo

  return (
    <li className="todo-item">
      <span className="todo-text">{text}</span>
      <time className="todo-date" dateTime={createdAt}>
        {formatDate(createdAt)}
      </time>
    </li>
  )
}

export default TodoItem
