import type { Metadata } from "next";
import { Scale, ShieldCheck, FileCheck2, Gavel, Trophy } from "lucide-react";
import { awardCategories, awardEdition, hallOfFame, findFounder, findBusiness, formatDate } from "@ysb/shared";
import { PageHero } from "@/components/site/page-hero";
import { Avatar, Badge, Button, Card, CardHeader } from "@/components/ui/primitives";
import { SectionHeader } from "@/components/ui/domain";
import Link from "next/link";

export const metadata: Metadata = { title: "National Youth Startup Awards 2027", description: "Twelve categories, published criteria and an independent jury." };
export default function Page() {
  return (
    <>
      <PageHero dark eyebrow={`${awardEdition.status} · ${awardEdition.year} edition`} title={awardEdition.name} body="YSB's signature annual programme recognising youth-led ventures from every division. Published eligibility rules, an independent jury and an audit trail for every decision." crumbs={[{ label: "Awards" }]}>
        <div className="flex flex-wrap gap-3">
          <Button href="/awards/nominate" className="bg-white text-brand-800 hover:bg-brand-50">Submit a nomination</Button>
          <Button href="#criteria" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10">Read the criteria</Button>
        </div>
      </PageHero>
      <section className="container-page py-14">
        <div className="grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-200 bg-ink-200 md:grid-cols-6">
          {awardEdition.timeline.map((t, i) => (
            <div key={t.label} className={`p-5 ${t.done ? "bg-brand-50" : "bg-white"}`}>
              <p className="text-xs tabular-nums text-ink-400">Step {i + 1}</p>
              <p className="mt-2 text-sm font-medium">{t.label}</p>
              <p className="mt-1 text-xs text-ink-500">{formatDate(t.date)}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="container-page pb-14">
        <SectionHeader eyebrow="Categories" title="Twelve categories for 2027" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {awardCategories.map((c, i) => (
            <Card key={c.id} className="p-5">
              <p className="text-xs tabular-nums text-ink-400">{String(i + 1).padStart(2, "0")}</p>
              <p className="mt-2 font-semibold">{c.name}</p>
              <p className="mt-1 text-sm text-ink-500">{c.description}</p>
            </Card>
          ))}
        </div>
      </section>
      <section id="criteria" className="border-y border-ink-200 bg-white py-14">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="Judging" title="How nominations are evaluated" />
            <Card className="mt-8">
              <CardHeader title="Scoring rubric" description="Each criterion scored 1–10 by at least two jury members" />
              <ul className="divide-y divide-ink-100">
                {awardCategories[0].criteria.map((c, i) => (
                  <li key={c} className="flex items-center justify-between px-5 py-3 text-sm"><span>{c}</span><Badge tone="outline">{[20, 20, 20, 15, 15, 10][i]}% weight</Badge></li>
                ))}
              </ul>
            </Card>
          </div>
          <div className="grid content-start gap-4">
            {[
              [FileCheck2, "Eligibility", "Founders aged 16–35; venture operating in Bangladesh; one nomination per category per venture. Under-18 nominees require guardian consent."],
              [Scale, "Independent jury", "Jury members see only their assigned nominations and declare conflicts of interest before scoring."],
              [Gavel, "No silent changes", "Submitted jury scores are locked. Any administrative correction is logged in the audit trail with a reason."],
              [ShieldCheck, "Verification", "Shortlisted ventures go through business verification before finalists are announced."],
            ].map(([I, t, b]) => {
              const Icon = I as React.ElementType;
              return <Card key={t as string} className="flex gap-4 p-5"><Icon className="size-5 shrink-0 text-brand-700" /><div><p className="font-medium">{t as string}</p><p className="mt-1 text-sm text-ink-500">{b as string}</p></div></Card>;
            })}
          </div>
        </div>
      </section>
      <section className="container-page py-14">
        <div className="flex items-end justify-between gap-4">
          <SectionHeader eyebrow="Hall of Fame" title="Past winners" />
          <Badge tone="amber">2025 pilot edition · demo</Badge>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {hallOfFame.map((h) => {
            const f = findFounder(h.founderId)!;
            const b = findBusiness(h.businessId)!;
            return (
              <Card key={h.category} className="p-6">
                <Trophy className="size-5 text-signal" />
                <p className="eyebrow mt-4">{h.year} · {h.category}</p>
                <Link href={`/startups/${b.slug}`} className="mt-2 block text-lg font-semibold hover:text-brand-800">{b.name}</Link>
                <div className="mt-4 flex items-center gap-2 text-sm text-ink-500"><Avatar name={f.name} size={28} /> {f.name}</div>
              </Card>
            );
          })}
        </div>
      </section>
    </>
  );
}
