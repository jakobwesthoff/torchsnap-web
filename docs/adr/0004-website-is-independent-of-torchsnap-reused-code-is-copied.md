# 4. Website is independent of torchsnap; reused code is copied

Date: 2026-05-03

## Status

Accepted

Refines [2. Build the site with Astro and Tailwind v4 without a JavaScript framework, and draw the launcher as bespoke static markup](0002-build-the-site-with-astro-and-tailwind-v4-without-a-javascript-framework-and-draw-the-launcher-as-bespoke-static-markup.md)

## Context

The website must build and deploy without `../torchsnap` being
checked out. CI hosts, contributors, and downstream forks should be
able to clone this repo alone and get a working site.

## Decision

The website does not import any source from `../torchsnap`. Anything
the website needs from there, such as design tokens, fonts, presentational
components and mascot assets, is copied into this repository and may
be adapted to fit the site.

The app is the visual reference. Copies are refreshed by hand, and
each refresh is reviewed.

## Consequences

- The repository is fully self-contained.
- Visual drift between the app and the website is possible and must
  be caught by review when copies are refreshed.
