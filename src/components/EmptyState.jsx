// Placeholder shown when there is nothing to list.
// The message comes from the parent via children, so the same component
// works for "no todos at all" and, later, for "nothing matches the filter".
function EmptyState({ children }) {
  return <p className="empty-state">{children}</p>
}

export default EmptyState
