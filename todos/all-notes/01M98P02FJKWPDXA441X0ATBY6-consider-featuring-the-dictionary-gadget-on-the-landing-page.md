---
title: "Consider featuring the Dictionary gadget on the landing page"
kind: feature
component: web
status: needs-discussion
origin: request
tags: [ux]
---
# Consider featuring the Dictionary gadget on the landing page

The Dictionary gadget (German–English, the Ding word list from TU Chemnitz, prefix `dict `) ships with Torchsnap. On the landing page it appears so far only as one name in the "Already in the box" paragraph, which links to its docs page. Its launcher view, German and English side by side in two columns, would make a good picture. So the gadget may deserve a place among the featured gadgets, with a launcher screenshot.

## Goal

Decide whether the Dictionary joins the featured gadgets on the landing page, and if so, add it with copy and a light and a dark launcher screenshot.

## Proposal

- The featured gadgets are the `FEATURED` list in `web/src/landing/gadgets/gadgets.ts`: Emoji Picker, Calculator and Bangs, each with `name`, `badge`, `hook`, `body`, `icon`, `tilt`, a light and a dark `screenshot` from `web/src/assets/gadgets/{light,dark}/`, `alt` and `docs` (`GADGET_DOCS.dictionary` already exists). `web/src/landing/gadgets/gadgets.test.ts` pins the list of names, and the tilts alternate left and right.
- Screenshots of the launcher are trimmed with `just trim-image` (`web/README.md`). Take them from a real build on macOS, like the existing three. A good query shows both columns and a group, such as `dict laufen`.
- The gadget is not released yet, so the change goes to `next`.

## Open questions

- A fourth featured gadget, or the Dictionary in place of one of the three?
- Hook and body copy in the voice of the other three.

## Relations

- Relates to: torchsnap todo 01M8EG6PGT2RKZMHCR8B1DE307 (Run and check on the Mac what the work on Linux left for it), which holds the Dictionary's macOS checks
