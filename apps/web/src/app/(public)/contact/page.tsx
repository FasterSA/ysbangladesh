import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Card } from "@/components/ui/primitives";
import { ContactForm } from "@/components/site/forms";

export const metadata: Metadata = { title: "Contact" };
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Talk to the YSB team." body="Partnerships, campus clubs, media and member support." crumbs={[{ label: "Contact" }]} />
      <section className="container-page grid gap-8 py-12 lg:grid-cols-[1fr_360px]">
        <Card className="p-6 md:p-8"><ContactForm /></Card>
        <div className="space-y-4">
          {[[Mail, "Email", "hello@ysb.example"], [MapPin, "National Secretariat", "Dhaka — address to be published"], [Clock, "Response time", "Within 2 working days"]].map(([I, t, v]) => {
            const Icon = I as React.ElementType;
            return <Card key={t as string} className="flex gap-4 p-5"><Icon className="size-5 text-brand-700" /><div><p className="text-sm font-medium">{t as string}</p><p className="text-sm text-ink-500">{v as string}</p></div></Card>;
          })}
        </div>
      </section>
    </>
  );
}
