import React, { useEffect } from 'react';
import { Footer } from '../components/Footer';
import { NoticeBanner } from '../components/NoticeBanner';
import { siteConfig } from '../config/site';

import { PolicySection } from '../components/PolicySection';
import { microsoftPrivacySections } from '../content/microsoftPrivacy';

const effective = 'December 21, 2026';

const updated = effective;

export const MicrosoftPrivacyPolicyPage: React.FC = () => {
  useEffect(() => {
    const title = 'Microsoft App Privacy Policy | S. Tech Studio';
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'How S. Tech Studio Windows and Microsoft Store apps handle files, permissions, purchases and cloud sync. Learn how to manage access or request deletion.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://privacy.subhanh.com/microsoft-privacy');
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <NoticeBanner
        effective={effective}
        updated={updated}
        title="Microsoft App Privacy Policy"
        description={`How ${siteConfig.studioName} apps for Windows and the Microsoft Store may access files, use device permissions and sync your data.`}
      />
      <main className="mx-auto w-full max-w-3xl px-5 py-8 sm:py-12">
        <article>
          <header className="hidden print:block">
            <h1 className="text-2xl font-bold">Microsoft App Privacy Policy · {siteConfig.studioName}</h1>
            <p>Effective {effective} · Updated {updated}</p>
            <p>https://privacy.subhanh.com/microsoft-privacy</p>
          </header>
          <nav aria-label="Microsoft app privacy topics" className="no-print flex flex-wrap gap-x-5 gap-y-3 text-sm text-emerald-800 underline underline-offset-4">
            <a href="#permissions">Permissions</a>
            <a href="#storage">Storage and sync</a>
            <a href="#providers">Providers</a>
            <a href="#rights">Your rights</a>
            <a href="#requests">Request deletion or contact us</a>
          </nav>
          {microsoftPrivacySections.map(section => (
            <PolicySection key={section.id} section={section} />
          ))}
        </article>
      </main>
      <Footer privacyHref="/microsoft-privacy" />
    </div>
  );
};
