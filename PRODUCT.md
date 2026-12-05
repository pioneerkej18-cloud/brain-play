# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
One person: the site owner, playing alone, mostly on their phone. Korean-speaking. When and where they play is not recorded.

## Product Purpose
"두뇌 놀이터" is a personal collection of small brain-training games (19 games, 3 tools) with a local record of every play. Success is opening it, starting a game in one or two taps, and seeing whether today beat the personal best.

## Positioning
A private, no-account, no-server playground: every game is a single static page, records stay in the browser (localStorage, export/import on the records page). No ads, no streaks pressure, no social layer.

## Operating Context
Static site on GitHub Pages (`pioneerkej18-cloud/brain-play`), plain HTML/CSS/JS with no build step. Shared styles in `assets/css/common.css`, shared records API in `assets/js/storage.js` (`BP`). Each page carries its own `<style>` block and inline script. Phone-first with a bottom tab bar under 600px; desktop keyboard shortcuts exist in some games.

## Capabilities and Constraints
- Pages: home (today's pick + recent records), games list, tools list, records (export/import), about, 19 game pages, 3 tool pages.
- Every game follows the same flow: setup → 3-2-1 countdown → play → result with history of the last 5 plays.
- No dependencies, no external fonts or CDNs today.

## Brand Commitments
None binding: the user allowed replacing name, colours and look.

## Evidence on Hand
No testimonials, studies or user counts. The footer disclaimer ("의학적 효과를 보장하지 않는 놀이·기록 도구입니다.") must stay; never claim cognitive benefit.

## Product Principles
1. One tap to play: starting a game beats browsing.
2. My record is the reward: show personal bests and progress, not points for points' sake.
3. Calm focus during play: nothing moves on the screen except the stimulus.
4. Private by default: nothing leaves the device.

## Accessibility & Inclusion
Keep 48px touch targets, keyboard paths and the existing ARIA labelling in game pages.
