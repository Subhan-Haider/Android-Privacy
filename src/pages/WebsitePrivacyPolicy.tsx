import React, { useEffect } from 'react';
import { Footer } from '../components/Footer';
import { NoticeBanner } from '../components/NoticeBanner';
import { siteConfig } from '../config/site';

import { PolicySection } from '../components/PolicySection';
import { websitePrivacySections } from '../content/websitePrivacy';

const updated = 'December 21, 2026';

export const WebsitePrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    const title = 'Website Privacy Policy | S. Tech Studio';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'How S. Tech Studio websites may handle connection logs, information you submit, cookies, hosting, Firebase, and other service providers.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://privacy.subhanh.com/website-privacy');
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <NoticeBanner
        updated={updated}
        title="Website Privacy Policy"
        description={`How ${siteConfig.studioName} websites may handle information when you visit or contact us.`}
      />
      <main className="mx-auto w-full max-w-3xl px-5 py-8 sm:py-12">
        <article>
          <header className="hidden print:block">
            <h1 className="text-2xl font-bold">Website Privacy Policy · {siteConfig.studioName}</h1>
            <p>Effective {siteConfig.dates.effectiveDate} · Updated {updated}</p>
            <p>https://privacy.subhanh.com/website-privacy</p>
          </header>
          <nav aria-label="Website privacy topics" className="no-print flex flex-wrap gap-x-5 gap-y-3 text-sm text-emerald-800 underline underline-offset-4">
            <a href="#portal">This portal</a>
            <a href="#storage">Cookies</a>
            <a href="#providers">Providers</a>
            <a href="#rights">Your rights</a>
            <a href="#requests">Request deletion or contact us</a>
          </nav>
          {websitePrivacySections.map(section => (
            <PolicySection key={section.id} section={section} />
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
};

