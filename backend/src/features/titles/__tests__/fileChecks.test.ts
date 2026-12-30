import { describe, expect, it } from "vitest";
import { readImageType } from "../readImageType";
import { toWebVtt } from "../toWebVtt";

describe("toWebVtt", () => {
  it("turns an SRT file into WebVTT", () => {
    const srt = "\uFEFF1\r\n00:00:01,500 --> 00:00:03,000\r\nCount them again.\r\n";

    expect(toWebVtt(srt)).toBe("WEBVTT\n\n1\n00:00:01.500 --> 00:00:03.000\nCount them again.\n");
  });

  it("keeps a WebVTT file as it is", () => {
    const webVtt = "WEBVTT\n\n00:01.000 --> 00:02.000\nHello\n";

    expect(toWebVtt(webVtt)).toBe(webVtt);
  });

  it("refuses a file that holds no subtitles", () => {
    expect(() => toWebVtt("<html></html>")).toThrow("WebVTT or SRT");
  });
});

describe("readImageType", () => {
  it("looks at the picture itself, not at its name", () => {
    expect(readImageType(Buffer.from("ffd8ffe000104a46", "hex"))).toBe("jpg");
    expect(readImageType(Buffer.from("89504e470d0a1a0a00", "hex"))).toBe("png");
    expect(readImageType(Buffer.from("RIFF0000WEBPVP8 "))).toBe("webp");
    expect(readImageType(Buffer.from('<svg onload="alert(1)">'))).toBeNull();
  });
});
