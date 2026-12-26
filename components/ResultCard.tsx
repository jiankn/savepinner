"use client";

import { useEffect, useState } from "react";
import type {
  DownloadAvailability,
  ResolvedMedia,
  ResolvedPage,
  ResolvedVariant,
} from "@/lib/api-types";
import dynamic from "next/dynamic";
import { formatBytes, formatEta } from "@/lib/format";
import { frameSource } from "@/lib/video-frame";
import { trackDownload } from "@/lib/download-events";
import type { UiMessages } from "@/lib/i18n";

const FramePicker = dynamic(() => import("./FramePicker"));
const ImageExport = dynamic(() => import("./ImageExport"));

function filenameBase(title: string): string {
  return (
    title
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "savepinner"
  );
}

function safeFilename(title: string, variant: ResolvedVariant): string {
  const quality = variant.quality.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return `${filenameBase(title)}-${quality}.${variant.ext}`;
}

function pageFilename(title: string, page: ResolvedPage): string {
  return `${filenameBase(title)}-page-${page.index}.${page.ext}`;
}

function downloadHref(url: string, name: string, source?: "video-cover" | "video-frame"): string {
  const params = new URLSearchParams({ url, name });
  if (source) params.set("source", source);
  return `/api/dl/?${params.toString()}`;
}

function buttonLabel(
  type: ResolvedMedia["type"],
  variant: ResolvedVariant,
  verb: string,
  t: UiMessages,
): string {
  if (type === "video") {
    const size = variant.width && variant.height ? `${variant.width} × ${variant.height}` : variant.quality;
    return `${verb} ${size}`;
  }
  if (variant.quality === "Original" && variant.width && variant.height) {
    return `${verb} ${t.result.original} (${variant.width} × ${variant.height})`;
  }
  if (variant.quality === "Original") return `${verb} ${t.result.original}`;
  if (variant.quality.startsWith("Thumbnail")) return `${verb} ${t.result.thumbnail}`;
  return `${verb} ${variant.quality}`;
}

function mediaLabel(type: ResolvedMedia["type"], t: UiMessages): string {
  if (type === "gif") return t.result.gif;
  if (type === "video") return t.result.video;
  return t.result.image;
}

