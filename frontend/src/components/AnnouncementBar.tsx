import { useEffect, useState } from 'react';

interface FeedItem {
  title: string;
  link: string;
  pubDate: string;
  author?: string;
}

interface RssResponse {
  status: string;
  items?: FeedItem[];
}

const query = '(AI OR technology OR gaming OR software OR trading)';
const feedUrl = `https://news.google.com/rss/search?q=${encodeURIComponent(query)}&hl=en-US&gl=US&ceid=US:en`;
const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feedUrl)}`;

export function AnnouncementBar() {
  const [items, setItems] = useState<FeedItem[]>([]);

  useEffect(() => {
    let active = true;

    const refresh = async () => {
      try {
        const response = await fetch(apiUrl);
        if (!response.ok) return;
        const feed = (await response.json()) as RssResponse;
        if (active && feed.status === 'ok' && feed.items?.length) {
          setItems(feed.items.filter((item) => item.title && item.link).slice(0, 12));
        }
      } catch {
        // Keep the bar quiet if the external news feed is temporarily unavailable.
      }
    };

    void refresh();
    const interval = window.setInterval(() => void refresh(), 15 * 60 * 1000);
    return () => {
      active = false;
      window.clearInterval(interval);
    };
  }, []);

  const headlines = items.length
    ? items
    : [{ title: 'Loading latest technology headlines…', link: '#', pubDate: '' }];

  return (
    <aside
      className="fixed inset-x-0 top-0 z-[60] flex h-[34px] items-center overflow-hidden border-b border-white/10 bg-[#111114] text-[#B8B8B8]"
      aria-label="Latest news headlines"
    >
      <span className="z-10 flex h-full shrink-0 items-center gap-2 border-r border-white/10 bg-[#111114] px-4 font-micro text-[9px] tracking-[0.16em] text-[#FFB84D] sm:px-7">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF8A00]" aria-hidden="true" />
        TECH WORLD
      </span>
      <div className="flex min-w-0 overflow-hidden font-micro text-[9px] tracking-[0.08em]">
        <div className="announcement-track flex w-max">
          {[0, 1].map((copy) => (
            <span key={copy} className="flex shrink-0 items-center gap-7 pr-7" aria-hidden={copy === 1}>
              {headlines.map((item, index) => (
                <span key={`${copy}-${item.link}`} className="flex items-center gap-7">
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    tabIndex={copy === 1 ? -1 : undefined}
                    className="text-[#D5D5D5] transition-colors hover:text-[#FFB84D]"
                  >
                    {item.title}
                  </a>
                  <span className="text-[#FF8A00]" aria-hidden="true">✳</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
