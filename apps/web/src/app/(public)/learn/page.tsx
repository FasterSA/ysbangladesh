import type { Metadata } from "next";
import { PageHero } from "@/components/site/page-hero";
import { LearningBrowser } from "@/components/site/directories";

export const metadata: Metadata = { title: "Learning Hub", description: "Bilingual guides, courses and templates for young entrepreneurs." };

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Learning Hub · Entrepreneurship Academy" title="Practical lessons, from first idea to first investor." body="Short, bilingual guides and courses written for founders building in Bangladesh." crumbs={[{ label: "Learning Hub" }]} />
      <section className="container-page py-10">
        <LearningBrowser />
      </section>
    </>
  );
}
