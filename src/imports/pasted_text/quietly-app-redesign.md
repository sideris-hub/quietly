Update and redesign the "quietly" app with the following changes. 
This is a complete revision — apply all changes across all 4 screens.

---

GLOBAL STYLE: MARKDOWN AESTHETIC

The entire app must feel like a beautifully rendered markdown document.
Think: plain text editor, monospace font, no decorative UI elements.

Rules:
- Font: IBM Plex Mono everywhere, 14px base, line-height 1.6
- All text is lowercase, no uppercase anywhere
- No filled buttons — only text links or minimal outlined elements
- No icons from icon libraries — use only simple SVG line drawings or text characters
- Borders are thin (1px), no shadows, no gradients
- Interactive elements are indicated by a subtle underline or border change, not color fill
- The overall impression: "this could be a .md file rendered in a browser"

---

SOUNDS: ADD SOUND ANNOTATIONS TO ALL INTERACTIVE ELEMENTS

Every interactive element must have a sound annotation label describing what sound plays.
Use Figma annotation notes placed next to each element.

Sound design philosophy: all sounds are extremely soft, short, and organic.
Think: a quiet keyboard click, a soft paper rustle, a gentle pop, a faint chime.
No loud or sharp sounds. Everything should feel like it belongs in a library.

Sound annotations to add:

KANBAN sounds:
  → Card appears: soft "pop" — like a soap bubble forming (50ms, low pitch)
  → Card deleted: soft "pff" — like air leaving a small balloon (80ms, descending pitch)
  → Card picked up for drag: quiet "lift" — subtle paper rustle (30ms)
  → Card dropped into column: soft "thud" — like placing a card on a table (40ms)
  → Card edit mode activated: faint "tick" — single quiet keyboard click (20ms)
  → "+ add a task" clicked: soft "ding" — one quiet chime note (60ms)
  → Column drag-over: no sound (intentional — too noisy otherwise)

MOOD TRACKER sounds:
  → Cell clicked: soft "bloop" — gentle water drop sound (60ms)
  → Mood selected: quiet "chime" — one soft bell note, pitch varies by mood:
      great → highest pitch
      good  → slightly lower
      okay  → mid pitch
      meh   → slightly lower
      rough → lowest pitch
  → Comment field opens: faint "whoosh" — very quiet air movement (40ms)
  → Month navigation arrow clicked: soft "swipe" — paper slide sound (80ms)

TOGGLE sounds:
  → Theme toggle switched: soft "click" — satisfying but quiet mechanical click (30ms)
  → Mode toggle switched (kanban/mood): quiet "slide" — smooth mechanical slide (50ms)

---

KANBAN: UPDATED INTERACTION STATES

Show the kanban screen with these 3 states visible as separate component variants or callout frames:

STATE 1 — DEFAULT CARD (resting)
Card shows only the task text.
No buttons visible. Clean, minimal.
Example: "write readme"

STATE 2 — CARD IN EDIT MODE (after single click/tap)
The card text becomes an editable inline text field.
The text gets a subtle bottom border (1px, border color) — like a markdown underline.
A small trash icon appears to the RIGHT of the card, outside the card boundary.
The trash icon is a minimal line drawing: a rectangle with a lid and 3 vertical lines inside.
Size: 16×16px. Color: secondary text color. On hover: primary text color.
No "save" button — changes save automatically when clicking outside.
Sound annotation: "tick on enter edit, soft pff on delete confirm"

STATE 3 — CARD BEING DRAGGED (long press / drag)
Card scales to 1.05, gets a very subtle box-shadow (1px blur, 8% opacity black).
A faint dashed outline appears in the source column where the card was.
The target column gets a subtle background highlight when hovered.
Sound annotation: "quiet lift on pickup, soft thud on drop"

ANIMATION NOTES for kanban:
  → Card appears: scale 0.75→1.08→1.0, opacity 0→1, 300ms, cubic-bezier(0.34, 1.56, 0.64, 1)
  → Card deleted: scale 1.0→1.05→0, opacity 1→0, 220ms ease-in
  → Card hover: scale 1.03, 200ms cubic-bezier(0.34, 1.56, 0.64, 1)
  → Edit mode: bottom border fades in 150ms ease, trash icon slides in from right 150ms ease
  → Drag pickup: scale 1.05, shadow appears, 150ms ease
  → Drag drop: scale 1.0, shadow disappears, destination card list reflows with 200ms ease

---

MOOD TRACKER: FULL-SCREEN CALENDAR WITH COMMENTS

The mood tracker must fill the entire screen. No side margins wider than 24px.
The calendar grid stretches to use all available horizontal space.

CALENDAR GRID:
- 7 columns (Mo Tu We Th Fr Sa Su), full width
- Each cell is square, size calculated to fill the screen width minus 48px total padding
  (on 1280px screen: approximately 160×160px per cell, 6px gap)
- Day number: top-left corner, 11px, secondary text color
- Mood indicator: a minimal outline emoji in the center of the cell (see below)
- Comment preview: bottom of the cell, 1–2 words max, 10px, secondary text color, truncated

OUTLINE EMOJI MOOD INDICATORS:
Replace all text mood labels with minimal SVG outline face drawings.
These are simple circle faces — just a circle outline, two dot eyes, and a curved mouth.
No fill, only strokes. Stroke color matches secondary text color.
Size: 28×28px, centered in the cell.

