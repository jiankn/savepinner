"use client";

import { useEffect, useRef, useState } from "react";
import type { ResolvedVariant } from "@/lib/api-types";
import { trackDownload } from "@/lib/download-events";
import type { UiMessages } from "@/lib/i18n";

const MAX_BYTES = 12 * 1024 * 1024;
const MAX_PIXELS = 12_000_000;
type Format = "jpg" | "png";

async function encode(response: Response, format: Format) {
  const type = response.headers.get("content-type")?.split(";")[0].toLowerCase();
  const length = Number(response.headers.get("content-length"));
  if (!response.ok || !type || !/^image\/(jpeg|png|webp|avif)$/.test(type) ||
    !length || length > MAX_BYTES) {
    await response.body?.cancel();
    throw new Error("Unsupported image");
  }
  const blob = await response.blob();
  if (blob.size > MAX_BYTES) throw new Error("Image too large");
  const image = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  try {
    if (image.width * image.height > MAX_PIXELS) throw new Error("Image too large");
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    if (format === "jpg") {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, image.width, image.height);
    }
    ctx.drawImage(image, 0, 0);
    const mime = format === "jpg" ? "image/jpeg" : "image/png";
    const file = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, 0.94));
    if (file?.type !== mime) throw new Error("Encoder unavailable");
    return file;
  } finally {
    image.close();
    canvas.width = canvas.height = 0;
  }
}

export default function ImageExport({ source, href, labels, name }: {
  source: ResolvedVariant;
  href: string;
  labels: NonNullable<UiMessages["result"]["exportPhoto"]>;
  name: string;
}) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const current = useRef<AbortController | null>(null);
  useEffect(() => () => {
    current.current?.abort();
    current.current = null;
  }, []);
  if (!source.bytes || source.bytes > MAX_BYTES ||
    (source.width && source.height && source.width * source.height > MAX_PIXELS)) return null;

  async function save(format: Format) {
    if (current.current) return;
    const controller = new AbortController();
    current.current = controller;
    setState("busy");
    trackDownload("image_export_click");
    const timeout = window.setTimeout(() => controller.abort(), 45_000);
    try {
      const file = await encode(await fetch(href, { signal: controller.signal }), format);
      controller.signal.throwIfAborted();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = `${name}.${format}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
      trackDownload("image_export_ready");
      setState("idle");
    } catch {
      if (current.current === controller) {
        setState("error");
        trackDownload("image_export_error");
      }
    } finally {
      window.clearTimeout(timeout);
      current.current = null;
    }
  }

  const ext = source.ext.toLowerCase().replace("jpeg", "jpg");
  return (
    <div className="mt-4 rounded-xl bg-brand-blush p-3 text-sm text-brand-ink">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold">{labels.title}</span>
        {(["jpg", "png"] as const).filter((format) => format !== ext).map((format) => (
          <button key={format} type="button" disabled={state === "busy"} onClick={() => void save(format)}
            className="min-h-11 rounded-lg border border-rose-200 bg-white px-4 font-bold text-brand hover:border-brand disabled:opacity-50">
            {format.toUpperCase()}
          </button>
        ))}
      </div>
      <p className="mt-1 text-xs leading-5" role="status">
        {state === "busy" ? labels.busy : state === "error" ? labels.failed : labels.note}
      </p>
    </div>
  );
}
