import React, { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { WebLogo, AndroidLogo, ChromeLogo, MicrosoftLogo } from '../components/ProductLogos';
import { Footer } from '../components/Footer';
import { siteConfig } from '../config/site';

const products = [
  { name: 'Website', detail: 'Privacy and terms for visiting our websites.', Icon: WebLogo, privacyHref: '/website-privacy' },
  { name: 'Android app', detail: 'Policies for our Android applications.', Icon: AndroidLogo, privacyHref: '/privacy' },
  { name: 'Browser extension', detail: 'Policies for browser extensions.', Icon: ChromeLogo, privacyHref: '/extension-privacy' },
  { name: 'Microsoft app', detail: 'Policies for apps published for Microsoft platforms.', Icon: MicrosoftLogo, privacyHref: '/microsoft-privacy' },
];

export const LandingPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Policies | S. Tech Studio';
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Find privacy policies and terms of use for S. Tech Studio websites, Android apps, browser extensions, and Microsoft apps.');
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', 'https://privacy.subhanh.com/');
  }, []);

  return (
  <div className="min-h-screen bg-white text-stone-800">
    <main className="mx-auto w-full max-w-5xl px-5 py-16 sm:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-wide text-emerald-800">{siteConfig.studioName}</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-[-0.045em] text-stone-950 sm:text-6xl">Policies, made easy to find.</h1>
        <p className="mt-5 text-base leading-7 text-stone-600 sm:text-lg">
          Choose the kind of product you’re looking for to find its privacy policy or terms of use.
        </p>
      </div>

      <section className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2" aria-label="Choose a product">
        {products.map(({ name, detail, Icon, privacyHref = '/privacy' }) => (
          <article key={name} className="rounded-2xl border border-stone-200 bg-white p-6 transition hover:border-emerald-300 hover:shadow-sm sm:p-7">
            <div className="flex items-start gap-4">
              <span aria-hidden="true" className="h-11 w-11 shrink-0 rounded-xl bg-stone-50 p-2 ring-1 ring-inset ring-stone-200/60"><Icon /></span>
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-stone-950">{name}</h2>
                <p className="mt-1 text-sm leading-6 text-stone-600">{detail}</p>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  <a href={privacyHref} className="inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-950">Privacy Policy <ArrowRight className="h-4 w-4" /></a>
                  <a href="/terms" className="inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-950">Terms of Use <ArrowRight className="h-4 w-4" /></a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>

      <p className="mt-8 max-w-3xl text-xs leading-5 text-stone-500">
        These are central policies for S. Tech Studio. Product-specific notices shown in an app, extension, or service provide details for that product and its features.
      </p>
    </main>
    <Footer />
  </div>
  );
};
