interface MoodEmojiProps {
  mood: 'great' | 'good' | 'okay' | 'meh' | 'rough';
  size?: number;
  color?: string;
}

// All emojis drawn in flat outline style matching the provided icon set.
// viewBox is always 32x32 for consistent proportions.
export function MoodEmoji({ mood, size = 28, color = 'var(--secondary)' }: MoodEmojiProps) {
  const sw = 1.6; // stroke width

  const faces: Record<string, JSX.Element> = {
    // Row 1, col 3 from set — wide open smile, dot eyes (great)
    great: (
      <>
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth={sw} />
        {/* dot eyes */}
        <circle cx="11.5" cy="13" r="1.4" fill={color} />
        <circle cx="20.5" cy="13" r="1.4" fill={color} />
        {/* wide open smile */}
        <path
          d="M 9 18 Q 16 26 23 18"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* bottom lip of open mouth */}
        <path
          d="M 9 18 Q 16 20.5 23 18"
          fill="none"
          stroke={color}
          strokeWidth={sw * 0.6}
          strokeLinecap="round"
          opacity="0.4"
        />
      </>
    ),

    // Row 1, col 2 — gentle smile, dot eyes (good)
    good: (
      <>
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth={sw} />
        {/* dot eyes */}
        <circle cx="11.5" cy="13" r="1.4" fill={color} />
        <circle cx="20.5" cy="13" r="1.4" fill={color} />
        {/* gentle smile */}
        <path
          d="M 10 18.5 Q 16 23 22 18.5"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      </>
    ),

    // Row 5, col 2 — closed eyes smile, calm (okay)
    okay: (
      <>
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth={sw} />
        {/* closed arc eyes */}
        <path
          d="M 9.5 13.5 Q 11.5 11.5 13.5 13.5"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
        <path
          d="M 18.5 13.5 Q 20.5 11.5 22.5 13.5"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
        {/* gentle smile */}
        <path
          d="M 10.5 19 Q 16 23 21.5 19"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      </>
    ),

    // Row 1, col 4 — flat/slightly open mouth, dot eyes (meh)
    meh: (
      <>
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth={sw} />
        {/* dot eyes */}
        <circle cx="11.5" cy="13" r="1.4" fill={color} />
        <circle cx="20.5" cy="13" r="1.4" fill={color} />
        {/* slightly open flat mouth */}
        <path
          d="M 10.5 20 Q 16 21.5 21.5 20"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
        <path
          d="M 10.5 20 Q 16 18.5 21.5 20"
          fill="none"
          stroke={color}
          strokeWidth={sw * 0.7}
          strokeLinecap="round"
          opacity="0.5"
        />
      </>
    ),

    // Row 1, col 1 — sad frown, dot eyes (rough)
    rough: (
      <>
        <circle cx="16" cy="16" r="13" fill="none" stroke={color} strokeWidth={sw} />
        {/* dot eyes */}
        <circle cx="11.5" cy="13" r="1.4" fill={color} />
        <circle cx="20.5" cy="13" r="1.4" fill={color} />
        {/* frown */}
        <path
          d="M 10 21.5 Q 16 17 22 21.5"
          fill="none"
          stroke={color}
          strokeWidth={sw}
          strokeLinecap="round"
        />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {faces[mood]}
    </svg>
  );
}
