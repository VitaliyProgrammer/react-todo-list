function TodoStats({ todos }) {
  // Derived from props on every render — nothing to keep in sync.
  const total = todos.length
  const completed = todos.filter((todo) => todo.completed).length
  const active = total - completed
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100)

  return (
    <div className="todo-stats">
      <p className="stats-text">
        Активних: <strong>{active}</strong> з <strong>{total}</strong> ·
        Виконано: <strong>{percent}%</strong>
      </p>
      <progress
        className="stats-progress"
        value={completed}
        max={total}
        aria-label="Прогрес виконання"
      />
    </div>
  )
}

export default TodoStats
