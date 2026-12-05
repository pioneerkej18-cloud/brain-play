---
name: 두뇌 놀이터
description: A private amusement-park day pass of small brain-training games, one ride per page.
colors:
  navy: "#1A1C3A"
  navy-hover: "#2C2F5C"
  muted-ink: "#55587A"
  paper: "#FFFFFF"
  surface: "#F1F2F8"
  hairline: "#E1E3EE"
  tangerine: "#FF7A1A"
  lime: "#B6E43A"
  sky: "#33A6FF"
  stamp-pink: "#D6246A"
  pink-disc: "#FFB3CD"
typography:
  display:
    fontFamily: "Black Han Sans, Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(2.25rem, 10vw, 3rem)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Black Han Sans, Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "clamp(1.75rem, 6vw, 2.5rem)"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Black Han Sans, Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.2
  body:
    fontFamily: "Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.55
  numeral:
    fontFamily: "Pretendard, Noto Sans KR, Malgun Gothic, sans-serif"
    fontWeight: 700
    fontFeature: "tnum"
rounded:
  tile: "0.5rem"
  control: "0.75rem"
  panel: "0.85rem"
  ticket: "1rem"
  pill: "99px"
  disc: "50%"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "0.75rem"
  lg: "1rem"
  xl: "1.25rem"
  2xl: "2rem"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.9rem"
    height: "48px"
  button-hover:
    backgroundColor: "{colors.surface}"
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0.5rem 0.9rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-hover}"
  ticket:
    backgroundColor: "{colors.tangerine}"
    textColor: "{colors.navy}"
    rounded: "{rounded.ticket}"
    padding: "1.25rem"
  stamp-count-pill:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.navy}"
    rounded: "{rounded.pill}"
    padding: "0.2rem 0.75rem"
  ride-disc:
    backgroundColor: "{colors.tangerine}"
    textColor: "{colors.navy}"
    rounded: "{rounded.disc}"
    size: "2.5rem"
  panel:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.panel}"
    padding: "clamp(10px, 3vw, 24px)"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.tile}"
    padding: "0.55rem"
    height: "48px"
  site-header:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
---

# Design System: 두뇌 놀이터

## Overview

**Creative North Star: "The Day Pass"**

Every game is a ride on today's pass. A navy shell (header bar, bottom tab bar, primary buttons) frames a plain white ground, and the rides arrive as flat fields of ticket colour: tangerine, sky, lime and pink. Personal bests earn a rotated pink stamp. The system refuses the category's default of white cards with an icon grid; lists are rows divided by hairlines, and colour is carried by a ticket, a disc or a pill, never by a boxed card.

Density is phone-first and single-column: one 40rem column, 48px touch targets everywhere, a fixed bottom tab bar under 600px. Display type is Black Han Sans, heavy and condensed, self-hosted; everything else is the Korean system sans. Colour is flat: no gradients, no drop shadows. Motion is limited to press feedback and the game stimulus itself, and all of it switches off under reduced motion.

**Key Characteristics:**
- Navy shell on a white ground; ticket colours as flat fills.
- Black Han Sans only for h1 and h2; small headings and all UI in the body face.
- Lists divided by 1px hairlines, not boxes; numbers bold, tabular, right-aligned.
- No gradients, no shadows; depth comes from colour fields and the surface tint.
- 48px minimum touch targets and a sky focus ring on every interactive element.

## Colors

A navy-and-white park map with four ride-ticket colours used as flat, solid fields.

### Primary
- **Park Navy** (navy): the shell. Header bar, mobile tab bar, primary buttons, outlined button strokes, links, the n-back lit tile and history bars. Also the ink colour for all text, including text sitting on ticket colours.
- **Navy Lift** (navy-hover): hover state of the primary button only.

### Secondary (ride-ticket colours)
- **Tangerine Ticket** (tangerine): today's ticket on home; first colour in the ride-disc cycle.
- **Lime Stamp** (lime): the stamp-count pill, the current tab in the navy bar, text selection, focus ring inside the header.
- **Sky Ride** (sky): ride-disc colour; the global focus ring.
- **Stamp Pink** (stamp-pink): the rotated "신기록" record stamp, as stroke and text on white.
- **Pink Disc** (pink-disc): the light pink that stands in for Stamp Pink as a ride-disc fill, so navy numerals stay legible.

### Neutral
- **Paper** (paper): page ground, default button fill, input fill, tile fill.
- **Dusk Surface** (surface): settings and play panels; hover fill of outlined buttons.
- **Hairline** (hairline): 1px list dividers and the footer rule.
- **Muted Ink** (muted-ink): dates, descriptions, empty states, footer text.

### Named Rules
**The Flat Ticket Rule.** Ride colours are solid fills with navy text on top. No gradients, no tints layered over them, no white text on tangerine, lime or sky.

**The Ride Cycle Rule.** Lists of rides colour their discs in a fixed cycle: tangerine, sky, lime, pink-disc (games list, `4n+1..4n`). Tools take the same palette in their own order. A colour identifies position in the list, not meaning.

**The Navy Shell Rule.** Navy is structure and action: the bars, the primary button, outlines. It never becomes a content field the way the ticket colours do.

## Typography

**Display Font:** Black Han Sans (self-hosted via `assets/css/fonts.css`, unicode-range woff2 slices; falls back to Pretendard, Noto Sans KR, Malgun Gothic)
**Body Font:** Pretendard, Noto Sans KR, Malgun Gothic, sans-serif (system Korean sans; not loaded)

**Character:** A single-weight poster face for names and page titles against a quiet system sans that carries every label, number and paragraph.

