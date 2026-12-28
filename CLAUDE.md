# Bragboard — Project Context

## Name & rationale

The project is called **Bragboard**. Reasoning behind the choice:
- "Brag document" is an established industry concept (a running record of professional wins kept for performance reviews). The name instantly communicates the idea to anyone in tech/design and gives the portfolio case a ready naming story: "took a known concept and gave it an emotional, visual form."
- Existing brag-doc tools (bragdocs.com, getbragdoc.com, LogYourWork) are text-first logs for performance reviews. Bragboard differentiates as a **visual, emotional artifact** — a board you open on a bad day, not a log you scrape before a review. Keep this differentiation in mind for any design/copy decision.
- Known minor collision: "BragBoard" exists as a Telegram Mini App for digital business cards — different product, different category, acceptable for a portfolio mini-project.
- Alternatives considered and rejected: Proof (namespace fully occupied by large companies in identity, legal tech, and marketing), Tally (tally.so), Ledger (crypto).

Suggested repo name: `bragboard`.

## What this is

A personal web app: a full-screen masonry board of achievement cards. Built by Mykyta for himself, based on a hand-written list of accomplishments (a therapy homework assignment). The emotional function matters more than features: this is a thing you open on a bad day to counter the inner "I'm not capable" voice with recorded evidence.

Dual purpose:
1. **Personal tool** — must be usable and finished fast.
2. **Training project** — practicing the Claude Design → Claude Code workflow before applying it to the main portfolio project (Flows). If the result is good enough to be proud of, it becomes a mini portfolio case (GitHub repo + Vercel live preview).

## Hard constraints

- **Timeline: 1-2 days for V1.** Deadline anchor: showing a working board at the next therapy session.
- **Ship V1 before touching anything from V1.5/V2.** This is non-negotiable project discipline: the owner has a known tendency to expand scope as a way of postponing completion. If a request drifts toward V2 features before V1 is deployed, flag it explicitly and ask whether to proceed.
- No research phase, no user validation — audience of one, requirements already defined below.

## Scope

