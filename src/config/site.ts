export interface SiteConfig {
  studioName: string;
  creatorName: string;
  urls: {
    privacy: string;
    about: string;
    support: string;
  };
  dates: {
    effectiveDate: string;
    lastUpdated: string;
    copyrightYear: string;
  };
  meta: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
}

export const siteConfig: SiteConfig = {
  studioName: 'S. Tech Studio',
  creatorName: 'Subhan Haider',
  urls: {
    privacy: 'https://privacy.subhanh.com/privacy',
    about: 'https://about.subhanh.com/',
    support: 'https://support.subhanh.com',
  },
  dates: {
    effectiveDate: 'November 15, 2026',
    lastUpdated: 'December 15, 2026',
    copyrightYear: '2026',
  },
  meta: {
    title: 'Privacy Policy | S. Tech Studio',
    description:
      'Read the Privacy Policy for Android applications developed by S. Tech Studio. Learn how application information, advertising services, Firebase, OneSignal, and third-party technologies may process data.',
    ogTitle: 'Privacy Policy – S. Tech Studio',
    ogDescription:
      'Learn about privacy, data handling, advertising, notifications, and third-party services used in S. Tech Studio applications.',
  },
};
