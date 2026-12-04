import Link from "next/link";
import { ArrowRight, Users, School, HeartHandshake, Trophy, CalendarDays, BookOpen, BadgeCheck, MapPin, Store, Sprout, Award as AwardIcon } from "lucide-react";
import { founders, businesses, events, opportunities, stories, demoImpact, awardCategories, awardEdition, divisions, clubs, institutions, districtById, formatDate, daysUntil } from "@ysb/shared";
import { Button, Badge, Avatar, Logo, Card } from "@/components/ui/primitives";
import { FounderCard, BusinessCard, EventCard, OpportunityCard, StoryCard, SectionHeader, ArrowLink, Cover } from "@/components/ui/domain";
import { T } from "@/components/site/providers";

const areas = [
  { icon: Users, title: "Founder Network", body: "A verified national directory of young founders, with profiles built around ventures, not job titles.", href: "/founders" },
  { icon: School, title: "Campus Network", body: "Entrepreneurship clubs in schools, colleges and universities, each with a faculty advisor and monthly Startup Market.", href: "/campus" },
  { icon: HeartHandshake, title: "Mentorship", body: "Request time from experienced operators. Mentors control their own availability.", href: "/mentors" },
  { icon: Trophy, title: "Startup Awards", body: "An annual national awards programme with published criteria and an independent jury.", href: "/awards" },
  { icon: CalendarDays, title: "Events & Summits", body: "Founder meetups, campus startup days, pitch competitions and the national summit.", href: "/events" },
  { icon: BookOpen, title: "Learning & Development", body: "Practical, bilingual guides and courses — from trade licence to term sheet.", href: "/learn" },
];

const programs = [
  { icon: Store, name: "Campus Startup Market", body: "A monthly market where student ventures sell, collect feedback and learn by doing.", tag: "Campus" },
  { icon: HeartHandshake, name: "Founder Mentorship Programme", body: "Four months of structured mentorship, matched by stage and sector.", tag: "Mentorship" },
  { icon: Sprout, name: "Rural & Women Founders Track", body: "Dedicated meetups, bootcamps and peer circles outside the capital.", tag: "Inclusion" },
  { icon: AwardIcon, name: "National Youth Startup Awards", body: "Twelve categories recognising ventures from every division.", tag: "Annual" },
];

