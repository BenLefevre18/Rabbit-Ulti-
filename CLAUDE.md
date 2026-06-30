# Project: Ultimate Tournament Management Platform

## Always Do First
- **Invoke the 'frontend-design' skill** before writing any frontend code, every session, no exceptions.

## What this is
An all-in-one tournament management platform for ultimate frisbee, replacing the
current patchwork of Excel/Google Sheets (scheduling, scorekeeping) and texts/emails
(communication) that tournament organizers rely on today.

Core idea: organizers should be able to run a tournament end-to-end in one tool, and
teams/players should get real-time updates instead of word-of-mouth logistics.

## Problem we're solving
- Scheduling lives in spreadsheets, updated manually, prone to errors
- Communication (scores, field/time changes) goes through coaches/captains via
  text/email and gets relayed informally to the rest of the team
- Teams miss games or show up late due to broken-telephone communication
- Tight turnarounds between games across fields add stress
- Organizers spend most of their time on logistics instead of the tournament itself

## Target users
- **B2B**: tournament organizers / TDs (tournament directors)
- **B2C**: teams, captains, coaches, players

## MVP scope (Phase 1) — build this first
Claude should treat this as the actual build target unless told otherwise:
1. Organizer tools: add teams, schedule games (time + field assignment)
2. Tournament-wide notifications: scores, field changes, time changes
3. Standings and bracket view (who's playing whom, what's next)
4. Basic stat tracking
5. Interactive field map

Keep MVP scope tight. Resist pulling in Phase 2/3 features below until the MVP is
solid and validated with real tournaments.

## Phase 2 — under consideration, not yet committed
- **AI-assisted scheduling**: auto-generate an efficient schedule from organizer
  inputs (team counts, field counts, time windows, pool play format, etc.)
  - ⚠️ Sensitivity note: the ultimate community tends to be skeptical of AI framing.
    If/when this is built, do not market or label it as "AI" in user-facing copy
    unless explicitly told otherwise — frame it as "auto-scheduling" or similar.
- **Social features**: photo albums, after-party coordination, clip sharing,
  ride-sharing, lost & found
  - May end up living in a separate companion app rather than the core tournament
    tool — don't assume it shares a codebase with MVP unless decided otherwise.

## Phase 3 — longer-term expansion ("player profile" direction)
- Player profiles: teams played for, stats (only if verifiably sourced — don't
  display unverified stats as fact), highlight clips
- Identity verification required before a player can post clips under their name
- Scouting/recruiting use case: profiles as a way to get recognized for tryouts
- In-app tryout applications (replacing Google Forms)
- Marketplace for personal coaching / training camps
- Only two account types: **team** accounts and **personal** accounts — don't
  introduce other account types without checking in first

## Explicitly out of scope for now
- Anything in Phase 2/3 until Phase 1 MVP is built and tested
- Public-facing AI branding/marketing language
- Payment/marketplace infrastructure (coaching marketplace) — flag before
  scaffolding any payment-related code, this needs a real decision on provider/PCI
  handling, not a default

## Brand identity 
Name: Rabbit Ulti

Colorway: white base, indigo purple as primary brand color. Use these exact
hex values for consistency — don't substitute close-but-different shades:

- #FFFFFF — base/surface (cards, page background)
- #4A3B8C — primary/indigo (buttons, wordmark accent, primary actions, links)
- #F4F2FA — lavender tint (light fills for badges/pills behind indigo text,
hover states)
- #3A8C6E — confirm green (status/state color only — "on schedule", scores,
confirmations — not a decorative color)
- #26262B — graphite (primary text color, not pure black)
- #6B6B70 — secondary/muted text (timestamps, field labels, supporting info)

Usage Notes:
- White should dominate the UI; purple is the accent that carries brand weight(buttons, key actions, wordmark) — don't wash whole screens in purple
- Confirm green is reserved for status meaning, not used decoratively elsewhere
- Wordmark treatment: "Rabbit" in graphite, "Ulti" in indigo, medium weight,
sentence-style (not stylized/distorted)
- This palette was deliberately chosen to read as trustworthy/established
(organizer-facing) while keeping the indigo for some personality — avoid
drifting toward brighter/more saturated violet tones, which read as more
"gamer app" than "tournament ops tool"

## Tech stack
Platform sequencing: web app first, native mobile app later. This is a real constraint, not a detail — it should shape decisions now even though mobile isn't being built yet:

- Favor a backend/API design that's platform-agnostic from day one (e.g. a proper REST/GraphQL API the web app consumes), rather than logic baked directly into server-rendered pages — the mobile app will need to talk to the same backend later without a rewrite.
- Be cautious about web-only assumptions that are painful to unwind later (e.g. auth approach, notification delivery, file/image upload handling) — flag these tradeoffs when they come up instead of silently picking the path of least resistance for web alone.
- Don't scaffold any mobile-specific code yet (no React Native/Flutter/etc. setup) until that phase actually starts — just don't architect the backend in a way that makes adding it later painful.

## Conventions
*To be filled in as the codebase takes shape* — e.g. naming conventions, folder
structure, testing approach, commit message style. Add real conventions here once
established rather than guessing generic ones; an empty/accurate section is more
useful than a filled-in but made-up one.

## Working notes
- This is a pre-codebase, idea-stage project as of now. Early sessions with Claude
  Code will likely involve scaffolding decisions (stack, data model for
  teams/games/schedules) before any feature work — treat those as foundational and
  flag tradeoffs rather than silently picking one.
- "Logistics should be invisible to teams" is the north star — when in doubt about
  a feature or UX decision, weigh it against whether it reduces or adds to organizer/
  team logistical overhead.
