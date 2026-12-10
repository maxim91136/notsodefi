/** "What's new": hand-written entries (data/news.json), newest first. Feeds the home page block and /feed.xml. */
import raw from '../../data/news.json';

export interface NewsEntry {
  date: string; // YYYY-MM-DD
  title: string;
  link: string; // path on this site, starting with /
  summary: string; // one sentence
  de?: { title: string; summary: string }; // German version
}

export function sortNews(entries: NewsEntry[]): NewsEntry[] {
  return [...entries].sort((a, b) => (a.date === b.date ? 0 : a.date < b.date ? 1 : -1));
}

export const news: NewsEntry[] = sortNews((raw as { entries: NewsEntry[] }).entries);

export function latestNews(n = 5, list: NewsEntry[] = news): NewsEntry[] {
  return sortNews(list).slice(0, n);
}
