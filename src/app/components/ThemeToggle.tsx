import { motion } from 'motion/react';

interface ThemeToggleProps {
  isDark: boolean;
  onToggle: () => void;
}

// Sun icon — flat outline style matching the icon set
function SunIcon({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Center circle */}
      <circle cx="12" cy="12" r="4" stroke={color} strokeWidth="1.8" fill="none" />
      {/* 8 rays */}
      <line x1="12" y1="2" x2="12" y2="5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="12" y1="19" x2="12" y2="22" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="2" y1="12" x2="5" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="19" y1="12" x2="22" y2="12" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="4.93" y1="4.93" x2="7.05" y2="7.05" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16.95" y1="16.95" x2="19.07" y2="19.07" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="19.07" y1="4.93" x2="16.95" y2="7.05" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <line x1="7.05" y1="16.95" x2="4.93" y2="19.07" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

// Moon icon — crescent, flat outline style
function MoonIcon({ color }: { color: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function ThemeToggle({ isDark, onToggle }: ThemeToggleProps) {
  // In light mode: sun is active (left), moon is dim (right)
  // In dark mode: moon is active (right), sun is dim (left)
  const sunOpacity = isDark ? 0.3 : 1;
  const moonOpacity = isDark ? 1 : 0.3;

  // Icon color adapts to theme for contrast
  const iconColor = isDark ? '#E8E4DC' : '#3A3530';

  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        width: '56px',
        height: '28px',
        borderRadius: '999px',
        backgroundColor: isDark ? '#3A3530' : '#D4CFC8',
        border: '1px solid var(--border)',
        cursor: 'pointer',
        padding: 0,
        flexShrink: 0,
        transition: 'background-color 300ms ease',
      }}
    >
      {/* Sun — left side */}
      <div
        style={{
          position: 'absolute',
          left: '7px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '14px',
          height: '14px',
          pointerEvents: 'none',
          opacity: sunOpacity,
          transition: 'opacity 300ms ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <SunIcon color={iconColor} />
      </div>

      {/* Moon — right side */}
      <div
        style={{
          position: 'absolute',
          right: '7px',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '14px',
          height: '14px',
          pointerEvents: 'none',
          opacity: moonOpacity,
          transition: 'opacity 300ms ease',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <MoonIcon color={iconColor} />
      </div>

      {/* Sliding thumb */}
      <motion.div
        layout
        style={{
          width: '22px',
          height: '22px',
          borderRadius: '50%',
          backgroundColor: isDark ? '#E8E4DC' : '#3A3530',
          position: 'absolute',
          top: '2px',
        }}
        initial={false}
        animate={{
          left: isDark ? 'calc(100% - 25px)' : '3px',
        }}
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 28,
        }}
      />
    </button>
  );
}
