import type Hls from "hls.js";
import { lowestGoodLevel } from "../lib/streamQuality";

export function limitToScreen(HlsPlayer: typeof Hls) {
  const { capLevelController: ScreenLimit } = HlsPlayer.DefaultConfig;
  if (ScreenLimit === undefined) return undefined;

  return class GoodPictureLimit extends ScreenLimit {
    readonly #player: Hls;

    constructor(player: Hls) {
      super(player);
      this.#player = player;
    }

    override getMaxLevel(highestLevel: number): number {
      return Math.max(super.getMaxLevel(highestLevel), lowestGoodLevel(this.#player.levels));
    }
  };
}
