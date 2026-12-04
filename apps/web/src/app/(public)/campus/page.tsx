import type { Metadata } from "next";
import { School, Users, Store, FileCheck2 } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { CampusDirectory } from "@/components/site/directories";
import { Button, Card } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Campus Network", description: "Entrepreneurship clubs in schools, colleges and universities across Bangladesh." };

export default function Page() {
  return (
    <>
      <PageHero dark eyebrow="Campus Network" title="Entrepreneurship clubs in schools, colleges and universities." body="Each club has a student executive committee, a faculty advisor and a monthly Startup Market — and reports to its district coordinator." crumbs={[{ label: "Campus Network" }]}>
        <div className="flex flex-wrap gap-3">
          <Button href="/campus/apply" className="bg-white text-brand-800 hover:bg-brand-50">Apply to start a club</Button>
        </div>
      </PageHero>
      <section className="container-page py-10">
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [School, "Institution profile", "Verified institution page with club status and leadership."],
            [Users, "Club management", "Members, executive committee and faculty advisor in one place."],
            [Store, "Monthly Startup Market", "Applications, approvals, schedules, sales and winners."],
            [FileCheck2, "Activity reports", "Monthly reports to the district coordinator."],
          ].map(([I, t, b]) => {
            const Icon = I as React.ElementType;
            return (
              <Card key={t as string} className="p-5">
                <Icon className="size-5 text-brand-700" />
                <p className="mt-4 font-medium">{t as string}</p>
                <p className="mt-1 text-sm text-ink-500">{b as string}</p>
              </Card>
            );
          })}
        </div>
        <CampusDirectory />
      </section>
    </>
  );
}
