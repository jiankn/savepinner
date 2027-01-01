import {
  buildDownloadUrl,
  buildFilename,
  extractPinFromText,
  isAllowedMediaUrl,
} from "./pin-url.js";

const API_ENDPOINT = "https://savepinner.com/api/resolve/";

const form = document.getElementById("resolve-form");
const input = document.getElementById("pin-input");
const submitBtn = document.getElementById("submit-btn");
const statusEl = document.getElementById("status");
const errorEl = document.getElementById("error");
const resultEl = document.getElementById("result");

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function showStatus(text) {
  statusEl.textContent = text;
  statusEl.hidden = !text;
}

function showError(text) {
  errorEl.textContent = text;
  errorEl.hidden = !text;
}

function clearResult() {
  resultEl.replaceChildren();
  resultEl.hidden = true;
}

function createDownloadLink({ label, meta, href, primary }) {
  const link = document.createElement("a");
  link.className = primary ? "download-btn primary" : "download-btn";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  const left = document.createElement("span");
  left.textContent = label;
  link.appendChild(left);

  if (meta) {
    const right = document.createElement("span");
    right.className = "download-meta";
    right.textContent = meta;
    link.appendChild(right);
  }
  return link;
}

function renderResult(data) {
  resultEl.replaceChildren();

  const head = document.createElement("div");
  head.className = "result-head";

  if (isAllowedMediaUrl(data.thumbnail)) {
    const img = document.createElement("img");
    img.className = "result-thumb";
    img.src = data.thumbnail;
    img.alt = data.title ? `Preview of ${data.title}` : "Pinterest Pin preview";
    head.appendChild(img);
  }

  const metaBox = document.createElement("div");
  metaBox.className = "result-meta";

  const badge = document.createElement("span");
  badge.className = "result-badge";
  badge.textContent = data.type || "media";
  metaBox.appendChild(badge);

  const title = document.createElement("p");
  title.className = "result-title";
  title.textContent = data.title || "Pinterest Pin";
  metaBox.appendChild(title);

  head.appendChild(metaBox);
  resultEl.appendChild(head);

  const list = document.createElement("div");
  list.className = "download-list";

  const capped = data.download && data.download.capped === true;
  const variants = Array.isArray(data.variants) ? data.variants : [];

  variants.forEach((variant, index) => {
    if (!isAllowedMediaUrl(variant.url)) return;
    const filename = buildFilename(data.title, variant.quality, variant.ext);
    const href = capped ? variant.url : buildDownloadUrl(variant.url, filename);
    if (!href) return;

    const dims =
      variant.width && variant.height ? `${variant.width} × ${variant.height}` : variant.quality;
    const verb = capped ? "Open" : "Download";
    const meta = [String(variant.ext || "").toUpperCase(), formatBytes(variant.bytes)]
      .filter(Boolean)
      .join(" · ");

    list.appendChild(
      createDownloadLink({
        label: `${verb} ${dims}`,
        meta,
        href,
        primary: index === 0,
      }),
    );
  });

  if (data.videoCover && isAllowedMediaUrl(data.videoCover.url)) {
    const cover = data.videoCover;
    const coverName = buildFilename(data.title, "cover", cover.ext);
    const href = capped
      ? cover.url
      : buildDownloadUrl(cover.url, coverName, "video-cover");
    if (href) {
      const meta = [String(cover.ext || "").toUpperCase(), formatBytes(cover.bytes)]
        .filter(Boolean)
        .join(" · ");
      list.appendChild(
        createDownloadLink({
          label: capped ? "Open video cover" : "Download video cover",
          meta,
          href,
          primary: false,
        }),
      );
    }
  }

  resultEl.appendChild(list);
  resultEl.hidden = false;
}

async function resolvePin(rawInput) {
  const normalized = extractPinFromText(rawInput);
  showError("");
  clearResult();

  if (!normalized) {
    showError("Paste a single public Pinterest Pin URL (pinterest.com/pin/... or pin.it/...).");
    return;
  }

  input.value = normalized;
  submitBtn.disabled = true;
  showStatus("Checking available media on SavePinner…");

  try {
    const response = await fetch(API_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ url: normalized, includeVideoCover: true }),
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload || payload.error) {
      const msg =
        (payload && payload.error && payload.error.message) ||
        "Could not resolve this Pin. Confirm it is public and try again.";
      showError(msg);
      return;
    }
    renderResult(payload);
  } catch {
    showError("Network error while contacting SavePinner. Check your connection and try again.");
  } finally {
    showStatus("");
    submitBtn.disabled = false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  void resolvePin(input.value);
});

async function detectActiveTab() {
  const chromeApi = globalThis.chrome;
  if (!chromeApi || !chromeApi.tabs || !chromeApi.tabs.query) return;
  try {
    const tabs = await chromeApi.tabs.query({ active: true, currentWindow: true });
    const tabUrl = tabs[0] && tabs[0].url;
    const pinUrl = extractPinFromText(tabUrl || "");
    if (pinUrl) {
      input.value = pinUrl;
      void resolvePin(pinUrl);
    }
  } catch {
    // Active tab URL is unavailable on chrome:// pages — keep manual paste mode.
  }
}

void detectActiveTab();
