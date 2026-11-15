# S. Tech Studio - Universal Android Privacy Policy Website

Official central, production-ready, reusable Privacy Policy website for all Android applications developed and published by **S. Tech Studio** (created by **Subhan Haider**).

- **Canonical Website URL:** [https://privacy.subhanh.com/](https://privacy.subhanh.com/)
- **Official About Website:** [https://about.subhanh.com/](https://about.subhanh.com/)
- **Official Support Portal:** [https://support.subhanh.com](https://support.subhanh.com)
- **Effective & Last Updated Date:** November 15, 2026

---

## 1. Project Overview

This project provides one central, legally cautious, beautifully designed Privacy Policy website for all mobile applications published by **S. Tech Studio**.

Instead of writing, publishing, and updating separate privacy policies for every individual Android application, this single website acts as the central source of truth for:
- Google Play Console store listings.
- In-app "Settings" and "About" screens.
- User data deletion and privacy rights requests.
- Legal compliance across global jurisdictions (GDPR, CCPA/CPRA, Canadian PIPEDA, COPPA, Google Play Families Policy).

The policy is written using accurate, flexible phrasing:
> *"Depending on the application, its features, permissions, configuration, and integrated third-party services, certain information may be collected, accessed, stored, or processed."*

It explicitly distinguishes between offline utility apps (which process information locally on device) and cloud-connected apps (which integrate AdMob, Firebase, or OneSignal).

---

## 2. Technologies Used

- **React 19:** Modern component-based architecture for clean separation of concerns and reusable UI elements.
- **TypeScript (Strict Mode):** Type-safe data structures preventing broken anchors or missing policy metadata.
- **Vite 6:** Rapid local development server and optimized static asset bundler.
- **Tailwind CSS 3.4:** Clean, utility-first styling with dedicated responsive breakpoints and `@media print` rules.
- **Lucide React:** Minimal, lightweight SVG iconography.
- **Standard Static Hosting:** Generates pure static HTML, CSS, and JS with zero runtime server or database dependencies.

---

## 3. Installation & Local Development

### Prerequisites
- **Node.js:** v18.0.0 or higher (Node v20+ recommended)
- **npm:** v9.0.0 or higher

### Step-by-Step Commands

```bash
# 1. Clone or navigate to the project directory
cd c:\Users\shah_\Videos\Websites\privicy

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```
Open your browser and navigate to `http://localhost:5173/` to view the live site.

---

## 4. Production Build

To compile the application into static files ready for deployment:

```bash
npm run build
```

This executes:
1. `tsc -b`: Validates all TypeScript types with zero errors.
2. `vite build`: Bundles and minifies assets into the `dist/` directory.

To test the compiled production build locally:
```bash
npm run preview
```

---

## 5. Project Structure

```text
privicy/
├── public/
│   ├── _redirects              # Static SPA fallback rule
│   ├── favicon.svg             # Minimalist emerald privacy shield icon
│   ├── robots.txt              # Search engine instructions
│   └── sitemap.xml             # XML sitemap pointing to https://privacy.subhanh.com/
├── src/
│   ├── config/
│   │   └── site.ts             # Developer info, URLs, dates, and SEO metadata
│   ├── content/
│   │   └── privacyPolicy.ts    # Complete content of all 31 policy sections
│   ├── types/
│   │   └── policy.ts           # TypeScript interfaces for sections, links, callouts
│   ├── hooks/
│   │   ├── useActiveSection.ts # IntersectionObserver active section tracking
│   │   └── usePolicySearch.ts  # In-browser client-side search engine
│   ├── components/
│   │   ├── Header.tsx          # Sticky desktop header with mobile hamburger menu
│   │   ├── Footer.tsx          # Studio attribution, copyright, and support notice
│   │   ├── TableOfContents.tsx # Sticky TOC with section indicators
│   │   ├── PolicySearch.tsx    # Search input and snippet popover
│   │   ├── PolicySection.tsx   # Section renderer with subsections and links
│   │   ├── BackToTop.tsx       # Floating scroll-to-top button
│   │   ├── CopyLinkButton.tsx  # Direct URL hash clipboard copier
│   │   └── NoticeBanner.tsx    # Header banner with metadata badges and print button
│   ├── pages/
│   │   └── PrivacyPolicy.tsx   # Two-column documentation layout
│   ├── index.css               # Tailwind directives and print styling
│   ├── App.tsx                 # Root application component
│   └── main.tsx                # React application entry point
├── PROJECT_GUIDE.md            # Detailed educational architecture guide
├── PRIVACY_COMPLIANCE_CHECKLIST.md # Step-by-step checklist for Play Store app submissions
├── nginx.conf                  # Production Nginx reverse-proxy configuration
├── vercel.json                 # Vercel deployment and security header rules
├── tailwind.config.js          # Tailwind styling configuration
└── package.json                # Project dependencies and npm scripts
```

---

## 6. Website Configuration

All global variables, URLs, and timestamps are centralized in `src/config/site.ts`:

```typescript
export const siteConfig = {
  studioName: 'S. Tech Studio',
  creatorName: 'Subhan Haider',
  urls: {
    privacy: 'https://privacy.subhanh.com/',
    about: 'https://about.subhanh.com/',
    support: 'https://support.subhanh.com',
  },
  dates: {
    effectiveDate: 'November 15, 2026',
    lastUpdated: 'November 15, 2026',
    copyrightYear: '2026',
  },
};
```
Whenever you edit these values, the banner, metadata, footer, and legal references update automatically across the entire website.

---

## 7. Policy Content Editing

All 31 sections are maintained in `src/content/privacyPolicy.ts`.

### Adding a New Section
Add a new object to the `privacyPolicySections` array:
```typescript
{
  id: 'new-service',
  number: 32,
  title: 'New Service Integration',
  shortTitle: 'New Service',
  paragraphs: [
    'Explanation of how the new service handles data...',
  ],
  listItems: [
    'Data item 1',
    'Data item 2',
  ],
  links: [
    { text: 'Official Documentation', url: 'https://example.com/docs' }
  ]
}
```
The Table of Contents, Search engine, and Section navigation will automatically include Section 32 without any additional code changes.

---

## 8. Third-Party Services Covered

The policy provides explicit, legally accurate sections for all standard Android services:
- **Google AdMob:** Advertising identifiers (AAID), personalized vs. non-personalized ads, user ad controls.
- **Firebase Cloud Messaging (FCM):** Push notification device tokens and delivery telemetry.
- **Firebase Crashlytics:** Stack traces, device state at crash time, and diagnostics.
- **Firebase Analytics:** App events, screen views, and user engagement metrics.
- **Firebase Authentication:** Secure email/password and Google Sign-In identity management.
- **Cloud Firestore & Realtime Database:** Cloud data storage and real-time syncing.
- **Firebase Performance Monitoring:** App startup latency and network request diagnostics.
- **Firebase Remote Config:** Feature flags and dynamic configuration.
- **Firebase App Check:** Play Integrity backend abuse prevention.
- **OneSignal:** Push notification orchestration and subscription IDs.
- **Third-Party APIs:** External query processing (weather, maps, etc.).

---

## 9. Production Deployment Guide

The compiled website consists of static files in the `dist/` directory.

### Deploying to Cloudflare Pages / Netlify / Vercel
1. Push this repository to GitHub or GitLab.
2. In your hosting dashboard, create a new project from your repository.
3. Configure build settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. The site will deploy in under 30 seconds.

### Deploying to a Self-Hosted VPS (Nginx)
1. Run `npm run build`.
2. Transfer the contents of `dist/` to `/var/www/privacy.subhanh.com/dist`.
3. Use the provided [nginx.conf](file:///c:/Users/shah_/Videos/Websites/privicy/nginx.conf) configuration for SSL, compression, and HTTP/2.

---

## 10. Custom Domain & DNS Setup

To connect **`privacy.subhanh.com`**:
1. Log in to your DNS provider (e.g. Cloudflare, Namecheap, GoDaddy).
2. Add a DNS record:
   - **Type:** `CNAME`
   - **Name / Host:** `privacy`
   - **Target / Value:** Your hosting provider endpoint (e.g., `<your-project>.pages.dev` or `<your-app>.vercel.app`).
3. If using a custom VPS, add an **A record**:
   - **Type:** `A`
   - **Name:** `privacy`
   - **Value:** `Your Server IP Address`
4. Enable **Automatic HTTPS / SSL** in your host settings.

---

## 11. Troubleshooting

| Issue | Cause | Solution |
|---|---|---|
| Build error `verbatimModuleSyntax` | Importing a TypeScript type as a regular JavaScript value | Use `import type { ... } from '...'` |
| Anchor link jumps incorrectly | Fixed header overlapping content | Sections include `scroll-mt-24` Tailwind offset |
| Changes to `site.ts` not showing | Stale development cache | Restart dev server with `npm run dev` or run `npm run build` |
| Print layout includes menus | `@media print` rules overridden | Check that `no-print` class is present on header/aside elements |

---

## 12. Additional Guides

- 📖 **Detailed Architecture Guide:** Read [PROJECT_GUIDE.md](file:///c:/Users/shah_/Videos/Websites/privicy/PROJECT_GUIDE.md) to understand how every component works.
- ✅ **Google Play Submission Checklist:** Follow [PRIVACY_COMPLIANCE_CHECKLIST.md](file:///c:/Users/shah_/Videos/Websites/privicy/PRIVACY_COMPLIANCE_CHECKLIST.md) before publishing any APK or AAB.

---

## 📄 License & Attribution
© 2026 S. Tech Studio. All rights reserved.  
Created by **Subhan Haider**.
