import { describe, expect, it } from "vitest";
import { flakes } from "./flakes";

const ALL = flakes(72, 3);

describe("flakes", () => {
  it("returns as many flakes as asked for", () => {
    expect(ALL).toHaveLength(72);
    expect(flakes(0, 3)).toEqual([]);
  });

  it("gives the same flakes for the same seed, so each build gives the same page", () => {
    expect(flakes(72, 3)).toEqual(ALL);
    expect(flakes(72, 4)).not.toEqual(ALL);
  });

  it("lets every fifth flake fall in front", () => {
    const front = ALL.flatMap((flake, index) => (flake.inFront ? [index] : []));
    expect(front).toEqual([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70]);
  });

  it("keeps radius, opacity and speed within the app's ranges", () => {
    for (const flake of ALL) {
      expect(flake.radius).toBeGreaterThanOrEqual(1);
      expect(flake.radius).toBeLessThanOrEqual(3.1);
      expect(flake.opacity).toBeGreaterThanOrEqual(0.4);
      expect(flake.opacity).toBeLessThanOrEqual(1);
      expect(flake.speed).toBeGreaterThanOrEqual(13);
      expect(flake.speed).toBeLessThanOrEqual(43);
    }
  });

  it("makes a larger flake brighter and faster, as it is the nearer one", () => {
    const bySize = [...ALL].sort((a, b) => a.radius - b.radius);
    for (const [index, flake] of bySize.entries()) {
      if (index === 0) continue;
      expect(flake.opacity).toBeGreaterThanOrEqual(bySize[index - 1].opacity);
      expect(flake.speed).toBeGreaterThanOrEqual(bySize[index - 1].speed);
    }
  });

  it("spreads the flakes over the width", () => {
    const columns = ALL.map((flake) => flake.column);
    expect(Math.min(...columns)).toBeGreaterThanOrEqual(0);
    expect(Math.max(...columns)).toBeLessThanOrEqual(1);
    expect(Math.min(...columns)).toBeLessThan(0.15);
    expect(Math.max(...columns)).toBeGreaterThan(0.85);
  });

  it("starts each flake somewhere on its way and in its sway", () => {
    for (const flake of ALL) {
      expect(flake.progress).toBeGreaterThanOrEqual(0);
      expect(flake.progress).toBeLessThan(1);
      expect(flake.swayProgress).toBeGreaterThanOrEqual(0);
      expect(flake.swayProgress).toBeLessThan(1);
      expect(flake.swaySeconds).toBeGreaterThanOrEqual(4.5);
      expect(flake.swaySeconds).toBeLessThanOrEqual(10.5);
      expect(flake.swayReach).toBeGreaterThanOrEqual(8);
      expect(flake.swayReach).toBeLessThanOrEqual(28);
    }
  });
});
