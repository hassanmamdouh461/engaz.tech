import { articles, content } from "./content";
import { LOCALE_PATH, SITE_URL } from "./seo";
import type { Locale, Localized } from "./types";

/** A page id is its path below the locale root ("home" is the root itself). */
export type Page =
  | "home"
  | "pos"
  | "pos/restaurants"
  | "pos/cafes"
  | "ai-agents"
  | "websites"
  | "mobile-apps"
  | "contact"
  | "articles"
  | `articles/${string}`;

/** Every page exists in both locales; the sitemap and language switch walk this list. */
export const PAGES: Page[] = [
  "home",
  "pos",
  "pos/restaurants",
  "pos/cafes",
  "ai-agents",
  "websites",
  "mobile-apps",
  "contact",
  "articles",
  ...articles.map((article): Page => `articles/${article.slug}`),
];

/** Site-relative URL of a page in a locale, always with the trailing slash. */
export function pathFor(locale: Locale, page: Page): string {
  return `${LOCALE_PATH[locale]}${page === "home" ? "" : `${page}/`}`;
}

export function absoluteUrl(locale: Locale, page: Page): string {
  return `${SITE_URL}${pathFor(locale, page)}`;
}

const whatsapp = content.contact.channels.find((channel) => channel.id === "whatsapp");

/**
 * wa.me link with the page's own pre-filled text, so a lead that arrives on
 * WhatsApp shows which page it came from.
 */
export function whatsappHref(message: Localized, locale: Locale): string {
  const base = whatsapp?.href ?? "https://wa.me/201125377606";
  return `${base}?text=${encodeURIComponent(message[locale])}`;
}
