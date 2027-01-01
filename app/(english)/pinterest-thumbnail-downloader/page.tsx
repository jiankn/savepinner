import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ThumbnailTool from "@/components/ThumbnailTool";
import { COLLAGE_TOOL } from "@/lib/collage-content";
import { CONVERTER_TOOL } from "@/lib/converter-content";
import { getMessages } from "@/lib/i18n";
import { OG_CARD } from "@/lib/seo";
import { THUMBNAIL_TOOL, thumbnailJsonLd } from "@/lib/thumbnail-content";

const { path, title, description, h1 } = THUMBNAIL_TOOL;
const t = getMessages("en");
const social = { title, description, images: [OG_CARD] };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: { en: path, "x-default": path } },
  openGraph: { ...social, type: "website", siteName: "SavePinner", url: path },
  twitter: { ...social, card: "summary_large_image" },
};

export default function ThumbnailDownloaderPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(thumbnailJsonLd()) }} />
      <Header locale="en" t={t} />
      <main id="main-content" className="flex-1">
        <section className="aurora-hero">
          <div className="mx-auto max-w-5xl px-4 pb-16 pt-9 text-center sm:px-6 sm:py-20">
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-brand-ink text-balance sm:text-5xl lg:text-6xl">
              {h1}
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-red-950/80 text-pretty sm:text-xl">
              Save the cover Pinterest shows, or choose a moment in the video and save it as a JPG or PNG.
            </p>
            <div className="mx-auto mt-6 max-w-3xl">
              <ThumbnailTool t={t} />
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
          <h2 className="text-3xl font-bold tracking-tight text-brand-ink">Which thumbnail do you need?</h2>
          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <article className="rounded-2xl border border-rose-100 bg-brand-blush/50 p-6">
              <h3 className="text-xl font-bold text-brand-ink">The cover in the feed</h3>
              <p className="mt-3 leading-7 text-gray-700">
                Copy the link from Share on the public Pin. Paste it above and select Find cover.
                Check the preview, then choose <strong>Download video cover</strong> to get the still
                image without loading the video. The cover can include a title or artwork that never appears in the clip.
              </p>
            </article>
            <article className="rounded-2xl border border-rose-100 bg-brand-blush/50 p-6">
              <h3 className="text-xl font-bold text-brand-ink">A moment in the video</h3>
              <p className="mt-3 leading-7 text-gray-700">
                Select <strong>Choose a video frame</strong> on a supported result or open an MP4 on your device.
                Start at zero for the opening shot. Drag the slider to a different moment, check the pixel dimensions
                and select Save JPG or Save PNG. Only the video pixels are saved, without the player controls.
              </p>
            </article>
          </div>
          <div className="mt-12 max-w-3xl space-y-4 leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline">
            <h2 className="text-2xl font-bold text-brand-ink">How large is the downloaded thumbnail?</h2>
            <p>
              A small preview can lead to a much larger file. In two public video Pins we checked in December 2026,
              236 × 420 and 236 × 236 previews led to 576 × 1024 and 1080 × 1080 JPEG covers respectively.
              Other Pins may offer only a small image or no separate cover.
            </p>
            <p>
              A frame uses the dimensions of the video you open. JPG keeps photo files small.
              PNG avoids another round of lossy compression, which helps with text and diagrams.
              Both keep any marks already in the picture.
            </p>
            <h2 className="pt-4 text-2xl font-bold text-brand-ink">What if the cover or slider is missing?</h2>
            <p>
              If only MP4 files appear, Pinterest may have supplied no separate public cover.
              For frame selection this page loads a supported MP4 of up to 32 MB on request.
              For a larger clip, a different quality or a download limit, open a saved copy under
              <strong> MP4 on device</strong>. The browser reads that file locally, without uploading it.
              Your browser must be able to play its video format.
            </p>
            <p>
              For a still photo, use the <Link href="/">Pinterest image downloader</Link> and choose a small thumbnail
              or the original when available. To save a full collage layout, open the{" "}
              <Link href={COLLAGE_TOOL.path}>Pinterest collage downloader</Link>; to turn a saved WebP
              into JPG or PNG, use the{" "}
              <Link href={CONVERTER_TOOL.path}>Pinterest image converter</Link>. To keep the entire clip,
              use the <Link href="/pinterest-video-downloader/">Pinterest video downloader</Link>.
              Use your own content or material you have permission to save and share.
            </p>
          </div>
        </section>
      </main>
      <Footer locale="en" t={t} pageKey="other" />
    </>
  );
}
