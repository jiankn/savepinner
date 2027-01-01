"use client";

import { useEffect, useState } from "react";
import { trackDownload } from "@/lib/download-events";
import { formatBytes } from "@/lib/format";
import {
  convertedFilename,
  type ExportImageFormat,
  renderImageBlobToFormat,
  validateImageFileMeta,
} from "@/lib/image-convert";

interface LoadedFile {
  file: File;
  previewUrl: string;
  width?: number;
  height?: number;
}

export default function LocalImageConverter() {
  const [loaded, setLoaded] = useState<LoadedFile | null>(null);
  const [busy, setBusy] = useState<ExportImageFormat | null>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const url = loaded?.previewUrl;
    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [loaded]);

  function onSelectFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setStatus("");
    const check = validateImageFileMeta(file);
    if (!check.ok) {
      setError(check.reason);
      return;
    }
    const previewUrl = URL.createObjectURL(file);
    setLoaded({ file, previewUrl });
  }

  async function convert(format: ExportImageFormat) {
    if (!loaded || busy) return;
    setBusy(format);
    setError("");
    setStatus(`Converting to ${format.toUpperCase()}…`);
    trackDownload("image_export_click");
    try {
      const { file, width, height } = await renderImageBlobToFormat(loaded.file, format);
      const outputName = convertedFilename(loaded.file.name, format);
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = outputName;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
      trackDownload("image_export_ready");
      setStatus(
        `Saved ${outputName} (${width} × ${height} px · ${formatBytes(file.size)})`,
      );
    } catch {
      trackDownload("image_export_error");
      setStatus("");
      setError(
        "Could not convert this image. Check that it is a valid WebP, PNG, JPG or AVIF file under 12 MB and 12 megapixels.",
      );
    } finally {
      setBusy(null);
    }
  }

  function clear() {
    setLoaded(null);
    setBusy(null);
    setStatus("");
    setError("");
  }

  return (
    <div className="rounded-xl bg-brand-blush/60 p-4 text-center text-brand-ink sm:p-6">
      {!loaded ? (
        <>
          <p className="text-sm font-semibold text-brand-ink">
            Convert a saved Pinterest WebP, AVIF, PNG or JPG locally
          </p>
          <p className="mt-1.5 text-sm text-gray-700">
            Conversion runs in your browser—your file never leaves this device. Up to 12 MB and 12
            megapixels.
          </p>
          <label className="relative mt-4 inline-flex min-h-12 cursor-pointer items-center rounded-xl bg-brand px-6 py-3 text-sm font-bold text-white shadow-[0_4px_8px_rgba(139,0,21,0.22)] hover:bg-brand-dark focus-within:ring-2 focus-within:ring-brand">
            Choose image from device
            <input
              type="file"
              accept="image/webp,image/png,image/jpeg,image/avif,.webp,.png,.jpg,.jpeg,.avif"
              className="sr-only"
              onChange={(event) => {
                onSelectFile(event.target.files?.[0]);
                event.target.value = "";
              }}
            />
          </label>
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-900">
              {error}
            </p>
          )}
        </>
      ) : (
        <div className="mx-auto max-w-xl text-left">
          <div className="flex flex-col items-center gap-5 sm:flex-row">
            {/* eslint-disable-next-line @next/next/no-img-element -- Local Object URL preview selected by the user. */}
            <img
              src={loaded.previewUrl}
              alt={`Preview of ${loaded.file.name}`}
              className="max-h-56 w-full rounded-xl bg-white object-contain sm:w-44"
              onLoad={({ currentTarget }) => {
                setLoaded((prev) =>
                  prev && prev.previewUrl === loaded.previewUrl
                    ? {
                        ...prev,
                        width: currentTarget.naturalWidth,
                        height: currentTarget.naturalHeight,
                      }
                    : prev,
                );
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-gray-900">{loaded.file.name}</p>
              <p className="mt-1 text-xs font-medium text-gray-700 tabular-nums">
                {loaded.file.type ? loaded.file.type.replace("image/", "").toUpperCase() : "IMAGE"}
                {loaded.width && loaded.height ? ` · ${loaded.width} × ${loaded.height} px` : ""}
                {` · ${formatBytes(loaded.file.size)}`}
              </p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() => void convert("jpg")}
                  className="min-h-12 rounded-xl bg-brand px-4 py-2 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60"
                >
                  {busy === "jpg" ? "Saving…" : "Save as JPG"}
                </button>
                <button
                  type="button"
                  disabled={busy !== null}
                  onClick={() => void convert("png")}
                  className="min-h-12 rounded-xl border border-brand bg-white px-4 py-2 text-sm font-bold text-brand hover:bg-rose-50 disabled:opacity-60"
                >
                  {busy === "png" ? "Saving…" : "Save as PNG"}
                </button>
              </div>
              <p className="mt-2 text-xs leading-5 text-gray-700">
                JPG adds a white background behind transparent pixels. PNG preserves transparency.
              </p>
            </div>
          </div>

          {status && (
            <p role="status" className="mt-3 text-sm font-medium text-brand-ink">
              {status}
            </p>
          )}
          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-red-900">
              {error}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-rose-100 pt-3">
            <label className="cursor-pointer text-sm font-semibold text-brand hover:underline">
              Pick another file
              <input
                type="file"
                accept="image/webp,image/png,image/jpeg,image/avif,.webp,.png,.jpg,.jpeg,.avif"
                className="sr-only"
                onChange={(event) => {
                  onSelectFile(event.target.files?.[0]);
                  event.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              onClick={clear}
              className="text-sm font-medium text-gray-700 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