The 5 mood faces:
  great → big smile (mouth curves strongly upward, eyes are small happy arcs ˆ)
  good  → gentle smile (mouth curves slightly upward, eyes are dots)
  okay  → flat mouth (straight horizontal line, eyes are dots)
  meh   → slight frown (mouth curves slightly downward, eyes are dots)
  rough → strong frown (mouth curves strongly downward, eyes are small sad arcs ˇ)

When no mood is selected for a day, the cell shows no emoji — just the day number.

COMMENT FEATURE:
When a cell is clicked, two things appear:
  1. The mood selector (5 outline emoji faces in a floating pill, as before)
  2. Below the mood selector: a small text input field

The comment input:
  - Width: same as the mood selector pill
  - Height: 28px (single line)
  - Font: IBM Plex Mono, 12px
  - Placeholder: "add a note..." in placeholder text color
  - Border: none on top/sides, only a 1px bottom border (markdown underline style)
  - Background: transparent
  - On submit (Enter key): comment saves and shows as a 2-word preview at the bottom of the cell
  - Sound annotation: "faint whoosh when input appears, quiet tick on each keypress"

Show one cell (e.g. Apr 12) in the "expanded" state with both mood selector and comment input visible.
Show another cell (e.g. Apr 7) with a saved comment preview: "felt good" shown at cell bottom.

MOOD SELECTOR PILL (updated):
Instead of text labels, show the 5 outline emoji faces in a row inside the pill.
Each face is 20×20px. The selected mood face gets a subtle circle background (border color).
Pill: card background, 1px border, border-radius 999px, padding 10px 16px, 8px gap between faces.

MONTH NAVIGATION:
"← april 2026 →" centered above the grid.
The arrows are plain text characters (← →), 14px, secondary text color.
On hover: primary text color, no other change.

FILL THE CALENDAR (April 2026):
Apr 1 → good (comment: "slow start")
Apr 2 → great (comment: "sunny walk")  
Apr 3 → okay (no comment)
Apr 4 → good (comment: "got things done")
Apr 5 → meh (no comment)
Apr 6 → okay (comment: "quiet day")
Apr 7 → great (comment: "felt good")
Apr 8 → good (no comment)
Apr 9 → rough (comment: "tired")
Apr 10 → okay (no comment)
Apr 11 → great (comment: "good news")
Apr 12 → good (currently expanded — show mood selector + comment input)
Apr 13 → meh (no comment)
Apr 14 → okay (comment: "almost there")
Apr 15 → good (no comment)
Apr 16–30 → empty

ANIMATION NOTES for mood tracker:
  → Cell click: pulse scale 1.0→1.12→1.0, 300ms ease
  → Mood selector + comment input appear: bubble-pop from below, 300ms spring
  → Emoji face in cell: fades in with scale 0.5→1.0, 250ms spring
  → Comment text in cell: fades in 200ms ease
  → Month change: grid slides left, new grid slides in from right, 300ms ease
  → Comment input: bottom border draws in left-to-right on focus, 150ms ease

---

THEME TOGGLE: SUN AND MOON ICONS (confirmed from previous fix)

Pill-shaped toggle, width 64px, height 32px.
Left side: sun icon (circle + 8 radiating lines, 14px, line drawing only — no fill).
Right side: moon icon (crescent shape, 14px, line drawing only — no fill).
Circular thumb (26px) slides between positions.
In light mode: thumb on LEFT (sun), thumb fill #2C2825, track #D9D4CD.
In dark mode: thumb on RIGHT (moon), thumb fill #E8E4DF, track #3D3B38.
Inactive icon: secondary text color at 40% opacity.
Active icon (under thumb): same color as page background (disappears into thumb).

ANIMATION: thumb slides with cubic-bezier(0.34, 1.4, 0.64, 1), 300ms.
SOUND: soft mechanical click, 30ms.

---

MODE TOGGLE: KANBAN / MOOD

Pill-shaped toggle at top center, width ~160px, height 32px.
Two text labels inside: "kanban" on the left, "mood" on the right.
A rounded thumb slides between them.
Font: IBM Plex Mono, 12px, lowercase.
Active label: primary text color. Inactive label: secondary text color.
Thumb: border color background, border-radius 999px.

ANIMATION: thumb slides 300ms spring. Content below transitions with slide-up, 300ms.
SOUND: quiet slide sound, 50ms.

---

FRAMES TO GENERATE

Frame 1: Kanban · Light theme · 1280×800
  - 3 columns visible, 1 card each, card states shown as callouts
  - Sound and animation annotations on all elements

Frame 2: Kanban · Dark theme · 1280×800
  - Same layout, dark palette

Frame 3: Mood Tracker · Light theme · 1280×800
  - Full-screen calendar grid, April 2026 filled as specified
  - Apr 12 in expanded state (mood selector + comment input visible)
  - Sound and animation annotations on all elements

Frame 4: Mood Tracker · Dark theme · 1280×800
  - Same layout, dark palette

Frame 5: Component Sheet
  - All toggle variants (theme: light/dark, mode: kanban/mood)
  - Card states: default, edit mode, dragging
  - Mood cell states: empty, filled (each of 5 moods), expanded
  - Outline emoji faces: all 5 variants at 28px
  - Mood selector pill with emoji faces
  - Comment input field states: empty, focused, filled

Frame 6: Mobile · Kanban · Light · 390×844
  - Columns stacked vertically, full width

Frame 7: Mobile · Mood Tracker · Light · 390×844
  - Calendar grid adapted to mobile, cells smaller (~44×44px)