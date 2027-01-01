import { COLLAGE_TOOL } from "./collage-content";
import { CONVERTER_TOOL } from "./converter-content";
import { THUMBNAIL_TOOL } from "./thumbnail-content";

export const PINTEREST_DOWNLOADER_HUB = {
  path: "/pinterest-downloader/",
  lastModified: "2027-01-01",
  seoTitle: "Pinterest Downloader – Save Images, MP4 Videos & GIFs Free",
  metaDescription:
    "Paste a Pinterest or pin.it link to save a photo, MP4, GIF or video cover. Preview the Pin and choose your file. Free, with no login or app required.",
  h1: "Pinterest Downloader for Images, Videos & GIFs",
} as const;

export const HUB_BACKLINK_COPY = {
  home: {
    before: "Unsure which file your Pin contains?",
    anchor: "Use the Pinterest downloader",
    after: "to check for photos, clips, GIFs and individual Story pages.",
  },
  video: {
    before: "Not sure whether the Pin contains a video, GIF or only a cover image?",
    anchor: "Compare the Pinterest download tools",
    after: "before choosing a format.",
  },
  gif: {
    before: "If the Pin turns out to be a looping video or a static cover,",
    anchor: "see all Pinterest download options",
    after: "and use the matching tool.",
  },
  story: {
    before: "For a standard image, video or GIF Pin,",
    anchor: "choose the matching Pinterest downloader",
    after: "from the complete tool guide.",
  },
  iphone: {
    before: "Need instructions by media type as well as iOS?",
    anchor: "Browse all Pinterest downloader tools",
    after: "for images, videos, GIFs and Story Pins.",
  },
  android: {
    before: "Need instructions by media type as well as Android?",
    anchor: "Open the complete Pinterest downloader guide",
    after: "and select the right tool.",
  },
} as const;

export const HUB_TOOLS = [
  {
    title: "Pinterest Image Downloader",
    description:
      "Choose the original photo, a smaller thumbnail or a published collage saved as one image.",
    output: "JPG, PNG or WebP image",
    bestFor: "Single-image Pins and thumbnails",
    href: "/",
  },
  {
    title: "Pinterest Video Downloader",
    description:
      "See the MP4 qualities Pinterest exposes for a public video Pin.",
    output: "MP4 video",
    bestFor: "Video Pins with downloadable media",
    href: "/pinterest-video-downloader/",
  },
  {
    title: THUMBNAIL_TOOL.h1,
    description: "Save the published video cover or pick a moment in an MP4 and export a still image.",
    output: "Original cover, JPG or PNG frame",
    bestFor: "Video thumbnails and custom frames",
    href: THUMBNAIL_TOOL.path,
  },
  {
    title: COLLAGE_TOOL.h1,
    description:
      "Save a published Pinterest collage as one full-size image with no added watermark.",
    output: "Original PNG, JPG or WebP collage",
    bestFor: "Published collages and mood boards",
    href: COLLAGE_TOOL.path,
  },
  {
    title: "Pinterest Image Converter (WebP to JPG/PNG)",
    description:
      "Export a public Pin as JPG or PNG, or convert a saved WebP file locally in your browser.",
    output: "JPG (white fill) or lossless PNG",
    bestFor: "WebP compatibility and transparent PNG exports",
    href: CONVERTER_TOOL.path,
  },
  {
    title: "Pinterest GIF Downloader",
    description:
      "Check whether an animated Pin contains a GIF, a looping video or only a cover image.",
    output: "GIF, MP4 or image",
    bestFor: "Animated Pins and GIF searches",
    href: "/pinterest-gif-downloader/",
  },
  {
    title: "Pinterest Story Pin Downloader",
    description:
      "Inspect older Story or Idea Pin links and save the image or video media Pinterest exposes.",
    output: "Image or MP4; multi-page coverage varies",
    bestFor: "Multi-page and legacy Story/Idea Pins",
    href: "/pinterest-story-downloader/",
  },
] as const;

export const HUB_URL_FORMATS = [
  {
    type: "Public Pin URL",
    example: "https://www.pinterest.com/pin/123456789/",
    status: "Supported",
    behavior: "Checks the public Pin for image, video, GIF or Story media.",
  },
  {
    type: "pin.it short link",
    example: "https://pin.it/AbC123",
    status: "Supported",
    behavior: "Follows Pinterest-only redirects, then checks the resulting public Pin.",
  },
  {
    type: "Pinterest country domain",
    example: "https://uk.pinterest.com/pin/123456789/",
    status: "Supported",
    behavior: "Normalizes an allowed regional Pin URL to the canonical pinterest.com form.",
  },
  {
    type: "Board, profile or search page",
    example: "https://www.pinterest.com/example/board/",
    status: "Not supported",
    behavior: "Open one public Pin from the page and paste that individual Pin URL instead.",
  },
  {
    type: "Private, restricted or deleted Pin",
    example: "A Pin that requires account access",
    status: "Not accessible",
    behavior: "SavePinner does not sign in, bypass permissions or recover deleted content.",
  },
] as const;

export const HUB_DEVELOPER_RESOURCES = [
  {
    title: "TypeScript Pinterest URL normalizer",
    description: "Exact-host URL parsing and normalization without network requests.",
    href: "https://github.com/jiankn/pinterest-url-normalizer",
  },
  {
    title: "Python Pinterest URL normalizer",
    description: "The same URL rules for Python applications and command-line workflows.",
    href: "https://github.com/jiankn/pinterest-url-normalizer-python",
  },
] as const;

export function getPinterestDownloaderHubJsonLd() {
  const pageUrl = `https://savepinner.com${PINTEREST_DOWNLOADER_HUB.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#collection`,
        name: PINTEREST_DOWNLOADER_HUB.h1,
        description: PINTEREST_DOWNLOADER_HUB.metaDescription,
        url: pageUrl,
        mainEntity: {
          "@type": "ItemList",
          itemListElement: HUB_TOOLS.map((tool, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: tool.title,
            url: `https://savepinner.com${tool.href}`,
          })),
        },
      },
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#webapplication`,
        name: "SavePinner Pinterest Downloader",
        description: PINTEREST_DOWNLOADER_HUB.metaDescription,
        url: pageUrl,
        applicationCategory: "Multimedia",
        operatingSystem: "All",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
    ],
  };
}
