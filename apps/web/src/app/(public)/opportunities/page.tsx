import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { OpportunityBrowser } from "@/components/site/directories";
import { Alert } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Opportunities", description: "Grants, accelerators, competitions, internships and training for young founders." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Opportunities" title="Grants, accelerators, competitions and jobs." body="Save listings to your dashboard and track where you've applied." crumbs={[{ label: "Opportunities" }]} />
      <section className="container-page py-10">
        <Alert tone="info" className="mb-6" title="Listings are provided by partner organisations">
          YSB does not guarantee funding, investment or selection. Always check eligibility on the organiser&apos;s own page.
        </Alert>
        <OpportunityBrowser />
      </section>
    </>
  );
}
