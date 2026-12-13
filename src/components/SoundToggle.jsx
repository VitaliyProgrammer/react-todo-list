function SoundToggle({ enabled, onToggle }) {
  return (
    <button
      type="button"
      className="icon-button header-button"
      aria-label={enabled ? 'Вимкнути звук' : 'Увімкнути звук'}
      title={enabled ? 'Звук увімкнено' : 'Звук вимкнено'}
      onClick={onToggle}
    >
      {enabled ? '🔔' : '🔕'}
    </button>
  )
}

export default SoundToggle
