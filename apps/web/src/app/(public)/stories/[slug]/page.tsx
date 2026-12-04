import type { Metadata } from "next";
import Link from "next/link";
import { stories, findFounder, findBusiness, formatDate } from "@ysb/shared";
import { Cover, StoryCard } from "@/components/ui/domain";
import { Avatar, Logo } from "@/components/ui/primitives";

export const dynamicParams = false;
export const generateStaticParams = () => stories.map((s) => ({ slug: s.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const s = stories.find((x) => x.slug === slug)!;
  return { title: s.title, description: s.excerpt, openGraph: { type: "article", title: s.title, description: s.excerpt } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const s = stories.find((x) => x.slug === slug)!;
  const f = s.founderId ? findFounder(s.founderId) : undefined;
  const b = s.businessId ? findBusiness(s.businessId) : undefined;
  return (
    <article className="pb-20">
      <header className="container-page max-w-3xl pt-14 pb-10 text-center">
        <Link href="/stories" className="eyebrow">{s.category}</Link>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight tracking-[-0.03em] md:text-5xl">{s.title}</h1>
        <p className="mt-5 text-lg text-ink-500">{s.excerpt}</p>
        <p className="mt-6 text-sm text-ink-500">{s.author} · {formatDate(s.date)} · {s.minutes} min read</p>
      </header>
      <div className="container-page max-w-5xl"><Cover seed={s.slug} dark className="aspect-[21/9] rounded-[var(--radius-card)]" /></div>
      <div className="container-page mt-12 max-w-2xl space-y-6 text-[18px] leading-[1.75] text-ink-700">
        {s.body.map((p, i) => <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-2 first-letter:text-6xl first-letter:font-semibold first-letter:leading-none first-letter:text-brand-700" : ""}>{p}</p>)}
      </div>
      {(f || b) && (
        <div className="container-page mt-12 max-w-2xl">
          <p className="mb-3 text-sm font-medium text-ink-500">In this story</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {f && <Link href={`/founders/${f.slug}`} className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-4 hover:border-ink-300"><Avatar name={f.name} /><div><p className="text-sm font-medium">{f.name}</p><p className="text-xs text-ink-500">{f.headline}</p></div></Link>}
            {b && <Link href={`/startups/${b.slug}`} className="flex items-center gap-3 rounded-xl border border-ink-200 bg-white p-4 hover:border-ink-300"><Logo name={b.name} size={40} /><div><p className="text-sm font-medium">{b.name}</p><p className="text-xs text-ink-500">{b.tagline}</p></div></Link>}
          </div>
        </div>
      )}
      <div className="container-page mt-20 border-t border-ink-200 pt-12">
        <p className="mb-8 text-lg font-semibold">More stories</p>
        <div className="grid gap-10 md:grid-cols-3">{stories.filter((x) => x.id !== s.id).slice(0, 3).map((x) => <StoryCard key={x.id} s={x} />)}</div>
      </div>
    </article>
  );
}
