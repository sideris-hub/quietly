Design a minimal single-page web app called "quietly". 
The app has two modes: a kanban board and a mood tracker. 
Show both modes as separate frames/screens.
Also show both light and dark theme variants for each screen — 4 frames total.

---

VISUAL STYLE

The overall aesthetic is "warm minimal" — like a well-designed markdown file that breathes. 
Think: paper, pencil, linen. No bright colors. No gradients. No illustrations. 
Everything is muted, calm, slightly warm-toned grayscale.

Typography: IBM Plex Mono, 14px base size, line-height 1.6. 
All text is lowercase. No uppercase anywhere.
Font weights: regular (400) for body, medium (500) for labels only.

Spacing system: 8px base unit. Use 8, 16, 24, 32, 48px consistently.
Border radius: 10px for cards, 6px for inputs, 999px for toggles and pills.
No drop shadows — only subtle borders and slight background contrast between layers.

---

COLOR PALETTE

Light theme:
- Page background: #F5F2EE
- Surface (columns, grids): #EDEAE5
- Card background: #FAF8F5
- Card hover: #FFFFFF
- Border: #D9D4CD
- Subtle border: #E8E4DF
- Primary text: #2C2825
- Secondary text (labels, hints): #7A746D
- Placeholder text: #B0A99F
- Toggle track (off): #D9D4CD
- Toggle thumb: #FAF8F5
- Toggle track (on): #2C2825

Dark theme:
- Page background: #1A1917
- Surface: #222120
- Card background: #2A2826
- Card hover: #323030
- Border: #3D3B38
- Subtle border: #2E2C2A
- Primary text: #E8E4DF
- Secondary text: #8A847D
- Placeholder text: #5A5550
- Toggle track (off): #3D3B38
- Toggle thumb: #E8E4DF
- Toggle track (on): #E8E4DF

---

LAYOUT — TOP BAR (same for both modes)

At the very top of the page, centered, there is a thin top bar with two elements:

1. MODE TOGGLE — a pill-shaped relay switch (like a physical toggle, not tabs).
   Left position = "kanban", right position = "mood".
   The pill has two text labels inside: "kanban" on the left, "mood" on the right.
   A small rounded thumb slides between them to show the active mode.
   Width: ~160px, height: ~32px.

2. THEME TOGGLE — a small relay switch on the far right of the top bar.
   It's a classic oval toggle: dark circle on white track (light mode) or white circle on dark track (dark mode).
   Width: ~44px, height: ~24px.
   No sun/moon icons — just the toggle itself.

Top bar has no background — it floats above the page content.
Padding top: 24px. Elements are spaced with flex justify-between or similar.

---

SCREEN 1 — KANBAN MODE

Three columns side by side, equal width, with 16px gap between them.
Column labels (top of each column, secondary text color, 12px, uppercase-free):
  — "to do"
  — "in progress" 
  — "done"

Each column:
- Background: surface color
- Border radius: 12px
- Padding: 16px
- Min-height: 480px

Cards inside columns:
- Background: card color
- Border: 1px solid border color
- Border radius: 10px
- Padding: 12px 14px
- Font: IBM Plex Mono, 13px, primary text color
- Margin between cards: 8px
- No tags, no priorities, no dates — just plain text

Show 2–3 example cards per column with short realistic task text like:
  "write readme", "fix toggle animation", "review color palette", "add localStorage", "test on mobile"

At the bottom of each column, show an "add card" affordance:
- A single line of placeholder text "+ add a task" in placeholder color
- No button, no border — just the text, clickable

ANIMATION NOTES for kanban (describe in annotation or component notes):
- Card appears with bubble-pop: scale 0.75→1.08→1.0, opacity 0→1, duration 300ms, spring easing
- Card is deleted with deflate: scale 1.0→1.05→0, opacity 1→0, duration 220ms
- Card on hover: scale 1.03, subtle border brightens, duration 200ms spring
- During drag: card scales to 1.05, gets soft shadow, other cards shift with 150ms ease
- Columns accept drop with a subtle highlight on the surface background

---

SCREEN 2 — MOOD TRACKER MODE

A calendar grid of the current month. 
Layout: 7 columns (Mon–Sun), rows for each week.
Day labels at top: "mo tu we th fr sa su" in secondary text, 11px.

Each day cell:
- Size: ~52×52px (square)
- Background: card color
- Border: 1px solid subtle border
- Border radius: 10px
- Gap between cells: 6px
- The day number is shown in top-left corner of the cell, 11px, secondary text color

When a mood is selected for a day, the cell background changes to one of these tones:
  great → #C8C0B4 (light) / #4A4642 (dark)
  good  → #D4CEC8 (light) / #3E3B38 (dark)
  okay  → #E2DED9 (light) / #333130 (dark)
  meh   → #BDB8B2 (light) / #2E2C2A (dark)
  rough → #A8A29B (light) / #555250 (dark)

Show the grid with a mix of filled and empty cells to demonstrate the visual.
A few cells should show each mood level.

Below the grid, show a mood selector that appears when a cell is clicked:
- A small floating pill with 5 options side by side: "great · good · okay · meh · rough"
- Each option is just text, 12px, secondary color
- The selected option gets primary text color and a subtle underline
- The pill has card background, border, border-radius 999px, padding 8px 16px
- It appears centered below the clicked cell

Above the grid, show month navigation:
- "← april 2026 →" centered, 13px, secondary text color
- Arrows are plain text characters, not icons

ANIMATION NOTES for mood tracker (describe in annotation or component notes):
- Cell click triggers pulse: scale 1.0→1.12→1.0, duration 300ms ease
- Mood selector appears with bubble-pop from below the cell
- Filled cell color transitions with 250ms ease when mood is selected
- Month change: grid slides out to the left, new grid slides in from the right, 300ms ease

---

EMPTY STATES

When kanban columns are empty, show a floating dot in the center of the column:
- A small circle, 6px diameter, border color
- It slowly floats up and down (float loop animation): translateY 0→-8px→0, 4s infinite ease-in-out
- No text, no illustration — just the dot

When mood grid has no entries at all, show the same floating dot in the center of the grid area.

---

INTERACTION STATES TO SHOW

For each screen, show these states as separate small component variants if possible:
1. Default (resting) state
2. Hover state on a card / cell
3. Active/selected state
4. Empty state

---

FIGMA STRUCTURE SUGGESTION

Organize frames as:
- Frame 1: Kanban · Light theme (desktop, 1280×800)
- Frame 2: Kanban · Dark theme (desktop, 1280×800)
- Frame 3: Mood Tracker · Light theme (desktop, 1280×800)
- Frame 4: Mood Tracker · Dark theme (desktop, 1280×800)
- Frame 5: Component sheet — toggles, cards, cells, mood selector, empty state dot
- Frame 6: Mobile view — Kanban · Light (390×844), columns stacked vertically

Use auto-layout throughout. Define color styles using the palette above.
Name layers clearly: "card/default", "card/hover", "column/todo", "toggle/theme", etc.