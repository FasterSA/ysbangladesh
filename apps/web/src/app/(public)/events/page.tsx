import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { EventsBrowser } from "@/components/site/directories";

export const metadata: Metadata = { title: "Events & Summits", description: "Founder meetups, campus startup days, pitch competitions and the National Youth Startup Summit." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Events & Summits" title="Meetups, markets, bootcamps and the national summit." body="Register in a click. Under-18 participants need guardian consent for in-person events." crumbs={[{ label: "Events" }]} />
      <section className="container-page py-10">
        <EventsBrowser />
      </section>
    </>
  );
}
