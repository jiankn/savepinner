import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buildDownloadUrl,
  buildFilename,
  extractPinFromText,
  isAllowedMediaUrl,
  normalizePinterestUrl,
} from "@/packages/chrome-extension/pin-url.js";

const EXT_DIR = path.resolve(process.cwd(), "packages", "chrome-extension");

describe("SavePinner Chrome extension manifest", () => {
  it("uses Manifest V3 with minimal activeTab permission and existing icons", () => {
    const manifest = JSON.parse(
      readFileSync(path.join(EXT_DIR, "manifest.json"), "utf8"),
    ) as {
      manifest_version: number;
      permissions: string[];
      host_permissions: string[];
      icons: Record<string, string>;
      action: { default_popup: string };
    };

    expect(manifest.manifest_version).toBe(3);
    expect(manifest.permissions).toEqual(["activeTab"]);
    expect(manifest.host_permissions).toEqual(["https://savepinner.com/*"]);
    expect(existsSync(path.join(EXT_DIR, manifest.action.default_popup))).toBe(true);
    for (const relPath of Object.values(manifest.icons)) {
      expect(existsSync(path.join(EXT_DIR, relPath)), relPath).toBe(true);
    }
  });
});

describe("SavePinner Chrome extension URL helpers", () => {
  it("normalizes canonical, regional, slugged and pin.it links", () => {
    expect(normalizePinterestUrl("https://www.pinterest.com/pin/123456789/")).toBe(
      "https://www.pinterest.com/pin/123456789/",
    );
    expect(normalizePinterestUrl("https://jp.pinterest.com/pin/cute-cat--987654/")).toBe(
      "https://www.pinterest.com/pin/987654/",
    );
    expect(normalizePinterestUrl("https://br.pinterest.com/pin/424242/?utm=1")).toBe(
      "https://www.pinterest.com/pin/424242/",
    );
    expect(normalizePinterestUrl("https://pin.it/AbC1234")).toBe("https://pin.it/AbC1234/");
  });

  it("rejects boards, profiles, insecure schemes and foreign hosts", () => {
    expect(normalizePinterestUrl("https://www.pinterest.com/user/board/")).toBeNull();
    expect(normalizePinterestUrl("http://www.pinterest.com/pin/12345/")).toBeNull();
    expect(normalizePinterestUrl("https://evil.example/pin/12345/")).toBeNull();
    expect(normalizePinterestUrl("https://pin.it.evil.example/abc123")).toBeNull();
  });

  it("extracts a single Pin URL from shared text and rejects ambiguous text", () => {
    expect(extractPinFromText("Check this collage https://pin.it/AbC1234!")).toBe(
      "https://pin.it/AbC1234/",
    );
    expect(
      extractPinFromText("https://pin.it/AbC1234 and https://pin.it/XyZ9876"),
    ).toBeNull();
  });

  it("allows only Pinterest CDN hosts for download links and builds safe filenames", () => {
    expect(isAllowedMediaUrl("https://i.pinimg.com/originals/a.jpg")).toBe(true);
    expect(isAllowedMediaUrl("https://v1.pinimg.com/videos/a.mp4")).toBe(true);
    expect(isAllowedMediaUrl("https://evil.example/a.jpg")).toBe(false);
    expect(buildDownloadUrl("https://evil.example/a.jpg", "a.jpg")).toBeNull();
    expect(buildDownloadUrl("https://i.pinimg.com/originals/a.jpg", "pin.jpg")).toContain(
      "https://savepinner.com/api/dl/?url=https%3A%2F%2Fi.pinimg.com%2Foriginals%2Fa.jpg",
    );
    expect(buildFilename("My Collage! (2027)", "Original", "PNG")).toBe(
      "My-Collage-2027-original.png",
    );
  });
});
