// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import detectPlatform from "./detectPlatform.inline.js?raw";

// Runs the text the page inlines, as the browser does.
function detectAs(userAgent: string): string | undefined {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue(userAgent);
  new Function(detectPlatform)();
  return document.documentElement.dataset.platform;
}

afterEach(() => {
  vi.restoreAllMocks();
  delete document.documentElement.dataset.platform;
});

describe("detectPlatform", () => {
  it.each([
    ["Firefox on x86_64", "Mozilla/5.0 (X11; Linux x86_64; rv:146.0) Gecko/20100101 Firefox/146.0"],
    ["Firefox on ARM", "Mozilla/5.0 (X11; Linux aarch64; rv:146.0) Gecko/20100101 Firefox/146.0"],
    [
      "Firefox on Ubuntu",
      "Mozilla/5.0 (X11; Ubuntu; Linux x86_64; rv:146.0) Gecko/20100101 Firefox/146.0",
    ],
    [
      "Chrome",
      "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
    ],
  ])("marks the page as Linux for %s", (_, userAgent) => {
    expect(detectAs(userAgent)).toBe("linux");
  });

  it.each([
    [
      "macOS",
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0 Safari/605.1.15",
    ],
    [
      "Windows",
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
    ],
    [
      "Android",
      "Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36",
    ],
    ["a browser without a user agent", ""],
  ])("leaves the page unmarked on %s", (_, userAgent) => {
    expect(detectAs(userAgent)).toBeUndefined();
  });
});
