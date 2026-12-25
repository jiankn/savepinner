export const THUMBNAIL_TOOL = {
  path: "/pinterest-thumbnail-downloader/",
  lastModified: "2026-12-26",
  h1: "Pinterest Thumbnail Downloader",
  title: "Pinterest Thumbnail Downloader – Save Covers & Frames",
  description: "Save the cover of a public Pinterest video or pick a frame and download it as JPG or PNG. Paste a Pin link or open an MP4 on your device. Free, no login.",
} as const;

export function thumbnailJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: THUMBNAIL_TOOL.h1,
    url: `https://savepinner.com${THUMBNAIL_TOOL.path}`,
    description: THUMBNAIL_TOOL.description,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "All",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
