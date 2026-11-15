import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';

export const Header: React.FC = () => (
  <header className="no-print sticky top-0 z-40 border-b border-stone-200/80 bg-white/95 backdrop-blur">
    <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
      <a href={siteConfig.urls.about} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 px-2 text-sm text-stone-500 transition hover:text-stone-950">About <ArrowUpRight className="h-3.5 w-3.5" /></a>
    </div>
  </header>
);
