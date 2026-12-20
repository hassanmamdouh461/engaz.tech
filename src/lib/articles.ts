import { content } from "./content";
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

/** "3 min read" / "قراءة 3 دقائق", in the grammatical form the number needs. */
export function readingLabel(article: Article, locale: Locale): string {
  const minutes = readingMinutes(article, locale);
  const forms = content.ui.minutesRead[locale];
  const form = forms[new Intl.PluralRules(locale).select(minutes)] ?? forms.other;
  return form.replace("{n}", String(minutes));
}
