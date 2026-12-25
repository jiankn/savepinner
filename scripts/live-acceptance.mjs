const baseUrl = (process.env.ACCEPTANCE_BASE_URL ?? "http://127.0.0.1:3000").replace(/\/+$/, "");

const samples = [
  { label: "image-original", url: "https://www.pinterest.com/pin/424605071126047814/", type: "image" },
  { label: "image-renditions", url: "https://www.pinterest.com/pin/989243874418277815/", type: "image" },
  { label: "regional-host", url: "https://pinterest.de/pin/68746366275/", type: "video" },
  // 2026-12-26: Pinterest reports PinNotFound for both forms of this Pin.
  // Keep these negative controls separate from the live slideshow and short link.
  { label: "missing-idea-pin", url: "https://www.pinterest.com/pin/580471839512797064/", error: "MEDIA_NOT_FOUND" },
  { label: "missing-short-pin", url: "https://pin.it/55xlJSNm5", error: "MEDIA_NOT_FOUND" },
  {
    label: "idea-pin-slideshow",
    url: "https://www.pinterest.com/pin/424605071126047814/",
    type: "image",
    mixedPages: true,
  },
  { label: "video-with-cover", url: "https://www.pinterest.com/pin/68746366275/", type: "video", includeVideoCover: true },
  { label: "video-2", url: "https://www.pinterest.com/pin/500673683570108768/", type: "video" },
  { label: "video-3", url: "https://www.pinterest.com/pin/773985885988416925/", type: "video" },
  { label: "gif-1", url: "https://www.pinterest.com/pin/441282463488355461/", type: "gif" },
  { label: "gif-2", url: "https://www.pinterest.com/pin/33425222224420969/", type: "gif" },
  { label: "pin.it-short", url: "https://pin.it/25J2tz5Ey", type: "image" },
  {
    label: "slugged-pin",
    url: "https://www.pinterest.com/pin/roasted-pineapple-chicken-video--68746366275/",
    type: "video",
  },
];

const allowedMediaHosts = new Set(["i.pinimg.com", "v.pinimg.com", "v1.pinimg.com"]);
const results = [];

for (const [index, sample] of samples.entries()) {
  // Production allows ten resolves per minute. Keep the acceptance suite
  // below that limit instead of reporting its own burst as a product defect.
  if (index > 0) await new Promise((resolve) => setTimeout(resolve, 6500));
  const startedAt = Date.now();
  try {
    const response = await fetch(`${baseUrl}/api/resolve/`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url: sample.url, includeVideoCover: sample.includeVideoCover }),
      signal: AbortSignal.timeout(45_000),
    });
    const payload = await response.json();
    if (sample.error) {
      if (response.status !== 404 || payload?.error?.code !== sample.error) {
        throw new Error(`expected 404 ${sample.error}, received ${response.status} ${payload?.error?.code ?? payload?.type}`);
      }
      results.push({ sample: sample.label, status: "PASS", type: "missing-pin", variants: 0, durationMs: Date.now() - startedAt });
      continue;
    }
    if (!response.ok) {
      throw new Error(`${response.status} ${payload?.error?.code ?? "UNKNOWN_ERROR"}`);
    }
    if (!Array.isArray(payload.variants) || payload.variants.length === 0) {
      throw new Error("response has no downloadable variants");
    }
    if (sample.type && payload.type !== sample.type) {
      throw new Error(`expected ${sample.type}, received ${payload.type}`);
    }
    if (sample.mixedPages) {
      const kinds = new Set(payload.pages?.map((page) => page.kind));
      if (!kinds.has("image") || !kinds.has("video")) throw new Error("missing image or video slides");
    }
    if (sample.includeVideoCover) {
      const cover = new URL(payload.videoCover.url);
      if (cover.origin !== "https://i.pinimg.com" || !cover.pathname.includes("/originals/") || cover.href === payload.thumbnail) {
        throw new Error("expected a separate original cover for this video");
      }
    }
    for (const variant of [...payload.variants, ...(payload.pages ?? [])]) {
      const host = new URL(variant.url).hostname.toLowerCase();
      if (!allowedMediaHosts.has(host)) throw new Error(`unexpected media host ${host}`);
    }
    results.push({
      sample: sample.label,
      status: "PASS",
      type: payload.type,
      variants: payload.variants.length,
      durationMs: Date.now() - startedAt,
    });
  } catch (error) {
    results.push({
      sample: sample.label,
      status: "FAIL",
      type: "-",
      variants: 0,
      durationMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

console.table(results);

const failures = results.filter((result) => result.status === "FAIL");
if (failures.length > 0) {
  console.error(`${failures.length}/${samples.length} live Pinterest acceptance cases failed.`);
  process.exitCode = 1;
} else {
  console.log(`${samples.length}/${samples.length} live Pinterest acceptance cases passed.`);
}