export default function Home() {
  const summit = events[0];
  const upcoming = events.filter((e) => daysUntil(e.date) >= 0 && e.id !== summit.id).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 4);
  const divisionClubs = divisions.map((d) => ({ ...d, clubs: clubs.filter((c) => districtById(institutions.find((i) => i.id === c.institutionId)!.districtId)?.divisionId === d.id).length }));
  const featuredStory = stories[0];

  return (
    <>
      {/* ───────── HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="container-page grid items-center gap-12 pt-14 pb-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-20 lg:pb-24">
          <div>
            <p className="eyebrow flex items-center gap-2">
              <span className="inline-block size-1.5 rounded-full bg-signal" />
              <T k="hero.eyebrow" />
            </p>
            <h1 className="mt-5 text-balance text-[44px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink-900 sm:text-6xl lg:text-[68px]">
              <T k="hero.title" />
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-500">
              <T k="hero.body" />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/register" size="lg">
                <T k="hero.cta1" /> <ArrowRight className="size-4" />
              </Button>
              <Button href="/founders" variant="outline" size="lg">
                <T k="hero.cta2" />
              </Button>
            </div>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-ink-200 pt-6">
              {[
                ["8", "divisions"],
                ["64", "districts"],
                ["1", "national network"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-semibold tracking-tight tabular-nums">{n}</dt>
                  <dd className="text-sm text-ink-500">{l}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Ecosystem composition */}
          <div className="relative">
            <div className="delta-bg relative overflow-hidden rounded-[22px] bg-brand-800 p-6 sm:p-8">
              <div className="flex items-center justify-between text-white/70">
                <span className="text-xs font-medium uppercase tracking-widest">Live directory · demo</span>
                <span className="flex items-center gap-1.5 text-xs">
                  <span className="size-1.5 animate-pulse rounded-full bg-brand-300" /> 8 divisions
                </span>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-[1.15fr_1fr]">
                <div className="rounded-2xl bg-white p-4 shadow-[var(--shadow-pop)]">
                  <div className="flex items-center gap-3">
                    <Avatar name="Nusrat Jahan" size={44} />
                    <div>
                      <p className="flex items-center gap-1 text-sm font-semibold">
                        Nusrat Jahan <BadgeCheck className="size-4 fill-brand-600 text-white" />
                      </p>
                      <p className="text-xs text-ink-500">Founder, KrishiLink</p>
                    </div>
                  </div>
                  <p className="mt-3 text-[13px] leading-snug text-ink-700">Fair, transparent supply chains for smallholder farmers in the Barind tract.</p>
                  <div className="mt-3 flex gap-1.5">
                    <Badge tone="green">Agriculture</Badge>
                    <Badge tone="outline">Seed</Badge>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-ink-100 pt-3 text-xs text-ink-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3" /> Rajshahi
                    </span>
                    <span className="rounded-md bg-brand-600 px-2 py-1 font-medium text-white">Connect</span>
                  </div>
                </div>
                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl bg-white p-4 shadow-[var(--shadow-pop)]">
                    <p className="text-[11px] font-semibold tracking-wider text-signal">23 JAN 2027</p>
                    <p className="mt-1 text-sm font-semibold leading-snug">National Youth Startup Summit</p>
                    <div className="mt-3 h-1.5 rounded-full bg-ink-100">
                      <div className="h-1.5 rounded-full bg-brand-600" style={{ width: "61%" }} />
                    </div>
                    <p className="mt-1.5 text-[11px] text-ink-500">912 of 1,500 registered</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-4 text-white ring-1 ring-white/15">
                    <p className="text-[11px] uppercase tracking-wider text-white/60">Campus clubs by division</p>
                    <div className="mt-3 flex h-14 items-end gap-1.5">
                      {[9, 7, 6, 8, 3, 4, 2, 5].map((v, i) => (
                        <div key={i} className="flex-1 rounded-sm bg-brand-300/80" style={{ height: `${v * 11}%` }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 shadow-[var(--shadow-pop)]">
                <Logo name="SolarGhor" size={36} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">SolarGhor</p>
                  <p className="truncate text-xs text-ink-500">Pay-as-you-go solar irrigation · Kurigram</p>
                </div>
                <Badge tone="green">Finalist</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── ECOSYSTEM */}
      <section className="border-y border-ink-200 bg-ink-50 py-20 lg:py-28">
        <div className="container-page">
          <SectionHeader index="01" eyebrow="The ecosystem" title="One platform for every stage of a young founder's journey." body="From a first idea in a campus club to a verified venture with a national network — YSB brings the pieces together." />
          <div className="mt-14 grid overflow-hidden rounded-[var(--radius-card)] border border-ink-200 bg-ink-200 sm:grid-cols-2 lg:grid-cols-3" style={{ gap: 1 }}>
            {areas.map((a, i) => (
              <Link key={a.title} href={a.href} className="group bg-white p-7 transition hover:bg-brand-50/40">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                    <a.icon className="size-5" />
                  </span>
                  <span className="text-xs tabular-nums text-ink-400">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{a.body}</p>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-brand-700 opacity-0 transition group-hover:opacity-100">
                  Explore <ArrowRight className="size-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── FOUNDERS */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeader index="02" eyebrow="Founder discovery" title="Meet the founders building across Bangladesh." action={<ArrowLink href="/founders">Browse all founders</ArrowLink>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[founders[0], founders[3], founders[10], founders[12]].map((f) => (
              <FounderCard key={f.id} f={f} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── STARTUPS */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeader index="03" eyebrow="Startup discovery" title="Ventures from Teknaf to Tetulia." body="A national directory of youth-led businesses, searchable by sector, stage and district." action={<ArrowLink href="/startups">Explore the directory</ArrowLink>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businesses
              .filter((b) => b.featured)
              .slice(0, 4)
              .map((b) => (
                <BusinessCard key={b.id} b={b} />
              ))}
          </div>
        </div>
      </section>

      {/* ───────── CAMPUS */}
      <section className="bg-white py-20 lg:py-28 border-y border-ink-200">
        <div className="container-page grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader index="04" eyebrow="Campus Network" title="An entrepreneurship club on every campus." body="Schools, colleges and universities run YSB clubs with a student executive committee and a faculty advisor. Clubs host monthly Startup Markets and send activity reports to their district coordinator." />
            <ol className="mt-10 space-y-5">
              {[
                ["Apply", "A student organiser and a faculty advisor submit a campus application."],
                ["Review", "District coordinators review. Schools require institutional approval and safeguarding sign-off."],
                ["Launch", "Approved clubs get a dashboard for members, events, Startup Markets and reports."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ink-200 text-sm font-semibold tabular-nums">{i + 1}</span>
                  <div>
                    <p className="font-medium">{t}</p>
                    <p className="text-sm text-ink-500">{b}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/campus/apply">Start a campus club</Button>
              <Button href="/campus" variant="outline">
                Browse institutions
              </Button>
            </div>
          </div>
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between border-b border-ink-100 px-6 py-4">
              <p className="text-sm font-semibold">Active clubs by division</p>
              <Badge>Demo data</Badge>
            </div>
            <ul className="divide-y divide-ink-100">
              {divisionClubs.map((d) => (
                <li key={d.id} className="flex items-center gap-4 px-6 py-3">
                  <span className="w-28 text-sm text-ink-700">
                    {d.name} <span className="font-bn text-xs text-ink-400">{d.nameBn}</span>
                  </span>
                  <div className="flex flex-1 gap-1">
                    {Array.from({ length: 4 }, (_, i) => (
                      <span key={i} className={`h-2.5 flex-1 rounded-sm ${i < d.clubs ? "bg-brand-600" : "bg-ink-100"}`} />
                    ))}
                  </div>
                  <span className="w-6 text-right text-sm font-medium tabular-nums">{d.clubs}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ───────── PROGRAMS */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeader index="05" eyebrow="Programs" title="Structured programmes, not one-off events." action={<ArrowLink href="/programs">All programmes</ArrowLink>} />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {programs.map((p) => (
              <Card key={p.name} className="flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <p.icon className="size-5 text-brand-700" />
                  <Badge tone="outline">{p.tag}</Badge>
                </div>
                <h3 className="mt-8 font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{p.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── EVENTS */}
      <section className="pb-20 lg:pb-28">
        <div className="container-page">
          <SectionHeader index="06" eyebrow="Upcoming events" title="Meet in person. Learn together." action={<ArrowLink href="/events">Full calendar</ArrowLink>} />
          <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
            <Link href={`/events/${summit.slug}`} className="group relative flex min-h-[380px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)] bg-navy p-8 text-white">
              <Cover seed="summit-27" dark className="absolute inset-0" />
              <div className="relative">
                <Badge tone="green" className="bg-white/10 text-white ring-white/20">
                  Flagship · {summit.mode}
                </Badge>
                <h3 className="mt-4 max-w-md text-3xl font-semibold tracking-tight">{summit.title}</h3>
                <p className="mt-3 max-w-md text-white/70">{summit.summary}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/80">
                  <span>{formatDate(summit.date)}</span>
                  <span>Dhaka</span>
                  <span>{summit.registered.toLocaleString("en-IN")} registered</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 group-hover:text-white">
                  Register now <ArrowRight className="size-4" />
                </span>
              </div>
            </Link>
            <div className="grid gap-4">
              {upcoming.slice(0, 3).map((e) => (
                <EventCard key={e.id} e={e} horizontal />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── AWARDS */}
      <section className="delta-bg bg-brand-800 py-20 text-white lg:py-28">
        <div className="container-page grid gap-14 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow flex items-center gap-3 !text-brand-300">
              <span className="tabular-nums text-white/40">07</span>
              <span className="h-px w-8 bg-white/30" />
              National Youth Startup Awards
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.025em] md:text-[40px] md:leading-[1.1]">Recognising the ventures shaping Bangladesh&apos;s next decade.</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/70">Twelve categories. Published eligibility rules and judging criteria. An independent jury with conflict-of-interest declarations and an audit trail for every decision.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/awards/nominate" className="bg-white text-brand-800 hover:bg-brand-50">
                Submit a nomination
              </Button>
              <Button href="/awards" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10">
                Categories & criteria
              </Button>
            </div>
            <ol className="mt-12 space-y-0 border-l border-white/20">
              {awardEdition.timeline.map((t) => (
                <li key={t.label} className="relative pb-4 pl-6 last:pb-0">
                  <span className={`absolute top-1.5 -left-[5px] size-2.5 rounded-full ${t.done ? "bg-brand-300" : "border border-white/40 bg-brand-800"}`} />
                  <p className="text-sm">
                    <span className="font-medium">{t.label}</span> <span className="text-white/50">· {formatDate(t.date)}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="grid content-start gap-2 sm:grid-cols-2">
            {awardCategories.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3.5">
                <span className="text-xs tabular-nums text-white/40">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-sm font-medium">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── OPPORTUNITIES */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeader index="08" eyebrow="Opportunities" title="Grants, accelerators, internships and more." body="Curated listings from partners. YSB never guarantees funding or selection." action={<ArrowLink href="/opportunities">See all opportunities</ArrowLink>} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {opportunities.slice(1, 5).map((o) => (
              <OpportunityCard key={o.id} o={o} />
            ))}
          </div>
        </div>
      </section>

      {/* ───────── STORIES */}
      <section className="border-t border-ink-200 bg-white py-20 lg:py-28">
        <div className="container-page">
          <SectionHeader index="09" eyebrow="Founder stories" title="Honest accounts from people building things." action={<ArrowLink href="/stories">Read more stories</ArrowLink>} />
          <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <StoryCard s={featuredStory} large />
            <div className="grid gap-10">
              {stories.slice(1, 3).map((s) => (
                <StoryCard key={s.id} s={s} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────── IMPACT */}
      <section className="border-y border-ink-200 bg-ink-50 py-16">
        <div className="container-page">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">Impact</p>
            <Badge tone="amber">Demo figures — production values come from live, audited records</Badge>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-ink-200 bg-ink-200 lg:grid-cols-4">
            {demoImpact.map((m) => (
              <div key={m.label} className="bg-white p-6">
                <dd className="text-4xl font-semibold tracking-tight tabular-nums">{m.value}</dd>
                <dt className="mt-1 text-sm text-ink-500">{m.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ───────── CTA */}
      <section className="py-20 lg:py-28">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[22px] bg-navy px-8 py-16 text-center text-white sm:px-16">
            <div className="delta-bg absolute inset-0 opacity-60" />
            <div className="relative">
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-[-0.025em] md:text-5xl">
                <T k="cta.title" />
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-white/65">Membership is free for young people across Bangladesh. Create a profile, register your venture and join a campus club in minutes.</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/register" size="lg">
                  <T k="cta.member" />
                </Button>
                <Button href="/register?intent=startup" size="lg" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10">
                  <T k="cta.startup" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
