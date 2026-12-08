export type PageType =
  | 'Landingpage'
  | 'Orientierungsseite'
  | 'Selbsttest-Text/FAQ'
  | 'Handlungsseite'
  | 'Prozessseite'
  | 'Ratgeberseite'
  | 'Vertrauensseite'
  | 'Sicherheitsseite'
  | 'Themenseite'
  | 'Übersichtsseite'
  | 'Kategorieseite'
  | 'Blogartikel'
  | 'Fundraisingseite'
  | 'Argumentationsseite'
  | 'Transaktionsseite'
  | 'Partnerseite'
  | 'Organisationsseite'
  | 'Rechtsseite'
  | 'Presseseite'
  | 'Kontaktseite'
  | 'Team-Seite'
  | 'Medienseite'
  | 'Spenden-Hauptseite'
  | 'FAQ-Seite'
  | 'Wissensartikel'
  | string;

export interface FAQItem {
  question: string;
  answer: string;
}

export interface InternalLinkItem {
  title: string;
  url: string;
  description?: string;
  filename?: string;
}

export interface ContentSection {
  title: string; // H2
  content: string[]; // Paragraphs or bullet points
  subsections?: {
    title: string; // H3
    content: string[];
  }[];
  sectionType?: 'default' | 'brand' | 'blue' | 'warm' | 'impact' | 'neutral' | 'dark';
  image?: {
    url: string;
    alt: string;
  };
}

export interface PageData {
  slug: string;
  filename: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  pageType: PageType;
  status: 'zwingend' | 'empfohlen' | 'bestehender Inhalt (überarbeitet)' | 'neue Seite' | string;
  primaryTargetGroup: string;
  secondaryTargetGroup?: string;
  pageGoal?: string;
  searchIntention?: string;
  primaryCta: string;
  secondaryCta?: string;
  mainKeyword: string;
  complementaryKeywords?: string[];
  
  // Renderable page contents
  h1: string;
  lead: string;
  sections: ContentSection[];
  ctaBlock: {
    text: string;
    primaryButtonText: string;
    primaryButtonUrl?: string;
    secondaryButtonText?: string;
    secondaryButtonUrl?: string;
  };
  faqs?: FAQItem[];
  internalLinks: InternalLinkItem[];
  
  // Optional breadcrumb override
  breadcrumbs?: { title: string; url: string }[];
  
  // Optional header banner image
  headerImage?: { url: string; alt: string };

  // Optional emergency banner requirement
  hasEmergencyNotice?: boolean;

  /** Inhalt von der bisherigen Website (prolaboris.ch) übernommen */
  isLegacy?: boolean;
  /** Nicht indexieren, nicht in Suche/Sitemap/Navigation (z. B. Inhalte in fachlicher Prüfung) */
  noindex?: boolean;
}

export interface NavItem {
  title: string;
  slug: string;
  description?: string;
  children?: NavItem[];
  isPrimaryCta?: boolean;
}
