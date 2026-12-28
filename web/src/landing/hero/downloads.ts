// Where the hero gets Torchsnap from. The download button and the platform
// pills link the same targets.

// GitHub redirects `releases/latest/download/<name>` to the asset of that
// name in the newest published release. Every torchsnap release carries
// the DMG as `Torchsnap.dmg`, so this link needs no update per release.
export const MACOS_DOWNLOAD_URL =
  "https://github.com/jakobwesthoff/torchsnap/releases/latest/download/Torchsnap.dmg";

// Linux has a file per processor and package format, and the browser does
// not reliably tell the processor. The install page has all of them.
export const LINUX_DOWNLOAD_URL =
  "https://docs.torchsnap.app/start/installing-on-linux/#choosing-a-download";
