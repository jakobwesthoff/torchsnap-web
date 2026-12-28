// Marks the page with `data-platform="linux"` when the visitor runs Linux.
// DownloadButton.astro inlines this file in front of its buttons, so the
// mark is there before the browser draws them. Android names Linux in its
// user agent as well, but Torchsnap does not run there.
if (/Linux/.test(navigator.userAgent) && !/Android/.test(navigator.userAgent)) {
  document.documentElement.dataset.platform = "linux";
}
