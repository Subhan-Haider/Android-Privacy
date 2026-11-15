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
          {/* Formal Legal Document Header for Print Only */}
          <div className="hidden print:block border-b border-stone-300 pb-4 mb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              {siteConfig.studioName}
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-stone-950 mt-1">
              Privacy Policy
            </h1>
            <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
              This policy applies universally to Android applications developed and published by {siteConfig.studioName}, created by {siteConfig.creatorName}.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-stone-500 border-t border-stone-200 pt-2">
              <span>Effective Date: <strong className="text-stone-700">{siteConfig.dates.effectiveDate}</strong></span>
              <span>Last Updated: <strong className="text-stone-700">{siteConfig.dates.lastUpdated}</strong></span>
              <span>Official Portal: <strong className="text-stone-700">{siteConfig.urls.privacy}</strong></span>
            </div>
          </div>

          {/* Screen-only subtitle */}
          <header className="no-print mb-2 border-b border-stone-200 pb-6 text-sm leading-6 text-stone-600">
            This policy applies to Android applications published by {siteConfig.studioName}, created by {siteConfig.creatorName}.
          </header>

          {/* Policy Sections */}
          <div>
            {privacyPolicySections.map((section) => (
              <PolicySection key={section.id} section={section} />
            ))}
          </div>

          {/* Contact Footer */}
          <section className="mt-10 border-t border-stone-200 py-8 text-sm leading-6 text-stone-600">
            <h2 className="mb-2 font-semibold text-stone-900">Contact</h2>
            <p>
              For privacy questions, data requests, or support, visit{' '}
              <a
                href={siteConfig.urls.support}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-emerald-800 underline decoration-emerald-800/30 underline-offset-4 hover:decoration-emerald-800"
              >
                {siteConfig.urls.support}
              </a>
              .
            </p>
          </section>
      </article>
    </main>
    <Footer />
  </div>
);
