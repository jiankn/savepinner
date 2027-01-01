/**
 * Pure URL extraction & normalization for the SavePinner Chrome extension.
 * Accepts only public Pinterest Pin URLs and pin.it short links.
 */

const PIN_HOST_RE = /^(?:[a-z0-9-]+\.)*pinterest\.(?:com|co\.uk|ca|de|fr|es|it|jp|kr|com\.au|com\.mx|com\.br|cl|co|pe|ar|at|ch|dk|ie|nl|nz|ph|pt|ru|se|tw|vn|id|in)$/i;
const PIN_PATH_RE = /^\/pin\/(?:[^/?#]+--)?(\d+)(?:\/|$)/i;
const SHORT_PATH_RE = /^\/([A-Za-z0-9_-]{4,24})(?:\/|$)/;
const ALLOWED_MEDIA_HOSTS = new Set(["i.pinimg.com", "v.pinimg.com", "v1.pinimg.com"]);
const URL_TOKEN_RE = /https:\/\/[^\s<>()[\]"'）]+/gi;

export function normalizePinterestUrl(raw) {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim().replace(/[.,!?;:）]+$/, "");
  if (!trimmed || trimmed.length > 2048) return null;

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return null;
  }

  if (parsed.protocol !== "https:" || parsed.port !== "" || parsed.username || parsed.password) {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  if (host === "pin.it") {
    const match = SHORT_PATH_RE.exec(parsed.pathname);
    return match ? `https://pin.it/${match[1]}/` : null;
  }

  if (PIN_HOST_RE.test(host)) {
    const match = PIN_PATH_RE.exec(parsed.pathname);
    return match ? `https://www.pinterest.com/pin/${match[1]}/` : null;
  }

  return null;
}

export function extractPinFromText(text) {
  if (typeof text !== "string") return null;
  const direct = normalizePinterestUrl(text);
  if (direct) return direct;

  const matches = text.match(URL_TOKEN_RE) ?? [];
  const unique = new Set();
  for (const token of matches) {
    const normalized = normalizePinterestUrl(token);
    if (normalized) unique.add(normalized);
  }
  return unique.size === 1 ? [...unique][0] : null;
}

export function isAllowedMediaUrl(raw) {
  if (typeof raw !== "string") return false;
  try {
    const parsed = new URL(raw);
    return (
      parsed.protocol === "https:" &&
      parsed.port === "" &&
      !parsed.username &&
      !parsed.password &&
      ALLOWED_MEDIA_HOSTS.has(parsed.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}

export function buildDownloadUrl(mediaUrl, filename, source) {
  if (!isAllowedMediaUrl(mediaUrl)) return null;
  const params = new URLSearchParams({ url: mediaUrl, name: filename || "savepinner-download" });
  if (source) params.set("source", source);
  return `https://savepinner.com/api/dl/?${params.toString()}`;
}

export function buildFilename(title, quality, ext) {
  const base =
    String(title || "")
      .normalize("NFKD")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "savepinner";
  const q = String(quality || "file")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");
  const cleanExt = String(ext || "bin")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "");
  return `${base}-${q}.${cleanExt || "bin"}`;
}
