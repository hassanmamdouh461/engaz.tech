import rawArticles from "@/data/articles.json";
import rawContent from "@/data/content.json";
import type { Article, SiteContent } from "./types";

export const content = rawContent as unknown as SiteContent;

/** Guides, newest first. */
export const articles = [...(rawArticles as Article[])].sort((a, b) =>
  b.published.localeCompare(a.published),
);