### V1 (now)
- Single full-screen board: **Achievements**
- Masonry grid, single ordered list model: cards live in one ordered sequence, columns are just the rendering of that list. User reorders cards by drag; the grid repacks automatically. No free positioning, no per-column placement. Order = importance (top = most important). All cards share the same width within a breakpoint - no column-spanning, no per-card resize.
- Responsive columns: 5 max (very wide desktop) down to 1 (mobile), stepping down through intermediate breakpoints (~4/3/2). Exact breakpoints and side-padding behavior to be finalized during implementation.
- Card height: auto by content, bounded - min-height 0.3x card width (so short entries don't render as a razor-thin strip), max-height 1.5x card width.
- Font size: a few preset sizes, chosen manually by the user per card in edit mode - not auto-fit/auto-shrink. If text still overflows max-height at the smallest preset, truncate as a last-resort edge case (not the primary UX).
- New cards are added to the **top** of the list
- Card content: text (required) + one optional image or gif
- Card layout: text-only is implicit (no image = no layout choice). With an image attached, user picks via icon switcher: stack (text above image) or split (text left, image right). All cards are vertical-format friendly for masonry. (The earlier "large/featured" preset was dropped 2026-07-03 - it duplicated the life-changing tag.)
- **Life-changing tag**: one special tag (not a category system). Tagged cards render as solid accent color, standing out against the default light cards.
- **No edit mode**: editing affordances are contextual. Clicking or tapping a card opens the editor (2026-07-07, no hover edit icon); on mobile long-press lifts the card for drag. Whole card always draggable (reorder-only, movement threshold against accidental drags). Delete lives inside the composer when editing.
- **Minimal header**: logo + BragBoard wordmark left; right side - theme toggle, overflow menu with JSON export/import. Bottom of the screen belongs to the composer only.
- Add/edit card via **inline bottom composer**, not a modal: a floating input pill at bottom center (Bento/Portrait pattern, Pi-style input) that expands on focus into a small composer with font-size dropdown (3+ presets), layout icon switcher (visible only when an image is attached), life-changing toggle (fills primary when on), and an image icon button next to Add/Save. No Cancel button - click outside collapses the composer, draft preserved. Editing an existing card reuses the same composer pre-filled.
- Empty state (first-run)
- **Light/dark mode toggle**, powered by Radix Colors (see Design direction + Tech notes). Light is the default theme; dark is an alternate the user switches to, not the startup state. Preference persisted in localStorage.
- Data: **localStorage** + JSON export/import (backup without a backend)
- Deploy: GitHub repo + Vercel live preview

### V1.5 (only after V1 is deployed and populated)
- **Presentation mode**: a Play button starts a slideshow — each card appears full-screen one at a time with pleasant animations. Directly serves the "open on a bad day" function.

### V2 (separate effort, not this week)
- Second board: **Goals / Visualization** (future accomplishments)
- The signature interaction: marking a goal as achieved and dragging it from Goals into Achievements — physically closing the loop
- Auth (Google login) + cross-device sync. Suggested stack when the time comes: Supabase (auth + db in one)

## Design direction

Primary reference: **mymind** (mobbin.com — masonry board, mixed card types, personal-artifact feel). Secondary: **Cosmos** (grid density, spacing). Explicitly NOT: Pinterest's utilitarian look, Notion-style dashboard sterility.

- Warm light base (cream/off-white), not sterile white
- Cards: soft shadows, generous border radius
- Typography: **Bona Nova** (serif, Cyrillic) for achievement text and large display headlines; **Geist** (sans, Cyrillic) for UI chrome. Both on Google Fonts.
- Life-changing cards: solid accent color fill
- Overall mood: personal journal / artifact, not a productivity dashboard

**Color system:** Radix scales mapped onto Astryx Pumpkin values (since 2026-07-07). Accent `#e86a26`; current values live in `src/theme.css` and `DESIGN.md`, not here. Light and dark are a matched pair. Dark must still read as warm and personal: re-check shadows, card fill and the life-changing accent there first.

A design generated in Claude Design may be provided as input; implement it faithfully, flag deviations.

## Interaction & states

Claude Design/Code defaults to static-looking mockups unless interactivity is spelled out as an explicit requirement, not inferred from a layout description. State it here so every pass is held to it, instead of re-explaining it per prompt.

- Every interactive element needs default / hover / active (pressed) / focus-visible / disabled states, not just default. Applies to: the whole card (hover - subtle lift/shadow increase + drag handle, desktop only), delete button (inside composer's edit state), life-changing toggle, font-size dropdown, layout icon switcher, image-attach icon button, Add/Save button, theme toggle, header overflow menu and its export/import items, the composer pill itself (collapsed to expanded transition), drag affordance on the card.
- Use Radix Colors' own semantic step system for hover/active instead of inventing new colors: steps 3-5 are the interactive-component-background steps (roughly rest/hover/active), 6-8 are borders, 9-10 are solid/accent fills, 11-12 are text. Hover = step up within that component range, active = one more step up. This keeps every state on-contrast and on-brand automatically instead of ad hoc.
- Baseline motion: 150-200ms ease-out transitions on color/shadow/transform changes - no instant snap between states.
- `cursor: pointer` on anything clickable; disabled elements visually distinct (reduced opacity, `cursor: not-allowed`) and non-interactive.
- Treat each Claude Design/Code output as a working prototype meant to be clicked through, not a static visual reference - say so explicitly in the prompt, since it changes how much interactive fidelity gets prioritized.

## Tech notes

- Single responsive web app. React.
- Masonry with reorder: prefer a simple, proven approach (e.g. CSS columns or a light masonry lib + dnd for list reordering). Avoid heavy grid-dashboard libraries (react-grid-layout etc.) — free positioning was explicitly cut from scope.
- Theming: `@radix-ui/colors` custom palette (see Design direction) exposed as CSS custom properties, light and dark sets swapped via a class/data-attribute on the root element. No CSS-in-JS theming library, no extra state management - a single "theme" value in React state (or just the DOM attribute) plus localStorage for persistence is enough.
- Keep it light: no backend, no state management libs beyond React state, no over-engineering. This should stay readable as a portfolio artifact.
- Images stored as base64 in localStorage for V1 is acceptable; warn about size limits (~5MB) and compress/resize images on upload.

## Workflow

This project deliberately exercises the Design → Code pipeline the owner will reuse on the main portfolio project (Flows):
1. **Claude Design**: generate the visual design from this file's Scope + Design direction + Interaction & states sections. Iterate until the owner approves.
2. **Claude Code**: implement the approved design. Stay faithful to it; flag any deviation instead of silently improvising.
3. Deploy to Vercel, repo on GitHub, populate with the owner's real achievement list.

### Design context files (Impeccable)

`PRODUCT.md` and `DESIGN.md` at the project root are written for the [Impeccable](https://github.com/pbakaus/impeccable) skill (installed project-local in `.claude/skills/impeccable`, hook wired in `.claude/settings.local.json`). They're derived from this file and should stay in sync with it - if a decision here changes brand personality, anti-references, colors, typography, or motion, mirror the change there too. `DESIGN.md` describes the shipped app (re-synced 2026-07-07); re-run `/impeccable document` after visual changes.

Run Impeccable commands in Claude Code at these checkpoints, not just ad hoc:
- **`/impeccable critique`** on the generated design before showing the owner - hierarchy, consistency, usability issues introduced along the way.
- **`/impeccable audit`** before considering V1 done - accessibility (WCAG 2.1 AA), responsive behavior, performance.
- **`/impeccable polish`** as the final pre-ship pass.
- `/impeccable detect` (via the bundled CLI, no LLM needed) can be run any time for a quick deterministic check against the 45 anti-pattern rules (gradients, cards-in-cards, overused fonts, etc.).

## Definition of done (V1)

V1 is done when ALL of the following are true:
- Deployed on Vercel, code on GitHub
- Owner has added his real achievement cards (content lives in the app, not in mockups)
- Cards can be added, edited, deleted, reordered; life-changing tag works; JSON export/import works
- Light and dark themes both implemented and switchable; life-changing accent and card shadows checked in both
- Works on desktop and mobile
- Nothing from V1.5/V2 has been started

## UX copy & tone

- All UI copy in English (portfolio artifact)
- Tone: warm, personal, quietly encouraging - never corporate, never gamified (no confetti, no "Great job!!!" exclamations, no streaks)
- Empty state should invite the first entry gently, e.g. framing around "start your record" rather than productivity language
- Microcopy matters here more than in a typical CRUD app; treat it as part of the emotional design

## References workflow

When design work needs visual references (patterns, screens, flows), pull them from **Mobbin via the Mobbin connector** (`search_screens` / `search_flows` / `search_sections`) - it's connected and it's where all prior research for this project happened (mymind, Bento, Portrait, Workable review). Don't substitute generic web search for reference lookups.

When you need how a **DS component behaves** (its states, ring/border/shadow structure, token wiring - e.g. matching a card's hover/active to the Pumpkin text-input), read the **readable StyleX source**, not the compiled output. `@astryxdesign/core` ships `src` in its `files`, so the source is on disk at `/Users/mykist/Claude-Projects/Design/ASTRYX-DS/node_modules/@astryxdesign/core/src/**/*.stylex.ts` (e.g. `Field/inputStyles.stylex.ts` holds the shared input wrapper appearance). Never reverse-engineer state values from `dist/` atomic classes or the compiled `.next` CSS - that's the slow, error-prone path (learned 2026-07-09 doing exactly that for the card hover/active restyle). BragBoard mirrors DS token values by hand (see the Astryx decision-log entries), so copy the structure from the source and map its `--color-*` tokens onto BragBoard's `theme.css` equivalents (`--color-border-emphasized` -> `--border-ui-strong`, `--color-accent` -> `--accent-9`, `--color-accent-muted` -> `--accent-muted`).

## Design Context

Strategic and visual context for design work live at the project root - read both before any design/UI task:
- **PRODUCT.md** - register (product), users, purpose, brand personality, anti-references, design principles, accessibility bar.
- **DESIGN.md** - the visual system: tokens, type (Bona Nova + Geist), named rules, component character, iconography (Phosphor).

## Decision log

`DECISION-LOG.md`: add an entry when a decision is made, and say which earlier one it replaces. Read it before reopening scope, Astryx integration, or an interaction that was already changed.

## Working preferences (owner)

- Communicates in Ukrainian, technical terms often in English. Respond in Ukrainian unless working in code/docs.
- Direct, critical feedback with reasoning over validation. Push back when something is a bad idea and say why.
- Regular dashes (-), never em dashes.
- No filler phrases ("honestly", "to be fair").
- The owner is a Senior Product Designer — treat design decisions as peer discussion, not tutorials.

## Working in the cloud

- A cloud machine starts from a fresh clone: run `npm ci` first. Before calling work done, use the `/verify` skill (`npm run build`, `npm run lint`, then the running app).
- Deliver a branch and a draft pull request. Never merge a pull request or push to `main` unless the owner asks for it.
- If access, a file or a decision is missing, say exactly what and stop at that step. Don't guess or stub it.
- Reply to the owner in Ukrainian, short, outcome first. No em or en dashes anywhere: chat, code, commits, pull requests.
- Prefer the simplest change that works, reuse what the code already has, and leave adjacent code alone.
