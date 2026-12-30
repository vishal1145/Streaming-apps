import { describe, expect, it } from "vitest";
import { buildMainPlaylist, buildSubtitlePlaylist } from "../buildPlaylist";

const QUALITY = {
  qualityPixels: 480,
  widthPixels: 854,
  heightPixels: 480,
  bitrateKbps: 1400,
  averageKbps: 900,
  framesPerSecond: 25,
  codecs: "avc1.64001e,mp4a.40.2",
  playlistPath: "upload/480p/index.m3u8",
};

describe("buildMainPlaylist", () => {
  it("lists each quality with what a player needs to choose between them", () => {
    const playlist = buildMainPlaylist([QUALITY, { ...QUALITY, bitrateKbps: 3000, heightPixels: 720 }], []);

    expect(playlist).toContain(
      '#EXT-X-STREAM-INF:BANDWIDTH=1400000,AVERAGE-BANDWIDTH=900000,RESOLUTION=854x480,FRAME-RATE=25.000,CODECS="avc1.64001e,mp4a.40.2"\nfiles/upload/480p/index.m3u8',
    );
    expect(playlist.match(/#EXT-X-STREAM-INF/gu)).toHaveLength(2);
    expect(playlist).not.toContain("SUBTITLES");
  });

  it("offers subtitles with every quality and cannot be broken by a label", () => {
    const playlist = buildMainPlaylist([QUALITY], [{ id: "one", language: "en", label: 'English "CC"\n#EXT' }]);

    expect(playlist).toContain('NAME="English  CC  #EXT"');
    expect(playlist).toContain('SUBTITLES="subtitles"');
  });
});

describe("buildSubtitlePlaylist", () => {
  it("covers the whole film with one file", () => {
    expect(buildSubtitlePlaylist("en.vtt", 90)).toContain("#EXTINF:90,\n../files/subtitles/en.vtt\n#EXT-X-ENDLIST");
  });
});
