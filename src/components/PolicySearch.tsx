import React, { useState, useRef, useEffect } from 'react';
import { Search, X, FileText, ArrowRight } from 'lucide-react';
import type { SearchResult } from '../types/policy';

interface PolicySearchProps {
  query: string;
  setQuery: (q: string) => void;
  results: SearchResult[];
  clearQuery: () => void;
}

export const PolicySearch: React.FC<PolicySearchProps> = ({
  query,
  setQuery,
  results,
  clearQuery,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close results popup if clicked outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectResult = (targetId: string) => {
    setIsOpen(false);
    clearQuery();
    const el = document.getElementById(targetId);
    if (el) {
      const headerOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setIsOpen(false);
      clearQuery();
      inputRef.current?.blur();
    }
  };

  return (
    <div ref={containerRef} className="relative w-full no-print">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => {
            if (query.trim().length >= 2) setIsOpen(true);
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search policy sections (e.g., AdMob, Firebase, cookies)..."
          className="w-full pl-9 pr-9 py-2.5 text-xs sm:text-sm bg-slate-50 hover:bg-white focus:bg-white text-slate-900 placeholder-slate-400 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/60 focus:border-emerald-500 transition-colors shadow-2xs"
          aria-label="Search within privacy policy"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              clearQuery();
              setIsOpen(false);
              inputRef.current?.focus();
            }}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
            aria-label="Clear search query"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl border border-slate-200 shadow-xl z-50 max-h-96 overflow-y-auto overflow-hidden divide-y divide-slate-100 animate-in fade-in-50 zoom-in-95 duration-150">
          <div className="p-2.5 bg-slate-50/90 text-xs font-medium text-slate-500 flex items-center justify-between border-b border-slate-100">
            <span>
              {results.length} {results.length === 1 ? 'match' : 'matches'} for &ldquo;
              <strong className="text-slate-700">{query}</strong>&rdquo;
            </span>
            <span className="text-[11px] text-slate-400">Esc to close</span>
          </div>

          {results.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-500">
              <FileText className="w-6 h-6 mx-auto text-slate-300 mb-2" />
              <p>No matching sections found for &ldquo;{query}&rdquo;.</p>
              <p className="mt-1 text-slate-400">Try searching for terms like &ldquo;AdMob&rdquo;, &ldquo;permissions&rdquo;, or &ldquo;deletion&rdquo;.</p>
            </div>
          ) : (
            <div className="p-1 space-y-0.5">
              {results.map((item, idx) => (
                <button
                  key={`${item.targetId}-${idx}`}
                  type="button"
                  onClick={() => handleSelectResult(item.targetId)}
                  className="w-full text-left p-3 hover:bg-emerald-50/60 rounded-lg group transition-colors flex items-start gap-3 focus:outline-none focus:bg-emerald-50"
                >
                  <span className="flex-shrink-0 mt-0.5 text-xs font-mono font-bold text-emerald-700 bg-emerald-100/70 px-1.5 py-0.5 rounded">
                    §{item.sectionNumber}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-emerald-900 truncate">
                        {item.targetTitle}
                      </h4>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                      {item.snippet}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
