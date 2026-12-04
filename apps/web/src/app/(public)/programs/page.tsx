import type { Metadata } from "next";
import { Store, HeartHandshake, Sprout, Award, GraduationCap, Rocket } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Badge, Button, Card } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Programs" };
const programs = [
  { icon: Store, name: "Campus Startup Market", who: "Students", body: "Monthly markets run by campus clubs. Students sell real products, collect structured feedback and compete for best-seller recognition.", href: "/campus", cta: "Find a campus club" },
  { icon: HeartHandshake, name: "Founder Mentorship Programme", who: "Founders", body: "Four months of structured mentorship, matched by stage and sector. Mentors volunteer; matching depends on availability.", href: "/opportunities/ysb-mentorship-programme-2027", cta: "Apply for 2027" },
  { icon: Sprout, name: "Rural & Women Founders Track", who: "Founders outside Dhaka", body: "Bootcamps, peer circles and meetups in every division, designed around local markets.", href: "/events", cta: "See upcoming meetups" },
  { icon: Award, name: "National Youth Startup Awards", who: "All ventures", body: "Annual national recognition across 12 categories with an independent jury.", href: "/awards", cta: "Nominate" },
  { icon: GraduationCap, name: "Entrepreneurship Academy", who: "Everyone", body: "Bilingual courses and templates — business registration to investor readiness.", href: "/learn", cta: "Start learning" },
  { icon: Rocket, name: "Delta Pitch & Regional Competitions", who: "Early-stage teams", body: "Regional pitch competitions feeding into the national summit.", href: "/events/delta-pitch-2027", cta: "Register a team" },
];
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Programs" title="Structured programmes for every stage." crumbs={[{ label: "Programs" }]} />
      <section className="container-page grid gap-5 py-12 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((p) => (
          <Card key={p.name} className="flex flex-col p-6">
            <div className="flex items-center justify-between"><p.icon className="size-6 text-brand-700" /><Badge tone="outline">{p.who}</Badge></div>
            <h2 className="mt-8 text-lg font-semibold tracking-tight">{p.name}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{p.body}</p>
            <Button href={p.href} variant="outline" className="mt-6 self-start">{p.cta}</Button>
          </Card>
        ))}
      </section>
    </>
  );
}
