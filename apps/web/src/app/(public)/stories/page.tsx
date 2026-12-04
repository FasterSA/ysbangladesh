import type { Metadata } from "next";
import { stories } from "@ysb/shared";
import { PageHero } from "@/components/site/page-hero";
import { StoryCard } from "@/components/ui/domain";
import { Button } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Founder Stories", description: "Interviews, journeys and lessons from young founders across Bangladesh." };
export default function Page() {
  const cats = [...new Set(stories.map((s) => s.category))];
  return (
    <>
      <PageHero eyebrow="Founder Stories" title="Honest accounts from people building things." body="Interviews, journeys, lessons from failure and campus innovation. Community submissions are moderated before publishing." crumbs={[{ label: "Stories" }]}>
        <div className="flex flex-wrap gap-2">{cats.map((c) => <span key={c} className="rounded-full border border-ink-200 px-3 py-1 text-sm text-ink-700">{c}</span>)}</div>
      </PageHero>
      <section className="container-page py-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <StoryCard s={stories[0]} large />
          <div className="grid gap-10">{stories.slice(1, 3).map((s) => <StoryCard key={s.id} s={s} />)}</div>
        </div>
        <div className="mt-14 grid gap-10 border-t border-ink-200 pt-14 sm:grid-cols-2 lg:grid-cols-3">{stories.slice(3).map((s) => <StoryCard key={s.id} s={s} />)}</div>
        <div className="mt-14 rounded-[var(--radius-card)] border border-ink-200 bg-white p-8 text-center">
          <p className="font-semibold">Have a story to share?</p>
          <p className="mt-1 text-sm text-ink-500">Members can submit stories from their dashboard. Our editors review every submission.</p>
          <Button href="/contact" variant="outline" className="mt-4">Pitch a story</Button>
        </div>
      </section>
    </>
  );
}
