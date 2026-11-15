# S. Tech Studio - Android Privacy & Play Store Compliance Checklist

Use this checklist for **every Android application** developed and published by **S. Tech Studio** before submitting for review on the Google Play Console.

---

## 📋 1. Core Policy URL Setup

- [ ] **Privacy Policy URL Added in Play Console:**
  - Navigate to: **Google Play Console > Select App > Policy and programs > App content > Privacy policy**.
  - Set the URL to: `https://privacy.subhanh.com/`
  - Ensure the URL loads over **HTTPS** without redirects or security warnings.
- [ ] **In-App Privacy Policy Link:**
  - Ensure the application contains a clickable "Privacy Policy" button inside the **Settings** or **About** screen.
  - The link must open `https://privacy.subhanh.com/` either in an external browser intent or a dedicated WebView.
- [ ] **In-App Support Link:**
  - Ensure the application provides a direct link to `https://support.subhanh.com` for user support, inquiries, and data deletion requests.

---

## 🛡️ 2. Google Play Data Safety Form Verification

The entries in the Google Play Data Safety form **must accurately reflect the SDKs and features integrated into your specific APK/AAB**.

### A. Advertising (Google AdMob)
*If the app contains Google AdMob:*
- [ ] **Does your app collect or share any of the required user data types?** -> **Yes**
- [ ] **Data Types to declare:**
  - **Location:** Approximate location (derived from IP address for ad localization).
  - **Device or other IDs:** Advertising ID (AAID).
  - **App info and performance:** Crash logs, diagnostics.
  - **App activity:** App interactions (ad impressions, clicks).
- [ ] **Is this data collected, shared, or both?** -> **Shared** (transmitted to Google LLC).
- [ ] **Is this data processed ephemerally?** -> Usually **No** (ad data is stored for reporting/fraud prevention).
- [ ] **Purpose:** Select **Advertising or marketing**, **Analytics**, and **Fraud prevention, security, and compliance**.

### B. Diagnostics & Crash Reporting (Firebase Crashlytics)
*If the app integrates Firebase Crashlytics:*
- [ ] **Data Types to declare:**
  - **App info and performance:** Crash logs (stack traces) and Diagnostics.
- [ ] **Is data collected or shared?** -> **Collected** (transmitted to Firebase for your developer console).
- [ ] **Purpose:** Select **Analytics** and **Developer communications / Bug fixes**.

### C. Analytics (Firebase Analytics)
*If the app integrates Firebase Analytics:*
- [ ] **Data Types to declare:**
  - **App activity:** App interactions, screen views, in-app actions.
  - **Device or other IDs:** Instance IDs.
- [ ] **Purpose:** Select **Analytics**.

### D. Push Notifications (Firebase Cloud Messaging / OneSignal)
*If the app delivers push notifications:*
- [ ] **Data Types to declare:**
  - **Device or other IDs:** Push notification registration token / Player ID.
- [ ] **Purpose:** Select **App functionality** (delivering user-requested or broadcast alerts).

### E. User Accounts & Cloud Storage (Firebase Auth / Firestore)
*If the app supports user login or cloud database syncing:*
- [ ] **Data Types to declare:**
  - **Personal info:** Email address (if using email login), User ID.
  - **User content:** Photos, files, or notes if synced to Firestore / Cloud Storage.
- [ ] **Is data encrypted in transit?** -> **Yes** (Firebase uses HTTPS/TLS).
- [ ] **Can users request data deletion?** -> **Yes** (via in-app button or `https://support.subhanh.com`).

---

## 👶 3. Target Audience & Children's Requirements

- [ ] **Target Age Groups Declared:**
  - Navigate to **App content > Target audience and content**.
  - Declare the accurate age range.
- [ ] **If target audience includes children under 13 (or under 16 in EU):**
  - [ ] App must comply with Google Play Families Policy.
  - [ ] Any integrated ad SDK must be a **Google Play Certified Families Ad SDK**.
  - [ ] Personalized advertising and behavioral tracking must be disabled programmatically.
  - [ ] Sensitive permissions (e.g. precise location, phone state) must NOT be requested.
- [ ] **If target audience is 13+ or adults only:**
  - [ ] Confirm the app is not inadvertently marketed to children (store listing graphics, screenshots, and keywords).

---

## 🔒 4. Android Device Permissions Verification

Inspect `AndroidManifest.xml` and ensure every declared permission is strictly necessary:

- [ ] `android.permission.INTERNET`: Used only if network requests, ads, notifications, or cloud sync are present.
- [ ] `android.permission.POST_NOTIFICATIONS`:
  - Required on Android 13+ (API 33).
  - Must display a clear explanation before prompting the user for permission.
- [ ] `android.permission.CAMERA`:
  - Only requested if scanning QR codes, taking photos, or document capture is a core feature.
- [ ] `android.permission.RECORD_AUDIO`:
  - Only requested if audio recording, voice notes, or speech-to-text is implemented.
- [ ] Media & Storage Permissions (`READ_MEDIA_IMAGES`, `READ_MEDIA_VIDEO`, Photo Picker):
  - Prefer the **Android Photo Picker** (does not require broad storage permissions) over legacy `READ_EXTERNAL_STORAGE`.
- [ ] Location Permissions (`ACCESS_COARSE_LOCATION`, `ACCESS_FINE_LOCATION`):
  - Do NOT declare location permissions merely for advertising. AdMob derives approximate location from the IP address automatically without requiring GPS permissions.

---

## 🗑️ 5. Account Deletion Requirements (Google Play Policy)

*If your app allows users to create an account:*

- [ ] **In-App Account Deletion:**
  - The app must provide an easily accessible option within the app (e.g., in Account Settings) to delete the account and associated data.
- [ ] **Web-Based Deletion Link:**
  - Google Play requires a public URL where users can request account and data deletion without reinstalling the app.
  - Set this URL in Google Play Console to:
    `https://support.subhanh.com` (with a note that users can submit a data deletion request).

---

## 🧪 6. Pre-Launch Verification & Testing

- [ ] **Check Privacy Policy Link inside the build:**
  - Open the installed APK on a physical Android device.
  - Tap the Privacy Policy button in Settings.
  - Verify that `https://privacy.subhanh.com/` opens smoothly and renders properly on mobile screens.
- [ ] **Check for Broken Links:**
  - Verify that the About link (`https://about.subhanh.com/`) and Support link (`https://support.subhanh.com`) work.
- [ ] **Verify No Hidden SDKs:**
  - Review your `build.gradle` (or `build.gradle.kts`) dependencies to ensure no unneeded or unmaintained tracking libraries are included.
- [ ] **Run Google Play Pre-Launch Report:**
  - Upload an AAB to the Internal Testing track.
  - Review the automated test results for crash reports, ANRs, or security vulnerabilities flagged by Google.
