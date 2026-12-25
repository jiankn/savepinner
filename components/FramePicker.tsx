"use client";

import { useEffect, useRef, useState } from "react";
import { formatBytes } from "@/lib/format";
import { readClip } from "@/lib/video-frame";

type RemoteClip = { href: string; bytes?: number };

export default function FramePicker({ remote }: { remote?: RemoteClip }) {
  const [src, setSrc] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => {
    pending.current?.abort();
    if (src) URL.revokeObjectURL(src);
  }, [src]);

  async function openRemote(clip: RemoteClip) {
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setError("");
    const timeout = window.setTimeout(() => controller.abort(), 90_000);
    try {
      const video = await readClip(await fetch(clip.href, { signal: controller.signal }));
      if (!controller.signal.aborted) setSrc(URL.createObjectURL(video));
    } catch {
      if (pending.current === controller) setError("Couldn’t load this clip. Try a saved MP4 from your device.");
    } finally {
      window.clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setLoading(false);
      }
    }
  }

  function close() {
    pending.current?.abort();
    pending.current = null;
    setLoading(false);
    setError("");
    setSrc("");
  }

  return (
    <div className="rounded-xl bg-brand-blush/60 p-4 text-center text-brand-ink">
      {src ? (
        <FrameEditor src={src} />
      ) : loading ? (
        <p role="status" className="text-sm">Loading the MP4 for frame selection…</p>
      ) : (
        <>
          {remote && (
            <button type="button" onClick={() => void openRemote(remote)}
              className="min-h-12 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-dark">
              Choose a video frame
            </button>
          )}
          <p className="mt-2 text-sm text-gray-700">
            {remote
              ? `Loads the MP4${remote.bytes ? " (" + formatBytes(remote.bytes) + ")" : " (up to 32 MB)"} only when you choose a frame.`
              : "Pick an MP4 to save a still image. Your file stays on this device."}
          </p>
          {error && <p role="alert" className="mt-2 text-sm text-red-900">{error}</p>}
          {(!remote || error) && (
            <label className="relative mt-3 inline-flex min-h-12 cursor-pointer items-center rounded-xl border border-brand bg-white px-5 text-sm font-bold text-brand focus-within:ring-2 focus-within:ring-brand">
              Open MP4 from device
              <input type="file" accept="video/mp4,.mp4" className="sr-only" onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) {
                  setError("");
                  setSrc(URL.createObjectURL(file));
                }
              }} />
            </label>
          )}
        </>
      )}
      {(src || loading) && (
        <button type="button" className="mt-2 min-h-11 text-sm font-medium text-brand underline" onClick={close}>
          {loading ? "Cancel" : "Close frame picker"}
        </button>
      )}
    </div>
  );
}

function FrameEditor({ src }: { src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [duration, setDuration] = useState(0);
  const [dimensions, setDimensions] = useState("");
  const [time, setTime] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function seek(seconds: number) {
    const player = video.current;
    if (!player) return;
    setTime(seconds);
    player.currentTime = seconds;
    setSeeking(player.seeking);
  }

  async function save(extension: "jpg" | "png") {
    const player = video.current;
    if (!player || player.seeking || player.readyState < 2 || saving) return;
    setError("");
    setSaving(true);
    const canvas = document.createElement("canvas");
    try {
      canvas.width = player.videoWidth;
      canvas.height = player.videoHeight;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas unavailable");
      context.drawImage(player, 0, 0);
      const mime = extension === "png" ? "image/png" : "image/jpeg";
      const file = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, mime, 0.94));
      if (!file || file.type !== mime) throw new Error("Encoder unavailable");
      if (!player.isConnected) return;
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(file);
      anchor.download = `savepinner-frame-${time.toFixed(2)}s.${extension}`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(anchor.href), 30_000);
    } catch {
      setError("Couldn’t save that frame. Try another moment or a smaller video.");
    } finally {
      canvas.width = canvas.height = 0;
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-lg">
      <h3 className="mb-3 font-bold">Choose a frame to save</h3>
      <video
        ref={video} src={src} muted playsInline preload="auto" aria-label="Selected frame"
        className="max-h-72 w-full rounded-xl bg-black object-contain"
        onLoadedData={({ currentTarget: player }) => {
          if (Number.isFinite(player.duration) && player.duration > 0 && player.videoWidth && player.videoHeight) {
            setDuration(player.duration);
            setDimensions(`${player.videoWidth} × ${player.videoHeight} px`);
            player.parentElement?.scrollIntoView({ block: "center" });
          } else setError("This video has no readable frames. Try another MP4.");
        }}
        onSeeked={({ currentTarget: player }) => {
          if (!player.seeking) {
            setTime(player.currentTime);
            setSeeking(false);
          }
        }}
        onError={() => {
          setDuration(0);
          setError("This browser can’t read the video. Try an H.264 MP4.");
        }}
      />
      {error && <p role="alert" className="mt-2 text-sm text-red-900">{error}</p>}
      {!duration && !error && <p role="status">Reading video…</p>}
      {duration > 0 && (
        <>
          <div className="mt-3 flex flex-wrap justify-between gap-1 text-sm font-semibold tabular-nums">
            <span>{time.toFixed(2)}s / {duration.toFixed(2)}s</span>
            <span>{dimensions}</span>
          </div>
          <input type="range" aria-label="Frame time in seconds" min={0} max={Math.max(0, duration - 0.01)}
            step={0.01} value={time} disabled={saving} onChange={(event) => seek(event.currentTarget.valueAsNumber)}
            className="h-12 w-full cursor-pointer accent-brand" />
          <div className="grid grid-cols-2 gap-2">
            {(["jpg", "png"] as const).map((format) => (
              <button type="button" key={format} disabled={seeking || saving}
                onClick={() => void save(format)}
                className="min-h-12 rounded-xl bg-brand px-2 py-2 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                Save {format.toUpperCase()}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
