import type { Metadata } from "next";
import { BadgeCheck } from "lucide-react";
import { verificationLabels } from "@ysb/shared";
import { PageHero } from "@/components/site/page-hero";
import { Card, Table, Td } from "@/components/ui/primitives";
import { VerificationBadge } from "@/components/ui/domain";

export const metadata: Metadata = { title: "Verification & trust" };
const types = [
  ["Founder identity", "National ID or student ID reviewed by an authorised admin. Documents deleted after decision."],
  ["Business", "Trade licence, RJSC certificate or equivalent reviewed. Does not certify financial performance or legal standing."],
  ["Institution", "Confirmed through official institutional contact."],
  ["Campus club", "Approved application with faculty advisor consent."],
  ["Mentor", "Professional background checked against public sources and references."],
  ["Organisational representative", "Appointment letter from YSB national secretariat."],
];
export default function Page() {
  return (
    <>
      <PageHero eyebrow="Trust & safety" title="What a verified badge means — and what it doesn't." crumbs={[{ label: "Verification" }]} />
      <section className="container-page max-w-4xl space-y-8 py-12">
        <Card className="flex gap-4 p-6">
          <BadgeCheck className="size-8 shrink-0 fill-brand-600 text-white" />
          <p className="text-ink-700">A verified badge appears <strong>only after an authorised YSB administrator approves</strong> the relevant documents. YSB does not certify the legal status, financial credibility or investment-worthiness of any business.</p>
        </Card>
        <Card>
          <Table head={["Verification type", "What is checked"]}>
            {types.map(([t, d]) => <tr key={t}><Td className="font-medium">{t}</Td><Td className="text-ink-500">{d}</Td></tr>)}
          </Table>
        </Card>
        <Card>
          <Table head={["Status", "Meaning"]}>
            {(Object.keys(verificationLabels) as (keyof typeof verificationLabels)[]).map((k) => (
              <tr key={k}><Td><VerificationBadge status={k} /></Td><Td className="text-ink-500">{{ not_submitted: "No documents submitted yet.", pending: "Submitted and waiting in the review queue.", under_review: "An administrator is reviewing.", verified: "Approved by an authorised administrator.", rejected: "Not approved; the member can resubmit.", more_info: "The reviewer needs additional documents." }[k]}</Td></tr>
            ))}
          </Table>
        </Card>
      </section>
    </>
  );
}
