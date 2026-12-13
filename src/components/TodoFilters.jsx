import { FILTERS } from '../constants/filters'

const FILTER_OPTIONS = [
  { value: FILTERS.ALL, label: 'Всі' },
  { value: FILTERS.ACTIVE, label: 'Активні' },
  { value: FILTERS.COMPLETED, label: 'Виконані' },
]

function TodoFilters({ activeFilter, onFilterChange }) {
  return (
    <div className="todo-filters" role="group" aria-label="Фільтр завдань">
      {FILTER_OPTIONS.map(({ value, label }) => {
        const isActive = value === activeFilter

        return (
          <button
            key={value}
            type="button"
            className={`filter-button ${isActive ? 'active' : ''}`}
            // Tells screen readers which button is currently selected
            aria-pressed={isActive}
            onClick={() => onFilterChange(value)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default TodoFilters
