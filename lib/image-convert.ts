export const IMAGE_CONVERT_MAX_BYTES = 12 * 1024 * 1024;
export const IMAGE_CONVERT_MAX_PIXELS = 12_000_000;

export type ExportImageFormat = "jpg" | "png";

const SUPPORTED_IMAGE_MIME = /^image\/(jpeg|png|webp|avif)$/i;
const SUPPORTED_IMAGE_EXT = /\.(webp|avif|png|jpe?g)$/i;

export function isConvertibleImageMime(mime: string | null | undefined): boolean {
  const clean = mime?.split(";")[0]?.trim().toLowerCase() ?? "";
  return SUPPORTED_IMAGE_MIME.test(clean);
}

export function validateImageFileMeta(file: {
  type?: string;
  size: number;
  name?: string;
}): { ok: true } | { ok: false; reason: string } {
  if (!Number.isFinite(file.size) || file.size <= 0) {
    return { ok: false, reason: "This file is empty." };
  }
  if (file.size > IMAGE_CONVERT_MAX_BYTES) {
    return { ok: false, reason: "Images up to 12 MB can be converted in the browser." };
  }
  const hasValidMime = isConvertibleImageMime(file.type);
  const hasValidExt = Boolean(file.name && SUPPORTED_IMAGE_EXT.test(file.name));
  if (!hasValidMime && !(file.type === "" && hasValidExt)) {
    return {
      ok: false,
      reason: "Choose a WebP, PNG, JPG or AVIF image file.",
    };
  }
  return { ok: true };
}

export function convertedFilename(
  originalName: string,
  format: ExportImageFormat,
): string {
  const withoutExt = originalName.replace(/\.[^./\\]+$/, "");
  const clean =
    withoutExt
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9_-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "savepinner-image";
  return `${clean}.${format}`;
}

export async function renderImageBlobToFormat(
  blob: Blob,
  format: ExportImageFormat,
  quality = 0.94,
): Promise<{ file: Blob; width: number; height: number }> {
  if (blob.size <= 0 || blob.size > IMAGE_CONVERT_MAX_BYTES) {
    throw new Error("Image size out of range");
  }
  const image = await createImageBitmap(blob);
  const canvas = document.createElement("canvas");
  try {
    if (
      !image.width ||
      !image.height ||
      image.width * image.height > IMAGE_CONVERT_MAX_PIXELS
    ) {
      throw new Error("Image dimensions exceed 12 megapixels");
    }
    canvas.width = image.width;
    canvas.height = image.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas unavailable");
    if (format === "jpg") {
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, image.width, image.height);
    }
    ctx.drawImage(image, 0, 0);
    const mime = format === "jpg" ? "image/jpeg" : "image/png";
    const file = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, mime, quality),
    );
    if (!file || file.type !== mime) {
      throw new Error("Encoder unavailable");
    }
    return { file, width: image.width, height: image.height };
  } finally {
    image.close();
    canvas.width = 0;
    canvas.height = 0;
  }
}
