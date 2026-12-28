# 6. Link the download button to the latest release's Torchsnap.dmg, and serve the update feed and the latest version from the latest release

Date: 2026-09-23

## Status

Accepted

Amended by [9. Show the download button for the visitor's system and lead Linux to the install page](0009-show-the-download-button-for-the-visitor-s-system-and-lead-linux-to-the-install-page.md)

## Context

The hero's "Download for macOS" button needs a target that always serves
the newest Torchsnap build without an edit to the site per release.

GitHub redirects
`https://github.com/<owner>/<repo>/releases/latest/download/<name>` to
the asset called `<name>` in the latest release of that repository.

Torchsnap updates itself from a feed at
`https://torchsnap.app/updates/latest.json` (torchsnap ADR 0025). Each
torchsnap release uploads that feed as `release.json`, whose `version`
field names the release.

The site is static and deployed from GitHub Actions. torchsnap's
`just release-publish` starts the site's deploy workflow after a stable
release.

## Decision

The button links
`https://github.com/jakobwesthoff/torchsnap/releases/latest/download/Torchsnap.dmg`.
Every torchsnap release carries one DMG under the name `Torchsnap.dmg`.
It runs on Macs with Apple silicon only. The site offers no Intel
download.

The build downloads `release.json` of the latest torchsnap release from
`https://github.com/jakobwesthoff/torchsnap/releases/latest/download/release.json`
once and uses it twice:

- `/updates/latest.json` serves it unchanged.
- The hero's macOS pill shows `v<version>`, the version linking to that
  release's page on GitHub, next to its note on Apple silicon and the
  macOS minimum. No release date.

The build fails when the download fails or the version is not a stable
`major.minor.patch`. `TORCHSNAP_RELEASE_FEED` replaces the source with
another URL or a local file.

The browser makes no request to GitHub for the version.

## Consequences

- The torchsnap release process has to upload `Torchsnap.dmg` and
  `release.json` with every release. If the latest release lacks the
  DMG, GitHub answers the button's link with a 404.
- The site cannot be built before a torchsnap release carries
  `release.json`, except with `TORCHSNAP_RELEASE_FEED`.
- A failed build leaves the previous deployment, and its feed, online.
- Feed and version change only when the site is rebuilt.
- Macs with an Intel processor cannot run the downloaded app.
