# 8. Consolidate and renumber accepted ADRs only by exception and by explicit decision

Date: 2026-12-15

## Status

Accepted

Amends [1. Record architecture decisions](0001-record-architecture-decisions.md)

## Context

ADR 0001 follows Michael Nygard's ADRs. An accepted ADR stays as it is,
and a changed decision becomes a new ADR that amends or supersedes the
old one.

The ADRs of this repository were rewritten once anyway, in commit
`f95f1c9` on 2026-12-15. The round merged ADRs that share a subject and
numbered them anew: the 10 ADRs became 7. It ran together with the
consolidation of Torchsnap's own ADRs, and Torchsnap has not reached
1.0.

## Decision

**The round was deliberate.** The message of commit `f95f1c9` maps every
old number to its new one, and an ADR number in an older commit, branch
or document is read through it. In the map, `m` marks an ADR that was
folded into its target. Numbers 1 and 2 stayed. The numbers that
changed:

    3->2m, 4->3, 5->4, 6->2m, 7->5, 8->6, 9->6m, 10->7

**A further consolidation is an exception.** The way of ADR 0001 stays
the rule: a new ADR that amends or supersedes. A round that merges,
rewrites or renumbers accepted ADRs happens only by exception. Each of
its proposals is examined one by one before anything changes, and the
round as a whole is decided explicitly. Consolidating does not become a
habit.

## Consequences

An ADR number written before 2026-12-15 can name a different ADR today.
The map in the message of `f95f1c9` resolves it.
