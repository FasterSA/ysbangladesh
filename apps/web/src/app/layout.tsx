import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/500.css";
import "@fontsource/hind-siliguri/600.css";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { LangSync } from "@/components/site/providers";

export const metadata: Metadata = {
  metadataBase: new URL("https://ysb.example"),
  title: { default: "Youth Startup Bangladesh — Where Young Ideas Become Ventures", template: "%s · Youth Startup Bangladesh" },
  description: "Bangladesh's national youth entrepreneurship development & networking platform: founders, startups, campus clubs, mentors, events and the National Youth Startup Awards.",
  openGraph: { type: "website", siteName: "Youth Startup Bangladesh", locale: "en_BD" },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#15803D", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:shadow">
          Skip to content
        </a>
        <LangSync />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
