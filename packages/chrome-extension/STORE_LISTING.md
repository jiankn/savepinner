# SavePinner Chrome Extension — Chrome Web Store Listing & Release Guide

## 1. Local test (Chrome / Edge)
1. Open `chrome://extensions` (or `edge://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select `packages/chrome-extension`.
4. Open any public Pinterest Pin page (`https://www.pinterest.com/pin/.../`) and click the SavePinner toolbar icon.

## 2. Build upload zip for Chrome Web Store
Run from the repo root:
```bash
node scripts/package-extension.mjs
```
Output: `tmp/savepinner-chrome-extension.zip` (excludes this markdown guide).

## 3. Chrome Web Store metadata (copy & paste)
- **Name (≤ 75 chars):** `SavePinner — Pinterest Image, Video & Collage Helper`
- **Summary (≤ 132 chars):** `Preview and save public Pinterest images, videos, GIFs, collages and video covers in one click—no login, no added watermark.` (124 chars)
- **Category:** Productivity (or Photos / Workflow & Planning)
- **Language:** English
- **Homepage URL:** `https://savepinner.com/`
- **Support URL:** `https://savepinner.com/contact/`
- **Privacy Policy URL:** `https://savepinner.com/privacy/`

### Full Description
```text
SavePinner checks public Pinterest Pin links and shows the verified image sizes, MP4 videos, GIFs and video covers available for that Pin—right from your browser toolbar.

WHAT IT DOES
• Auto-detects the current Pinterest Pin page when you click the toolbar icon
• Paste any public pinterest.com/pin/ link, country domain or pin.it short link
• Compare Original, 736x, 564x and 236x photo sizes before saving
• Save public MP4 videos and separate video cover images when Pinterest provides them
• Quick access to SavePinner's browser-only WebP to JPG/PNG converter, Collage Downloader and Video Frame Picker

PRIVACY & MINIMAL PERMISSIONS
• Uses activeTab only—SavePinner never reads your browsing history or tabs in the background
• No Pinterest login, account, email or password required
• Does not access private boards, secret Pins or deleted content

INDEPENDENCE & RIGHTS
SavePinner is an independent tool and is not affiliated with, sponsored by or endorsed by Pinterest. Only download content you own, have permission to use, or may lawfully save.
```

## 4. Permission Justifications (for Web Store review form)
- **`activeTab`**: Needed solely when the user explicitly clicks the SavePinner toolbar button so the popup can read the current tab's URL and pre-fill it if it is a public Pinterest Pin. No background tab reading occurs.
- **Host permission (`https://savepinner.com/*`)**: Needed solely to send the user-selected public Pin URL to `https://savepinner.com/api/resolve/` so the popup can display verified download options directly without leaving the page.
- **Data usage**: Does not collect, sell or transfer personal data, browsing history, or account credentials. Only the single public Pin URL submitted by the user is sent on demand to `savepinner.com`.
