import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { FounderDirectory } from "@/components/site/directories";
import { Button } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Founder Directory", description: "Search young founders across all 8 divisions and 64 districts of Bangladesh." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Founder Directory" title="Find young founders across Bangladesh." body="Search by name, venture, district or sector. Contact details are never shown publicly — connect through the platform." crumbs={[{ label: "Founders" }]}>
        <div className="flex flex-wrap gap-3">
          <Button href="/register">Create your founder profile</Button>
          <Button href="/trust" variant="outline">What does “Verified” mean?</Button>
        </div>
      </PageHero>
      <section className="container-page py-10">
        <FounderDirectory />
      </section>
    </>
  );
}
