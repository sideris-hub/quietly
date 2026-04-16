import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Kanban } from './components/Kanban';
import { MoodTracker } from './components/MoodTracker';
import { ThemeToggle } from './components/ThemeToggle';

type Mode = 'kanban' | 'mood';

export default function App() {
  const [mode, setMode] = useState<Mode>(() => {
    return (localStorage.getItem('quietly-mode') as Mode) || 'kanban';
  });
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('quietly-theme') === 'dark';
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('quietly-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('quietly-theme', 'light');
    }
  }, [isDark]);

  const handleModeChange = (newMode: Mode) => {
    setMode(newMode);
    localStorage.setItem('quietly-mode', newMode);
  };

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--background)',
        transition: 'background-color 400ms ease',
        overflow: 'hidden',
      }}
    >
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '20px 32px 0',
          flexShrink: 0,
        }}
      >
        {/* Logo */}
        <span
          style={{
            fontSize: '13px',
            color: 'var(--placeholder)',
            letterSpacing: '0.08em',
            userSelect: 'none',
          }}
        >
          quietly
        </span>

        {/* Mode toggle pill */}
        <div
          style={{
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            width: '160px',
            height: '32px',
            borderRadius: '999px',
            backgroundColor: 'var(--border)',
            transition: 'background-color 300ms ease',
          }}
        >
          {/* Sliding thumb */}
          <motion.div
            layout
            style={{
              position: 'absolute',
              width: '72px',
              height: '24px',
              borderRadius: '999px',
              backgroundColor: 'var(--card)',
            }}
            initial={false}
            animate={{ left: mode === 'kanban' ? '4px' : 'calc(100% - 76px)' }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          />
          <button
            onClick={() => handleModeChange('kanban')}
            style={{
              position: 'relative',
              zIndex: 10,
              flex: 1,
              textAlign: 'center',
              fontSize: '12px',
              color: mode === 'kanban' ? 'var(--foreground)' : 'var(--secondary)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'color 200ms ease',
            }}
          >
            kanban
          </button>
          <button
            onClick={() => handleModeChange('mood')}
            style={{
              position: 'relative',
              zIndex: 10,
              flex: 1,
              textAlign: 'center',
              fontSize: '12px',
              color: mode === 'mood' ? 'var(--foreground)' : 'var(--secondary)',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'inherit',
              transition: 'color 200ms ease',
            }}
          >
            mood
          </button>
        </div>

        {/* Theme toggle */}
        <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} />
      </div>

      {/* Main content with animated transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
        >
          {mode === 'kanban' ? <Kanban /> : <MoodTracker />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