export default function ResultCard({
  result,
  download,
  t,
  onReset,
  allowFrames = false,
  preferCover = false,
}: {
  result: ResolvedMedia;
  download?: DownloadAvailability;
  t: UiMessages;
  onReset: () => void;
  allowFrames?: boolean;
  preferCover?: boolean;
}) {
  const capped = download?.capped === true;
  const cover = result.videoCover;
  const photo = !capped && result.type === "image" && result.variants[0];
  const clip = allowFrames && result.type === "video" && !capped ? frameSource(result.variants) : undefined;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!capped) return;
    const id = window.setInterval(() => setNow(Date.now()), 30_000);
    return () => window.clearInterval(id);
  }, [capped]);

  return (
    <section aria-label="Download result" className="rounded-2xl bg-white p-4 shadow-md sm:p-6">
      <div className="flex flex-col gap-6 md:flex-row md:items-center">
        {(result.thumbnail || cover) && (
          <div className="mx-auto w-full max-w-[400px] md:w-[42%]">
            {result.thumbnail && (
              // eslint-disable-next-line @next/next/no-img-element -- Pinterest CDN URL is returned dynamically by the resolver.
              <img
                src={result.thumbnail}
                alt={result.title ? `Preview of ${result.title}` : "Pinterest media preview"}
                className="mx-auto max-h-72 w-full rounded-xl object-contain md:max-h-[420px]"
              />
            )}
            {cover && (
              <a
                onClick={() => trackDownload("download_click")}
                href={
                  capped ? cover.url : downloadHref(cover.url, `${filenameBase(result.title)}-cover.${cover.ext}`, "video-cover")
                }
                {...(capped ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {})}
                className={`mt-3 flex min-h-12 flex-col items-center justify-center rounded-xl border px-3 py-2 text-sm font-semibold ${
                  preferCover ? "border-brand bg-brand text-white hover:bg-brand-dark" : "border-rose-200 bg-brand-blush text-brand hover:bg-rose-100"
                }`}
              >
                {capped ? "Open video cover" : "Download video cover"}
                <span className={`text-xs font-medium ${preferCover ? "text-white" : "text-brand-ink"}`}>
                  {cover.ext.toUpperCase()}
                  {cover.width && cover.height ? ` · ${cover.width} × ${cover.height}` : ""}
                  {cover.bytes ? ` · ${formatBytes(cover.bytes)}` : ""}
                </span>
              </a>
            )}
          </div>
        )}
        <div className="min-w-0 flex-1 text-left">
          <p className="text-sm font-semibold text-brand">{mediaLabel(result.type, t)}</p>
          <h2 className="mt-2 text-xl font-bold text-gray-900 text-balance [overflow-wrap:anywhere]">{result.title}</h2>
          {capped && download && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-left" role="status">
              <p className="text-sm font-semibold text-amber-900">{t.result.cappedTitle}</p>
              <p className="mt-1 text-sm text-amber-800">
                {(() => {
                  const [before, after = ""] = t.result.cappedBody.split("{eta}");
                  return (
                    <>
                      {before}
                      <strong>{formatEta(download.resetAt - now)}</strong>
                      {after}
                    </>
                  );
                })()}
              </p>
            </div>
          )}
          <div className="mt-5 flex flex-col gap-2.5">
            {result.variants.map((variant, index) => {
              return (
                <a
                  key={`${variant.quality}-${variant.url}`}
                  onClick={() => trackDownload("download_click")}
                  href={
                    capped
                      ? variant.url
                      : downloadHref(variant.url, safeFilename(result.title, variant))
                  }
                  {...(capped ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {})}
                  className={`inline-flex min-h-12 flex-wrap items-center justify-center gap-x-2 gap-y-0.5 rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    index === 0 && !(preferCover && result.type === "video")
                      ? "bg-brand text-white hover:bg-brand-dark"
                      : "border border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
                  }`}
                >
                  <span aria-hidden="true">{capped ? "↗" : "↓"}</span>
                  <span>{buttonLabel(result.type, variant, capped ? t.result.open : t.result.download, t)}</span>
                  <span className="text-xs font-medium">
                    {variant.ext.toUpperCase()}
                    {variant.bytes ? ` · ${formatBytes(variant.bytes)}` : ""}
                  </span>
                </a>
              );
            })}
          </div>
          {photo && t.result.exportPhoto && /^(jpe?g|webp|png|avif)$/i.test(photo.ext) && (
            <ImageExport
              source={photo}
              href={downloadHref(photo.url, safeFilename(result.title, photo))}
              labels={t.result.exportPhoto}
              name={filenameBase(result.title)}
            />
          )}
          <button type="button" onClick={onReset} className="mt-4 text-sm font-medium text-brand hover:underline">
            {t.result.another}
          </button>
        </div>
      </div>

      {allowFrames && result.type === "video" && (
        <div className="mt-5 border-t border-rose-100 pt-5">
          {clip ? (
            <FramePicker
              remote={{ href: downloadHref(clip.url, "clip.mp4", "video-frame"), bytes: clip.bytes }}
            />
          ) : (
            <p className="mb-3 text-sm text-gray-600">To choose a frame, open a saved MP4 from your device.</p>
          )}
          {!clip && <FramePicker />}
        </div>
      )}

      {result.pages && result.pages.length > 0 && (
        <div className="mt-8 border-t border-gray-200 pt-6 text-left">
          <h3 className="text-base font-bold text-gray-900">
            {t.result.pagesTitle} ({result.pages.length})
          </h3>
          <p className="mt-1 text-sm text-gray-600">{t.result.pagesHint}</p>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {result.pages.map((page) => {
              const kindLabel = page.kind === "video" ? t.result.pageVideo : t.result.pageImage;
              return (
                <li key={`${page.index}-${page.url}`}>
                  <a
                    href={
                      capped ? page.url : downloadHref(page.url, pageFilename(result.title, page))
                    }
                    onClick={() => trackDownload("download_click")}
                    {...(capped ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {})}
                    className="flex min-h-14 items-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50"
                  >
                    <span aria-hidden="true" className="text-brand">
                      {capped ? "↗" : "↓"}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate">
                        {t.result.pageLabel.replace("{n}", String(page.index))} · {kindLabel}
                      </span>
                      <span className="block text-xs font-medium text-gray-500">
                        {[page.quality, page.ext.toUpperCase()].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </section>
  );
}
