import type { Metadata } from "next";
import { Clock, BarChart, Download } from "lucide-react";
import { learning } from "@ysb/shared";
import { Badge, Button, Card, CardHeader } from "@/components/ui/primitives";
import { PageHero } from "@/components/site/page-hero";
import { LessonList } from "@/components/site/lessons";
import Link from "next/link";

export const dynamicParams = false;
export const generateStaticParams = () => learning.map((l) => ({ slug: l.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const l = learning.find((x) => x.slug === slug)!;
  return { title: l.title, description: l.summary };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const l = learning.find((x) => x.slug === slug)!;
  const related = learning.filter((x) => x.topic === l.topic && x.id !== l.id).concat(learning.filter((x) => x.level === l.level && x.id !== l.id)).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${l.format} · ${l.topic}`} title={l.title} body={l.summary} crumbs={[{ label: "Learning Hub", href: "/learn" }, { label: l.format }]}>
        <div className="flex flex-wrap items-center gap-4 text-sm text-ink-500">
          <span className="flex items-center gap-1.5"><Clock className="size-4" /> {l.minutes} min</span>
          <span className="flex items-center gap-1.5"><BarChart className="size-4" /> {l.level}</span>
          <Badge>English · বাংলা</Badge>
        </div>
      </PageHero>
      <section className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_320px]">
        <div className="space-y-6">
          {l.lessons ? (
            <LessonList slug={l.slug} count={l.lessons} />
          ) : (
            <Card className="prose-sm p-6 md:p-8">
              <p className="text-lg leading-relaxed text-ink-700">{l.summary}</p>
              <h2 className="mt-8 text-xl font-semibold">Key ideas</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-ink-700">
                <li>Start with the customer&apos;s problem in their own words.</li>
                <li>Write down your assumptions and test the riskiest one first.</li>
                <li>Use local, BDT-denominated numbers — not global benchmarks.</li>
              </ul>
              <p className="mt-6 text-sm text-ink-500">Full content is managed in the Learning CMS. This is placeholder copy for the prototype.</p>
              {l.format === "Template" && <Button variant="outline" className="mt-6" disabled><Download className="size-4" /> Download (file upload not connected)</Button>}
            </Card>
          )}
        </div>
        <aside>
          <Card>
            <CardHeader title="Related content" />
            <ul className="divide-y divide-ink-100">
              {related.map((r) => (
                <li key={r.id}><Link href={`/learn/${r.slug}`} className="block px-5 py-3 hover:bg-ink-50"><p className="text-sm font-medium">{r.title}</p><p className="text-xs text-ink-500">{r.format} · {r.minutes} min</p></Link></li>
              ))}
            </ul>
          </Card>
        </aside>
      </section>
    </>
  );
}
