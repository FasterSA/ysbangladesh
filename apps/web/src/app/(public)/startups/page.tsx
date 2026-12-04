import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { StartupDirectory } from "@/components/site/directories";
import { Button } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Startup Directory", description: "A national directory of youth-led startups and businesses in Bangladesh." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Startup & Business Directory" title="Explore youth-led ventures, from idea stage to established." body="Filter by category, stage and location. Featured and verified ventures are marked; verification confirms documents were reviewed, not financial performance." crumbs={[{ label: "Startups" }]}>
        <Button href="/dashboard/businesses/new">Register your startup</Button>
      </PageHero>
      <section className="container-page py-10">
        <StartupDirectory />
      </section>
    </>
  );
}
