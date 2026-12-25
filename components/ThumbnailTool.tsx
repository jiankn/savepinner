"use client";

import { useState } from "react";
import type { UiMessages } from "@/lib/i18n";
import DownloaderForm from "./DownloaderForm";
import FramePicker from "./FramePicker";

export default function ThumbnailTool({ t }: { t: UiMessages }) {
  const [local, setLocal] = useState(false);
  return (
    <>
      <div role="group" aria-label="Video source" className="mb-5 inline-flex rounded-full bg-white/80 p-1 shadow-sm">
        {["Pinterest link", "MP4 on device"].map((label, i) => {
          const selected = local === (i === 1);
          return (
            <button key={label} type="button" aria-pressed={selected} onClick={() => setLocal(i === 1)}
              className={`min-h-11 rounded-full px-4 py-2 text-sm font-semibold ${selected ? "bg-brand-ink text-white" : "text-brand-ink hover:bg-rose-100"}`}>
              {label}
            </button>
          );
        })}
      </div>
      {local ? (
        <div className="rounded-2xl bg-white p-3 shadow-md"><FramePicker /></div>
      ) : (
        <DownloaderForm
          placeholder="Paste a Pinterest video or pin.it link"
          t={{ ...t, form: { ...t.form, download: "Find cover", supports: "Public Pins · No login · No added watermark" } }}
          includeVideoCover
          preferCover
        />
      )}
    </>
  );
}
