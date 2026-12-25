import { validateInputUrl } from "./validate-url";

/** Keep the caption and tracking parameters on the device. Never guess between links. */
export function pinFromShareText(text: string): string | null {
  if (text.length > 8192) return null;
  const links = text.match(/https?:\/\//gi);
  if (links?.length !== 1) return null;
  const match = text.match(/(?:^|[\s\u200b("'<【（“：📌])(https:\/\/[^\s\u200b<>"'“”]+)/iu);
  if (!match) return null;
  try {
    return validateInputUrl(match[1].replace(/[.,!?;:，。！？、）)\]】]+$/u, "")).url;
  } catch {
    return null;
  }
}
