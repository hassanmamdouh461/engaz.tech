export type Locale = "en" | "ar";

export type Localized = Record<Locale, string>;

export interface NavLink {
  id: string;
  href: string;
  label: Localized;
}

export interface Pillar {
  id: string;
  icon: string;
  title: Localized;
  body: Localized;
}

export interface StatCard {
  id: string;
  value: number;
  prefix?: string;
  suffix: string;
  /** Short label above the number, e.g. the activity the figure measures. */
  caption: Localized;
  label: Localized;
}

export interface ProjectMetric {
  id: string;
  value: Localized;
  label: Localized;
}

export interface FeaturedProject {
  id: string;
  icon: string;
  sector: Localized;
  title: Localized;
  description: Localized;
  metrics: ProjectMetric[];
}

export interface SecondaryProject {
  id: string;
  icon: string;
  title: Localized;
  description: Localized;
  tags: Localized[];
}

export interface EcosystemStage {
  id: string;
  icon: string;
  title: Localized;
  body: Localized;
  nodes: Localized[];
}

export interface Service {
  id: string;
  icon: string;
  title: Localized;
  body: Localized;
}

export interface PartnerTrack {
  id: string;
  title: Localized;
  direction: "forward" | "reverse";
  items: Localized[];
}

export interface ContactChannel {
  id: string;
  icon: string;
  label: Localized;
  value: string;
  href?: string;
}

export interface FooterColumn {
  id: string;
  title: Localized;
  links: Localized[];
}

export interface TitledItem {
  id: string;
  title: Localized;
  body: Localized;
}

export type ServicePageKey = "aiAgents" | "websites" | "mobileApps";

export interface ServicePage {
  metaTitle: Localized;
  metaDescription: Localized;
  heading: Localized;
  /** id of the entry in services.items whose summary leads the page. */
  serviceId: string;
  /** id of the featured project shown as the page's example, if any. */
  featuredId: string | null;
  features: TitledItem[];
  /** ids from work.secondary listed under "also part of this". */
  secondaryIds: string[];
  faq: TitledItem[];
  whatsappMessage: Localized;
}

export type PosVenueKey = "restaurants" | "cafes";

/** A POS landing page for one kind of venue. */
export interface PosVenue {
  metaTitle: Localized;
  metaDescription: Localized;
  heading: Localized;
  intro: Localized;
  pointsHeading: Localized;
  points: TitledItem[];
  faq: TitledItem[];
  whatsappMessage: Localized;
}

/** A POS audience card; `page` links it to that audience's landing page. */
export interface PosVenueCard extends TitledItem {
  page?: string;
}

/** A guide under /articles/; lives in src/data/articles.json. */
export interface Article {
  slug: string;
  /** ISO date, YYYY-MM-DD. */
  published: string;
  /** The page the guide points readers to at the end. */
  related: string;
  title: Localized;
  description: Localized;
  intro: Localized;
  sections: {
    heading: Localized;
    paragraphs?: Record<Locale, string[]>;
    list?: Record<Locale, string[]>;
  }[];
}

export interface SiteContent {
  /** Interface strings shared across pages: nav, CTAs, footer labels, 404. */
  ui: {
    nav: Record<
      | "services"
      | "pos"
      | "aiAgents"
      | "websites"
      | "mobileApps"
      | "work"
      | "process"
      | "contact"
      | "articles"
      | "restaurants"
      | "cafes",
      Localized
    >;
    menu: Localized;
    skipToContent: Localized;
    breadcrumb: Localized;
    themeToDark: Localized;
    themeToLight: Localized;
    whatsappCta: Localized;
    /** Pre-filled WhatsApp text; each page passes its own so leads show their source. */
    whatsappMessage: Localized;
    briefCta: Localized;
    learnMore: Localized;
    posLink: Localized;
    closingHeading: Localized;
    closingBody: Localized;
    footerPages: Localized;
    footerContact: Localized;
    featuresHeading: Localized;
    relatedHeading: Localized;
    notFoundTitle: Localized;
    notFoundBody: Localized;
    backHome: Localized;
    readArticle: Localized;
    /**
     * Reading time, one string per plural category (Intl.PluralRules), so Arabic
     * gets دقيقة / دقيقتين / دقائق right. Uses a {n} placeholder for the minutes.
     */
    minutesRead: Record<
      Locale,
      Partial<Record<Intl.LDMLPluralRule, string>> & { other: string }
    >;
    allArticles: Localized;
  };
  articlesPage: {
    metaTitle: Localized;
    metaDescription: Localized;
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
  };
  posVenues: Record<PosVenueKey, PosVenue>;
  posPage: {
    metaTitle: Localized;
    metaDescription: Localized;
    eyebrow: Localized;
    heading: Localized;
    modulesHeading: Localized;
    modules: TitledItem[];
    venuesEyebrow: Localized;
    venuesHeading: Localized;
    venues: PosVenueCard[];
    guidesHeading: Localized;
    flowHeading: Localized;
    flow: TitledItem[];
    ctaHeading: Localized;
    whatsappMessage: Localized;
  };
  contactPage: {
    metaTitle: Localized;
    metaDescription: Localized;
  };
  /** Question/answer pairs; each list renders as an accordion with FAQPage JSON-LD. */
  faq: {
    eyebrow: Localized;
    heading: Localized;
    home: TitledItem[];
    pos: TitledItem[];
  };
  /** One entry per service page; copy is reused from services/work by id where it exists. */
  servicePages: Record<ServicePageKey, ServicePage>;
  brand: {
    name: Localized;
    tagline: Localized;
  };
  nav: {
    links: NavLink[];
    languageToggle: Localized;
    cta: Localized;
    openMenu: Localized;
    closeMenu: Localized;
    /** Accessible names for the two nav landmarks — announced by screen readers. */
    primaryNav: Localized;
    mobileNav: Localized;
  };
  hero: {
    /** Short opener above the headline, rendered with the scramble reveal. */
    greeting: Localized;
    headlineLead: Localized;
    headlineAccent: Localized;
    /** Lines the stroke section wipes through, one per band pass. Needs at least two. */
    strokeLines: Localized[];
    subtitle: Localized;
    primaryCta: Localized;
    secondaryCta: Localized;
    ticker: Localized[];
  };
  pillars: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    items: Pillar[];
  };
  stats: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    cards: StatCard[];
  };
  work: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    featured: FeaturedProject[];
    secondaryHeading: Localized;
    secondary: SecondaryProject[];
  };
  ecosystem: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    stages: EcosystemStage[];
  };
  services: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    items: Service[];
  };
  partners: {
    eyebrow: Localized;
    heading: Localized;
    tracks: PartnerTrack[];
  };
  contact: {
    eyebrow: Localized;
    heading: Localized;
    body: Localized;
    channels: ContactChannel[];
    form: {
      organization: Localized;
      email: Localized;
      emailPlaceholder: Localized;
      phone: Localized;
      phonePlaceholder: Localized;
      sector: Localized;
      sectorPlaceholder: Localized;
      sectorOptions: Localized[];
      scope: Localized;
      scopePlaceholder: Localized;
      message: Localized;
      messagePlaceholder: Localized;
      submit: Localized;
      submitting: Localized;
      success: Localized;
      error: Localized;
      errorEmail: Localized;
      errorSend: Localized;
      /** Uses a {seconds} placeholder for the remaining wait. */
      errorCooldown: Localized;
    };
  };
  footer: {
    summary: Localized;
    columns: FooterColumn[];
    compliance: Localized[];
    copyright: Localized;
  };
}
