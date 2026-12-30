import { lowestGoodLevel, usualHeight } from "../lib/streamQuality";

const SMALL = { width: 854, height: 480 };
const GOOD = { width: 1280, height: 720 };
const LARGE = { width: 1920, height: 1080 };

describe("streamQuality", () => {
  it("names a picture by its usual height, also when it is wide or upright", () => {
    expect([SMALL, GOOD, LARGE].map(usualHeight)).toEqual([480, 720, 1080]);
    expect(usualHeight({ width: 1280, height: 536 })).toBe(720);
    expect(usualHeight({ width: 720, height: 1280 })).toBe(720);
  });

  it("finds the lowest quality that still looks good", () => {
    expect(lowestGoodLevel([SMALL, GOOD, LARGE])).toBe(1);
    expect(lowestGoodLevel([SMALL, LARGE])).toBe(1);
  });

  it("takes the best there is when nothing reaches 720p", () => {
    expect(lowestGoodLevel([SMALL])).toBe(0);
    expect(lowestGoodLevel([{ width: 426, height: 240 }, SMALL])).toBe(1);
  });
});
