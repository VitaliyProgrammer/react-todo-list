import { ALL_CATEGORIES, CATEGORY_OPTIONS } from '../constants/todo'

function TodoToolbar({ query, onQueryChange, category, onCategoryChange }) {
  return (
    <div className="todo-toolbar">
      <input
        type="search"
        className="search-input"
        placeholder="🔍 Пошук завдань…"
        aria-label="Пошук завдань"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />

      <label className="form-field">
        <span className="form-field-label">Категорія</span>
        <select
          className="form-select"
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          <option value={ALL_CATEGORIES}>Усі категорії</option>
          {CATEGORY_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
    </div>
  )
}

export default TodoToolbar
