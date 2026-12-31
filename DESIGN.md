---
name: 두뇌 놀이터
description: Small brain-training games laid out like a Korean workbook (학습지), with the owner's records written in red pen.
colors:
  bg: "#E6F3F1"
  surface: "#FFFFFF"
  line: "#0A5C63"
  ink: "#12343A"
  muted: "#45646A"
  accent: "#0A5C63"
  accent-hover: "#07444A"
  pen: "#D3202F"
typography:
  family: "Gothic A1, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
  headings: { fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25 }
  score: { fontFamily: "Score Pen", fontWeight: 400 }
rounded:
  control: "0"
---

# Design System: 두뇌 놀이터

## Overview

A workbook page: white paper, one teal printing ink, and a teacher's red pen. Everything printed is teal or ink; everything the owner has earned is red. Chosen by the owner from three mock-ups on 2026-12-31, replacing the dark game cards.

Phone-first. 48px minimum touch targets, a fixed teal bottom tab bar under 600px, no motion beyond button press feedback (off under reduced motion). Square corners everywhere.

## Colors

- **Paper:** `--surface` page; `--bg` pale teal for today's game, tracks, fields and play tiles.
- **Print:** `--accent` teal for the header, primary buttons, links and focus ring; `--line` rules, 3px to open a section and 1px between rows; `--ink` and `--muted` text.
- **Red pen:** `--pen` only for the owner's scores, the 신기록 badge and marking a wrong answer (`--hot` is the same colour). Never for decoration or plain text.
- Colours inside a game's stimulus (stroop words, item-search shapes, memory-flash shapes) belong to that game and must stay easy to tell apart.

## Type

Gothic A1 (500 and 800) and a renamed subset of Nanum Pen Script, both SIL OFL and self-hosted in `assets/fonts` with their licences. There are two Gothic A1 weights, so 600 looks regular: use 700 or more for emphasis. `Score Pen` holds only digits, `. % / -` and the units 점 초 자 분 칸 리; a new unit needs a new subset.

## Data

`BP.categories` (storage.js) lists the four types; each game in `BP.games` has a `cat`, checked with a `console.assert`. `BP.formatScore(game, score)` is the one place that decides a score's unit. Every game has a drawing at `assets/scenes/<id>.svg` showing a moment of the real game, on a 160x100 canvas in ink, pink `#F2A7AE` and mint `#8CCFC9`.

## Components

- **Score mark** (`scoreMark(game, best)` in `assets/js/cards.js`, `.score-mark`): the best score in red pen inside a hand-drawn ring (`assets/scenes/ring.svg`), or "첫 도전" in teal without a ring.
- **Game row** (`gameRow(game)`, `.game-row` in `.game-rows`): drawing, name, score mark; the whole row is one link. One column on phones, two from 760px.
- **Today** (home): pale teal sheet with today's game, its score mark, drawing and the 56px start button.
- **Game hero** (`.game-hero`): back link and title left, drawing right, 3px rule below. Once a round starts it shrinks to a small title.
- **Panel** (`.panel`): vertical padding only; no box. Countdown numbers (`#count`) are centred, 4rem.
- **Result:** the first figure in `#result .stats` (the score, or accuracy in flanker and stroop) is in red pen.
- **Nav:** the current page is a white tab cut out of the teal bar.

## Do / Don't

- Do give every new game a `cat` and its own scene drawing.
- Do keep records tabular (`font-variant-numeric: tabular-nums`).
- Don't add rounded cards, shadows or gradients.
- Don't copy any workbook brand's name, logo, characters, text or code.
