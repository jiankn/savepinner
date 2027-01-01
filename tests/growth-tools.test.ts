import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { COLLAGE_SCENARIOS, COLLAGE_TOOL, collageJsonLd } from "@/lib/collage-content";
import { CONVERTER_FORMATS, CONVERTER_TOOL, converterJsonLd } from "@/lib/converter-content";
import { HUB_TOOLS } from "@/lib/hub-content";
import { MESSAGES } from "@/lib/i18n";
import {
  convertedFilename,
  IMAGE_CONVERT_MAX_BYTES,
  isConvertibleImageMime,
  validateImageFileMeta,
} from "@/lib/image-convert";
import { LOCALE_PAGES } from "@/lib/locale-content";
import { toolLinks } from "@/lib/navigation";

describe("growth tool pages", () => {
  it("ships the Pinterest collage downloader inside SERP budgets, hub, footer and sitemap", () => {
    const ld = collageJsonLd();
    const types = ld["@graph"].map((entity) => entity["@type"]);

    expect(COLLAGE_TOOL.title.length).toBeLessThanOrEqual(60);
    expect(COLLAGE_TOOL.description.length).toBeLessThanOrEqual(155);
    expect(COLLAGE_SCENARIOS.length).toBeGreaterThanOrEqual(4);
    expect(types).toEqual(["WebApplication", "BreadcrumbList"]);
    expect(JSON.stringify(ld)).not.toContain("aggregateRating");
    expect(HUB_TOOLS.some((tool) => tool.href === COLLAGE_TOOL.path)).toBe(true);
    expect(toolLinks("en", MESSAGES.en).some((link) => link.href === COLLAGE_TOOL.path)).toBe(true);
    expect(
      sitemap().filter((entry) => entry.url === `https://savepinner.com${COLLAGE_TOOL.path}`),
    ).toHaveLength(1);
  });

  it("ships the Pinterest WebP to JPG/PNG converter inside SERP budgets, hub, footer and sitemap", () => {
    const ld = converterJsonLd();
    const types = ld["@graph"].map((entity) => entity["@type"]);

    expect(CONVERTER_TOOL.title.length).toBeLessThanOrEqual(60);
    expect(CONVERTER_TOOL.description.length).toBeLessThanOrEqual(155);
    expect(CONVERTER_FORMATS.map((row) => row.format)).toHaveLength(3);
    expect(types).toEqual(["WebApplication", "BreadcrumbList"]);
    expect(JSON.stringify(ld)).not.toContain("aggregateRating");
    expect(HUB_TOOLS.some((tool) => tool.href === CONVERTER_TOOL.path)).toBe(true);
    expect(toolLinks("en", MESSAGES.en).some((link) => link.href === CONVERTER_TOOL.path)).toBe(true);
    expect(
      sitemap().filter((entry) => entry.url === `https://savepinner.com${CONVERTER_TOOL.path}`),
    ).toHaveLength(1);
  });
});

describe("browser image conversion helpers", () => {
  it("accepts only supported still image MIME types", () => {
    expect(isConvertibleImageMime("image/webp")).toBe(true);
    expect(isConvertibleImageMime("image/jpeg; charset=binary")).toBe(true);
    expect(isConvertibleImageMime("image/png")).toBe(true);
    expect(isConvertibleImageMime("image/avif")).toBe(true);
    expect(isConvertibleImageMime("image/gif")).toBe(false);
    expect(isConvertibleImageMime("image/svg+xml")).toBe(false);
    expect(isConvertibleImageMime("video/mp4")).toBe(false);
  });

  it("validates local file size and format before decoding", () => {
    expect(validateImageFileMeta({ type: "image/webp", size: 2048, name: "pin.webp" })).toEqual({
      ok: true,
    });
    expect(validateImageFileMeta({ type: "", size: 2048, name: "pin.webp" })).toEqual({
      ok: true,
    });
    expect(validateImageFileMeta({ type: "image/webp", size: 0, name: "empty.webp" }).ok).toBe(
      false,
    );
    expect(
      validateImageFileMeta({
        type: "image/webp",
        size: IMAGE_CONVERT_MAX_BYTES + 1,
        name: "huge.webp",
      }).ok,
    ).toBe(false);
    expect(validateImageFileMeta({ type: "application/pdf", size: 1024, name: "a.pdf" }).ok).toBe(
      false,
    );
  });

  it("sanitizes filenames and replaces extensions cleanly", () => {
    expect(convertedFilename("Summer Moodboard (2027).webp", "jpg")).toBe(
      "Summer-Moodboard-2027.jpg",
    );
    expect(convertedFilename("collage.final.png", "png")).toBe("collage-final.png");
    expect(convertedFilename("...webp", "jpg")).toBe("savepinner-image.jpg");
  });
});

describe("Japanese and Portuguese growth market enhancements", () => {
  it("gives Japanese home and video pages substantial localized guidance and exportPhoto copy", () => {
    expect(MESSAGES.ja.result.exportPhoto).toBeTruthy();
    expect(LOCALE_PAGES.ja.home.sections?.length ?? 0).toBeGreaterThanOrEqual(3);
    expect(LOCALE_PAGES.ja.video.sections?.length ?? 0).toBeGreaterThanOrEqual(4);
    expect(JSON.stringify(LOCALE_PAGES.ja.home)).toContain("ピンタレスト");
    expect(JSON.stringify(LOCALE_PAGES.ja.video)).toContain("ピンタレスト");
    expect(JSON.stringify(LOCALE_PAGES.ja.video)).toContain("iPhone");
  });

  it("gives Portuguese home page collage, WebP and mobile saving guidance plus exportPhoto copy", () => {
    expect(MESSAGES.pt.result.exportPhoto).toBeTruthy();
    expect(LOCALE_PAGES.pt.home.sections?.length ?? 0).toBeGreaterThanOrEqual(4);
    const text = JSON.stringify(LOCALE_PAGES.pt.home.sections);
    expect(text).toContain("colagem");
    expect(text).toContain("WebP");
    expect(text).toContain("iPhone");
  });
});
