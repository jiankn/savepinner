import type { Metadata } from "next";
import Link from "next/link";
import DownloaderForm from "@/components/DownloaderForm";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import TrustBadges from "@/components/TrustBadges";
import {
  COLLAGE_FORMATS,
  COLLAGE_SCENARIOS,
  COLLAGE_TOOL,
  collageJsonLd,
} from "@/lib/collage-content";
import { CONVERTER_TOOL } from "@/lib/converter-content";
import { PINTEREST_DOWNLOADER_HUB } from "@/lib/hub-content";
import { getMessages } from "@/lib/i18n";
import { OG_CARD } from "@/lib/seo";
import { THUMBNAIL_TOOL } from "@/lib/thumbnail-content";

const { path, title, description, h1 } = COLLAGE_TOOL;
const t = getMessages("en");
const social = { title, description, images: [OG_CARD] };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: { en: path, "x-default": path } },
  openGraph: { ...social, type: "website", siteName: "SavePinner", url: path },
  twitter: { ...social, card: "summary_large_image" },
};

export default function PinterestCollageDownloaderPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collageJsonLd()).replace(/</g, "\\u003c"),
        }}
      />
      <Header locale="en" t={t} />
      <main id="main-content" className="flex-1">
        <section className="aurora-hero">
          <div className="mx-auto max-w-5xl px-4 pb-16 pt-9 text-center sm:px-6 sm:py-20">
            <h1 className="text-4xl font-bold tracking-[-0.035em] text-brand-ink text-balance sm:text-5xl lg:text-6xl">
              {h1}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-red-950/80 text-pretty sm:text-xl">
              Save a published Pinterest collage as one full-size image with no added watermark.
              Keep the original file or export a PNG or JPG copy in your browser.
            </p>
            <div className="mx-auto mt-6 max-w-3xl">
              <DownloaderForm
                placeholder="Paste the published Pinterest collage Pin link"
                t={{
                  ...t,
                  form: {
                    ...t.form,
                    download: "Download collage",
                    supports: "Public collage Pin URL or pin.it share link · No login · No added watermark",
                  },
                }}
              />
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="mx-auto w-full max-w-6xl border-b border-rose-100 px-4 py-8 sm:px-6 sm:py-10">
            <TrustBadges t={t} />
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
          <div className="max-w-3xl space-y-5 leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4">
            <h2 className="text-3xl font-bold tracking-[-0.03em] text-brand-ink">
              How do you save a Pinterest collage without a watermark?
            </h2>
            <p>
              Open the published collage Pin on Pinterest, tap <strong>Share</strong>, and choose{" "}
              <strong>Copy link</strong>. Paste the link into SavePinner above, check that the preview
              shows the entire collage layout, and select <strong>Original</strong> when available.
              SavePinner fetches the public image directly without adding its own logo or watermark.
            </p>
            <p>
              Be honest about existing marks: if the creator placed a handle, signature or text inside
              the artwork, or if Pinterest baked a mark into the published image file itself, those
              pixels remain in the download. SavePinner never crops, edits or erases creator marks.
            </p>

            <ol className="list-decimal space-y-2 pl-6 pt-2">
              <li>
                <strong>Open the whole collage Pin</strong> rather than tapping one cutout inside it.
              </li>
              <li>
                <strong>Copy the Share link</strong> (a full <code>pinterest.com/pin/</code> URL or{" "}
                <code>pin.it</code> short link).
              </li>
              <li>
                <strong>Verify the preview and download</strong> the Original file, or click{" "}
                <strong>PNG</strong> / <strong>JPG</strong> under <em>Save a copy as</em> if your
                editor rejects WebP.
              </li>
            </ol>
          </div>

          <div className="mt-14 max-w-4xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              Why did only one cutout save instead of the whole collage?
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-700">
              Pinterest collages contain clickable cutouts linked to source Pins. Copying a link after
              tapping an individual item grabs that single cutout instead of the collage canvas. Go
              back to the published collage page and use the collage&apos;s own Share menu so the preview
              shows the full composition.
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-rose-100 bg-white">
              <table className="w-full min-w-[42rem] border-collapse text-left text-sm">
                <thead className="bg-rose-50 text-brand-ink">
                  <tr>
                    <th className="px-5 py-4 font-semibold">What you pasted</th>
                    <th className="px-5 py-4 font-semibold">What SavePinner returns</th>
                    <th className="px-5 py-4 font-semibold">What to do</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100 text-gray-700">
                  {COLLAGE_SCENARIOS.map((row) => (
                    <tr key={row.situation}>
                      <td className="px-5 py-4 font-medium text-gray-900">{row.situation}</td>
                      <td className="px-5 py-4">{row.whatYouGet}</td>
                      <td className="px-5 py-4">{row.fix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14 max-w-4xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              Should you save a Pinterest collage as PNG or JPG?
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-700">
              Choose <strong>PNG</strong> if your collage has transparent areas, sharp sticker edges
              or small text. Choose <strong>JPG</strong> for a smaller file when you want a solid white
              background behind any transparent corners. If Pinterest serves the collage as WebP, use
              the <strong>Save a copy as</strong> buttons below the result or open our{" "}
              <Link href={CONVERTER_TOOL.path} className="font-semibold text-brand underline underline-offset-4">
                Pinterest WebP to JPG &amp; PNG converter
              </Link>
              .
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-rose-100 bg-white">
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                <thead className="bg-rose-50 text-brand-ink">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Option</th>
                    <th className="px-5 py-4 font-semibold">Transparency</th>
                    <th className="px-5 py-4 font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100 text-gray-700">
                  {COLLAGE_FORMATS.map((row) => (
                    <tr key={row.format}>
                      <td className="px-5 py-4 font-medium text-gray-900">{row.format}</td>
                      <td className="px-5 py-4">{row.transparency}</td>
                      <td className="px-5 py-4">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14 max-w-3xl space-y-5 leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              How to save a Pinterest collage to iPhone Photos or Android Gallery
            </h2>
            <p>
              On <strong>iPhone or iPad</strong>, Safari places downloaded files in the{" "}
              <strong>Files</strong> app under <em>Downloads</em>. Open the collage in Files, tap{" "}
              <strong>Share</strong>, and choose <strong>Save Image</strong> to copy it into Photos—or
              see our full <Link href="/pinterest-downloader-iphone/">iPhone download guide</Link>.
            </p>
            <p>
              On <strong>Android</strong>, Chrome and Samsung Internet save the file into your{" "}
              <strong>Downloads</strong> folder, where Gallery or Google Photos usually indexes it
              within seconds. If it does not appear immediately, open it from the Files app or follow
              our <Link href="/pinterest-downloader-android/">Android download guide</Link>.
            </p>

            <h2 className="pt-4 text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              What this collage downloader cannot do
            </h2>
            <p>
              SavePinner downloads the published flat image Pinterest provides for one public Pin. It
              cannot export editable layers, split cutouts into separate transparent files, access
              private drafts, or combine several Pins from a board. Always save collages you created or
              have permission to use.
            </p>
            <p>
              Need another format? Return to the{" "}
              <Link href="/">Pinterest image downloader</Link>, extract a still cover with the{" "}
              <Link href={THUMBNAIL_TOOL.path}>Pinterest thumbnail downloader</Link>, or browse{" "}
              <Link href={PINTEREST_DOWNLOADER_HUB.path}>all Pinterest download tools</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer locale="en" t={t} pageKey="other" />
    </>
  );
}
