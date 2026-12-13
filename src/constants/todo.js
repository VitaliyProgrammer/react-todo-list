export const PRIORITIES = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
}

export const PRIORITY_OPTIONS = [
  { value: PRIORITIES.HIGH, label: 'Високий' },
  { value: PRIORITIES.MEDIUM, label: 'Середній' },
  { value: PRIORITIES.LOW, label: 'Низький' },
]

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

export const ALL_CATEGORIES = 'all'
