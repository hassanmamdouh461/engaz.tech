import type { Article, Locale } from "./types";

/** Whole minutes at ~180 words a minute, a comfortable pace for Arabic and English. */
export function readingMinutes(article: Article, locale: Locale): number {
  const text = [
    article.intro[locale],
    ...article.sections.flatMap((section) => [
      section.heading[locale],
      ...(section.paragraphs?.[locale] ?? []),
      ...(section.list?.[locale] ?? []),
    ]),
  ].join(" ");
  return Math.max(1, Math.round(text.split(/\s+/).length / 180));
}
