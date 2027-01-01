export const CONVERTER_TOOL = {
  path: "/pinterest-image-converter/",
  lastModified: "2027-01-01",
  h1: "Pinterest Image Converter — WebP to JPG & PNG",
  title: "Pinterest Image Converter – Save WebP Pins as JPG or PNG",
  description:
    "Convert Pinterest WebP images to JPG or PNG in your browser. Paste a public Pin link or pick a saved file—no upload, no login, no added watermark.",
} as const;

export const CONVERTER_FORMATS = [
  {
    format: "Original WebP",
    transparency: "Supported",
    fileSize: "Smallest",
    compatibility: "Modern browsers; some older editors and upload forms reject .webp",
    bestFor: "Keeping Pinterest's untouched source bytes for web use",
  },
  {
    format: "JPG (94% quality)",
    transparency: "Filled with white (#FFFFFF)",
    fileSize: "Small to medium",
    compatibility: "Universal across iPhone, Android, Windows, Word, Canva and print shops",
    bestFor: "Photos, wallpapers and sharing where transparent edges are not needed",
  },
  {
    format: "PNG (lossless)",
    transparency: "Preserved",
    fileSize: "Larger",
    compatibility: "Universal across design tools, PowerPoint, Photoshop and mobile galleries",
    bestFor: "Collages, transparent cutouts, graphics, recipes and crisp text",
  },
] as const;

export function converterJsonLd() {
  const pageUrl = `https://savepinner.com${CONVERTER_TOOL.path}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${pageUrl}#webapplication`,
        name: CONVERTER_TOOL.h1,
        url: pageUrl,
        description: CONVERTER_TOOL.description,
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
            name: "Pinterest Image Converter",
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
