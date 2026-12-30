import type { WatchDevice } from "./types/playback";

const _DEVICE_SIGNS: readonly { device: WatchDevice; sign: RegExp }[] = [
  { device: "TV", sign: /smart-?tv|appletv|googletv|android tv|hbbtv|tizen|web0s|bravia/iu },
  { device: "TABLET", sign: /ipad|tablet|android(?!.*mobile)/iu },
  { device: "PHONE", sign: /iphone|mobile/iu },
];

export function readWatchDevice(userAgent = ""): WatchDevice {
  return _DEVICE_SIGNS.find(({ sign }) => sign.test(userAgent))?.device ?? "COMPUTER";
}
