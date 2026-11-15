import React from 'react';
import { siteConfig } from '../config/site';

export const Footer: React.FC = () => (
  <footer className="no-print border-t border-stone-200 bg-stone-50/60">
    <div className="mx-auto flex max-w-3xl flex-col gap-2 px-5 py-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
      <span>© {siteConfig.dates.copyrightYear} {siteConfig.studioName}</span>
      <span>Made by {siteConfig.creatorName}</span>
    </div>
  </footer>
);
