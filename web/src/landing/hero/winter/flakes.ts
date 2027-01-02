// The flakes of the falling snow, computed at build time. The numbers and the
// mixing of the random bits are those of the app's falling snow.

export interface Flake {
  /** Where across the area it falls, from 0 at the left to 1. */
  column: number;
  /** In CSS pixels, as are `speed` per second and `swayReach`. */
  radius: number;
  opacity: number;
  speed: number;
  /** How much of its way down it has behind it when the page loads. */
  progress: number;
  /** One swing from one side to the other. */
  swaySeconds: number;
  swayProgress: number;
  swayReach: number;
  /** Falls in front of the figure instead of behind the card. */
  inFront: boolean;
}

/** Every so many flakes one falls in front of the figure. */
const FRONT_EVERY = 5;

/** An even random number from 0 to 1 for `index`, by multiply and xorshift. */
function random(seed: number, index: number): number {
  let bits = (Math.imul(index, 0x9e3779b9) + Math.imul(seed, 0x85ebca6b)) >>> 0;
  bits ^= bits >>> 15;
  bits = Math.imul(bits, 0x2c1b3c6d);
  bits ^= bits >>> 12;
  bits = Math.imul(bits, 0x297a2d39);
  bits ^= bits >>> 15;
  return (bits >>> 0) / 2 ** 32;
}

/** The same `count` and `seed` give the same flakes. */
export function flakes(count: number, seed: number): Flake[] {
  return Array.from({ length: count }, (_, index) => {
    const of = (trait: number) => random(seed, index * 16 + trait);
    // From 0 far away to 1 near; most flakes are far.
    const near = of(0) ** 1.6;
    return {
      column: of(3),
      radius: 1 + 2.1 * near,
      opacity: 0.4 + 0.6 * near,
      speed: 13 + 30 * near,
      progress: of(1),
      swaySeconds: 4.5 + 6 * of(2),
      swayProgress: of(4),
      swayReach: 20 * (0.4 + near),
      inFront: index % FRONT_EVERY === 0,
    };
  });
}
