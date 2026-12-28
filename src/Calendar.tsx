import { useState } from 'react'
import {
  count, dayName, daysIn, isAfter, isSame, monthKey, MONTHS, MOODS, offset, parseMonth, setEntry, shift, toDay, WEEK,
  type Book, type Day, type Entry,
} from './moods.ts'
import { Face, Shade } from './Pencil.tsx'
import { sound } from './sound.ts'
import { read, write } from './storage.ts'

export function Calendar() {
  const today = toDay(new Date())
  const [selected, setSelected] = useState<Day>(today)
  const [view, setView] = useState({ year: today.year, month: today.month })
  const [edits, setEdits] = useState<Book>({})

  const monthOf = (year: number, month: number) => edits[monthKey(year, month)] ?? parseMonth(read(monthKey(year, month)))
  const shown = monthOf(view.year, view.month)
  const entry = monthOf(selected.year, selected.month)[selected.day]
  const totals = count(shown)
  const thisMonth = view.year === today.year && view.month === today.month

  const change = (part: Partial<Entry>) => {
    const key = monthKey(selected.year, selected.month)
    const next = setEntry({ ...edits, [key]: monthOf(selected.year, selected.month) }, selected, part)
    setEdits(next)
    write(key, next[key])
  }
  const turn = (by: number) => {
    setView(shift(view.year, view.month, by))
    sound.page()
  }

  return (
    <div className="mood">
      <section className="day" aria-labelledby="day-name">
        <p className="when" id="day-name">{dayName(selected)}</p>
        <h2><span className="md" aria-hidden="true">## </span>{isSame(selected, today) ? 'how is today?' : 'how was it?'}</h2>
        <div className="faces" role="group" aria-label="Mood">
          {MOODS.map((mood) => (
            <button
              key={mood}
              aria-pressed={entry?.mood === mood}
              onClick={() => {
                const off = entry?.mood === mood
                change({ mood: off ? null : mood })
                off ? sound.puff() : sound.mood(mood)
              }}
            >
              <span className="coin"><Shade mood={mood} /><Face mood={mood} /></span>
              {mood}
            </button>
          ))}
        </div>
        <label>
          <span className="md" aria-hidden="true">&gt; </span>
          <textarea
            key={dayName(selected) + selected.year}
            rows={3}
            maxLength={280}
            aria-label="Note"
            placeholder="add a note"
            value={entry?.comment ?? ''}
            onChange={(e) => change({ comment: e.target.value })}
          />
        </label>
        <dl aria-label={`Moods in ${MONTHS[view.month]}`}>
          {MOODS.map((mood) => (
            <div key={mood} data-none={!totals[mood] || undefined}>
              <dt>{mood}</dt>
              <dd><span className="bar" style={{ width: `${(totals[mood] / daysIn(view.year, view.month)) * 100}%` }}><Shade mood={mood} /></span>{totals[mood]}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="month" aria-labelledby="month-name">
        <div className="turn">
          <button onClick={() => turn(-1)} aria-label="Previous month">←</button>
          <h2 id="month-name" aria-live="polite">{MONTHS[view.month]} {view.year}</h2>
          <button onClick={() => turn(1)} disabled={thisMonth} aria-label="Next month">→</button>
          {!thisMonth && <button className="back" onClick={() => { setView(today); setSelected(today); sound.page() }}>today</button>}
        </div>
        <div className="week" aria-hidden="true">{WEEK.map((d) => <span key={d}>{d}</span>)}</div>
        <div className="grid" key={monthKey(view.year, view.month)}>
          {Array.from({ length: daysIn(view.year, view.month) }, (_, i) => {
            const day = { ...view, day: i + 1 }
            const e = shown[day.day]
            return (
              <button
                key={day.day}
                className="cell"
                style={i ? undefined : { gridColumnStart: offset(view.year, view.month) + 1 }}
                disabled={isAfter(day, today)}
                data-today={isSame(day, today) || undefined}
                data-mood={e?.mood ?? undefined}
                aria-pressed={isSame(day, selected)}
                aria-label={[dayName(day), e?.mood, e?.comment].filter(Boolean).join(', ')}
                onClick={() => { setSelected(day); sound.tick() }}
              >
                {e?.mood && <Shade key={e.mood} mood={e.mood} />}
                <span className="number">{day.day}</span>
                {e?.mood && <Face key={`f-${e.mood}`} mood={e.mood} />}
                {e?.comment && <span className="note"><span>{e.comment}</span></span>}
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
