import type { CSSProperties } from "react";

// Each pair locates the center of a nameplate in percent, starting with Hero.
// Leave room above it for two cards and inside the rail for the player's bet.
type Seat = [number, number];
const hero: Seat = [50, 91];
const far: Seat = [50, 14];

const wide: Record<number, Seat[]> = {
  2: [hero, far],
  3: [hero, [19, 25], [81, 25]],
  4: [hero, [8, 52], far, [92, 52]],
  5: [hero, [9, 62], [27, 16], [73, 16], [91, 62]],
  6: [hero, [12, 73], [13, 30], far, [87, 30], [88, 73]],
  7: [hero, [15, 78], [9, 41], [32, 14], [68, 14], [91, 41], [85, 78]],
  8: [hero, [18, 83], [8, 52], [20, 20], far, [80, 20], [92, 52], [82, 83]],
  9: [
    hero,
    [22, 86],
    [8, 61],
    [13, 30],
    [35, 14],
    [65, 14],
    [87, 30],
    [92, 61],
    [78, 86],
  ],
};

const narrow: Record<number, Seat[]> = {
  2: [hero, far],
  3: [hero, [20, 20], [80, 20]],
  4: [hero, [18, 27], far, [82, 27]],
  5: [hero, [18, 73], [24, 18], [76, 18], [82, 73]],
  6: [hero, [18, 73], [18, 27], far, [82, 27], [82, 73]],
  7: [hero, [18, 71], [18, 31], [33, 11], [67, 11], [82, 31], [82, 71]],
  8: [
    hero,
    [18, 71],
    [18, 31],
    [17, 11],
    [50, 11],
    [83, 11],
    [82, 31],
    [82, 71],
  ],
  9: [
    hero,
    [16, 86],
    [18, 68],
    [18, 31],
    [33, 11],
    [67, 11],
    [82, 31],
    [82, 68],
    [84, 86],
  ],
};

export function seatStyle(index: number, count: number): CSSProperties {
  const [x, y] = wide[count][index];
  const [mobileX, mobileY] = narrow[count][index];
  return {
    "--seat-x": x + "%",
    "--seat-y": y + "%",
    "--compact-x": mobileX + "%",
    "--compact-y": mobileY + "%",
    "--direction": Math.sign(50 - x),
    "--deal-x": 50 - x + "cqw",
    "--deal-y": 50 - y + "cqh",
    "--compact-deal-x": 50 - mobileX + "cqw",
    "--compact-deal-y": 50 - mobileY + "cqh",
  } as CSSProperties;
}
