import React, { useState } from 'react';
import { List, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import type { PolicySection } from '../types/policy';

interface TableOfContentsProps {
  sections: PolicySection[];
  activeId: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ sections, activeId }) => {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const activeSection = sections.find((s) => s.id === activeId) || sections[0];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetElement = document.getElementById(id);
    if (targetElement) {
      // Offset for sticky header
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      // Update URL hash without causing instant jump
      window.history.pushState(null, '', `#${id}`);
      setMobileExpanded(false);
    }
  };

  return (
    <nav
      className="bg-white rounded-xl border border-slate-200/90 shadow-sm overflow-hidden"
      aria-label="Table of contents"
    >
      {/* Mobile Collapsible Header */}
      <div className="lg:hidden p-3.5 bg-slate-50 border-b border-slate-200">
        <button
          type="button"
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="w-full flex items-center justify-between text-left focus:outline-none"
          aria-expanded={mobileExpanded}
        >
          <div className="flex items-center gap-2">
            <List className="w-4 h-4 text-emerald-600" />
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Table of Contents
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-emerald-800 bg-emerald-100/70 px-2 py-0.5 rounded-full max-w-[180px] truncate">
              {activeSection.number}. {activeSection.shortTitle || activeSection.title}
            </span>
            {mobileExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-500" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-500" />
            )}
          </div>
        </button>
      </div>

      {/* Desktop Header */}
      <div className="hidden lg:flex items-center justify-between px-4 py-3 bg-slate-50/80 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <List className="w-4 h-4 text-emerald-600" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
            Table of Contents
          </h2>
        </div>
        <span className="text-[11px] font-semibold text-slate-400 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
          {sections.length} Sections
        </span>
      </div>

      {/* Sections List */}
      <div
        className={`${
          mobileExpanded ? 'block' : 'hidden'
        } lg:block max-h-[calc(100vh-14rem)] overflow-y-auto p-2 space-y-0.5 text-sm scroll-smooth`}
      >
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => handleLinkClick(e, section.id)}
              className={`group flex items-start gap-2.5 px-3 py-2 rounded-lg text-xs leading-snug transition-all duration-150 ${
                isActive
                  ? 'bg-emerald-50 text-emerald-900 font-semibold border-l-2 border-emerald-600 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50/80'
              }`}
            >
              <span
                className={`flex-shrink-0 w-5 text-right font-mono text-[11px] ${
                  isActive ? 'text-emerald-700 font-bold' : 'text-slate-400 group-hover:text-slate-600'
                }`}
              >
                {section.number}.
              </span>
              <span className="flex-1 truncate">
                {section.shortTitle || section.title}
              </span>
              {isActive && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
              )}
            </a>
          );
        })}
      </div>
    </nav>
  );
};
