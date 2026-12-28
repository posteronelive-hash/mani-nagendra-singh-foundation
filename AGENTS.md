---
description: Editorial, attribution, UX, and publishing guidelines for the Mani Nagendra Singh Foundation website.
---

# Mani Nagendra Singh Foundation — Project Rules

*Repository: `posteronelive-hash/mani-nagendra-singh-foundation` · Live Site: `https://maninagendrasinghfoundation.in/` (auto-deploys from `main`).*

## "Facebook Check Karo" Automated Workflow (Desktop & Mobile/Remote)
Whenever the user says **"Facebook check karo"** / **"फेसबुक चेक करो"** (or asks to check Facebook for new Foundation posts — including via remote/mobile Antigravity):
1. Open `https://www.facebook.com/PatelJalamSingh` using the `browser` subagent (`Model: "flash"`).
   - If running in a cloud environment where Facebook requires login or shows an anti-bot/CAPTCHA gate, stop immediately and politely ask the user to paste the post text and upload the photos (never bypass login or CAPTCHAs).
2. Inspect the latest posts related to **Mani Nagendra Singh Foundation** (Narsingh Khel Mahotsav, Sewa Saptah, sports, Kavi Sammelan, social/medical camps, inaugurations, school programs, etc.) that are **not yet** on the website. If no new Foundation-related post exists, report that clearly without duplicating content.
3. Expand `"See more"` / `"और देखें"`, capture the verbatim post text + canonical URL, and step through the photo gallery to collect ALL full-resolution `scontent` image URLs straight from the DOM.
4. Download photos locally into `public/assets/<event>/` (verify byte sizes, discard any broken/22-byte `URL signature mismatch` files and renumber cleanly).
5. Visually inspect the downloaded photos against `public/assets/aistudio/02_Shri_Jalam_Singh_Patel_1ff52aeb.webp` and explicitly credit **पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल** whenever he appears (even if omitted in the post text).
6. Update the website data/components (using the swipeable portal-based `PhotoLightbox` for gallery photos, `shareWithImage.ts` for WhatsApp sharing, exact calendar dates with no `"आज"`/`"कल"`, no invented winners/scores, and update `server/ramjiKnowledge.ts`).
7. Run lint and build (`npm run lint` and `npm run build`; use `npm.cmd` on Windows PowerShell), stage ONLY explicitly named files (never `.env` or unrelated `package-lock.json` diffs), commit cleanly, and push to `origin main`.
8. Reply concisely in Hindi/Hinglish with the event summary, downloaded photo count, commit hash, and live URL (`https://maninagendrasinghfoundation.in/`).

## Event & Facebook Post Attribution
- **Primary Facebook Source:** Posts fetched from `https://www.facebook.com/PatelJalamSingh` belong to **पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल** (`Former Minister of State Hon’ble Shri Jalam Singh Ji Patel`).
- **Implicit Credit Rule (Important):** Because the posts are published from Shri Jalam Singh Ji Patel's own Facebook ID, his post text often omits his own name even though he leads/attends these programs. Whenever updating any event from his Facebook posts **and he appears in the photos**, explicitly credit him by full respectful title and name (**पूर्व राज्य मंत्री माननीय श्री जालम सिंह जी पटेल** / **Former Minister of State Hon’ble Shri Jalam Singh Ji Patel**) in the post summary and relevant photo captions.
- **Official Portrait Reference (for visual matching):** `public/assets/aistudio/02_Shri_Jalam_Singh_Patel_1ff52aeb.webp`.
- **Respectful Naming:** Never write `"स्व."` before **श्री मणिनागेंद्र सिंह पटेल ('मोनू भैया')** / **Shri Mani Nagendra Singh Patel ('Monu Bhaiya')**.

## Content Accuracy & Date Hygiene
- **No Relative Dates:** Never write `"आज"` (today) or `"कल"` (yesterday/tomorrow) inside persisted website copy; always use exact calendar dates (e.g., `25 दिसंबर 2026`).
- **No Invented Results:** Never invent winners, runners-up, scores, or prize amounts. If results are pending, state clearly that the official list will be updated shortly.
- **Local Assets:** Always download Facebook photos locally into `public/assets/<event>/` rather than referencing expiring `fbcdn.net` signed URLs.
- **Video Embeds:** Never embed raw `facebook.com/share/...` URLs directly in `<iframe>` tags; resolve canonical video URLs first.

## Established Website & UX Conventions
- **Photo Lightbox:** All event photos and posters must open in the full-screen swipeable portal-based `PhotoLightbox` (`src/components/PhotoLightbox.tsx`) with smooth slide animation and mobile touch swipe support.
- **WhatsApp Sharing:** Use `src/utils/shareWithImage.ts` so event posters/photos attach alongside text on mobile (with download + WhatsApp fallback on desktop).
- **Tournament Lifecycle Status:** `KhelTournament` statuses automatically transition in IST using `startDate` and `endDate` (`upcoming` → `ongoing` → `completed`). Active tournaments belong under **Current / Ongoing ("वर्तमान में जारी")**, not Upcoming.
- **Navigation & Modals:** Browser refresh resets to Home at top (after welcome popup); direct shared event deep-links (`#monu-bhaiya-jayanti`, `#kavi-sammelan`, `#blood-physio`, `#tennis-cricket`, `#khel-mahotsav/<id>`) skip the welcome popup and open straight to the event modal. Avoid `transform` with `animation-fill-mode: both` on ancestors of `position: fixed` modals.
- **Admin Routes:** Keep `#editor` / `#builder` working, but keep the Office Admin Portal button hidden from the public footer.
- **AI Assistant:** Always keep `server/ramjiKnowledge.ts` in sync when adding or updating events, schedules, winners, or venues.
- **Living Chronological Archive (`INITIATIVES_ARCHIVE`):** Whenever any program is completed (Narsingh Khel Mahotsav, birth anniversary events, social/medical camps, inaugurations, school programs, etc.), **always append it** to `INITIATIVES_ARCHIVE` in `src/data/foundationData.ts` with the next sequential `serialNo`. **Never hardcode `55`** in headings or labels — always use **"क्रमवार जनकल्याणकारी प्रकल्प एवं कार्यक्रम"** and dynamic `INITIATIVES_ARCHIVE.length`.

## Build, Git & Verification
- Always run `npm run lint` (`tsc --noEmit`) and `npm run build` (`vite build && esbuild server.ts`) before committing and pushing to `origin main`.
- On Windows PowerShell, use `npm.cmd` (not `npm.ps1`) and set `GIT_TERMINAL_PROMPT=0` / `GCM_INTERACTIVE=never` when pushing.
- Always stage explicitly named files (never `git add .` blindly), and do not commit `.env` or unrelated `package-lock.json` diffs.
- Respond to the user in concise, natural Hindi / Hinglish matching their style.
