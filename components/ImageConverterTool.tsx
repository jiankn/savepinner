"use client";

import { useState } from "react";
import type { UiMessages } from "@/lib/i18n";
import DownloaderForm from "./DownloaderForm";
import LocalImageConverter from "./LocalImageConverter";

export default function ImageConverterTool({ t }: { t: UiMessages }) {
  const [local, setLocal] = useState(false);

  return (
    <>
      <div
        role="group"
        aria-label="Image source"
        className="mb-5 inline-flex rounded-full bg-white/80 p-1 shadow-sm"
      >
        {["Pinterest link", "Image on device"].map((label, i) => {
          const selected = local === (i === 1);
          return (
            <button
              key={label}
              type="button"
              aria-pressed={selected}
              onClick={() => setLocal(i === 1)}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ${
                selected ? "bg-brand-ink text-white" : "text-brand-ink hover:bg-rose-100"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {local ? (
        <div className="rounded-2xl bg-white p-3 shadow-md">
          <LocalImageConverter />
        </div>
      ) : (
        <DownloaderForm
          placeholder="Paste a public Pinterest Pin or pin.it link"
          t={{
            ...t,
            form: {
              ...t.form,
              download: "Fetch image",
              supports: "Paste a Pin link to download Original or save a JPG / PNG copy",
            },
          }}
        />
      )}
    </>
  );
}
