import React from 'react';
import { siteConfig } from '../config/site';

export const Footer: React.FC<{ privacyHref?: string }> = ({ privacyHref = '/privacy' }) => (
  <footer className="no-print border-t border-stone-200 bg-stone-50/60">
    <div className="mx-auto grid max-w-3xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 px-5 py-5 text-[11px] leading-5 text-stone-500 sm:grid-cols-[1fr_auto_1fr] sm:gap-4 sm:text-xs">
      <span className="min-w-0">© {siteConfig.dates.copyrightYear} {siteConfig.studioName}</span>
      <nav aria-label="Legal pages" className="col-span-2 row-start-2 flex flex-wrap justify-center gap-x-4 gap-y-1 sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:justify-self-center">
        <a href={privacyHref} className="hover:text-stone-900">Privacy Policy</a>
        <a href="/terms" className="hover:text-stone-900">Terms of Use</a>
      </nav>
      <span className="col-start-2 row-start-1 whitespace-nowrap text-right sm:col-start-3">Made by {siteConfig.creatorName}</span>
    </div>
  </footer>
);
