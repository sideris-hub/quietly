export const MOODS = ['great', 'good', 'okay', 'meh', 'rough'] as const
export type Mood = (typeof MOODS)[number]
export type Entry = { mood: Mood | null; comment?: string }
export type Month = Record<string, Entry>
export type Book = Record<string, Month>
export type Day = { year: number; month: number; day: number }

export const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december']
export const WEEK = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su']
const WEEKDAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday']

export const monthKey = (year: number, month: number) => `quietly-mood-${year}-${month}`

export const daysIn = (year: number, month: number) => new Date(year, month + 1, 0).getDate()

/** Empty cells before the 1st when the week starts on Monday. */
export const offset = (year: number, month: number) => (new Date(year, month, 1).getDay() + 6) % 7

export function shift(year: number, month: number, by: number) {
  const d = new Date(year, month + by, 1)
  return { year: d.getFullYear(), month: d.getMonth() }
}

export const dayName = ({ year, month, day }: Day) =>
  `${WEEKDAYS[new Date(year, month, day).getDay()]}, ${MONTHS[month]} ${day}`

export const toDay = (d: Date): Day => ({ year: d.getFullYear(), month: d.getMonth(), day: d.getDate() })
export const isSame = (a: Day, b: Day) => a.year === b.year && a.month === b.month && a.day === b.day
export const isAfter = (a: Day, b: Day) => new Date(a.year, a.month, a.day) > new Date(b.year, b.month, b.day)

export function parseMonth(raw: unknown): Month {
  if (!raw || typeof raw !== 'object') return {}
  const month: Month = {}
  for (const [day, e] of Object.entries(raw as Record<string, Partial<Entry> | null>)) {
    const mood = MOODS.find((m) => m === e?.mood) ?? null
    const comment = typeof e?.comment === 'string' ? e.comment : ''
    if (mood || comment) month[day] = { mood, ...(comment && { comment }) }
  }
  return month
}

/** Changes one day and leaves every other day and month alone. */
export function setEntry(book: Book, { year, month, day }: Day, change: Partial<Entry>): Book {
  const key = monthKey(year, month)
  const before: Entry = book[key]?.[day] ?? { mood: null }
  const next: Month = { ...book[key], [day]: { ...before, ...change } }
  if (!next[day].mood && !next[day].comment?.trim()) delete next[day]
  return { ...book, [key]: next }
}

export function count(month: Month = {}) {
  const total = Object.fromEntries(MOODS.map((m) => [m, 0])) as Record<Mood, number>
  for (const e of Object.values(month)) if (e.mood) total[e.mood]++
  return total
}
