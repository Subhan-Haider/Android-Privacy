import { siteConfig } from '../config/site';
import type { PolicySection } from '../types/policy';

const sections: Omit<PolicySection, 'number'>[] = [
  {
    id: 'scope',
    title: 'Which websites this policy covers',
    paragraphs: [
      `This policy covers websites operated by ${siteConfig.studioName}, created by ${siteConfig.creatorName}, that link to this page. Each website offers different features. Read the notice beside a form or feature for details about the information it needs and the providers involved.`,
      'The Android policy explains what happens inside our apps. If an app opens one of our websites, this policy also applies to your activity on that website.',
    ],
    links: [{ text: 'Android privacy policy', url: siteConfig.urls.privacy }],
  },
  {
    id: 'portal',
    title: 'When you read this policy',
    paragraphs: [
      'You can read and print these pages without signing in or completing a form. This portal loads fonts from Google Fonts. Your browser connects to Google to request the files, which can reveal your IP address and browser details.',
      'The portal’s page code does not set advertising cookies or include analytics scripts. The host can still receive connection details. Following the support link opens a separate website.',
    ],
    links: [{ text: 'Google Privacy Policy', url: 'https://policies.google.com/privacy' }],
  },
  {
    id: 'logs',
    title: 'Connection logs and diagnostics',
    paragraphs: [
      'Even if you only read a page, the host, content delivery network or firewall may record your IP address, request time, page address, referring page, browser, device type and response status. An IP address can suggest a general location.',
      'These records help deliver pages, investigate outages, detect automated abuse and keep accounts secure. Error reporting tools may also receive the steps leading to a failure and technical details about the browser.',
    ],
  },
  {
    id: 'submissions',
    title: 'Messages, bookings and uploads',
    paragraphs: [
      'When you contact us, we use your name, reply address, message and attachments to investigate and respond. A booking form may also ask for a preferred time and contact number to arrange the appointment.',
      'An upload feature may send the selected file and its metadata to a server for storage or processing. Photos can contain location information. Remove private details you do not intend to share and leave optional fields blank if you prefer.',
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts and sign-in',
    paragraphs: [
      'On sites with accounts, we may use an email address, account identifier, profile details and sign-in records to authenticate you, restore access and associate saved work with your account. If you choose an external sign-in provider, it may share the profile fields shown on its authorization screen.',
      'Signing out ends your session on that browser. To remove saved account information, use the account deletion option if available or contact support.',
    ],
  },
  {
    id: 'payments',
    title: 'Orders and payments',
    paragraphs: [
      'On a site that accepts payments, a payment provider may collect billing and payment details at checkout. The site may receive an order number, amount, payment status and transaction reference to confirm purchases, issue refunds and maintain records. Never send card details through a support form.',
    ],
  },
  {
    id: 'storage',
    title: 'Cookies, local storage and offline use',
    paragraphs: [
      'Cookies can keep you signed in, remember consent choices or help detect abuse. Browser storage can hold preferences, drafts or cached files for offline use. A draft saved locally may be synchronized with a server when you reconnect if the feature supports syncing.',
      'You can block cookies or clear site data in your browser. This may sign you out, erase local drafts or reset preferences. Clearing browser data does not remove copies already sent to a server or prevent connections to external resources.',
    ],
  },
  {
    id: 'permissions',
    title: 'Browser permissions and notifications',
    paragraphs: [
      'A map may ask for your precise location. A recording feature may request camera or microphone access. If you enable push notifications, a delivery service may use a subscription identifier to route alerts to your browser.',
      'You can decline a prompt or revoke access in the browser’s site settings. The related feature may stop working. Revoking permission prevents future access through that permission but leaves previous submissions in place.',
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics and advertising',
    paragraphs: [
      'Where enabled, analytics tools may use page views, clicks, visit duration, referral sources and browser identifiers to measure traffic and find features that are difficult to use.',
      'Advertising partners may use cookies, pixels or identifiers to measure ad views and clicks. Personalized ads may draw on activity across sites. Contextual ads can use the page you are viewing.',
      'Check the site’s privacy settings for participating providers and available choices. Where consent is required, optional tracking needs your permission. You can revisit available settings to change your choice.',
    ],
  },
  {
    id: 'providers',
    title: 'Hosting, Firebase and other service providers',
    paragraphs: [
      'Some sites run on our infrastructure. Others use outside providers to deliver pages, filter spam, send email or store content. The information a provider receives depends on the service the website uses.',
    ],
    listItems: [
      'Firebase Hosting may handle page requests and network details.',
      'Firebase Authentication may process sign-in details and account identifiers.',
      'Cloud Firestore, Realtime Database or Cloud Storage may hold saved preferences, messages and uploaded files.',
      'Analytics and performance services may process usage events, load times and errors.',
    ],
    links: [{ text: 'Privacy and security in Firebase', url: 'https://firebase.google.com/support/privacy' }],
  },
  {
    id: 'external',
    title: 'Embedded content, APIs and external links',
    paragraphs: [
      'Embedded videos, maps and fonts can connect your browser to another provider as the page loads. A search or lookup tool may send your query to an external service to return results. The provider may receive connection details and any information included in the request.',
      'When you follow an external link, the destination’s privacy policy explains how it handles your visit.',
    ],
  },
  {
    id: 'sharing',
    title: 'When information may be shared',
    paragraphs: [
      'We may share information with providers that operate or secure a feature, with recipients you select, to protect people or the service from harm, or to comply with legal obligations. If you post a public comment, other visitors may copy it before you remove it.',
    ],
  },
  {
    id: 'purposes',
    title: 'Reasons for processing information',
    paragraphs: [
      'Where a legal basis is required, the basis depends on the activity. Examples include performing a contract to fulfill an order, meeting legal recordkeeping duties, obtaining consent for optional tracking, or pursuing a legitimate interest in preventing fraud where your rights do not override that interest.',
    ],
  },
  {
    id: 'retention',
    title: 'How long information is kept',
    paragraphs: [
      'We keep information for as long as reasonably needed for its purpose. This depends on how long an account remains active, whether a support issue or dispute is open, the time needed to investigate security events and any legal recordkeeping duties.',
      'After deletion, copies may remain in backups until those backups expire. Provider retention periods vary. Contact us about the specific site and record if you need more detail.',
    ],
  },
  {
    id: 'security',
    title: 'Security and international transfers',
    paragraphs: [
      'We use reasonable safeguards appropriate to the service. No online system can guarantee complete security. If you suspect someone has accessed your account, contact support promptly and avoid sending passwords or verification codes.',
      'Hosting, storage and support providers may process information outside your country, where privacy laws may differ. Applicable transfer safeguards depend on the countries and providers involved. You can ask us where a particular site processes your information and which safeguards apply.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    paragraphs: [
      'The intended audience varies by website. Check the site for age requirements and parental permission instructions. If you believe a child shared personal information without appropriate permission, contact support with the website address and the feature involved so we can investigate and address removal. Avoid repeating the child’s private details in your first message.',
    ],
  },
  {
    id: 'rights',
    title: 'Privacy rights by region',
    paragraphs: [
      'Your rights depend on where you live, which laws apply to the website and how the information is used. You may also be able to complain to a privacy regulator.',
    ],
    listItems: [
      'Canada - Under PIPEDA or applicable provincial laws, you may ask what information we hold, how we use or disclose it, and request corrections.',
      'European Economic Area and United Kingdom - Where the GDPR or UK GDPR applies, you may request access, correction, erasure, restriction or portability, object to certain uses and withdraw consent for future processing.',
      'California and other US states - Depending on applicable law, you may have rights to know, correct or delete information and opt out of sales, certain sharing or targeted advertising. California also provides qualifying consumers with rights to limit certain uses of sensitive information and exercise their rights without discrimination.',
    ],
    links: [
      { text: 'Canadian privacy guidance', url: 'https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/p_principle/principles/p_access/' },
      { text: 'European Commission privacy rights', url: 'https://commission.europa.eu/law/law-topic/data-protection/information-individuals_en' },
      { text: 'California privacy rights', url: 'https://www.oag.ca.gov/privacy/ccpa' },
    ],
  },
  {
    id: 'requests',
    title: 'Request a copy, correction or deletion',
    paragraphs: [
      'Send support the website address, the feature you used, an approximate date and what you want us to do. For an account request, use the email associated with that account if possible.',
      'We may need to verify your identity and locate the relevant records. If we cannot fulfill all or part of your request, we will explain why, subject to applicable law.',
    ],
    links: [{ text: 'Contact S. Tech Studio support', url: siteConfig.urls.support }],
  },
  {
    id: 'changes',
    title: 'Changes to this policy',
    paragraphs: [
      'We may revise this policy as features, providers or legal requirements change. The updated date at the top of this page identifies the latest revision.',
    ],
  },
];

export const websitePrivacySections: PolicySection[] = sections.map((section, index) => ({
  ...section,
  number: index + 1,
}));
