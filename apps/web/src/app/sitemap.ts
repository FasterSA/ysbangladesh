import type { MetadataRoute } from "next";
import { founders, businesses, events, mentors, institutions, stories, opportunities, learning } from "@ysb/shared";

export const dynamic = "force-static";
const base = "https://ysb.example";
/** Public pages only — dashboards and admin are excluded (and set to noindex). */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/about", "/founders", "/startups", "/mentors", "/campus", "/programs", "/events", "/awards", "/opportunities", "/learn", "/stories", "/news", "/contact", "/trust"];
  return [
    ...staticPaths.map((p) => ({ url: `${base}${p}/` })),
    ...founders.map((f) => ({ url: `${base}/founders/${f.slug}/` })),
    ...businesses.map((b) => ({ url: `${base}/startups/${b.slug}/` })),
    ...events.map((e) => ({ url: `${base}/events/${e.slug}/` })),
    ...mentors.map((m) => ({ url: `${base}/mentors/${m.slug}/` })),
    ...institutions.map((i) => ({ url: `${base}/campus/${i.slug}/` })),
    ...stories.map((s) => ({ url: `${base}/stories/${s.slug}/` })),
    ...opportunities.map((o) => ({ url: `${base}/opportunities/${o.slug}/` })),
    ...learning.map((l) => ({ url: `${base}/learn/${l.slug}/` })),
  ];
}
