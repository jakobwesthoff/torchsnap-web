# 10. Let snow lie and fall on the hero in the app's winter months

Date: 2027-01-01

## Status

Accepted

## Context

In winter Torchsnap lets snow lie on the launcher and on Snappy, and lets
flakes fall around them. The hero of the landing page shows the launcher
with Snappy on it.

## Decision

The hero is snowed in during the same months and hemispheres as the app:
December and January, and June and July south of the equator.

The browser reads the season before the first paint, from the visitor's
month and the name of their time zone. A script inlined into the page marks
`<html>` with it. The list of southern zones is part of that script, and an
unknown zone counts as north.

The lying snow is pictures that the app's code painted for the hero's card
and figure, copied into this repository
([ADR 4](0004-website-is-independent-of-torchsnap-reused-code-is-copied.md)).
They are painted for a few card widths, and the browser picks one by the
width of the card. To fit a card between two of them, only the sides of the
picture are stretched. The round ends and the part under the figure keep
their size.

The falling flakes are elements computed at build time and moved by CSS
alone. They are white as in the app, and bluish on the light page, where
white would not be seen. With reduced motion, the lying snow stays and no flakes fall.

## Consequences

- Outside winter no snow picture is downloaded and no snow animation runs.
- Without JavaScript the page has no snow.
- A change to the figure or to the card's shape needs new pictures.
- A change to the app's winter months or to its falling snow has to be
  carried over by hand.
