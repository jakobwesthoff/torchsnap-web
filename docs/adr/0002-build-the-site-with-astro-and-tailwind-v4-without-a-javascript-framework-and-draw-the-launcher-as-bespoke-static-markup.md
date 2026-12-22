# 2. Build the site with Astro and Tailwind v4 without a JavaScript framework, and draw the launcher as bespoke static markup

Date: 2026-05-02

## Status

Accepted

Refined by [4. Website is independent of torchsnap; reused code is copied](0004-website-is-independent-of-torchsnap-reused-code-is-copied.md)

## Context

The site is a marketing/landing page for Torchsnap (`../torchsnap`).
The V1b design (`design/iteration01/project/`) is mostly static markup.
The design canvas is 1280px wide; the production site must be responsive
across mobile, tablet, and desktop.

The V1b design called for two interactive surfaces: an animated launcher
demo and an auto-cycling mascot carousel. The mascot carousel was never
built. The animated launcher was prototyped (commit `78615bf`) and
removed (commit `1e02fd0`): the motion read as visually noisy on a
marketing hero, so the launcher stays static.

The theme toggle is a three-segment radio group with a sliding pill,
localStorage persistence, and a `prefers-color-scheme` listener:
mechanical DOM work that does not benefit from a virtual DOM or hooks.

## Decision

The site is Astro and Tailwind v4 only, with small vanilla TypeScript
scripts where client interactivity is needed.

* Pages and components are `.astro` components rendered to HTML at
  build time. The output is a fully static bundle.
* Tailwind v4 resolves utility classes against the `@theme` tokens in
  `web/src/design-system/theme.css`, which are copied into this
  repository (ADR 4).
* `ThemeToggle.astro` and a small vanilla TS handler
  (`web/src/theme/toggle.client.ts`), loaded via an Astro `<script>`
  tag, make the theme toggle. The handler uses the framework-agnostic
  helpers in `web/src/theme/preference.ts`. The pre-paint script in
  `Layout.astro` writes the current preference to
  `document.documentElement.dataset.themePreference`, so
  `ThemeToggle.astro` positions the active pill on first paint without
  a client-side reflow.
* Icons come from `astro-icon`.
* `web/package.json` has no React dependency, and
  `web/astro.config.mjs` no `react()` integration.

The launcher preview is bespoke marketing UI. It is not a copy or port
of the real launcher's component tree.

* It is static `.astro` markup and ships no JS.
* Code from `../torchsnap` is reused only when a specific piece is
  small, host-decoupled, and matches what we would have written for
  the preview anyway. Reuse is by copy (ADR 4); no path or workspace
  imports into `../torchsnap`.
* The *data* the preview renders mirrors what the real launcher would
  produce for its query (titles, subtitles, icons, highlight ranges),
  so it stays truthful even though the rendering is bespoke.

## Consequences

* No JavaScript framework runtime ships to the client. The only client
  JS is the Layout pre-paint init and the toggle handler.
* `web/src/` has one component flavor (`.astro`) and one icon system
  (`astro-icon`).
* The launcher preview can drift visually from the real launcher.
  Keeping it faithful is a manual review step when the app's visuals
  change, not something the build enforces.
* Reuse decisions are made per piece rather than wholesale. Each reused
  fragment carries a header comment pointing back to its source path in
  `../torchsnap`.
