import type { EncodingPlan, QualityHeight, SourceVideo } from "./types/conversion";

const _WIDE_SCREEN = 16 / 9;
const _GOOD_ENOUGH_TO_GO_LIVE = 720;
const _KEEP_ORIGINAL_SIZE = "scale=trunc(iw/2)*2:trunc(ih/2)*2";

const _LIMITS_BY_QUALITY: Readonly<Record<QualityHeight, Pick<EncodingPlan, "step" | "peakKbps" | "audioKbps">>> = {
  480: { step: "MAKE_480P", peakKbps: 1400, audioKbps: 96 },
  720: { step: "MAKE_720P", peakKbps: 3000, audioKbps: 128 },
  1080: { step: "MAKE_1080P", peakKbps: 5500, audioKbps: 160 },
  2160: { step: "MAKE_2160P", peakKbps: 16_000, audioKbps: 192 },
};

function _frameOf(source: SourceVideo, quality: number) {
  const longSide = Math.ceil((quality * _WIDE_SCREEN) / 2) * 2;
  const isPortrait = source.heightPixels > source.widthPixels;
  return isPortrait ? { width: quality, height: longSide } : { width: longSide, height: quality };
}

function _isLargeEnough(source: SourceVideo, quality: number): boolean {
  const frame = _frameOf(source, quality);
  return source.widthPixels >= frame.width - 2 || source.heightPixels >= frame.height - 2;
}

function _scaleFilter(source: SourceVideo, quality: number): string {
  if (!_isLargeEnough(source, quality)) return _KEEP_ORIGINAL_SIZE;
  const { width, height } = _frameOf(source, quality);
  return `scale=w=${width}:h=${height}:force_original_aspect_ratio=decrease:force_divisible_by=2`;
}

export function planQualities(source: SourceVideo, wantedQualities: readonly QualityHeight[]): EncodingPlan[] {
  const smallestFirst = wantedQualities.toSorted((first, second) => first - second);
  const worthMaking = smallestFirst.filter((quality) => _isLargeEnough(source, quality));
  const qualities = worthMaking.length > 0 ? worthMaking : smallestFirst.slice(0, 1);

  return qualities.map((quality) => ({
    name: `${quality}p`,
    heightPixels: quality,
    scaleFilter: _scaleFilter(source, quality),
    ..._LIMITS_BY_QUALITY[quality],
  }));
}

export function goLiveHeight(plans: readonly EncodingPlan[]): number {
  const heights = plans.map((plan) => plan.heightPixels);
  const goodEnough = heights.filter((height) => height <= _GOOD_ENOUGH_TO_GO_LIVE);
  return goodEnough.length > 0 ? Math.max(...goodEnough) : Math.min(...heights);
}
