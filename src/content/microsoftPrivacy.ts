import { siteConfig } from '../config/site';
import type { PolicySection } from '../types/policy';

const sections: Omit<PolicySection, 'number'>[] = [
  {
    id: 'scope',
    title: 'Apps covered by this policy',
    paragraphs: [
      `This policy covers Windows and Microsoft Store apps published by ${siteConfig.studioName}, created by ${siteConfig.creatorName}, that link to this page. It describes our handling of information. Microsoft separately explains how it operates Windows, the Store and Microsoft accounts.`,
      'Features differ across apps and versions. Check the publisher, product listing, in-app notices and settings for the features in your copy. The examples below describe possible uses of information across our apps.',
    ],
    links: [{ text: 'Microsoft Privacy Statement', url: 'https://privacy.microsoft.com/privacystatement' }],
  },
  {
    id: 'local',
    title: 'Working offline on your device',
    paragraphs: [
      'An offline tool can open a document, edit an image or run a calculation entirely on your device. When processing stays on your device, we do not receive the contents through that operation.',
      'Other activity may still use the internet. For example, the Store may check for updates, or a folder you save to may sync through OneDrive.',
    ],
  },
  {
    id: 'files',
    title: 'Files, folders and clipboard',
    paragraphs: [
      'An app may read the contents, names, paths and metadata of files you open. A folder-based feature may scan multiple files to create thumbnails, build an index or process a batch. Saving an edit can change the original or create a new copy.',
      'Copy and paste features may read or write clipboard content. Check what you paste before saving or sharing it. Photos, documents and file paths can reveal locations, author names or your Windows username.',
    ],
  },
  {
    id: 'permissions',
    title: 'Windows permissions and device access',
    paragraphs: [
      'Review the app’s own settings and the app permissions under Privacy & security in Windows Settings. Windows controls vary by version and app type. Some desktop apps have broader access and may lack individual permission switches.',
      'Turning off access can prevent the related feature from working. It does not remove recordings, files or other information already saved.',
    ],
    listItems: [
      'Camera and microphone access can support scanning, voice input and recording.',
      'Location access can provide nearby results. A network provider may also infer an approximate region from an IP address.',
      'Screen capture can include visible messages, documents and notifications. Review the capture area before starting.',
      'Bluetooth or local network access can help discover nearby devices and transfer selected files.',
    ],
    links: [
      { text: 'Microsoft guide to app permissions', url: 'https://support.microsoft.com/en-us/windows/apps/app-permissions' },
      { text: 'Windows desktop apps and privacy', url: 'https://support.microsoft.com/en-gb/windows/privacy/windows-desktop-apps-and-privacy' },
    ],
  },
  {
    id: 'accounts',
    title: 'Microsoft sign-in and connected accounts',
    paragraphs: [
      'If you choose Microsoft sign-in, the app may receive an account identifier, display name, email address and tokens that keep you signed in. Additional permissions may allow a feature to access files or other resources in your account.',
      'Review the requested access before connecting. Signing out, revoking a connection and deleting previously imported information are separate actions. Work or school administrators may manage access and retention for organization accounts.',
    ],
  },
  {
    id: 'storage',
    title: 'App storage, backups and cloud sync',
    paragraphs: [
      'An app may keep preferences, drafts, recent file lists, temporary files and cached previews in your Windows profile. These records help restore a session or reopen recent work.',
      'If you enable cloud features, saved items and settings may pass through a provider such as OneDrive to your other devices. Windows or a backup tool may also copy files independently of the app. Check the destination folder and sharing settings before saving sensitive work.',
    ],
  },
  {
    id: 'providers',
    title: 'Online tools and service providers',
    paragraphs: [
      'An online feature may send the content it needs to a server. For example, cloud transcription may send an audio recording to a speech provider. An AI feature may send a prompt, selected text or an attached file to a model provider to generate a response.',
      'Hosts and service providers may receive your IP address, request time, app version and error details. Embedded sign-in or help pages may also use cookies to maintain a session or remember preferences.',
      'Check the feature notice for the provider, content sent and retention terms. If those details are unclear, contact us before submitting confidential material.',
    ],
  },
  {
    id: 'store',
    title: 'Microsoft Store purchases and licensing',
    paragraphs: [
      'When you install or purchase through the Microsoft Store, Microsoft handles the Store transaction under its own privacy terms. An app may check a product identifier, license status, subscription expiry or purchase confirmation to unlock paid features and restore purchases.',
      'Use the billing provider’s account controls to manage subscriptions. Uninstalling an app does not by itself cancel a subscription.',
    ],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics and usage analytics',
    paragraphs: [
      'Windows and the Store may provide developers with reports about installations, crashes and performance. An app with its own reporting tools may also record device type, operating system version, feature use, load times and error codes to identify failures and improve reliability.',
      'Logs can contain file paths or fragments of content. Review reports before attaching them to a support request. Check both Windows and the app for available diagnostic controls.',
    ],
  },
  {
    id: 'ads',
    title: 'Advertising and identifiers',
    paragraphs: [
      'In an ad-supported app, an advertising provider may process ad views, clicks, IP addresses, device details and an advertising identifier where available. Providers may use these details to deliver ads, measure performance or detect fraud.',
      'Review the app’s consent options and Windows advertising settings. Limiting use of an advertising identifier may still leave contextual ads visible.',
    ],
  },
  {
    id: 'background',
    title: 'Notifications and background tasks',
    paragraphs: [
      'Reminders, scheduled backups and sync tasks may run after you close the main window. A notification service may use a delivery identifier to send alerts. Message previews can appear on a shared screen or lock screen.',
      'Check the app’s scheduling options and Windows notification and startup settings. Disabling a notification may leave the underlying task running.',
    ],
  },
  {
    id: 'sharing',
    title: 'Support and information sharing',
    paragraphs: [
      'If you contact us, we use your reply address, message and attachments to investigate the issue and respond. Remove unrelated personal information from screenshots and logs.',
      'We may share relevant information with providers that host or support a feature, with recipients you choose, to investigate abuse or protect people, or when required by law. Files sent to another person may remain in their possession after you delete your copy.',
    ],
  },
  {
    id: 'retention',
    title: 'Retention, reset and removal',
    paragraphs: [
      'Local data may remain until you clear it, reset the app or uninstall it. Exported documents, synced folders and backups can survive removal. A reset may permanently erase unsaved work, so save anything you want to keep first.',
      'For data we receive, retention depends on the life of the account, the time needed to resolve a support or security issue, and any legal recordkeeping obligations. Backup copies may remain until they expire.',
    ],
    listItems: [
      'Use the app’s delete controls to remove saved records and clear recent items.',
      'Review cloud copies before deleting synced files. A deletion may propagate to other devices.',
      'Use account deletion controls or contact support for records held by S. Tech Studio.',
    ],
  },
  {
    id: 'security',
    title: 'Security and international transfers',
    paragraphs: [
      'We use reasonable safeguards for information we handle. No system can guarantee complete security. Keep Windows and your apps updated and protect your device account, especially on a shared computer.',
      'Cloud and support providers may process data outside your country. Laws and transfer safeguards vary by location. Contact us for details about the services used by a specific app.',
    ],
  },
  {
    id: 'children',
    title: 'Children’s privacy',
    paragraphs: [
      'Check the app listing for its intended audience and any parental permission instructions. If you believe a child sent personal information without appropriate permission, tell us the app name and feature so we can investigate and address removal. Avoid sending the child’s private content in your initial message.',
    ],
  },
  {
    id: 'rights',
    title: 'Privacy rights and choices',
    paragraphs: [
      'Depending on your region and applicable law, you may request access, correction, deletion or a portable copy of your information. You may also be able to restrict or object to processing, withdraw consent, opt out of certain sharing or targeted advertising, or complain to a privacy regulator.',
      'Use the app’s local controls for information stored only on your device. For Microsoft account activity, review the controls Microsoft provides.',
    ],
    links: [{ text: 'Microsoft privacy dashboard', url: 'https://account.microsoft.com/privacy' }],
  },
  {
    id: 'requests',
    title: 'Contact us or request deletion',
    paragraphs: [
      'Send us the app name or Store link, feature, approximate date and what you want us to do. If the request concerns an account, use the associated email address if possible. Never send passwords, security codes or payment card details.',
      'We may need to verify your identity and locate the records. If we cannot fulfill your request, we will explain why, subject to applicable law.',
    ],
    links: [{ text: 'Contact S. Tech Studio support', url: siteConfig.urls.support }],
  },
  {
    id: 'changes',
    title: 'Policy updates',
    paragraphs: [
      'We may revise this policy when app features, providers or legal requirements change. The updated date above identifies the latest revision.',
    ],
  },
];

export const microsoftPrivacySections: PolicySection[] = sections.map((section, index) => ({
  ...section,
  number: index + 1,
}));
