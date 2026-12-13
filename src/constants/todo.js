export const PRIORITIES = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
}

// Order matters: used for <select> options and for sorting by priority.
export const PRIORITY_OPTIONS = [
  { value: PRIORITIES.HIGH, label: 'Високий' },
  { value: PRIORITIES.MEDIUM, label: 'Середній' },
  { value: PRIORITIES.LOW, label: 'Низький' },
]

// value → label lookup, built from the options so labels live in one place
export const PRIORITY_LABELS = Object.fromEntries(
  PRIORITY_OPTIONS.map(({ value, label }) => [value, label]),
)

export const CATEGORIES = {
  WORK: 'work',
  HOME: 'home',
  STUDY: 'study',
}

export const CATEGORY_OPTIONS = [
  { value: CATEGORIES.WORK, label: '💼 Робота' },
  { value: CATEGORIES.HOME, label: '🏠 Дім' },
  { value: CATEGORIES.STUDY, label: '📚 Навчання' },
]

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORY_OPTIONS.map(({ value, label }) => [value, label]),
)

// Value of the category filter that means "don't filter by category"
export const ALL_CATEGORIES = 'all'
