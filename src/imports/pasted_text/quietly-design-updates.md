Please fix and update the existing "quietly" design. There are 4 issues to correct:

---

FIX 1 — KANBAN: THREE SEPARATE COLUMNS

The kanban screen must have exactly 3 clearly separated columns side by side.
Do not merge them into one area. Each column is a distinct surface block.

Layout:
- 3 columns with equal width, placed horizontally with 16px gap between them
- Each column has its own background (surface color: #EDEAE5 light / #222120 dark)
- Each column has border-radius 12px and padding 16px
- Each column has a label at the top in secondary text color (12px, lowercase):
    column 1 label: "to do"
    column 2 label: "in progress"
    column 3 label: "done"

Place exactly one task card in each column:
    "to do" column → card with text: "write readme"
    "in progress" column → card with text: "fix toggle animation"
    "done" column → card with text: "review color palette"

Each card:
- Background: #FAF8F5 (light) / #2A2826 (dark)
- Border: 1px solid #D9D4CD (light) / #3D3B38 (dark)
- Border-radius: 10px
- Padding: 12px 14px
- Font: IBM Plex Mono, 13px
- Text color: #2C2825 (light) / #E8E4DF (dark)

Below the card in each column, add a "+ add a task" line in placeholder text color 
(#B0A99F light / #5A5550 dark), 12px, no border, no button — just the text.

ANIMATION NOTE on cards (add as annotation):
Card appears: scale 0.75 → 1.08 → 1.0, opacity 0 → 1, 300ms, spring easing cubic-bezier(0.34, 1.56, 0.64, 1)
Card on hover: scale 1.03, border brightens slightly, 200ms spring
Card deleted: scale 1.0 → 1.05 → 0, opacity 1 → 0, 220ms ease-in
During drag: card scale 1.05, soft shadow appears, other cards shift 150ms ease

---

FIX 2 — MOOD TRACKER: FILL THE CALENDAR GRID

The mood tracker screen must show a fully populated calendar grid — not empty.

Show the current month (April 2026) as a 7-column grid (Mo Tu We Th Fr Sa Su).
Fill the past days (April 1–15) with mood values using these background colors:

Light theme mood colors:
  great → #C8C0B4
  good  → #D4CEC8
  okay  → #E2DED9
  meh   → #BDB8B2
  rough → #A8A29B

Dark theme mood colors:
  great → #4A4642
  good  → #3E3B38
  okay  → #333130
  meh   → #2E2C2A
  rough → #555250

Suggested fill for April 1–15 (distribute the 5 moods naturally, not in a pattern):
  Apr 1 → good, Apr 2 → great, Apr 3 → okay, Apr 4 → good, Apr 5 → meh,
  Apr 6 → okay, Apr 7 → great, Apr 8 → good, Apr 9 → rough, Apr 10 → okay,
  Apr 11 → great, Apr 12 → good, Apr 13 → meh, Apr 14 → okay, Apr 15 → good

Days Apr 16–30 remain empty (card background, no mood color).

Each cell: 52×52px, border-radius 10px, day number in top-left corner (11px, secondary text color).
Gap between cells: 6px.

Also show the mood selector floating below one of the cells (e.g. Apr 15):
A pill with 5 options: "great · good · okay · meh · rough"
The currently selected option ("good") has primary text color and a subtle underline.
Pill: card background, border, border-radius 999px, padding 8px 16px, 12px font.

ANIMATION NOTE on mood cells (add as annotation):
Cell click: pulse scale 1.0 → 1.12 → 1.0, 300ms ease (like a heartbeat)
Mood selector appears: bubble-pop from below the cell, scale 0.75 → 1.08 → 1.0, 300ms spring
Cell color fills: background transitions 250ms ease when mood is selected
Month navigation: grid slides left out, new grid slides in from right, 300ms ease

---

FIX 3 — THEME TOGGLE: SUN AND MOON ICONS

Replace the plain oval toggle with a toggle that uses sun and moon icons.

Design:
- The toggle is a pill shape, width ~64px, height ~32px
- Inside the pill there are two icon positions: sun on the left, moon on the right
- A small circular thumb (26px diameter) slides between the two positions
- In light mode: thumb is on the LEFT (sun side), thumb color is #2C2825, track is #D9D4CD
- In dark mode: thumb is on the RIGHT (moon side), thumb color is #E8E4DF, track is #3D3B38
- The sun icon: a simple minimal circle with 8 short lines radiating outward (like ☀ but drawn, not emoji)
- The moon icon: a simple crescent shape (like ☽ but drawn, not emoji)
- Both icons are 14px, inside the thumb area
- Icon color matches the page background color (so it "disappears" into the thumb)
- The inactive icon (not under the thumb) is shown in secondary text color at 40% opacity

Place this toggle on the far right of the top bar.

ANIMATION NOTE (add as annotation):
Thumb slides: translateX with 300ms cubic-bezier(0.34, 1.4, 0.64, 1) — slight spring overshoot
Page background color transitions: 400ms ease when theme switches

---

FIX 4 — ANIMATIONS: ADD ANNOTATIONS TO ALL SCREENS

On every screen frame, add annotation labels (use Figma's annotation tool or sticky notes) 
that describe the key animations. This makes the design handoff clear for developers.

Annotations to add on the KANBAN screen:
  → Card: "bubble-pop on appear: scale 0.75→1.08→1.0, 300ms spring"
  → Card: "deflate on delete: scale→0 + opacity→0, 220ms ease-in"
  → Card: "hover: scale 1.03, 200ms spring"
  → Column: "drag-over highlight: bg brightens 150ms ease"
  → Empty column: "floating dot: translateY 0→-8px→0, 4s infinite ease-in-out"
  → Mode toggle: "thumb slides with spring, 300ms"

Annotations to add on the MOOD TRACKER screen:
  → Cell: "click pulse: scale 1.0→1.12→1.0, 300ms ease"
  → Mood selector: "appears with bubble-pop from below, 300ms spring"
  → Cell fill: "color transition 250ms ease on mood select"
  → Month nav: "grid slides left/right on month change, 300ms ease"
  → Theme toggle: "thumb spring slide 300ms, page bg transition 400ms ease"

---

SUMMARY OF ALL CHANGES:
1. Kanban → 3 separate columns with 1 card each and labels "to do / in progress / done"
2. Mood tracker → filled calendar grid for April 1–15 with 5 mood color levels + mood selector shown
3. Theme toggle → sun/moon icon toggle replacing the plain oval
4. All screens → animation annotations added to every interactive element