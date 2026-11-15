export interface PolicyLink {
  text: string;
  url: string;
  description?: string;
}

export interface PolicyCallout {
  type: 'info' | 'note' | 'important';
  title?: string;
  text: string;
}

export interface PolicySubsection {
  id: string;
  title: string;
  paragraphs?: string[];
  listItems?: string[];
  links?: PolicyLink[];
  callout?: PolicyCallout;
}

export interface PolicySection {
  id: string;
  number: number;
  title: string;
  shortTitle?: string;
  paragraphs: string[];
  listItems?: string[];
  subsections?: PolicySubsection[];
  links?: PolicyLink[];
  callout?: PolicyCallout;
}

export interface SearchResult {
  sectionId: string;
  sectionNumber: number;
  sectionTitle: string;
  matchedText: string;
  snippet: string;
  targetId: string;
  targetTitle: string;
}
