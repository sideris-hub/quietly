import type { Mood } from './moods.ts'

const FACES: Record<Mood, string> = {
  great: 'M8.6 14.2q2.4-3.4 4.6-.2M18.9 14q2.3-3.2 4.6.2M8.8 18.4q7.4 9.4 14.6-.1q-7.2 1.8-14.6.1',
  good: 'M11.4 12.6v1.5M20.7 12.5v1.6M9.9 18.6q6.3 5.6 12.4-.2',
  okay: 'M11.4 12.6v1.5M20.7 12.5v1.6M10.4 20.3q5.6-.5 11.4.1',
  meh: 'M11.4 12.6v1.5M20.7 12.5v1.6M10.6 21.6q2.6-2.4 5.4-1.3t5.8-1.2',
  rough: 'M8.8 12.4q2.2 2.8 4.6.3M18.8 12.6q2.2 2.6 4.5-.2M10.2 22.8q5.8-6 11.8.1',
}

export function Face({ mood }: { mood: Mood }) {
  return (
    <svg className="face" viewBox="0 0 32 32" aria-hidden="true">
      <path className="head" d="M16.4 2.8C24.2 2.6 29.3 8.6 29.2 16.2C29 23.9 23.4 29.3 15.8 29.2C8.2 29 2.7 23.6 2.8 15.9C3 8.3 8.9 2.7 17.6 3.1" />
      <path d={FACES[mood]} />
    </svg>
  )
}

// How the pencil shades a day: the harder the day, the denser the strokes.
const HATCH: Record<Mood, { gap: number; width: number; cross?: boolean }> = {
  great: { gap: 0, width: 0 },
  good: { gap: 13, width: 1 },
  okay: { gap: 8, width: 1 },
  meh: { gap: 5, width: 1.2 },
  rough: { gap: 5, width: 1.5, cross: true },
}

export function Hatches() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {(Object.keys(HATCH) as Mood[]).map((mood) => {
          const { gap, width, cross } = HATCH[mood]
          if (!gap) return null
          // three uneven strokes per tile, so the shading looks drawn by hand
          const lines = [0, 1, 2].map((i) => {
            const x = gap * (i + 0.5)
            const bend = [0.7, -0.5, 0.4][i]
            return <path key={i} d={`M${x} -1Q${x + bend} 14 ${x - bend} 31`} strokeWidth={width * [1, 0.75, 1.15][i]} />
          })
          return (
            <pattern key={mood} id={`hatch-${mood}`} width={gap * 3} height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
              <g className="hatch">
                {lines}
                {cross && [4, 13, 21].map((y) => <path key={y} d={`M-1 ${y}q8 .8 17 -.4`} strokeWidth={width * 0.8} />)}
              </g>
            </pattern>
          )
        })}
      </defs>
    </svg>
  )
}

export function Shade({ mood }: { mood: Mood }) {
  return (
    <svg className="shade" aria-hidden="true">
      <rect width="100%" height="100%" fill={`url(#hatch-${mood})`} />
    </svg>
  )
}

/** Counts the way people count on paper: four strokes and one across. */
export function Tally({ n }: { n: number }) {
  const shown = Math.min(n, 15)
  const x = (i: number) => 3 + i * 5 + Math.floor(i / 5) * 5
  return (
    <span className="tally">
      <svg width={shown ? x(shown - 1) + 5 : 0} height="16" aria-hidden="true">
        {Array.from({ length: shown }, (_, i) =>
          i % 5 === 4
            ? <path key={i} d={`M${x(i - 4) - 3} 12.5L${x(i) - 1} 3.5`} />
            : <path key={i} d={`M${x(i) + (i % 2 ? 0.6 : -0.3)} 2.${(i * 3) % 9}Q${x(i) - 0.5} 8 ${x(i) + (i % 3 ? 0.4 : -0.6)} 13.${(i * 7) % 9}`} />,
        )}
      </svg>
      {n > shown && <span aria-hidden="true">+{n - shown}</span>}
      <span className="sr">{n} {n === 1 ? 'task' : 'tasks'}</span>
    </span>
  )
}
