// Very soft sounds, made on the fly. Off until someone turns them on.
let audio: AudioContext | undefined
let on = false

export const setSound = (value: boolean) => void (on = value)

function tone(from: number, to: number, ms: number, volume = 0.05) {
  if (!on) return
  audio ??= new AudioContext()
  void audio.resume()
  const t = audio.currentTime
  const osc = audio.createOscillator()
  const gain = audio.createGain()
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + ms / 1000)
  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.exponentialRampToValueAtTime(volume, t + 0.008)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + ms / 1000)
  osc.connect(gain).connect(audio.destination)
  osc.start(t)
  osc.stop(t + ms / 1000 + 0.02)
}

const NOTES = { great: 784, good: 659, okay: 523, meh: 440, rough: 349 }

export const sound = {
  pop: () => tone(260, 420, 90),
  puff: () => tone(300, 90, 130),
  lift: () => tone(180, 240, 50, 0.03),
  drop: () => tone(150, 90, 80, 0.07),
  tick: () => tone(900, 700, 25, 0.02),
  page: () => tone(420, 300, 80, 0.03),
  mood: (mood: keyof typeof NOTES) => tone(NOTES[mood], NOTES[mood], 450, 0.04),
}
