# 10. Keep the website of unreleased changes on a next branch

Date: 2026-12-05

## Status

Accepted

## Context

`.github/workflows/deploy.yml` publishes the site from `main` on every
push while the repository is public (ADR 0007). The site describes
Torchsnap, and changes to Torchsnap between releases change what the
site says, such as the minimum macOS version or how gadgets draw their
views. Pushed to `main`, those changes would go live before the version
they describe is released. torchsnap-docs keeps its unreleased pages on
a `next` branch for the same reason (torchsnap-docs ADR 0003).

## Decision

The branch `next` holds the website for Torchsnap's `main`. Changes for
an unreleased Torchsnap version are committed to `next` and may be
pushed at any time. The workflow runs `just fullcycle` on pushes to
`next` as well, and deploys only from `main`.

`main` holds the website for the latest release. A correction to it is
committed to `main`, pushed, and then merged into `next`, so `next`
always contains `main`.

A release publishes the website together with the documentation, once
Torchsnap's `just release-publish` has finished: `main` is
fast-forwarded to `next` and pushed, and that push deploys the site.

## Consequences

- torchsnap.app describes the latest released version, and the website
  for unreleased changes is on GitHub without being published.
- The fast-forward at a release fails if a correction on `main` was not
  merged into `next`; merge it, then fast-forward.
- Work on the website starts from `next`, unless it corrects the
  released site.
