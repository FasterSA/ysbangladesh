import type { Metadata } from "next";
import { news, formatDate } from "@ysb/shared";
import { PageHero } from "@/components/site/page-hero";
import { Badge } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "News & Announcements" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="News" title="Announcements from YSB." crumbs={[{ label: "News" }]} />
      <section className="container-page max-w-4xl py-12">
        <ul className="divide-y divide-ink-200 border-y border-ink-200">
          {news.map((n) => (
            <li key={n.id} className="grid gap-2 py-7 md:grid-cols-[140px_1fr]">
              <p className="text-sm tabular-nums text-ink-500">{formatDate(n.date)}</p>
              <div>
                <Badge tone="outline">{n.category}</Badge>
                <h2 className="mt-2 text-xl font-semibold tracking-tight">{n.title}</h2>
                <p className="mt-1 text-ink-500">{n.excerpt}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