### Hierarchy
- **Display** (400, clamp(2.25rem, 10vw, 3rem), 1.05): the game name on today's ticket.
- **Headline** (400, clamp(1.75rem, 6vw, 2.5rem), 1.2): page h1, balanced wrapping.
- **Title** (400, 1.2rem to 1.5rem, 1.2): section h2s such as "최근 기록" and tool names.
- **Body** (400, 1rem, 1.55): paragraphs, list names (500 to 700 for row names, 1.05rem in the games list).
- **Label** (400, 0.85rem to 0.9rem): dates, descriptions, tips, stat labels; muted ink.
- **Numeral** (700, tabular figures): scores, bests, stats, stamp count, disc numbers; right-aligned in lists.

### Named Rules
**The Two-Heading Display Rule.** Black Han Sans is for h1 and h2 only. h3 and smaller headings use the body face at bold. The display face has one weight; never fake-bold it.

**The Tabular Score Rule.** Every number that can be compared (score, best, count) is bold with `font-variant-numeric: tabular-nums`.

**The Local Font Rule.** Fonts are self-hosted; pages link `fonts.css` before `common.css` and make no external font or CDN requests.

## Layout

A single centred column, `min(100% - 24px, 40rem)`, used by header, main and footer alike. Main content runs `1rem` top and `1.75rem` bottom. Spacing steps are 0.25, 0.5, 0.75, 1, 1.25 and 2rem; gaps between buttons are 0.5rem.

Lists are full-width rows of at least 48px: a grid of disc (2.5rem), name and a right-aligned value, with the description on a second line spanning from the name column. Above 600px the navigation sits in the header, right of the brand. At 600px and below it becomes a fixed bottom tab bar (56px tall, safe-area padded, evenly spaced), the body gains matching bottom padding, and paired action buttons stack vertically.

## Elevation & Depth

The system is flat. There are no box-shadows and no gradients. Depth is carried by colour fields (the navy bars, the tangerine ticket) and by the Dusk Surface tint for panels. The only inset stroke is the pressed toggle state in games (`inset 0 0 0 2px` navy), which reads as an outline, not elevation.

**The No-Lift Rule.** Nothing floats. Hover changes fill, press scales to 0.98; neither adds a shadow.

## Shapes

Soft, ticket-like rounding throughout: inputs and game tiles at 0.5rem, buttons at 0.75rem, panels at about 0.85rem, the ticket at 1rem. Pills (stamp count) and ride discs are fully round. Strokes are 1.5px navy on outlined buttons, 1px on inputs, 2px on the stamp. The ticket's signature geometry is a 2px dashed tear line with two half-circle punched notches in the ground colour at its ends.

## Components

### Buttons
- **Shape:** gently rounded (0.75rem), minimum 48 by 48px, weight 600.
- **Default:** paper fill, navy text, 1.5px navy stroke; hover fills Dusk Surface.
- **Primary:** navy fill, white text; hover Navy Lift.
- **States:** press scales to 0.98 (0.1s); focus shows a 3px sky outline offset 2px (lime inside the navy header); disabled at 40% opacity. Toggles with `aria-pressed` show a 2px inset navy ring on paper.
- **On a ticket:** secondary buttons go transparent so the ticket colour shows through.

### Ticket (signature)
Today's game on home. Full-width tangerine field, 1rem radius, 1.25rem padding, navy text. Contents: game name at display size, description, tip, a row of bold tabular stats, then the dashed tear line with punched notches above the action stub (navy start button plus an outlined "all games" button).

### Ride Discs and Rows (signature)
Numbered 2.5rem circles in the ride cycle, bold tabular navy numerals, leading each row of the games and tools lists. Rows are divided by 1px hairlines; hover underlines the name.

### Record Stamp (signature)
"신기록" on result screens: 2px Stamp Pink stroke and text, 0.4rem radius, bold, rotated -6deg.

### Stamp-Count Pill
Lime pill beside the home intro reading "도장 n / 19", bold tabular.

### Cards / Containers
- **Panel:** Dusk Surface fill, about 0.85rem radius, padding clamp(10px, 3vw, 24px); holds game setup, play and results, and tool workspaces.
- **Border:** none. **Shadow:** none.

### Inputs / Fields
- **Style:** paper fill, 1px navy stroke, 0.5rem radius, 0.55rem padding, 48px minimum height. Checkboxes use navy accent colour at 1.25rem inside 48px label rows.
- **Focus:** the global sky outline.

### Navigation
Navy header bar with the brand in Black Han Sans (1.35rem, white) on the left and text links on the right: white at 75% opacity, the current page lime and bold. Under 600px the links move to the fixed navy bottom tab bar with 56px tall equal-width targets.

## Do's and Don'ts

### Do:
- **Do** keep ride colours flat with navy text on them (navy on tangerine, sky, lime, pink-disc).
- **Do** divide lists with 1px Hairline rules and right-align bold tabular numbers.
- **Do** reserve Black Han Sans for h1, h2 and the brand; set h3 and below in the body face at bold.
- **Do** keep every interactive element at least 48px and give it the 3px sky focus ring.
- **Do** self-host fonts and link `fonts.css` before `common.css`.
- **Do** honour reduced motion: the shared rule removes all animation and transitions.

### Don't:
- **Don't** use gradients or box-shadows; depth is colour fields and the surface tint.
- **Don't** wrap list items in boxed cards or build an icon grid of white cards.
- **Don't** put white text on tangerine, lime or sky, or use Stamp Pink as a fill behind navy text.
- **Don't** animate anything on a play screen except the stimulus.
- **Don't** load fonts or scripts from external CDNs.
