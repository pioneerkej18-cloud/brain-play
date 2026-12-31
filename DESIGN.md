---
name: 두뇌 놀이터
description: Small brain-training games, shown as dark game cards on a light grey ground, grouped by game type.
colors:
  bg: "#F4F5F9"
  surface: "#FFFFFF"
  line: "#E3E5EE"
  ink: "#161A2E"
  muted: "#5A5F78"
  accent: "#3B5BDB"
  accent-hover: "#2F4AC0"
  card: "#151A30"
  sky: "#38B6FF"
  violet: "#A28BFF"
  tangerine: "#FF8A3D"
  lime: "#8FD14F"
typography:
  family: "Pretendard, Apple SD Gothic Neo, Noto Sans KR, Malgun Gothic, sans-serif"
  headings: { fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.25 }
rounded:
  control: "0.75rem"
  card: "1rem"
  feature: "1.25rem"
  pill: "99px"
---

# Design System: 두뇌 놀이터

## Overview

Light grey page, white header with a pill-shaped nav, and the games themselves as **dark cards** (`--card`). Each card shows its game's own 5x5 tile picture: the lit tiles are in its game type's colour. The look is close in spirit to brain-training academy sites, but every piece here is our own: name, colours, tile art, copy and code. No mascot, no logo art, no borrowed images.

Phone-first. 48px minimum touch targets, a fixed white bottom tab bar under 600px, and no motion beyond a 2px card lift on hover and button press feedback (both off under reduced motion). There is one sans family and no display font.

## Colors

- **Ground:** `--bg` page, `--surface` white for header, panels and forms, `--line` hairlines.
- **Text:** `--ink`, `--muted`.
- **Accent:** `--accent` blue for primary buttons, links, the current tab on phones and the focus ring.
- **Card:** `--card` near-black navy for game cards, the home feature card and the game-page title band.
- **Game types** (set as `--ride` by `.cat-*` classes): 속도·시야 `--sky`, 기억 `--violet`, 주의·집중 `--tangerine`, 계산 `--lime`. Use these colours only on dark surfaces (lit tiles, the card's "시작하기 →") or as small solid marks; never as text on white.

## Data

`BP.categories` (storage.js) lists the four types; each game in `BP.games` has `cat` and `art` (indices of lit tiles, 0–24). Every game must have a `cat`; this is checked with a `console.assert`.

## Components

- **Game card** (`gameCard(game, record)` in `assets/js/cards.js`, `.game-card`): dark card holding the tile art, the name, the record (or "기록 없음") and "시작하기 →" in the type's colour. The whole card is one link.
- **Card grid** (`.card-grid`): `auto-fill`, 11rem minimum columns; two columns on phones. On home the recommended row uses 3 columns on desktop and scrolls sideways on phones.
- **Feature card** (home `#today`): a large dark card with today's game, copy on the left and the big tile art on the right; the primary start button.
- **Game hero** (`.game-hero`): a dark band at the top of every game page: "← 게임 목록" and the title on the left, the tile art on the right. It stays low so the start button fits the first phone screen, and drops the art once a round starts.
- **Panel** (`.panel` in common.css): white, 1rem radius, 16–24px padding; `#play` keeps 10px on phones so boards fit 48px cells. Countdown numbers (`#count`) are centred, 4rem.
- **Group head** (games list): a small solid tile in the type colour, the type name and a one-line description.
- **Nav**: white pill track; the current page is a white pill with a soft shadow. On phones it becomes the bottom tab bar, with the current page in accent blue.
- **Buttons**: white with a hairline border; `.primary` is solid accent. The setup start button is 56px tall.

## Do / Don't

- Do give every new game a `cat` and its own `art` pattern.
- Do keep records tabular (`font-variant-numeric: tabular-nums`).
- Don't copy any reference site's name, logo, mascot, illustrations, text or code.
- Don't put type colours on white as text; don't add gradients.
- Don't nest cards inside cards.
