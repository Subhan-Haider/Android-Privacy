# S. Tech Studio - Privacy Policy Website Project Guide

Welcome to the comprehensive, beginner-friendly architecture guide for the **S. Tech Studio Privacy Policy Website** ([https://privacy.subhanh.com/](https://privacy.subhanh.com/)).

This guide is written for you to understand how every part of this website works, why each technology was chosen, how data flows through the application, and how to maintain and extend it in the future.

---

## Table of Contents
1. [What We Built and Why](#1-what-we-built-and-why)
2. [Why We Chose This Technology Stack](#2-why-we-chose-this-technology-stack)
3. [Architecture and How the Website Works](#3-architecture-and-how-the-website-works)
4. [In-Depth Feature Breakdown](#4-in-depth-feature-breakdown)
5. [Understanding Third-Party Services in Android](#5-understanding-third-party-services-in-android)
6. [Data Collection Explained for Beginners](#6-data-collection-explained-for-beginners)
7. [Directory and Code Structure](#7-directory-and-code-structure)
8. [Step-by-Step Maintenance Guide](#8-step-by-step-maintenance-guide)

---

## 1. What We Built and Why

### The Problem
When you develop and publish multiple Android apps on the Google Play Store, Google requires an active, accessible, and accurate **Privacy Policy URL** for each application. 
- If you create separate privacy policies for every single app, you have to write, host, and maintain dozens of different pages.
- Whenever privacy laws change (e.g., GDPR, CCPA, Canadian PIPEDA, or Google Play policies), updating dozens of separate documents is time-consuming and error-prone.
- If you use generic generator tools, the wording is often inaccurate, claiming either that you "never collect any data" (which is false if you use AdMob, crash reporters, or push notifications) or claiming that you collect everything (which scares users).

### The Solution: A Privacy Policy Website
We built a centralized, professional, single-source Privacy Policy portal hosted at `https://privacy.subhanh.com/`.
- It covers all current and future Android applications published by **S. Tech Studio** (created by **Subhan Haider**).
- It uses accurate, flexible, and legally cautious phrasing:
  > *"Depending on the application, its features, permissions, configuration, and integrated third-party services, certain information may be collected, accessed, stored, or processed."*
- It explicitly differentiates between offline utilities (which process data locally on the phone) and cloud-connected apps (which utilize Firebase, OneSignal, or Google AdMob).
- It provides a single canonical URL you can paste into every Google Play Console listing and inside every Android application's settings screen.

---

## 2. Why We Chose This Technology Stack

The website uses **React 19**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Lucide React**. Here is why each technology was selected:

### 1. React (Component-Based Architecture)
- **Why:** Instead of writing one massive HTML file of several thousand lines where making a small change to a button requires editing 30 places, React lets us break the site into small, self-contained, reusable building blocks called **Components** (e.g., `Header`, `Footer`, `TableOfContents`, `PolicySection`, `CopyLinkButton`).
- **Benefit:** If you want to change how external links or copy buttons look, you change them in one file, and every section updates automatically.

### 2. TypeScript (Strict Type Safety)
- **Why:** TypeScript adds strict rules (types) on top of JavaScript. It requires us to define the exact shape of our data.
- **Benefit:** In our project, every policy section is defined in `src/types/policy.ts`. If you write a section and accidentally forget a required title or ID, TypeScript flags the mistake before the code ever builds. This prevents broken links and runtime crashes.

### 3. Vite (Next-Generation Build Tool)
- **Why:** Vite is a lightning-fast build tool and development server. Traditional tools like Webpack take seconds or minutes to re-bundle when you save a file. Vite updates in milliseconds.
- **Benefit:** Running `npm run build` bundles your entire website into pure, highly optimized static HTML, CSS, and JavaScript files in the `dist/` directory that can be hosted anywhere for pennies or completely free.

### 4. Tailwind CSS (Utility-First Styling)
- **Why:** Instead of maintaining messy, separate `.css` files with hundreds of custom class names, Tailwind provides utility classes directly in the markup (e.g., `text-slate-900`, `bg-white`, `border-slate-200`, `p-4`).
- **Benefit:** It ensures visual consistency, zero styling conflicts, and strips out every single unused CSS class in the production build, keeping the stylesheet under 25 kB.

### 5. Lucide React (Minimalist Iconography)
- **Why:** Lightweight, accessible SVG icons (`ShieldCheck`, `Lock`, `Search`, `Printer`, `ExternalLink`) that render crisp vectors on any screen resolution without slowing down page load times.

---

## 3. Architecture and How the Website Works

### The Core Concept: Separation of Content and UI
In poorly designed websites, text and layout are tangled together. If you change a sentence, you risk breaking the HTML structure.

In this project, **the policy content is completely separated from the user interface**:
1. **The Content Layer (`src/content/privacyPolicy.ts`):** A clean TypeScript data array containing all 31 sections. Each section has an ID, section number, title, paragraphs, list items, subsections, and external links.
2. **The Presentation Layer (`src/components/`):** React components that read this data array and render it with clean typography, borders, badges, and responsive containers.
3. **The Configuration Layer (`src/config/site.ts`):** Stores developer names, URLs, effective dates, and metadata. Changing a date here updates the banner, footer, and legal text across the entire site.

```
[src/config/site.ts] ----+
                         |---> [src/pages/PrivacyPolicy.tsx] ---> [HTML Browser Render]
[src/content/privacyPolicy.ts] -+
```

---

## 4. In-Depth Feature Breakdown

### A. Sticky Table of Contents & Active Section Tracking
- **File:** `src/components/TableOfContents.tsx` & `src/hooks/useActiveSection.ts`
- **How it works:**
  - On desktop, the Table of Contents stays pinned on the left side of the screen (`sticky top-20`) while the user scrolls through the 31 sections on the right.
  - The custom React hook `useActiveSection` uses the browser's native `IntersectionObserver` API. As you scroll, the browser monitors which section heading enters the top portion of the screen and highlights that section in emerald green with a checkmark.
  - On mobile devices, the Table of Contents collapses into a compact accordion button at the top of the content so it does not block reading.

### B. Client-Side Search Engine
- **File:** `src/components/PolicySearch.tsx` & `src/hooks/usePolicySearch.ts`
- **How it works:**
  - When the user types a word (e.g. "AdMob", "delete", "camera"), the hook filters through the section titles, subsections, paragraphs, and list items in memory.
  - It extracts a 60-character contextual snippet showing exactly where the word appears.
  - Clicking any search result smoothly scrolls the page directly to that section and updates the URL hash.
  - **Privacy Advantage:** Search operates entirely inside the user's browser memory. Zero search queries are sent to external servers or analytics providers.

### C. Direct Section Anchor Links & Copy Buttons
- **File:** `src/components/CopyLinkButton.tsx`
- **How it works:**
  - Every section heading has a direct anchor (such as `#google-admob` or `#data-deletion`).
  - Clicking the "Copy link" button copies the full URL (`https://privacy.subhanh.com/#google-admob`) directly to the user's clipboard using the modern `navigator.clipboard` API (with a safe fallback for older browsers).
  - The button turns green and says "Copied!" for 2 seconds to give visual feedback.

### D. Print Privacy Policy Functionality
- **File:** `src/components/NoticeBanner.tsx` & `src/index.css`
- **How it works:**
  - The header banner includes a "Print Policy" button that calls `window.print()`.
  - In `src/index.css`, dedicated `@media print` rules automatically hide the website header, navigation menu, search bar, back-to-top button, and interactive pills.
  - Links print cleanly with their destination URLs in parentheses, providing an official document suitable for legal archives, store compliance, or offline reading.

### E. Back to Top Button
- **File:** `src/components/BackToTop.tsx`
- **How it works:**
  - An event listener checks `window.pageYOffset`.
  - If the user scrolls down more than 400 pixels, a small, elegant floating button appears in the bottom right corner.
  - Clicking it smoothly scrolls the page back to the top.

---

## 5. Understanding Third-Party Services in Android

Here is a practical breakdown of every major third-party library mentioned in the policy:

| Service | Category | What it does | Typical Data Processed |
|---|---|---|---|
| **Google AdMob** | Advertising | Displays banner, interstitial, or rewarded video ads in free applications | IP address, Advertising ID (AAID), ad impressions/clicks, device model |
| **Firebase Cloud Messaging (FCM)** | Notifications | Delivers push notifications and in-app alerts from cloud to device | Device registration token, delivery telemetry |
| **Firebase Crashlytics** | Diagnostics | Automatically logs crash dumps and stack traces when app encounters an error | Stack traces, device OS version, RAM state at crash |
| **Firebase Analytics** | Analytics | Measures app feature usage, button clicks, and screen retention | Aggregated events, session duration, device model |
| **Firebase Authentication** | Identity | Manages user login with Email/Password or Google Sign-In | User UID, email address, authentication timestamps |
| **Cloud Firestore** | Cloud Database | Stores structured user data (e.g., notes, documents, user settings) | User-entered content, timestamps, account UID |
| **Firebase Realtime Database** | Cloud Database | Low-latency real-time JSON sync between multiple devices | Real-time game state, live messages, collaborative data |
| **Firebase Performance** | Performance | Measures app startup duration and network HTTP request latency | Network request durations, frame rendering metrics |
| **Firebase Remote Config** | Configuration | Modifies in-app variables and feature flags without publishing new APK | Config parameter fetch timestamps, app version |
| **Firebase App Check** | Security | Protects backend APIs by verifying the app is authentic and unmodified | Play Integrity attestation tokens |
| **OneSignal** | Notifications | Cross-platform push notification management and user segmenting | OneSignal Player ID, FCM push token, notification open events |

---

## 6. Data Collection Explained for Beginners

To maintain legal accuracy, you must understand the distinction between different types of data handling:

### 1. Data Processed Locally on the User's Device
- **Example:** A photo editor resizing an image, a PDF reader displaying a document, or a calculator performing math.
- **Where it goes:** Nowhere. It stays in the phone's RAM and internal storage. S. Tech Studio never sees it.
- **Policy Statement:** Emphasized in Section 6 ("Local Processing and Offline Functionality").

### 2. Data Collected Directly by S. Tech Studio
- **Example:** When a user visits `https://support.subhanh.com` and sends an email asking for assistance, or types their name into an app with account registration.
- **Where it goes:** Directly to S. Tech Studio support channels or authorized cloud databases.
- **Policy Statement:** Covered in Section 4 ("User-Provided Information") and Section 15 ("How We Use Information").

### 3. Data Collected Automatically by Third-Party SDKs
- **Example:** An ad network (AdMob) reading the Google Advertising ID to show relevant ads, or a crash logger (Crashlytics) recording a stack trace.
- **Key Insight:** Even though you, the developer, never receive or store the user's IP address on a personal computer, the **SDK code running inside your app transmitted it to Google's servers**. Therefore, you are legally required to disclose it in both your Privacy Policy and Google Play Data Safety form!

---

## 7. Directory and Code Structure

```
src/
├── config/
│   └── site.ts           <- Change studio name, creator name, dates, URLs here.
├── content/
│   └── privacyPolicy.ts  <- The entire text of all 31 policy sections lives here.
├── types/
│   └── policy.ts         <- TypeScript interfaces ensuring data is formatted correctly.
├── hooks/
│   ├── useActiveSection.ts <- Detects which section is visible as you scroll.
│   └── usePolicySearch.ts  <- Searches through the policy text instantly.
├── components/
│   ├── Header.tsx        <- Top navigation bar with logo and external links.
│   ├── Footer.tsx        <- Copyright, creator attribution, and legal notice.
│   ├── TableOfContents.tsx <- Left-hand navigation list.
│   ├── PolicySearch.tsx  <- Search bar input and search results popover.
│   ├── PolicySection.tsx <- Renders a single section with subsections and links.
│   ├── NoticeBanner.tsx  <- Top hero banner showing effective date and print button.
│   ├── BackToTop.tsx     <- Floating scroll-to-top button.
│   └── CopyLinkButton.tsx<- Clipboard copy button for section anchors.
├── pages/
│   └── PrivacyPolicy.tsx <- Combines all components into the responsive layout.
├── index.css             <- Tailwind setup and print media styles.
├── App.tsx               <- Mounts the PrivacyPolicy page.
└── main.tsx              <- Initializes React into the HTML root element.
```

---

## 8. Step-by-Step Maintenance Guide

### How to Change the "Last Updated" Date
Open `src/config/site.ts`:
```typescript
export const siteConfig = {
  // ...
  dates: {
    effectiveDate: 'November 15, 2026',
    lastUpdated: 'December 1, 2026', // <-- Change this date
    copyrightYear: '2026',
  },
};
```
Save the file and run `npm run build`. The date will automatically update across the top banner, the footer, and all document headers.

### How to Edit an Existing Policy Section
Open `src/content/privacyPolicy.ts`, find the section by its `id` (e.g. `'google-admob'`), and edit the text inside the `paragraphs` array or `listItems` array.

### How to Add a New Policy Section
In `src/content/privacyPolicy.ts`, append a new object to the `privacyPolicySections` array:
```typescript
{
  id: 'new-feature',
  number: 32,
  title: 'New Feature Disclosure',
  shortTitle: 'New Feature',
  paragraphs: [
    'Explanation of the new feature and data handling practices...',
  ],
  listItems: [
    'Specific detail 1',
    'Specific detail 2',
  ],
}
```
The Table of Contents, Search engine, and Section navigation will automatically recognize and include Section 32 without any additional code changes!
