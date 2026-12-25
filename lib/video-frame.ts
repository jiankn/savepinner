import type { ResolvedVariant } from "./api-types";

// A remote clip is buffered for random access. Local files use a direct blob URL.
export const FRAME_MAX_BYTES = 32 * 1024 * 1024;

export function frameSource(variants: ResolvedVariant[]): ResolvedVariant | undefined {
  return variants.find((v) => v.ext.toLowerCase() === "mp4" && (v.bytes ?? 0) <= FRAME_MAX_BYTES);
}

export async function readClip(response: Response): Promise<Blob> {
  if (!response.ok || !response.body || !/^video\/mp4\b/i.test(response.headers.get("content-type") ?? "")
    || Number(response.headers.get("content-length")) > FRAME_MAX_BYTES) {
    await response.body?.cancel();
    throw new Error("Clip unavailable");
  }
  let received = 0;
  const limited = response.body.pipeThrough(new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      received += chunk.byteLength;
      if (received > FRAME_MAX_BYTES) controller.error(new Error("Clip too large"));
      else controller.enqueue(chunk);
    },
  }));
  return new Response(limited, { headers: { "content-type": "video/mp4" } }).blob();
}
