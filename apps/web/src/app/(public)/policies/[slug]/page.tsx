import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { Alert, Card } from "@/components/ui/primitives";

const policies: Record<string, { title: string; points: string[] }> = {
  privacy: { title: "Privacy Policy", points: ["We collect only what is needed to run the platform.", "Email addresses and phone numbers are never public by default.", "Members control the visibility of their profile, education, businesses and connections.", "Data of members under 18 is private by default and never shown in public search.", "You can request export or deletion of your data."] },
  terms: { title: "Terms of Use", points: ["Membership is free and open to young people in Bangladesh.", "You are responsible for the accuracy of your profile and business information.", "YSB may remove content that breaks the Code of Conduct.", "Listings of opportunities are informational; YSB does not guarantee funding or selection."] },
  safeguarding: { title: "Child Safeguarding Policy", points: ["Members under 18 require guardian consent for in-person events.", "Adults cannot send private messages to members under 18.", "School clubs require institutional approval and a named staff safeguarding lead.", "Safeguarding concerns are escalated to a designated safeguarding lead within 24 hours.", "Minors' contact details, home addresses and photos are never published."] },
  "code-of-conduct": { title: "Code of Conduct", points: ["Treat every member with respect.", "No harassment, discrimination or unsolicited sales.", "Declare conflicts of interest in awards and mentorship.", "Report concerns through the in-app report button."] },
  "community-guidelines": { title: "Community Guidelines", points: ["Connection requests should include context.", "Collaboration requests must be relevant and specific.", "Community-submitted stories are moderated before publishing."] },
  "data-retention": { title: "Data Retention Policy", points: ["Inactive accounts are reviewed after 24 months.", "Verification documents are deleted 90 days after a decision.", "Audit logs are retained for 7 years."] },
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(policies).map((slug) => ({ slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  return { title: policies[(await params).slug].title };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = policies[(await params).slug];
  return (
    <>
      <PageHero eyebrow="Policies" title={p.title} crumbs={[{ label: "Policies" }, { label: p.title }]} />
      <section className="container-page max-w-3xl py-12">
        <Alert tone="warning" title="Draft for consultation">This summary is placeholder policy content for the prototype and has not been legally reviewed. It does not claim compliance with any law.</Alert>
        <Card className="mt-6 p-8">
          <ol className="space-y-4">{p.points.map((x, i) => <li key={i} className="flex gap-4"><span className="text-sm tabular-nums text-ink-400">{i + 1}.</span><span className="text-ink-700">{x}</span></li>)}</ol>
        </Card>
      </section>
    </>
  );
}
