import { afterEach, describe, expect, it, vi } from "vitest";
import sitemap from "@/app/sitemap";
import { HUB_TOOLS } from "@/lib/hub-content";
import { guardedFetch } from "@/lib/net-guard";
import { pinFromShareText } from "@/lib/pinterest/share-text";
import { verifyCandidate } from "@/lib/pinterest/verify-variant";
import { THUMBNAIL_TOOL, thumbnailJsonLd } from "@/lib/thumbnail-content";
import { FRAME_MAX_BYTES, frameSource, readClip } from "@/lib/video-frame";

vi.mock("@/lib/net-guard", () => ({ guardedFetch: vi.fn() }));
afterEach(() => vi.resetAllMocks());

describe("pasted Pinterest shares", () => {
  it.each([
    ["Take a look! 📌\nhttps://pin.it/ABC89?utm_id=do-not-send", "https://pin.it/ABC89/"],
    ["Lihat ini 📌https://pin.it/abcde.", "https://pin.it/abcde/"],
    ["分享：（https://www.pinterest.de/pin/name--12987/）", "https://www.pinterest.com/pin/12987/"],
    ["<https://br.pinterest.com/pin/78787/?tracking=one>", "https://www.pinterest.com/pin/78787/"],
    ["https://www.pinterest.com/pin/123456789/", "https://www.pinterest.com/pin/123456789/"],
  ])("submits only the normalized Pin in %s", (text, expected) => {
    expect(pinFromShareText(text)).toBe(expected);
  });
  it.each([
    "", "http://pin.it/abc", "https://www.pinterest.com/folder/profile/",
    "https://pin.it/abc and https://pin.it/def", "https://example.org/?url=https://pin.it/abc",
    "https://pin.it.example.org/abc", "https://pin.it@evil.example/ab", "https://user@pin.it/abc",
    "ftp://example.org/https://pin.it/abc", "https://www.pinterest.com:123/pin/123/",
  ])("rejects ambiguous or unsupported input %s", (text) => {
    expect(pinFromShareText(text)).toBeNull();
  });
});

describe("thumbnail tool", () => {
  it("is linked, has one sitemap entry and describes an actual free tool", () => {
    const ld = thumbnailJsonLd();
    expect(THUMBNAIL_TOOL.title.length).toBeLessThanOrEqual(60);
    expect(THUMBNAIL_TOOL.description.length).toBeLessThanOrEqual(155);
    expect(HUB_TOOLS.some((tool) => tool.href === THUMBNAIL_TOOL.path)).toBe(true);
    expect(sitemap().filter((entry) => entry.url === ld.url)).toHaveLength(1);
    expect(ld.isAccessibleForFree).toBe(true);
  });

  const video = { url: "https://v.pinimg.com/clip.mp4", ext: "mp4", quality: "720P" };
  it("uses the first playable file within budget, with no automatic oversized fallback", () => {
    const tooBig = { ...video, bytes: FRAME_MAX_BYTES + 1 };
    const other = { ...video, ext: "webm" };
    expect(frameSource([tooBig, other])).toBeUndefined();
    expect(frameSource([tooBig, other, video])).toBe(video);
  });
  it("rejects mislabeled payloads and oversized clips before decoding", async () => {
    await expect(readClip(new Response("not a video"))).rejects.toThrow();
    await expect(readClip(new Response("x", { headers: {
      "content-type": "video/mp4", "content-length": String(FRAME_MAX_BYTES + 1),
    } }))).rejects.toThrow();
  });
  it("also enforces the clip budget without a declared length", async () => {
    const part = new Uint8Array(1024 * 1024);
    const stream = new ReadableStream({ pull(controller) { controller.enqueue(part); } });
    await expect(readClip(new Response(stream, { headers: { "content-type": "video/mp4" } }))).rejects.toThrow();
  });
  it("passes through MP4 bytes without re-encoding", async () => {
    const blob = await readClip(new Response(new Uint8Array([3, 2, 1]), { headers: { "content-type": "video/mp4" } }));
    expect(blob.size).toBe(3);
    expect(blob.type).toBe("video/mp4");
  });

  it.each([["4096", 4096], ["*", undefined], ["65000", null]] as const)(
    "uses the resource length from a one-byte probe with total %s", async (total, expected) => {
      vi.mocked(guardedFetch)
        .mockResolvedValueOnce(new Response(null, { status: 405 }))
        .mockResolvedValueOnce(new Response(null, { status: 206, headers: {
          "content-type": "video/mp4", "content-length": "1", "content-range": `bytes 0-0/${total}`,
        } }));
      const result = await verifyCandidate({ url: video.url, format: video.ext, kind: "video" },
        { family: "video", maxBytes: 5000 });
      if (expected === null) expect(result).toBeNull();
      else {
        expect(result).not.toBeNull();
        expect(result?.bytes).toBe(expected);
      }
    },
  );
});
