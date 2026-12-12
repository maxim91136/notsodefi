import Link from 'next/link';
import { formatDate } from '@/lib/utils/formatting';
import { Card, CardContent, CardHeader } from '@/components/ui';
import { latestNews } from '@/lib/news';
import { localePath, type Lang } from '@/lib/i18n';

/** The five latest entries of data/news.json, with a link to the Atom feed. Static, no tracking. */
export function WhatsNew({ lang = 'en' }: { lang?: Lang }) {
  const de = lang === 'de';
  const items = latestNews(5);
  return (
    <section className="mb-12" aria-labelledby="whats-new">
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="whats-new" className="font-semibold">{de ? 'Was ist neu' : <>What&apos;s new</>}</h2>
            <a href="/feed.xml" className="text-sm text-white/60 underline hover:text-white">
              {de ? 'Atom-Feed' : 'Atom feed'}
            </a>
          </div>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {items.map((e) => (
              <li key={e.date + e.title} className="text-sm">
                <time dateTime={e.date} className="font-mono text-white/50 mr-2">
                  {formatDate(e.date, lang)}
                </time>
                <Link href={localePath(lang, e.link)} className="text-white underline hover:text-white/80">
                  {de && e.de ? e.de.title : e.title}
                </Link>
                <p className="text-white/60 mt-1">{de && e.de ? e.de.summary : e.summary}</p>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </section>
  );
}
