import { useEffect, useState } from 'react'
import { Board } from './Board.tsx'
import { Calendar } from './Calendar.tsx'
import { Hatches } from './Pencil.tsx'
import { setSound, sound } from './sound.ts'
import { readText, writeText } from './storage.ts'

type Mode = 'kanban' | 'mood'

export function App() {
  const [mode, setMode] = useState<Mode>(() => (readText('quietly-mode') === 'mood' ? 'mood' : 'kanban'))
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')
  const [loud, setLoud] = useState(() => readText('quietly-sound') === 'on')

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name=theme-color]')?.setAttribute('content', dark ? '#1A1917' : '#F5F2EE')
  }, [dark])
  useEffect(() => setSound(loud), [loud])

  const open = (next: Mode) => {
    setMode(next)
    writeText('quietly-mode', next)
    sound.page()
  }

  return (
    <div className="page">
      <Hatches />
      <header className="top">
        <h1><span className="md" aria-hidden="true"># </span>quietly</h1>
        <nav className="modes" data-mode={mode} aria-label="View">
          <button aria-pressed={mode === 'kanban'} onClick={() => open('kanban')}>kanban</button>
          <button aria-pressed={mode === 'mood'} onClick={() => open('mood')}>mood</button>
        </nav>
        <div className="switches">
          <button
            className="text"
            aria-pressed={loud}
            aria-label="Sounds"
            onClick={() => {
              setSound(!loud)
              setLoud(!loud)
              writeText('quietly-sound', loud ? 'off' : 'on')
              sound.pop()
            }}
          >
            <span className="wide">sound </span>{loud ? 'on' : 'off'}
          </button>
          <button
            className="theme"
            role="switch"
            aria-checked={dark}
            aria-label="Dark theme"
            onClick={() => {
              setDark(!dark)
              writeText('quietly-theme', dark ? 'light' : 'dark')
              sound.tick()
            }}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2.6M12 19v2.5M2.5 12h2.6M19 12h2.5M5.2 5.2 7 7M17 17l1.8 1.8M18.8 5.2 17 7M7 17l-1.8 1.8" /></svg>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.4A8.6 8.6 0 1 1 10.6 3.5a6.8 6.8 0 0 0 9.9 9.9Z" /></svg>
          </button>
        </div>
      </header>

      <main key={mode}>{mode === 'kanban' ? <Board /> : <Calendar />}</main>

      <footer>
        <p>everything stays in this browser</p>
        <p>
          made by <a href="https://github.com/sideris-hub">sideris</a> · <a href="https://t.me/siderisSA">telegram</a> · <a href="https://sideris-hub.github.io/">more projects</a>
        </p>
      </footer>
    </div>
  )
}
