import type { Metadata } from "next";
import { Target, Eye, Scale, FileSearch, Users, Landmark, Network, Handshake, UserRound } from "lucide-react";
import { divisions } from "@ysb/shared";
import { PageHero } from "@/components/site/page-hero";
import { Badge, Card } from "@/components/ui/primitives";
import { SectionHeader } from "@/components/ui/domain";

export const metadata: Metadata = { title: "About YSB", description: "Youth Startup Bangladesh is an independent nonprofit building a national youth entrepreneurship ecosystem." };

const objectives = [
  "Promote entrepreneurship among young people.",
  "Connect founders and aspiring entrepreneurs nationwide.",
  "Build a verified directory of young founders and their businesses.",
  "Establish entrepreneurship clubs in schools, colleges and universities.",
  "Organise national startup competitions and annual awards.",
  "Provide mentorship, training and startup development support.",
  "Organise founder meetups, summits, networking events and startup expos.",
  "Connect young founders with investors, mentors, partners and opportunities.",
  "Encourage women entrepreneurship and rural entrepreneurship.",
  "Build a transparent, inclusive and sustainable startup ecosystem.",
];

function Placeholder({ role }: { role: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-dashed border-ink-300 bg-white p-4">
      <span className="flex size-11 items-center justify-center rounded-full bg-ink-100"><UserRound className="size-5 text-ink-400" /></span>
      <div><p className="text-sm font-medium text-ink-500">To be announced</p><p className="text-xs text-ink-400">{role}</p></div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <PageHero eyebrow="About YSB" title="A national, independent home for young founders." body="Youth Startup Bangladesh is a nonprofit youth entrepreneurship development, networking and ecosystem-building organisation working across all 8 divisions and 64 districts." crumbs={[{ label: "About" }]} />

      <section id="mission" className="container-page grid gap-6 py-16 md:grid-cols-2">
        <Card className="p-8">
          <Target className="size-6 text-brand-700" />
          <p className="eyebrow mt-6">Mission</p>
          <p className="mt-3 text-xl leading-relaxed tracking-tight">To empower young people across Bangladesh with entrepreneurship education, founder networking, mentorship, startup development opportunities, campus programmes and access to the wider business ecosystem.</p>
        </Card>
        <Card className="bg-brand-800 p-8 text-white border-brand-900">
          <Eye className="size-6 text-brand-300" />
          <p className="eyebrow mt-6 !text-brand-300">Vision</p>
          <p className="mt-3 text-xl leading-relaxed tracking-tight">The largest accessible youth entrepreneurship ecosystem in Bangladesh — where every aspiring young entrepreneur can discover opportunities, connect with people, develop ideas, launch ventures and grow businesses.</p>
        </Card>
      </section>

      <section className="border-y border-ink-200 bg-white py-16">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <SectionHeader eyebrow="Our objectives" title="Ten commitments that shape every programme." />
          <ol className="grid gap-x-8 sm:grid-cols-2">
            {objectives.map((o, i) => (
              <li key={o} className="flex gap-4 border-t border-ink-200 py-4">
                <span className="text-sm tabular-nums text-ink-400">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[15px] text-ink-700">{o}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="governance" className="container-page py-16">
        <SectionHeader eyebrow="Governance & transparency" title="Independent by design." body="YSB is an independent nonprofit initiative. Nonprofit activities are governed separately from any technology or commercial partner." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            [Scale, "Independent governance", "A board and advisory council with published terms of reference and conflict-of-interest declarations."],
            [FileSearch, "Transparency", "Annual reports, award judging criteria and policies are public. Audited figures replace demo data before launch."],
            [Handshake, "Partner separation", "Partners can sponsor programmes but never influence verification, awards or directory ranking."],
          ].map(([I, t, b]) => {
            const Icon = I as React.ElementType;
            return (
              <Card key={t as string} className="p-6"><Icon className="size-5 text-brand-700" /><p className="mt-4 font-semibold">{t as string}</p><p className="mt-1.5 text-sm leading-relaxed text-ink-500">{b as string}</p></Card>
            );
          })}
        </div>
      </section>

      <section className="border-t border-ink-200 bg-ink-50 py-16">
        <div className="container-page space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SectionHeader eyebrow="People" title="Leadership, team & advisory council" />
            <Badge tone="amber">Official appointments will be published here</Badge>
          </div>
          {[
            [Landmark, "National leadership", ["Chairperson", "Executive Director", "General Secretary"]],
            [Users, "Our team", ["Programmes Lead", "Campus Network Lead", "Partnerships Lead", "Communications Lead"]],
            [Scale, "Advisory council", ["Advisor — Entrepreneurship", "Advisor — Education", "Advisor — Legal & Governance"]],
          ].map(([I, t, roles]) => {
            const Icon = I as React.ElementType;
            return (
              <div key={t as string}>
                <p className="mb-4 flex items-center gap-2 font-semibold"><Icon className="size-5 text-ink-400" /> {t as string}</p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{(roles as string[]).map((r) => <Placeholder key={r} role={r} />)}</div>
              </div>
            );
          })}
          <div>
            <p className="mb-4 flex items-center gap-2 font-semibold"><Network className="size-5 text-ink-400" /> Regional network</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {divisions.map((d) => (
                <Card key={d.id} className="p-4"><p className="font-medium">{d.name} <span className="font-bn text-sm text-ink-400">{d.nameBn}</span></p><p className="mt-1 text-xs text-ink-500">Divisional coordinator · appointment pending</p></Card>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 font-semibold">Partners</p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">{Array.from({ length: 5 }, (_, i) => <div key={i} className="flex h-20 items-center justify-center rounded-xl border border-dashed border-ink-300 bg-white text-xs text-ink-400">Partner logo</div>)}</div>
          </div>
        </div>
      </section>
    </>
  );
}
