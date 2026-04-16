import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MoodEmoji } from './MoodEmoji';

type MoodLevel = 'great' | 'good' | 'okay' | 'meh' | 'rough' | null;

interface MoodData {
  [key: string]: {
    mood: MoodLevel;
    comment?: string;
  };
}

const MONTH_NAMES = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

const WEEK_DAYS = ['mo', 'tu', 'we', 'th', 'fr', 'sa', 'su'];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

// 0=Sun → convert to Mon-based (0=Mon)
function getStartDay(year: number, month: number) {
  const d = new Date(year, month, 1).getDay();
  return d === 0 ? 6 : d - 1;
}

function storageKey(year: number, month: number) {
  return `quietly-mood-${year}-${month}`;
}

const MOOD_OPTIONS: Exclude<MoodLevel, null>[] = ['great', 'good', 'okay', 'meh', 'rough'];

export function MoodTracker() {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [moods, setMoods] = useState<MoodData>({});
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedCell, setSelectedCell] = useState<{ x: number; y: number } | null>(null);
  const [commentInput, setCommentInput] = useState('');

  // Load from localStorage when month/year changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey(year, month));
    if (saved) {
      try { setMoods(JSON.parse(saved)); } catch { setMoods({}); }
    } else {
      setMoods({});
    }
    setSelectedDay(null);
    setSelectedCell(null);
  }, [year, month]);

  // Save to localStorage on change
  useEffect(() => {
    if (Object.keys(moods).length > 0) {
      localStorage.setItem(storageKey(year, month), JSON.stringify(moods));
    }
  }, [moods, year, month]);

  const setMood = (day: number, mood: Exclude<MoodLevel, null>) => {
    setMoods((prev) => ({
      ...prev,
      [day]: { mood, comment: prev[day]?.comment },
    }));
  };

  const saveComment = (day: number, comment: string) => {
    setMoods((prev) => ({
      ...prev,
      [day]: { mood: prev[day]?.mood || null, comment: comment.trim().toLowerCase() || undefined },
    }));
    setCommentInput('');
  };

  const handleCellClick = (day: number, event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (selectedDay === day) {
      setSelectedDay(null);
      setSelectedCell(null);
    } else {
      setSelectedDay(day);
      setSelectedCell({ x: rect.left + rect.width / 2, y: rect.bottom + 8 });
      setCommentInput(moods[day]?.comment || '');
    }
  };

  const daysInMonth = getDaysInMonth(year, month);
  const startDay = getStartDay(year, month);
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  };

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '16px 32px 24px',
        overflow: 'hidden',
      }}
    >
      {/* Month navigation */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          marginBottom: '16px',
        }}
      >
        <button
          onClick={prevMonth}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--secondary)',
            fontSize: '16px',
            padding: '4px 8px',
            fontFamily: 'inherit',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
        >
          ←
        </button>
        <span style={{ fontSize: '13px', color: 'var(--foreground)', minWidth: '140px', textAlign: 'center' }}>
          {MONTH_NAMES[month]} {year}
        </span>
        <button
          onClick={nextMonth}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--secondary)',
            fontSize: '16px',
            padding: '4px 8px',
            fontFamily: 'inherit',
            transition: 'color 150ms ease',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--foreground)')}
          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--secondary)')}
        >
          →
        </button>
      </div>

      {/* Weekday headers */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '4px',
          marginBottom: '6px',
        }}
      >
        {WEEK_DAYS.map((d) => (
          <div
            key={d}
            style={{
              textAlign: 'center',
              fontSize: '10px',
              color: 'var(--placeholder)',
              letterSpacing: '0.06em',
              padding: '4px 0',
            }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: '4px',
          flex: 1,
        }}
      >
        {/* Empty cells before first day */}
        {Array.from({ length: startDay }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}

        {/* Day cells */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const day = i + 1;
          const moodData = moods[day];
          const mood = moodData?.mood || null;
          const commentPreview = moodData?.comment ? moodData.comment.slice(0, 12) + (moodData.comment.length > 12 ? '…' : '') : null;
          const isToday = isCurrentMonth && today.getDate() === day;
          const isSelected = selectedDay === day;

          return (
            <motion.button
              key={day}
              onClick={(e) => handleCellClick(day, e)}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '6px 4px 4px',
                borderRadius: '8px',
                backgroundColor: isSelected ? 'var(--card-hover)' : 'var(--surface)',
                border: isToday ? '1px solid var(--border)' : '1px solid transparent',
                cursor: 'pointer',
                overflow: 'hidden',
                fontFamily: 'inherit',
                transition: 'background-color 150ms ease',
                minHeight: '64px',
              }}
              whileHover={{ backgroundColor: 'var(--card)' }}
              animate={isSelected ? { scale: [1, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {/* Day number */}
              <span
                style={{
                  fontSize: '10px',
                  color: isToday ? 'var(--foreground)' : 'var(--secondary)',
                  fontWeight: isToday ? '600' : '400',
                  lineHeight: 1,
                }}
              >
                {day}
              </span>

              {/* Mood emoji */}
              {mood && (
                <motion.div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                  initial={{ scale: 0.4, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                >
                  <MoodEmoji mood={mood} size={24} />
                </motion.div>
              )}

              {/* Comment preview */}
              {commentPreview && (
                <motion.span
                  style={{
                    position: 'absolute',
                    bottom: '4px',
                    left: '4px',
                    right: '4px',
                    fontSize: '9px',
                    color: 'var(--placeholder)',
                    textAlign: 'left',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {commentPreview}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Mood selector popup */}
      <AnimatePresence>
        {selectedDay !== null && selectedCell && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            style={{
              position: 'fixed',
              zIndex: 50,
              left: `${selectedCell.x}px`,
              top: `${selectedCell.y}px`,
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            {/* Mood pills */}
            <div
              style={{
                backgroundColor: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: '999px',
                padding: '8px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                boxShadow: '0 4px 16px rgba(0,0,0,0.1)',
              }}
            >
              {MOOD_OPTIONS.map((moodOption) => (
                <button
                  key={moodOption}
                  onClick={() => setMood(selectedDay, moodOption)}
                  style={{
                    position: 'relative',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '24px',
                    height: '24px',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '50%',
                    transition: 'transform 150ms ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.2)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                >
                  {moods[selectedDay]?.mood === moodOption && (
                    <div
                      style={{
                        position: 'absolute',
                        inset: '-4px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--border)',
                      }}
                    />
                  )}
                  <div style={{ position: 'relative', zIndex: 1 }}>
                    <MoodEmoji mood={moodOption} size={20} />
                  </div>
                </button>
              ))}
            </div>

            {/* Comment input */}
            <input
              type="text"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  saveComment(selectedDay, commentInput);
                  setSelectedDay(null);
                  setSelectedCell(null);
                }
                if (e.key === 'Escape') {
                  setSelectedDay(null);
                  setSelectedCell(null);
                }
              }}
              onBlur={() => {
                saveComment(selectedDay, commentInput);
              }}
              placeholder="add a note..."
              autoFocus
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--border)',
                outline: 'none',
                fontSize: '12px',
                height: '28px',
                width: '200px',
                color: 'var(--foreground)',
                caretColor: 'var(--foreground)',
                fontFamily: 'inherit',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
