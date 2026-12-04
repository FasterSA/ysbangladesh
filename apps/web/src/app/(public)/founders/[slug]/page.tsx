import type { Metadata } from "next";
import { founders } from "@ysb/shared";
import { FounderProfile } from "@/components/site/profiles";

export const dynamicParams = false;
export const generateStaticParams = () => founders.map((f) => ({ slug: f.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const f = founders.find((x) => x.slug === slug)!;
  return { title: `${f.name} — ${f.headline}`, description: f.bio, alternates: { canonical: `/founders/${f.slug}` } };
}
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const f = founders.find((x) => x.slug === slug)!;
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: f.name, description: f.headline };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FounderProfile slug={slug} />
    </>
  );
}
