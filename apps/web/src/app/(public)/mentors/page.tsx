import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { MentorDirectory } from "@/components/site/directories";

export const metadata: Metadata = { title: "Mentor Directory", description: "Experienced operators who volunteer time with young founders." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Mentors" title="Learn from people who have done it." body="Mentors volunteer their time and choose which requests to accept. A request is not a guaranteed session." crumbs={[{ label: "Mentors" }]} />
      <section className="container-page py-10">
        <MentorDirectory />
      </section>
    </>
  );
}
