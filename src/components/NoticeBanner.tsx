import React from 'react';
import { ArrowUpRight, Printer } from 'lucide-react';
import { siteConfig } from '../config/site';

interface NoticeBannerProps {
  effective?: string;
  updated?: string;
  title?: string;
  description?: string;
}

export const NoticeBanner: React.FC<NoticeBannerProps> = ({
  effective = siteConfig.dates.effectiveDate,
  updated = siteConfig.dates.lastUpdated,
  title = 'Privacy, clearly.',
  description = `How ${siteConfig.studioName} applications for Android handle information and protect your privacy.`,
}) => (
    <section className="no-print border-b border-stone-200 bg-white px-5 py-16 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-semibold tracking-[-0.045em] text-stone-950 sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-stone-600">{description}</p>
          </div>
            <button type="button" onClick={() => window.print()} className="inline-flex w-fit items-center gap-2 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:text-stone-950">
              <Printer className="h-4 w-4" /> Print
            </button>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-stone-200 pt-4 text-xs text-stone-500">
          <span>Effective {effective}</span>
          <span>Updated {updated}</span>
          <a className="inline-flex items-center gap-1 text-emerald-800 hover:text-emerald-950" href={siteConfig.urls.support} target="_blank" rel="noopener noreferrer">Questions or requests <ArrowUpRight className="h-3 w-3" /></a>
        </div>
      </div>
    </section>
    );
