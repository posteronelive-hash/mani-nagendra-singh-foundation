# Mani Nagendra Singh Foundation — Project Handover & Multi-PC Guide

This guide lets any team member or developer continue working on this website from **any computer** using GitHub, Google Drive, and Antigravity.

---

## 1. Live Production & Accounts

- **Live Website:** https://maninagendrasinghfoundation.in/
- **GitHub Repository:** https://github.com/posteronelive-hash/mani-nagendra-singh-foundation (`main` branch — auto-deploys to Hostinger)
- **Hosting Platform:** Hostinger hPanel (`maninagendrasinghfoundation.in`, Premium Web Hosting, Node.js `24.x` Web App, Framework: `Express`, Build: `npm run build`, Entry: `server.js`)
- **Firebase Project:** `grounded-benefit-h07pf` (Firestore Database ID: `ai-studio-maninagendrasing-60e4f486-6246-4ee6-86e3-49f2b0949d90`)
- **Office Admin Portal Email:** `maninagendrasinghfoundation1@gmail.com`

---

## 2. Architecture & Key Features

1. **Frontend (React 19 + Vite 8 + Tailwind CSS v4):**
   - `src/App.tsx` & `src/utils/routes.ts`: Hash-based multi-page routing (`#home`, `#about`, `#khel-mahotsav`, `#projects`, `#facebook-feed`, `#donate`, `#contact`).
   - `src/data/foundationData.ts` & `src/data/khelMahotsavData.ts`: Foundation profile, 55-work archive, 4 impact metrics, 80G bank accounts, leadership, and `FOUNDATION_HIERARCHY` (President `Shri Prahlad Singh Patel`, Secretary `Er. Sardar Singh Patel Ji`, Joint Secretary `Shri Hakam Singh Chadhar Ji`, plus all 7 committees and 2 Sainik School wings).
   - `src/components/OrganizationHierarchyTree.tsx`: Interactive animated org chart inside `#leadership` on `#about` (and `#hierarchy` on `#home`) with smooth **Interactive Tree ↔ Official Chart Image** (`/assets/org-hierarchy-chart.jpg`) switcher.
   - `src/components/ContactAndFooter.tsx` & `src/components/VisitorCounter.tsx`: Volunteer registration (`volunteerRegistrations` in Firestore), social channels (Facebook, Instagram, WhatsApp, X above the Visitor Counter), and Office Admin Portal trigger.

2. **Backend (Express + `server.ts` bundled to `server.js`):**
   - `GET /api/health`: Health check (`{"ok": true}`).
   - `GET /api/hero-video`: Streams the Maa Narmada Facebook Reel video.
   - `POST /api/ramji/chat`: Ramji AI streaming assistant powered by `@google/genai` (`server/ramjiKnowledge.ts`).
   - **Live CMS & Visual Page Builder APIs (`server/cmsStore.ts`):**
     - `GET /api/cms/content`, `GET /api/cms/session`, `POST /api/cms/login`, `POST /api/cms/logout`, `PUT /api/cms/content`
     - `POST /api/cms/upload`, `GET /api/cms/uploads`, `DELETE /api/cms/uploads/:filename`, `GET /cms-uploads/:filename`
     - Data persists outside `hbuilds/versions` in domain-level `cms-data/` so redeploys do not wipe live edits.

3. **Admin-Only Visual Editors (Hidden from Public Footer):**
   - Open `https://maninagendrasinghfoundation.in/#editor` (or `#builder`) and sign in with `ADMIN_EDITOR_PASSWORD` (set in Hostinger hPanel → Settings → Environment Variables).
   - `VisualBuilderModal.tsx`: Elementor-style split live page builder (drag-and-drop widgets, templates, Desktop/Tablet/Mobile preview, Undo/Redo).
   - `WebsiteEditorModal.tsx`: Classic CMS tabs (Hero text/contact, Stats & Bank, Events/Notices, Custom Sections, Photo Uploads, Ramji AI live knowledge, JSON backup).
   - `AdminSelectInspector.tsx`: Admin-only click-to-select element inspector (`Select to Edit` -> copies `@[component]` prompt for Antigravity chat).

---

## 3. Required `.env` Variables (Do NOT Commit to GitHub)

Create `.env` in the project root (or restore from your private Google Drive folder `Mani Nagendra Singh Foundation - Website Project/.env.backup.txt`):

```env
GEMINI_API_KEY="..."
VITE_GOOGLE_MAPS_API_KEY="..."
APP_URL="https://maninagendrasinghfoundation.in"
ADMIN_EDITOR_PASSWORD="..."
```

---

## 4. How to Run & Continue on Another Computer

1. **Get the Project:**
   - Either `git clone https://github.com/posteronelive-hash/mani-nagendra-singh-foundation.git`
   - Or download & extract `mani-nagendra-singh-foundation-full.zip` from Google Drive (`maninagendrasinghfoundation1@gmail.com`).
2. **Add `.env`** (already included if extracted from the Drive zip; add manually if cloned from GitHub).
3. **Install & Run Locally:**
   ```powershell
   npm install
   # PowerShell local dev:
   $env:NODE_ENV='development'; .\node_modules\.bin\tsx.cmd server.ts
   ```
   Open `http://localhost:3000`.
4. **Continue with Antigravity AI on the New PC:**
   - Open this folder in **Antigravity** (**Open Workspace**).
   - Start a new chat and mention `@PROJECT_HANDOVER.md` so the agent immediately knows the full architecture and deployment workflow.
5. **Deploy Updates to Live Website:**
   ```powershell
   npm run lint
   npm run build
   git add .
   git commit -m "Describe your change"
   git push origin main
   ```
   Hostinger automatically builds (`npm run build`) and restarts `server.js` on `https://maninagendrasinghfoundation.in/`.
