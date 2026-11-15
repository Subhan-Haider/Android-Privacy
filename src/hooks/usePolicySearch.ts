import { useState, useMemo } from 'react';
import type { PolicySection, SearchResult } from '../types/policy';

export function usePolicySearch(sections: PolicySection[]) {
  const [query, setQuery] = useState('');

  const results: SearchResult[] = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed || trimmed.length < 2) return [];

    const matchedList: SearchResult[] = [];

    for (const section of sections) {
      const titleMatch = section.title.toLowerCase().includes(trimmed);
      const numberMatch = `section ${section.number}`.includes(trimmed);

      // Check section paragraphs
      let paragraphSnippet = '';
      for (const p of section.paragraphs) {
        const lowerP = p.toLowerCase();
        const index = lowerP.indexOf(trimmed);
        if (index !== -1) {
          const start = Math.max(0, index - 40);
          const end = Math.min(p.length, index + trimmed.length + 60);
          paragraphSnippet = (start > 0 ? '...' : '') + p.slice(start, end) + (end < p.length ? '...' : '');
          break;
        }
      }

      // Check subsections
      let subsectionMatch: { id: string; title: string; snippet: string } | null = null;
      if (section.subsections) {
        for (const sub of section.subsections) {
          const subTitleLower = sub.title.toLowerCase();
          if (subTitleLower.includes(trimmed)) {
            subsectionMatch = {
              id: sub.id,
              title: sub.title,
              snippet: `Found in subsection: ${sub.title}`,
            };
            break;
          }
          if (sub.paragraphs) {
            for (const sp of sub.paragraphs) {
              const lowerSp = sp.toLowerCase();
              const sIndex = lowerSp.indexOf(trimmed);
              if (sIndex !== -1) {
                const start = Math.max(0, sIndex - 40);
                const end = Math.min(sp.length, sIndex + trimmed.length + 60);
                subsectionMatch = {
                  id: sub.id,
                  title: sub.title,
                  snippet: (start > 0 ? '...' : '') + sp.slice(start, end) + (end < sp.length ? '...' : ''),
                };
                break;
              }
            }
          }
          if (subsectionMatch) break;
        }
      }

      // Check bullet items
      let itemSnippet = '';
      if (!paragraphSnippet && section.listItems) {
        for (const item of section.listItems) {
          const lowerItem = item.toLowerCase();
          const iIndex = lowerItem.indexOf(trimmed);
          if (iIndex !== -1) {
            const start = Math.max(0, iIndex - 40);
            const end = Math.min(item.length, iIndex + trimmed.length + 60);
            itemSnippet = (start > 0 ? '...' : '') + item.slice(start, end) + (end < item.length ? '...' : '');
            break;
          }
        }
      }

      if (titleMatch || numberMatch || paragraphSnippet || itemSnippet || subsectionMatch) {
        matchedList.push({
          sectionId: section.id,
          sectionNumber: section.number,
          sectionTitle: section.title,
          targetId: subsectionMatch ? subsectionMatch.id : section.id,
          targetTitle: subsectionMatch ? subsectionMatch.title : section.title,
          matchedText: trimmed,
          snippet: subsectionMatch?.snippet || paragraphSnippet || itemSnippet || `Section ${section.number}: ${section.title}`,
        });
      }
    }

    return matchedList;
  }, [sections, query]);

  return {
    query,
    setQuery,
    results,
    clearQuery: () => setQuery(''),
  };
}
