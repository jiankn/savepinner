import { afterEach, describe, expect, it, vi } from "vitest";
import { guardedFetch } from "@/lib/net-guard";
import { resolvePin } from "@/lib/pinterest";

vi.mock("@/lib/net-guard", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/net-guard")>(),
  guardedFetch: vi.fn(),
}));

const pin = "https://www.pinterest.com/pin/123456789/";
const short = "https://pin.it/AbC123/";
const video = "https://v.pinimg.com/videos/720p/example.mp4";
const cover = "https://i.pinimg.com/236x/example.jpg";

function mockPin(coverUrl?: string, coverMime = "image/jpeg") {
  vi.mocked(guardedFetch).mockImplementation(async (url) => {
    if (url === short) return new Response(null, { status: 302, headers: { location: pin } });
    if (url === pin) {
      const html = `<meta property="og:video" content="${video}">` +
        (coverUrl ? `<meta property="og:image" content="${coverUrl}">` : "");
      return new Response(html, { headers: { "content-type": "text/html" } });
    }
    if (url === video || url === cover) {
      return new Response(null, { headers: { "content-type": url === video ? "video/mp4" : coverMime } });
    }
    throw new Error(`Unexpected fixture URL: ${url}`);
  });
}

afterEach(() => vi.resetAllMocks());

describe("video cover downloads", () => {
  it.each([pin, short])("keeps the video separate from its verified JPEG for %s", async (link) => {
    mockPin(cover);
    const result = await resolvePin(link, true);
    expect(result).toMatchObject({ type: "video", variants: [{ url: video, ext: "mp4" }], videoCover: { url: cover, ext: "jpg" } });
  });

  it.each([undefined, cover, "https://untrusted.example/image.jpg"])(
    "still resolves the video when %s is absent or invalid",
    async (url) => {
      mockPin(url, "text/html");
      const result = await resolvePin(pin, true);
      expect(result.variants[0].url).toBe(video);
      expect(result.videoCover).toBeUndefined();
      expect(guardedFetch).not.toHaveBeenCalledWith("https://untrusted.example/image.jpg", expect.anything());
    },
  );

  it("leaves existing callers as preview-only and skips the extra CDN check", async () => {
    mockPin(cover);
    const result = await resolvePin(pin);
    expect(result.thumbnail).toBe(cover);
    expect(result.videoCover).toBeUndefined();
    expect(guardedFetch).not.toHaveBeenCalledWith(cover, expect.anything());
  });
});
