import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-brand-800 text-center text-[12px] text-white/85">
        <p className="container-page py-1.5">
          Interactive prototype · All people, businesses and figures are <span className="font-medium text-white">fictional demo data</span> · Actions are saved only in this browser
        </p>
      </div>
      <SiteHeader />
      <main id="main">{children}</main>
      <SiteFooter />
    </>
  );
}
