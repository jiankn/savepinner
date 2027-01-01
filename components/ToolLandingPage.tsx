import Link from "next/link";
import DownloaderForm from "./DownloaderForm";
import Faq from "./Faq";
import Guide from "./Guide";
import Footer from "./Footer";
import Header from "./Header";
import HowTo from "./HowTo";
import RelatedTools from "./RelatedTools";
import TrustBadges from "./TrustBadges";
import WhyChoose from "./WhyChoose";
import { COLLAGE_TOOL } from "@/lib/collage-content";
import { CONVERTER_TOOL } from "@/lib/converter-content";
import { getMessages, HREFLANG } from "@/lib/i18n";
import { HUB_BACKLINK_COPY, PINTEREST_DOWNLOADER_HUB } from "@/lib/hub-content";
import type { ToolPageContent } from "@/lib/page-content";
import { getPageJsonLd } from "@/lib/seo";
import { THUMBNAIL_TOOL } from "@/lib/thumbnail-content";
import ImageSizeExamples from "./ImageSizeExamples";

export default function ToolLandingPage({ content }: { content: ToolPageContent }) {
  const jsonLd = getPageJsonLd(content);
  const t = getMessages(content.locale);
  const isTranslated = content.locale !== "en";
  const pageKey = content.slug === "home" || content.slug === "video" ? content.slug : "other";
  const hubLink = content.locale === "en" ? HUB_BACKLINK_COPY[content.slug] : null;
  const showThumbnails = !isTranslated && (content.slug === "home" || content.slug === "video");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Header locale={content.locale} t={t} />
      {/* The document element stays lang="en"; this wrapper gives assistive
          tech the right pronunciation for translated pages. */}
      <main id="main-content" className="flex-1" lang={isTranslated ? HREFLANG[content.locale] : undefined}>
        <section className="aurora-hero">
          <div className="mx-auto w-full max-w-5xl px-4 pb-14 pt-8 text-center sm:px-6 sm:pb-24 sm:pt-16 lg:pb-28 lg:pt-20">
            <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-[-0.035em] text-brand-ink text-balance sm:text-5xl lg:text-6xl">
              {content.h1}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-6 text-red-950/80 text-pretty sm:mt-5 sm:text-xl sm:leading-8">
              {content.subtitle}
            </p>
            <div className="mx-auto mt-6 max-w-3xl sm:mt-9">
              <DownloaderForm
                placeholder={content.placeholder}
                t={t}
                includeVideoCover={showThumbnails}
              />
              {content.slug === "home" && (content.locale === "en" || content.locale === "es") && (
                <details className="mx-auto mt-3 max-w-xl rounded-xl bg-white/95 px-4 text-left text-sm text-brand-ink">
                  <summary className="cursor-pointer py-3 font-semibold">
                    {content.locale === "es" ? "Cómo guardar un collage completo" : "How to save a whole Pinterest collage"}
                  </summary>
                  <p className="pb-4 leading-6">
                    {content.locale === "es"
                      ? "Copia el enlace del collage publicado. Si solo ves un recorte en la vista previa, vuelve al diseño completo y toca Compartir. Elige Original si aparece. Las marcas que ya tiene el diseño se conservan."
                      : (
                        <>
                          Copy the published collage’s own Share link. If the preview shows just one cutout, go back to the whole layout and copy its link. Choose Original when available. We add no watermark and keep any marks already in the image.{" "}
                          <Link href={COLLAGE_TOOL.path} className="font-semibold text-brand underline underline-offset-4">
                            Open the Pinterest collage downloader
                          </Link>
                          .
                        </>
                      )}
                  </p>
                </details>
              )}
              {showThumbnails && (
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <Link href={THUMBNAIL_TOOL.path}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-5 py-2 text-sm font-semibold text-brand-ink shadow-sm hover:bg-white hover:underline">
                    Pinterest thumbnail downloader
                    <span aria-hidden="true">→</span>
                  </Link>
                  {content.slug === "home" && (
                    <>
                      <Link href={COLLAGE_TOOL.path}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-5 py-2 text-sm font-semibold text-brand-ink shadow-sm hover:bg-white hover:underline">
                        Pinterest collage downloader
                        <span aria-hidden="true">→</span>
                      </Link>
                      <Link href={CONVERTER_TOOL.path}
                        className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/95 px-5 py-2 text-sm font-semibold text-brand-ink shadow-sm hover:bg-white hover:underline">
                        WebP to JPG &amp; PNG converter
                        <span aria-hidden="true">→</span>
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
        <section className="bg-white">
          <div className="mx-auto w-full max-w-6xl border-b border-rose-100 px-4 py-8 sm:px-6 sm:py-10">
            <TrustBadges t={t} />
          </div>
        </section>
        <HowTo content={content} t={t} />
        {!isTranslated && content.slug === "home" && <ImageSizeExamples />}
        {content.slug === "home" && <WhyChoose t={t} />}
        {content.sections && <Guide sections={content.sections} />}
        <Faq items={content.faq} heading={t.faqHeading} />
        {hubLink && (
          <section className="bg-brand-blush/60">
            <div className="mx-auto max-w-4xl px-4 py-8 text-center text-base leading-7 text-gray-700 sm:px-6 sm:py-10">
              {hubLink.before}{" "}
              <Link
                href={PINTEREST_DOWNLOADER_HUB.path}
                className="font-semibold text-brand underline underline-offset-4"
              >
                {hubLink.anchor}
              </Link>{" "}
              {hubLink.after}
            </div>
          </section>
        )}
        <RelatedTools tools={content.related} heading={t.relatedHeading} />
      </main>
      <Footer locale={content.locale} t={t} pageKey={pageKey} />
    </>
  );
}
