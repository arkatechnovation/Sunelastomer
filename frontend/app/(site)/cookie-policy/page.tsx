import Link from "next/link";
import Image from "next/image";
import { ShieldCheck, Cookie, ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { company } from "@/data/products";

export function generateMetadata() {
  return createPageMetadata({
    title: "Cookie Policy",
    path: "/cookie-policy",
    description:
      "Review how Sun Elastomers Private Limited uses essential and preference cookies on its pharmaceutical catalog website.",
    keywords: ["Sun Elastomers cookie policy", "pharmaceutical website cookies", "privacy preferences"],
  });
}

export default function Page() {
  return (
    <main>
      <section className="relative h-[280px] md:h-[450px] w-full overflow-hidden bg-ink pt-16 md:pt-24 text-white">
        <div className="hidden md:block absolute inset-0">
          <Image src="/banners/desktop/banner.webp" alt="Cookie Policy banner" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="block md:hidden absolute inset-0">
          <Image src="/banners/mobile/banner.webp" alt="Cookie Policy banner" fill priority sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-black/45 z-10" />
        <div className="absolute inset-0 flex items-center z-20">
          <div className="mx-auto w-full max-w-7xl px-8 lg:px-1 flex flex-col items-start">
            <div className="border-l-[6px] border-crimson pl-4">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-golden">
                  Legal Information
                </span>
              </div>
              <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                Cookie Policy
              </h1>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-4xl px-5">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-crimson">
              <Cookie size={24} />
              <h2 className="font-display text-2xl font-black text-ink">How We Use Cookies</h2>
            </div>
            <p className="text-sm leading-7 text-muted">
              {company.name} uses essential browser storage to remember your cookie consent preferences and support smooth navigation across product categories and inquiry forms.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-cream p-5">
                <p className="flex items-center gap-2 text-sm font-black text-ink">
                  <ShieldCheck size={16} className="text-crimson" /> Essential Storage
                </p>
                <p className="mt-2 text-xs leading-6 text-muted">
                  Stores your consent selection locally so the preference banner does not interrupt repeat visits.
                </p>
              </div>
              <div className="rounded-lg bg-cream p-5">
                <p className="text-sm font-black text-ink">Preference Controls</p>
                <p className="mt-2 text-xs leading-6 text-muted">
                  You can accept, reject, or customize optional performance and experience preferences at any time.
                </p>
              </div>
            </div>
            <Link href="/privacy-policy" className="btn-outline inline-flex px-5 py-3 text-sm">
              <ArrowLeft size={16} /> View Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
