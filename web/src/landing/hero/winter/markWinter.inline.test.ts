// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import markWinter from "./markWinter.inline.js?raw";

const MONTHS = Array.from({ length: 12 }, (_, month) => month + 1);

function reportZone(timeZone: string | undefined) {
  vi.spyOn(Intl.DateTimeFormat.prototype, "resolvedOptions").mockReturnValue({
    timeZone,
  } as Intl.ResolvedDateTimeFormatOptions);
}

// Runs the text the page inlines, as the browser does, in the middle of the
// given month of the visitor's calendar.
function seasonIn(month: number): string | undefined {
  vi.setSystemTime(new Date(2027, month - 1, 15, 12));
  delete document.documentElement.dataset.season;
  new Function(markWinter)();
  return document.documentElement.dataset.season;
}

const winterMonths = () => MONTHS.filter((month) => seasonIn(month) === "winter");

beforeEach(() => {
  // Only the date: a faked `Intl` would hide the spied one.
  vi.useFakeTimers({ toFake: ["Date"] });
});

afterEach(() => {
  vi.useRealTimers();
  delete document.documentElement.dataset.season;
});

describe("markWinter", () => {
  it.each(["Europe/Berlin", "America/New_York", "Asia/Tokyo", "Asia/Singapore"])(
    "marks December and January north of the equator, in %s",
    (zone) => {
      reportZone(zone);
      expect(winterMonths()).toEqual([1, 12]);
    },
  );

  // Browsers report either name of a renamed zone, depending on the age of
  // their time zone library.
  it.each([
    "Australia/Sydney",
    "America/Sao_Paulo",
    "Africa/Johannesburg",
    "America/Argentina/Buenos_Aires",
    "America/Buenos_Aires",
    "America/Catamarca",
    "America/Cordoba",
    "America/Jujuy",
    "America/Mendoza",
    "Pacific/Kanton",
    "Pacific/Enderbury",
  ])("marks June and July south of the equator, in %s", (zone) => {
    reportZone(zone);
    expect(winterMonths()).toEqual([6, 7]);
  });

  it.each([
    ["an unknown zone", "Mars/Olympus_Mons"],
    ["UTC", "UTC"],
    ["an empty zone", ""],
    ["no zone", undefined],
  ])("counts %s as north", (_, zone) => {
    reportZone(zone);
    expect(winterMonths()).toEqual([1, 12]);
  });

  it("changes nothing and throws nothing when Intl throws", () => {
    vi.spyOn(Intl, "DateTimeFormat").mockImplementation(() => {
      throw new RangeError("no time zone data");
    });
    expect(winterMonths()).toEqual([]);
  });

  it("changes nothing and throws nothing without Intl", () => {
    vi.stubGlobal("Intl", undefined);
    expect(winterMonths()).toEqual([]);
  });

  it("lists each zone once, also under the name this runtime reports", () => {
    const listed = /SOUTHERN_ZONES = `([^`]*)`/.exec(markWinter)![1].trim().split(/\s+/);
    expect(new Set(listed).size).toBe(listed.length);
    const reported = listed.map(
      (timeZone) => new Intl.DateTimeFormat("en", { timeZone }).resolvedOptions().timeZone,
    );
    expect(listed).toEqual(expect.arrayContaining(reported));
  });
});
