# 9. Show the download button for the visitor's system and lead Linux to the install page

Date: 2026-12-28

## Status

Accepted

Amends [6. Link the download button to the latest release's Torchsnap.dmg, and serve the update feed and the latest version from the latest release](0006-link-the-download-button-to-the-latest-release-s-torchsnap-dmg-and-serve-the-update-feed-and-the-latest-version-from-the-latest-release.md)

## Context

The hero had one button, "Download for macOS". Since version 0.18.0 a
stable Torchsnap release also carries files for Linux, in beta: an AppImage
and a tarball, each for x86_64 and for aarch64.

A browser does not reliably tell whether a Linux computer has an x86_64 or
an ARM processor. After the download, Linux also needs steps that macOS
does not, such as making the AppImage executable and setting up a keyboard
shortcut in the desktop.

## Decision

The hero shows one download button, for the visitor's system:

- On Linux it says "Download for Linux" and leads to the section "Choosing
  a download" of the docs' page "Installing on Linux".
- On every other system it says "Download for macOS" and links to
  `Torchsnap.dmg`, as before.

The component `DownloadButton.astro` in the hero's folder holds both buttons
and the detection. The detection reads the user agent and is a file of its
own, which Vitest tests and the component inlines in front of the buttons, so
the button does not change after the first paint. Android counts as another
system.

The pills below the button name the platforms. The names macOS and Linux
link to the same targets as the button, so each download can be reached
from every system. The Linux pill says "Beta" and shows the version of the
latest release, as the macOS pill does.

## Consequences

- A visitor on Linux needs one click more than on macOS to get a file.
- The site depends on the address of the docs page and of its section.
- Without JavaScript the button is the one for macOS.
