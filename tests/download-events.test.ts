import { afterEach, describe, expect, it, vi } from "vitest";
import { trackDownload } from "@/lib/download-events";
import { getMessages } from "@/lib/i18n";

afterEach(() => vi.unstubAllGlobals());

describe("download actions", () => {
  it("sends only fixed event names to PVUV", () => {
    const pvuv = vi.fn();
    vi.stubGlobal("window", { pvuv });
    trackDownload("pin_ready");
    trackDownload("download_click");
    expect(pvuv.mock.calls).toEqual([["event", "pin_ready"], ["event", "download_click"]]);
  });

  it("allows downloads when analytics is blocked or throws", () => {
    vi.stubGlobal("window", {});
    expect(() => trackDownload("pin_submit")).not.toThrow();
    vi.stubGlobal("window", { pvuv: () => { throw new Error("blocked"); } });
    expect(() => trackDownload("image_export_ready")).not.toThrow();
  });

  it.each(["en", "es"] as const)("explains JPEG transparency in %s", (locale) => {
    expect(getMessages(locale).result.exportPhoto?.note).toMatch(/JPG/);
  });
});
