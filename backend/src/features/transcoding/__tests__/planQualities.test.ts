import { describe, expect, it } from "vitest";
import { planQualities } from "../planQualities";

function sourceOf(widthPixels: number, heightPixels: number) {
  return { widthPixels, heightPixels, durationSeconds: 60, framesPerSecond: 25, hasAudio: true };
}

describe("planQualities", () => {
  it("makes the smallest quality first, so a title can go live early", () => {
    const plans = planQualities(sourceOf(3840, 2160), [1080, 480, 720]);

    expect(plans.map((plan) => plan.name)).toEqual(["480p", "720p", "1080p"]);
  });

  it("never makes a picture larger than the original", () => {
    const plans = planQualities(sourceOf(1280, 720), [480, 720, 1080]);

    expect(plans.map((plan) => plan.name)).toEqual(["480p", "720p"]);
  });

  it("still makes one quality from a very small original", () => {
    const [plan] = planQualities(sourceOf(426, 241), [480, 720]);

    expect(plan).toMatchObject({ name: "480p", scaleFilter: "scale=trunc(iw/2)*2:trunc(ih/2)*2" });
  });

  it("gives a wide cinema film every quality its width deserves", () => {
    const plans = planQualities(sourceOf(1920, 800), [480, 720, 1080]);

    expect(plans.map((plan) => plan.name)).toEqual(["480p", "720p", "1080p"]);
  });

  it("measures a portrait short by its width", () => {
    const [plan] = planQualities(sourceOf(1080, 1920), [480]);

    expect(plan?.scaleFilter).toContain("w=480:h=854");
  });
});
