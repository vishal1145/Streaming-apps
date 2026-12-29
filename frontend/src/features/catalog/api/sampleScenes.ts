import type { Scene } from "../types/film";

const _WHOLE_FRAME = { left: 50, top: 50, zoom: 1 };

const _SCENE_PLAN = [
  { name: "Opening", share: 0, crop: _WHOLE_FRAME },
  { name: "The arrival", share: 0.16, crop: { left: 20, top: 40, zoom: 1.7 } },
  { name: "Something is off", share: 0.4, crop: { left: 78, top: 36, zoom: 1.9 } },
  { name: "No way back", share: 0.64, crop: { left: 38, top: 74, zoom: 1.6 } },
  { name: "The ending", share: 0.86, crop: { left: 62, top: 46, zoom: 1.3 } },
];

export function sampleScenes(runtimeSeconds: number): Scene[] {
  return _SCENE_PLAN.map(({ name, share, crop }) => ({
    name,
    crop,
    startsAtSeconds: Math.round(share * runtimeSeconds),
  }));
}
