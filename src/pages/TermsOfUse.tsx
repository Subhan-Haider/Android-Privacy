import React, { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '../components/Footer';
import { NoticeBanner } from '../components/NoticeBanner';
import { PolicySection } from '../components/PolicySection';
import { termsOfUseSections } from '../content/termsOfUse';
import { siteConfig } from '../config/site';

const title = 'Terms of Use | S. Tech Studio';
const description = 'Terms for using Android applications published by S. Tech Studio.';
const canonicalUrl = 'https://privacy.subhanh.com/terms';

export const TermsOfUsePage: React.FC = () => {
  useEffect(() => {
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
    document.querySelector('meta[name="twitter:url"]')?.setAttribute('content', canonicalUrl);
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);
  }, []);

  return (
    <div className="min-h-screen bg-white text-stone-800">
      <NoticeBanner
        title="Clear terms for using this site and our apps."
        description={"These Terms explain the basic rules for using this website and Android applications published by " + siteConfig.studioName + "."}
      />
      <main className="mx-auto w-full max-w-3xl px-5 py-8 sm:py-12">
        <article>
          <div className="hidden print:mb-6 print:block print:border-b print:border-stone-300 print:pb-4">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">{siteConfig.studioName}</p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-stone-950">Terms of Use</h1>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">These Terms apply to this website and Android applications published by {siteConfig.studioName}, created by {siteConfig.creatorName}.</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-stone-200 pt-2 text-xs text-stone-500">
              <span>Effective Date: <strong className="text-stone-700">{siteConfig.dates.effectiveDate}</strong></span>
              <span>Last Updated: <strong className="text-stone-700">{siteConfig.dates.lastUpdated}</strong></span>
            </div>
          </div>
          <header className="no-print mb-2 border-b border-stone-200 pb-6 text-sm leading-6 text-stone-600">
            These Terms apply to this website and Android applications published by {siteConfig.studioName}, created by {siteConfig.creatorName}. Each app may also show extra terms for specific features.
          </header>
          {termsOfUseSections.map((section) => <PolicySection key={section.id} section={section} />)}
          <section className="mt-10 border-t border-stone-200 py-8 text-sm leading-6 text-stone-600">
            <h2 className="mb-2 font-semibold text-stone-900">Contact and related information</h2>
            <p>
              Questions about these Terms? Email{' '}
              <a href="mailto:hello@subhanh.com" className="font-medium text-emerald-800 underline decoration-emerald-800/30 underline-offset-4">hello@subhanh.com</a>
              {' '}or visit{' '}
              <a href={siteConfig.urls.support} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-emerald-800 underline decoration-emerald-800/30 underline-offset-4">Support <ArrowUpRight className="h-3 w-3" /></a>.
            </p>
            <p className="mt-4">
              Read our <a href="/privacy" className="font-medium text-emerald-800 underline decoration-emerald-800/30 underline-offset-4">Privacy Policy</a> to learn how our products may handle information.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </div>
  );
};
