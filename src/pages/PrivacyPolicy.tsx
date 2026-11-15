import React from 'react';
import { Footer } from '../components/Footer';
import { NoticeBanner } from '../components/NoticeBanner';
import { PolicySection } from '../components/PolicySection';
import { privacyPolicySections } from '../content/privacyPolicy';
import { siteConfig } from '../config/site';

export const PrivacyPolicyPage: React.FC = () => (
  <div className="min-h-screen bg-white text-stone-800">
    <NoticeBanner />
    <main className="mx-auto w-full max-w-3xl px-5 py-8 sm:py-12">
      <article>
        <header className="mb-2 border-b border-stone-200 pb-6 text-sm leading-6 text-stone-600">
          This policy applies to Android applications published by {siteConfig.studioName}, created by {siteConfig.creatorName}.
        </header>
        <div>
          {privacyPolicySections.map((section) => <PolicySection key={section.id} section={section} />)}
        </div>
        <section className="mt-10 border-t border-stone-200 py-8 text-sm leading-6 text-stone-600">
          <h2 className="mb-2 font-semibold text-stone-900">Contact</h2>
          <p>For privacy questions, data requests, or support, visit <a href={siteConfig.urls.support} target="_blank" rel="noopener noreferrer" className="font-medium text-emerald-800 underline decoration-emerald-800/30 underline-offset-4 hover:decoration-emerald-800">{siteConfig.urls.support}</a>.</p>
        </section>
      </article>
    </main>
    <Footer />
  </div>
);
