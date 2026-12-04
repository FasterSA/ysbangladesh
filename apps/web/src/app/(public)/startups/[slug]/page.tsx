import type { Metadata } from "next";
import { businesses } from "@ysb/shared";
import { BusinessProfile } from "@/components/site/profiles";

export const dynamicParams = false;
export const generateStaticParams = () => businesses.map((b) => ({ slug: b.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const b = businesses.find((x) => x.slug === slug)!;
  return { title: `${b.name} — ${b.tagline}`, description: b.description, alternates: { canonical: `/startups/${b.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const b = businesses.find((x) => x.slug === slug)!;
  const jsonLd = { "@context": "https://schema.org", "@type": "Organization", name: b.name, description: b.tagline, foundingDate: String(b.founded) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BusinessProfile id={b.id} />
    </>
  );
}
