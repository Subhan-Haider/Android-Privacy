import { siteConfig } from '../config/site';
import type { PolicySection } from '../types/policy';

const sections: Omit<PolicySection, 'number'>[] = [
  {
    id: 'scope',
    title: 'Which extensions this policy covers',
    paragraphs: [
      `This policy applies to browser extensions published by ${siteConfig.studioName}, created by ${siteConfig.creatorName}, that link to this page. Features vary by extension, browser and version.`,
      'For the extension you use, check its store listing, permission prompts and settings. The examples below explain what different features can involve. A permission tells you what the browser allows. It does not tell you whether information leaves your device.',
    ],
  },
  {
    id: 'permissions',
    title: 'Permissions and website access',
    paragraphs: [
      'An extension may need temporary access to the tab where you click its icon, access to specific websites, or broader access for features that run across many sites. A feature that changes page appearance may need permission to read and change page content.',
      'Use your browser’s extension settings to review access. Where available, limit access to selected sites or allow it only when you click. Features that run automatically may stop working on restricted sites.',
    ],
    links: [{ text: 'How Chrome extension permissions work', url: 'https://developer.chrome.com/docs/extensions/develop/concepts/declare-permissions' }],
  },
  {
    id: 'content',
    title: 'Page content and selected text',
    paragraphs: [
      'A reading tool might inspect headings and text to reformat a page locally. A translation tool that uses an online service might send the selected passage and language choice to that provider. A screenshot can include anything visible in the captured area.',
      'Page content can include private messages, account details or information about other people. Check what is selected before sending content to an online service. Exclude passwords, payment details and confidential material.',
    ],
  },
  {
    id: 'tabs',
    title: 'Tabs, browsing history and bookmarks',
    paragraphs: [
      'A tab organizer may use page titles, addresses and tab identifiers to group or restore tabs. A bookmark manager may read or update saved links and folders. A history search feature may use visited addresses and visit times if granted access.',
      'Page addresses can contain search terms, document identifiers or private links. Review saved sessions and exported lists before sharing them.',
    ],
  },
  {
    id: 'device',
    title: 'Clipboard, files and notifications',
    paragraphs: [
      'Depending on the feature and permissions you enable, an extension may use browser functions beyond the current page.',
    ],
    listItems: [
      'A copy tool may write a result to the clipboard. A paste tool may read the current clipboard contents.',
      'An import tool may read a file you select. An export tool may save a copy of your settings or content to your downloads folder.',
      'A reminder may display a title or preview in a system notification. Anyone who can see your screen may see that preview.',
    ],
  },
  {
    id: 'storage',
    title: 'Local storage and browser sync',
    paragraphs: [
      'Extensions can store settings, site rules, drafts and saved items in your browser profile. A local feature can process a page on your device without sending its contents to us.',
      'If the extension uses synchronized storage and browser sync is enabled, your browser provider may transfer settings or saved items to other signed-in devices. Review your browser’s sync controls before saving private information.',
    ],
    links: [{ text: 'Chrome extension storage and sync', url: 'https://developer.chrome.com/docs/extensions/reference/api/storage' }],
  },
  {
    id: 'private',
    title: 'Private browsing and background activity',
    paragraphs: [
      'If you allow an extension in private windows, its permitted features may also access pages there. Items you save or send to a service may remain after the window closes.',
      'Features such as reminders, scheduled checks or synchronization may run while the extension popup is closed. Disable those features or turn off the extension to stop its background activity.',
    ],
  },
  {
    id: 'accounts',
    title: 'Accounts, cookies and connected services',
    paragraphs: [
      'A sign-in feature may use an email address, account identifier and session token to connect your account. An integration may use authorized cookies or tokens to retrieve or update information you request from a connected service.',
      'Check the access listed on the authorization screen. You can revoke a connection in the provider’s account settings. Previously copied data may require a separate deletion request.',
    ],
  },
  {
    id: 'providers',
    title: 'Online features and third-party providers',
    paragraphs: [
      'When a feature calls an external API, the provider may receive the submitted content, request time, IP address and technical details needed to return a result. For example, an online summary feature may send page text to an AI provider.',
      'Hosting, authentication, database or payment providers may process account records, synchronized items or subscription status for the relevant feature. Review the extension’s own notice for the providers used, what is sent and how long they keep it. Contact us before using a feature if this is unclear.',
    ],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics, analytics and advertising',
    paragraphs: [
      'If enabled, error reports may include the extension version, browser type, time of failure and error message. Usage measurements may count feature activations to help identify problems. Check the extension’s settings for reporting controls.',
      'A store listing or linked website may have separate analytics or advertising practices. Check the extension’s privacy disclosures for any advertising, data sharing or sale practices specific to that product.',
    ],
  },
  {
    id: 'sharing',
    title: 'When information may be shared',
    paragraphs: [
      'Information sent to us may be shared with providers that operate the requested feature, with recipients you choose, to investigate abuse or protect people, or to meet a legal obligation. The browser and extension store also handle installation, updates and store activity under their own policies.',
    ],
  },
  {
    id: 'retention',
    title: 'Retention, removal and deletion',
    paragraphs: [
      'Local records may remain until you clear them or remove the extension. Disabling an extension can leave its settings intact. Removing it may leave downloaded files, website data, synchronized copies and records held by online services.',
      'For records we receive, retention depends on the feature, account activity, support needs, security investigations and legal obligations. Backup copies may remain until they expire.',
    ],
    listItems: [
      'Use the extension’s reset or delete controls before uninstalling if you want to clear saved items.',
      'Review sync settings and other devices, then remove any exported files you no longer need.',
      'For server records, use account deletion controls or send a request through support.',
    ],
  },
  {
    id: 'security',
    title: 'Security and international processing',
    paragraphs: [
      'We use reasonable safeguards for information we handle. No storage or transmission method guarantees complete security. Keep your browser updated and review changes to permissions after updates.',
      'Online providers may process information outside your country. Privacy laws and transfer safeguards vary by location. Ask us about the providers and safeguards for a specific extension.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    paragraphs: [
      'Check the store listing for the intended audience and any parental permission requirements. If you believe a child sent personal information without appropriate permission, contact us with the extension name and feature so we can investigate and address deletion. Avoid including the child’s private content in your message.',
    ],
  },
  {
    id: 'rights',
    title: 'Your choices and privacy rights',
    paragraphs: [
      'Depending on where you live and which laws apply, you may request access, correction, deletion or a portable copy of your information. You may also be able to restrict or object to processing, withdraw consent, opt out of certain sharing or targeted advertising, or complain to a privacy regulator.',
      'For data held only in your browser, use the extension’s local controls. We may be unable to retrieve those records remotely.',
    ],
  },
  {
    id: 'requests',
    title: 'Contact us or request deletion',
    paragraphs: [
      'Include the extension name or store link, browser, feature, approximate date and the action you want us to take. If an account is involved, contact us from its email address where possible. Do not send passwords, session tokens or your browsing history.',
      'We may need to verify your identity before acting. If we cannot fulfill a request, we will explain why, subject to applicable law.',
    ],
    links: [{ text: 'Contact S. Tech Studio support', url: siteConfig.urls.support }],
  },
  {
    id: 'changes',
    title: 'Policy updates',
    paragraphs: [
      'We may revise this policy when permissions, features, providers or legal requirements change. The updated date above identifies the latest revision. Review any new permission prompts before allowing additional access.',
    ],
  },
];

export const extensionPrivacySections: PolicySection[] = sections.map((section, index) => ({
  ...section,
  number: index + 1,
}));
