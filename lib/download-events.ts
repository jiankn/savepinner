type DownloadEvent =
  | "pin_submit"
  | "pin_invalid"
  | "pin_error"
  | "pin_ready"
  | "download_click"
  | "image_export_click"
  | "image_export_ready"
  | "image_export_error";

// Never pass a Pin URL, title, file name, or user input to analytics.
export function trackDownload(name: DownloadEvent) {
  try {
    const client = window as Window & { pvuv?: (action: "event", name: DownloadEvent) => void };
    client.pvuv?.("event", name);
  } catch {
    // A blocked analytics script must not interrupt a download.
  }
}
