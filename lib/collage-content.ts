export const COLLAGE_TOOL = {
  path: "/pinterest-collage-downloader/",
  lastModified: "2027-01-01",
  h1: "Pinterest Collage Downloader",
  title: "Pinterest Collage Downloader – Save Without Watermark",
  description:
    "Save a whole Pinterest collage as one full-size PNG or JPG without an added watermark. Paste the published collage Pin link—free on iPhone, Android & PC.",
} as const;

export const COLLAGE_SCENARIOS = [
  {
    situation: "Published public collage Pin",
    whatYouGet: "The full collage saved as one flat image (Original, 736x, 564x or 236x)",
    fix: "Open the collage Pin, tap Share → Copy link, paste above, and choose Original when available.",
  },
  {
    situation: "Preview shows only one sticker or item",
    whatYouGet: "A single cutout or tagged product image instead of the layout",
    fix: "You tapped an interactive cutout inside the collage. Go back to the published collage Pin itself and use its main Share button.",
  },
  {
    situation: "Unpublished collage draft or secret board",
    whatYouGet: "Pin cannot be accessed error",
    fix: "SavePinner only reads public Pins and never asks for your Pinterest login. Publish the collage publicly first if you want to save it here.",
  },
  {
    situation: "Multiple separate Pins on a board",
    whatYouGet: "Board URL is not supported",
    fix: "SavePinner resolves one public Pin at a time and does not merge separate Pins into a collage.",
  },
] as const;

export const COLLAGE_FORMATS = [
  {
    format: "Original file (PNG or JPG)",
    transparency: "Preserved if published as PNG",
    bestFor: "Maximum sharpness and exact pixels Pinterest published",
  },
  {
    format: "Save a copy as PNG",
    transparency: "Preserved",
    bestFor: "Collages with cut-out borders, stickers, crisp text or WebP sources",
  },
  {
    format: "Save a copy as JPG",
    transparency: "Filled with a white background",
    bestFor: "Wallpapers, messaging apps and smaller files when transparency is not needed",
  },
] as const;

export function collageJsonLd() {
  const pageUrl = `https://savepinner.com${COLLAGE_TOOL.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#webapplication`,
        name: COLLAGE_TOOL.h1,
        url: pageUrl,
        description: COLLAGE_TOOL.description,
        applicationCategory: "MultimediaApplication",
        operatingSystem: "All",
        inLanguage: "en",
        isAccessibleForFree: true,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "SavePinner",
            item: "https://savepinner.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Pinterest Downloader",
            item: "https://savepinner.com/pinterest-downloader/",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: COLLAGE_TOOL.h1,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
