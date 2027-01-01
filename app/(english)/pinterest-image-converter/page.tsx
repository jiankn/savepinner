import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ImageConverterTool from "@/components/ImageConverterTool";
import TrustBadges from "@/components/TrustBadges";
import { COLLAGE_TOOL } from "@/lib/collage-content";
import {
  CONVERTER_FORMATS,
  CONVERTER_TOOL,
  converterJsonLd,
} from "@/lib/converter-content";
import { PINTEREST_DOWNLOADER_HUB } from "@/lib/hub-content";
import { getMessages } from "@/lib/i18n";
import { OG_CARD } from "@/lib/seo";
import { THUMBNAIL_TOOL } from "@/lib/thumbnail-content";

const { path, title, description, h1 } = CONVERTER_TOOL;
const t = getMessages("en");
const social = { title, description, images: [OG_CARD] };

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: path, languages: { en: path, "x-default": path } },
  openGraph: { ...social, type: "website", siteName: "SavePinner", url: path },
  twitter: { ...social, card: "summary_large_image" },
};

export default function PinterestImageConverterPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(converterJsonLd()).replace(/</g, "\\u003c"),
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
              Save a Pinterest photo directly as JPG or PNG, or convert a saved{" "}
              <code>.webp</code> file right in your browser without uploading it.
            </p>
            <div className="mx-auto mt-6 max-w-3xl">
              <ImageConverterTool t={t} />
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
              Why do Pinterest images download as WebP?
            </h2>
            <p>
              Pinterest delivers many feed images and Pins in WebP to cut bandwidth and speed up page
              loads. While modern browsers display WebP cleanly, older image editors, print portals,
              document apps and some social tools still expect standard <strong>.jpg</strong> or{" "}
              <strong>.png</strong> files. Converting the decoded image locally solves compatibility
              immediately.
            </p>
            <p>
              You can use this page in two ways: paste a public Pin link under{" "}
              <strong>Pinterest link</strong> and choose <strong>JPG</strong> or{" "}
              <strong>PNG</strong> under <em>Save a copy as</em>, or switch to{" "}
              <strong>Image on device</strong> to convert a <code>.webp</code>, <code>.avif</code>,{" "}
              <code>.png</code> or <code>.jpg</code> file you already saved.
            </p>
          </div>

          <div className="mt-14 max-w-5xl">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              Should I convert a Pinterest WebP image to JPG or PNG?
            </h2>
            <p className="mt-4 max-w-3xl leading-7 text-gray-700">
              Pick <strong>JPG</strong> for ordinary photos, mood boards and phone wallpapers when you
              want compact files and universal compatibility. Pick <strong>PNG</strong> for graphics,
              recipes, diagrams and transparent{" "}
              <Link href={COLLAGE_TOOL.path} className="font-semibold text-brand underline underline-offset-4">
                Pinterest collages
              </Link>{" "}
              where you want sharp text or preserved transparency.
            </p>

            <div className="mt-6 overflow-x-auto rounded-2xl border border-rose-100 bg-white">
              <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
                <thead className="bg-rose-50 text-brand-ink">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Format</th>
                    <th className="px-5 py-4 font-semibold">Transparency</th>
                    <th className="px-5 py-4 font-semibold">Typical size</th>
                    <th className="px-5 py-4 font-semibold">Compatibility</th>
                    <th className="px-5 py-4 font-semibold">Best for</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-rose-100 text-gray-700">
                  {CONVERTER_FORMATS.map((row) => (
                    <tr key={row.format}>
                      <td className="px-5 py-4 font-medium text-gray-900">{row.format}</td>
                      <td className="px-5 py-4">{row.transparency}</td>
                      <td className="px-5 py-4">{row.fileSize}</td>
                      <td className="px-5 py-4">{row.compatibility}</td>
                      <td className="px-5 py-4">{row.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-14 max-w-3xl space-y-5 leading-7 text-gray-700 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4">
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-brand-ink sm:text-3xl">
              Does converting a Pinterest image upload my file or lose quality?
            </h2>
            <p>
              No upload happens in <strong>Image on device</strong> mode: your browser decodes and
              re-encodes the file locally using HTML5 Canvas at the image&apos;s exact pixel dimensions.
              JPG exports use 94% quality to keep photos crisp and compact, and fill transparent
              pixels with solid white. PNG exports are lossless and keep transparent areas intact.
            </p>
            <p>
              Keep two technical limits in mind: browser conversion supports still images up to{" "}
              <strong>12 MB</strong> and <strong>12 megapixels</strong>, and converting an animated
              WebP or GIF captures only its first frame. To keep animations intact, use the{" "}
              <Link href="/pinterest-gif-downloader/">Pinterest GIF downloader</Link> instead.
            </p>
            <p>
              Want to compare Pinterest sizes first? Open the{" "}
              <Link href="/">Pinterest image downloader</Link>, grab a video still with the{" "}
              <Link href={THUMBNAIL_TOOL.path}>Pinterest thumbnail downloader</Link>, or browse{" "}
              <Link href={PINTEREST_DOWNLOADER_HUB.path}>all Pinterest tools</Link>. Only save and
              convert content you own or have permission to use.
            </p>
          </div>
        </section>
      </main>
      <Footer locale="en" t={t} pageKey="other" />
    </>
  );
}
