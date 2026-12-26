"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ResolveResponse } from "@/lib/api-types";
import type { UiMessages } from "@/lib/i18n";
import { pinFromShareText } from "@/lib/pinterest/share-text";
import { trackDownload } from "@/lib/download-events";
import ErrorState from "./ErrorState";
import ResultCard from "./ResultCard";

type Phase = "idle" | "loading" | "done" | "error";

export default function DownloaderForm({
  placeholder,
  t,
  includeVideoCover = false,
  preferCover = false,
}: {
  placeholder: string;
  t: UiMessages;
  includeVideoCover?: boolean;
  preferCover?: boolean;
}) {
  const PROGRESS_STEPS = t.form.progress;
  const [url, setUrl] = useState("");
  const [phase, setPhase] = useState<Phase>("idle");
  const [progressStep, setProgressStep] = useState(0);
  const [result, setResult] = useState<ResolveResponse | null>(null);
  const [error, setError] = useState<{ code: string; message: string } | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const timersRef = useRef<number[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((timer) => window.clearTimeout(timer));
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);
  useEffect(() => {
    if (phase === "done") {
      resultRef.current?.focus({ preventScroll: true });
      const card = resultRef.current;
      if (card && card.getBoundingClientRect().bottom > window.innerHeight) {
        card.scrollIntoView({ block: "start" });
      }
    }
  }, [phase]);

  const resolve = useCallback(async () => {
    const value = pinFromShareText(url);
    setNotice(null);
    if (!url.trim()) {
      setError({ code: "EMPTY", message: t.form.emptyInput });
      setPhase("error");
      return;
    }
    if (!value) {
      trackDownload("pin_invalid");
      setError({ code: "INVALID_URL", message: t.form.invalidUrl });
      setPhase("error");
      return;
    }

    clearTimers();
    setUrl(value);
    setError(null);
    setResult(null);
    setPhase("loading");
    trackDownload("pin_submit");
    setProgressStep(0);
    timersRef.current.push(window.setTimeout(() => setProgressStep(1), 500));
    timersRef.current.push(window.setTimeout(() => setProgressStep(2), 1_500));

    try {
      const response = await fetch("/api/resolve/", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ url: value, ...(includeVideoCover ? { includeVideoCover } : {}) }),
      });
      const data = (await response.json().catch(() => null)) as
        | (ResolveResponse & { error?: { code: string; message: string } })
        | null;
      clearTimers();
      if (!response.ok || !data || data.error) {
        trackDownload("pin_error");
        setError({
          code: data?.error?.code ?? "INTERNAL_ERROR",
          message: data?.error?.message ?? t.form.serviceUnavailable,
        });
        setPhase("error");
        return;
      }
      setProgressStep(2);
      setResult(data);
      trackDownload("pin_ready");
      setPhase("done");
    } catch {
      clearTimers();
      trackDownload("pin_error");
      setError({ code: "NETWORK", message: t.form.networkError });
      setPhase("error");
    }
  }, [clearTimers, includeVideoCover, t, url]);

  function changeInput(value: string) {
    setUrl(value);
    setPhase("idle");
    setResult(null);
    setError(null);
    setNotice(null);
  }

  const onPaste = useCallback(async () => {
    setNotice(null);
    if (!navigator.clipboard?.readText) {
      setNotice(t.form.clipboardUnavailable);
      return;
    }
    try {
      const text = (await navigator.clipboard.readText()).trim();
      if (!inputRef.current || inputRef.current.disabled) return;
      if (!text) {
        setNotice(t.form.clipboardEmpty);
        return;
      }
      changeInput(pinFromShareText(text) ?? text);
      setNotice(t.form.pasted);
      inputRef.current?.focus();
    } catch {
      setNotice(t.form.clipboardDenied);
    }
  }, [t]);

  const reset = useCallback(() => {
    clearTimers();
    setUrl("");
    setResult(null);
    setError(null);
    setNotice(null);
    setProgressStep(0);
    setPhase("idle");
    inputRef.current?.focus();
  }, [clearTimers]);

  const loading = phase === "loading";

  return (
    <div className="w-full">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          void resolve();
        }}
        className="rounded-2xl bg-white p-2.5 shadow-[0_8px_24px_rgba(83,0,17,0.14)] sm:p-3"
      >
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="pin-url" className="sr-only">
            {t.form.inputLabel}
          </label>
          <input
            ref={inputRef}
            id="pin-url"
            name="url"
            type="text"
            inputMode="url"
            enterKeyHint="go"
            autoCapitalize="none"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            placeholder={placeholder}
            value={url}
            onPaste={(event) => {
              const text = event.clipboardData.getData("text");
              if (!text) return;
              event.preventDefault();
              changeInput(pinFromShareText(text) ?? text.replace(/[\r\n]+/g, " "));
            }}
            onChange={(event) => changeInput(event.target.value)}
            disabled={loading}
            className="h-14 w-full min-w-0 rounded-xl border border-rose-100 bg-brand-blush/70 px-4 text-base text-brand-ink placeholder:text-gray-600 focus:border-brand focus:bg-white focus:outline-none disabled:opacity-60 sm:flex-1"
          />
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => void onPaste()}
              disabled={loading}
              className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-gray-100 px-4 text-sm font-semibold text-gray-800 transition-colors hover:bg-gray-200 disabled:opacity-60 sm:flex-none"
            >
              <Image src="/icons/paste.png" alt="" width={19} height={19} aria-hidden="true" />
              {t.form.paste}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-14 flex-1 items-center justify-center gap-2 rounded-xl bg-brand px-6 text-sm font-semibold text-white shadow-[0_4px_8px_rgba(139,0,21,0.22)] transition-colors hover:bg-brand-dark disabled:opacity-70 sm:flex-none"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-md bg-white" aria-hidden="true">
                <Image src="/icons/download.png" alt="" width={19} height={19} />
              </span>
              {loading ? t.form.working : t.form.download}
            </button>
          </div>
        </div>

        {notice && <p className="mt-2 text-left text-xs text-gray-600" role="status">{notice}</p>}
        <p className="mt-3 text-center text-xs font-medium text-gray-600">{t.form.supports}</p>
      </form>

      {loading && (
        <div className="mx-auto mt-5 max-w-xl" role="status" aria-live="polite">
          <div className="flex gap-1.5" aria-hidden="true">
            {PROGRESS_STEPS.map((step, index) => (
              <span
                key={step}
                className={`h-1.5 flex-1 rounded-full ${index <= progressStep ? "bg-brand" : "bg-red-200"}`}
              />
            ))}
          </div>
          <p className="mt-2 text-sm font-medium text-red-950">{PROGRESS_STEPS[progressStep]}</p>
        </div>
      )}

      {phase === "done" && result && (
        <div ref={resultRef} tabIndex={-1} className="mt-6 scroll-mt-20 rounded-2xl focus:outline-none">
          <ResultCard result={result} download={result.download} t={t} onReset={reset}
            allowFrames={includeVideoCover} preferCover={preferCover} />
        </div>
      )}
      {phase === "error" && error && (
        <div className="mt-6">
          <ErrorState code={error.code} message={error.message} t={t} onRetry={() => void resolve()} onReset={reset} />
        </div>
      )}
    </div>
  );
}
