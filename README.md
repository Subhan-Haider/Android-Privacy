<p align="center">
  <img src="public/favicon.svg" width="72" alt="S. Tech Studio shield">
</p>

<h1 align="center">S. Tech Studio · Privacy & Terms</h1>

<p align="center">
  Privacy policies for websites, Android apps, browser extensions and Windows apps.
</p>

<p align="center">
  <a href="https://privacy.subhanh.com/"><strong>Open the policy portal</strong></a>
  &nbsp; · &nbsp; <a href="https://privacy.subhanh.com/terms">Terms of Use</a>
  &nbsp; · &nbsp; <a href="https://support.subhanh.com">Privacy requests</a>
</p>

[![Policy homepage with four product cards and links to privacy policies and terms](docs/screenshots/home.png)](https://privacy.subhanh.com/)

## Find a policy

Use the direct link for your product in its settings, help page or store listing. Each card also links to the shared Terms of Use.

| Product | Privacy policy | Topics |
| --- | --- | --- |
| Website | [Website privacy](https://privacy.subhanh.com/website-privacy) | Cookies, hosting, forms and browser storage |
| Android | [Android privacy](https://privacy.subhanh.com/privacy) | Device permissions, Firebase, advertising and notifications |
| Browser extension | [Extension privacy](https://privacy.subhanh.com/extension-privacy) | Website access, selected text, browsing history and sync |
| Microsoft app | [Microsoft app privacy](https://privacy.subhanh.com/microsoft-privacy) | Windows permissions, files, OneDrive and Store purchases |

## Inside a policy

Use the topic links to jump to a section, or choose **Print** to print the document or save a PDF. The examples below show the extension and Microsoft app pages in narrow windows.

<p align="center">
  <a href="docs/screenshots/extension.png"><img src="docs/screenshots/extension.png" width="47%" alt="Extension policy showing permission shortcuts and the scope of coverage"></a>
  &nbsp;
  <a href="docs/screenshots/windows.png"><img src="docs/screenshots/windows.png" width="47%" alt="Windows app policy showing support links and the Microsoft Privacy Statement"></a>
</p>

## Run locally

The site uses React, TypeScript, Tailwind CSS and Vite. Use Node.js 22.12 or newer with npm.

```sh
git clone https://github.com/Subhan-Haider/Android-Privacy.git
cd Android-Privacy
npm ci
npm run dev
```

Open the local URL printed by Vite, usually [localhost:5173](http://localhost:5173).

| Command | Purpose |
| --- | --- |
| `npm run lint` | Check the source with Oxlint |
| `npm run build` | Type-check the project and generate `dist/` |
| `npm run preview` | Serve the latest production build locally |

## Update a policy

1. **Check the product first.** Confirm which permissions, providers and storage features the current release uses. Review the product-specific notice alongside the central policy.
2. **Edit the corresponding source.** Keep section IDs stable so saved links still work.

   | Document | Content | Page |
   | --- | --- | --- |
   | Website | [websitePrivacy.ts](src/content/websitePrivacy.ts) | [WebsitePrivacyPolicy.tsx](src/pages/WebsitePrivacyPolicy.tsx) |
   | Android | [privacyPolicy.ts](src/content/privacyPolicy.ts) | [PrivacyPolicy.tsx](src/pages/PrivacyPolicy.tsx) |
   | Browser extension | [extensionPrivacy.ts](src/content/extensionPrivacy.ts) | [ExtensionPrivacyPolicy.tsx](src/pages/ExtensionPrivacyPolicy.tsx) |
   | Microsoft app | [microsoftPrivacy.ts](src/content/microsoftPrivacy.ts) | [MicrosoftPrivacyPolicy.tsx](src/pages/MicrosoftPrivacyPolicy.tsx) |
   | Terms | [termsOfUse.ts](src/content/termsOfUse.ts) | [TermsOfUse.tsx](src/pages/TermsOfUse.tsx) |

3. **Review dates and links.** Check the page and [shared configuration](src/config/site.ts) for the effective and updated dates. Update the relevant entry in the [sitemap](public/sitemap.xml).
4. **Preview the result.** Check the homepage card, direct URL, section links, support destination and print preview. Run lint and build before publishing.

For a new product, add a page to [the router](src/App.tsx), a card to [the homepage](src/pages/LandingPage.tsx) and an entry to the sitemap. Store README previews in [docs/screenshots](docs/screenshots).

## Deploy

Publish the contents of `dist/` at the domain root. The React app reads the URL path, so the server must return `index.html` when a visitor opens a policy URL directly.

| Host | Routing configuration |
| --- | --- |
| Vercel | [vercel.json](vercel.json) |
| Netlify or another host supporting redirect files | [public/_redirects](public/_redirects) |
| Nginx | [nginx.conf](nginx.conf) |

After deployment, open each policy URL in a new tab and refresh. If a direct link returns 404, check the host’s fallback rule. If it opens the homepage, compare the URL with the paths in the router.

## Further reading

- [Project guide](PROJECT_GUIDE.md) for the original Android portal architecture
- [Privacy checklist](PRIVACY_COMPLIANCE_CHECKLIST.md) for Android release reviews

---

© 2026 S. Tech Studio. All rights reserved. Created by [Subhan Haider](https://about.subhanh.com/).
