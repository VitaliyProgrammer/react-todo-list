let audioContext = null

const playNote = (frequency, startAt, duration) => {
  const oscillator = audioContext.createOscillator()
  const gain = audioContext.createGain()

  oscillator.type = 'sine'
  oscillator.frequency.value = frequency

  gain.gain.setValueAtTime(0.0001, startAt)
  gain.gain.exponentialRampToValueAtTime(0.2, startAt + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration)

  oscillator.connect(gain).connect(audioContext.destination)
  oscillator.start(startAt)
  oscillator.stop(startAt + duration)
}

export const playCompleteSound = () => {
  const AudioContextClass = window.AudioContext ?? window.webkitAudioContext
  if (!AudioContextClass) return

  audioContext ??= new AudioContextClass()
  const now = audioContext.currentTime
  playNote(660, now, 0.15)
  playNote(880, now + 0.1, 0.25)
}
