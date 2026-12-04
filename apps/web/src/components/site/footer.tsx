"use client";
import Link from "next/link";
import { useState } from "react";
import { Globe, AtSign, Rss, Share2, Mail, MapPin } from "lucide-react";
import { Wordmark } from "./brand";
import { useT } from "./providers";
import { Button, Input } from "../ui/primitives";
import { toast } from "@/lib/store";

const cols = [
  { title: "Explore", links: [["Founder Directory", "/founders"], ["Startup Directory", "/startups"], ["Mentors", "/mentors"], ["Campus Network", "/campus"], ["Search", "/search"]] },
  { title: "Programs", links: [["Events & Summits", "/events"], ["National Startup Awards", "/awards"], ["Opportunities", "/opportunities"], ["Learning Hub", "/learn"], ["Start a campus club", "/campus/apply"]] },
  { title: "Organisation", links: [["About YSB", "/about"], ["Mission & Vision", "/about#mission"], ["Governance", "/about#governance"], ["Founder Stories", "/stories"], ["News", "/news"], ["Design system", "/design-system"], ["Contact", "/contact"]] },
  { title: "Policies", links: [["Privacy Policy", "/policies/privacy"], ["Terms of Use", "/policies/terms"], ["Child Safeguarding", "/policies/safeguarding"], ["Code of Conduct", "/policies/code-of-conduct"], ["Community Guidelines", "/policies/community-guidelines"], ["Verification badges", "/trust"]] },
];

export function SiteFooter() {
  const t = useT();
  const [email, setEmail] = useState("");
  return (
    <footer className="bg-navy text-white">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-[1.3fr_2fr]">
        <div>
          <Wordmark inverted />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">{t("footer.tagline")}</p>
          <div className="mt-6 space-y-2 text-sm text-white/60">
            <p className="flex items-center gap-2">
              <MapPin className="size-4" /> National Secretariat, Dhaka (address to be published)
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4" /> hello@ysb.example
            </p>
          </div>
          <form
            className="mt-6 flex max-w-sm gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              if (!/^\S+@\S+\.\S+$/.test(email)) return toast("Enter a valid email", undefined, "error");
              setEmail("");
              toast("Subscribed (demo)", "No email is sent from this prototype.");
            }}
          >
            <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for the monthly digest" aria-label="Email" className="border-white/15 bg-white/5 text-white placeholder:text-white/40" />
            <Button type="submit" variant="primary">
              Subscribe
            </Button>
          </form>
        </div>
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {cols.map((c) => (
            <div key={c.title}>
              <p className="text-xs font-semibold uppercase tracking-wider text-white/40">{c.title}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([l, h]) => (
                  <li key={h}>
                    <Link href={h} className="text-sm text-white/75 transition hover:text-white">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-4 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Youth Startup Bangladesh — an independent nonprofit initiative. Prototype build: all data shown is fictional demo content.</p>
          <div className="flex gap-1">
            {[Globe, AtSign, Rss, Share2].map((I, i) => (
              <span key={i} className="rounded-lg p-2 text-white/50" title="Social links to be configured">
                <I className="size-4" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
