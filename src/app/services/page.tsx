import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Fintuity's accounting, financial consulting, payroll & HR, corporate & RJSCF, taxation & regulatory compliance, and NGOAB consultancy services.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-surface-bg pt-28 pb-14 sm:pt-32 lg:pt-36 lg:pb-16">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-sm opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
          aria-hidden="true"
        />
        <div className="container-fintuity relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-teal-brand" />
              Our Services
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-navy-brand sm:text-5xl">
              Everything Your Business Needs,{" "}
              <span className="text-teal-brand">Under One Roof.</span>
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              Comprehensive accounting, taxation, payroll, corporate, and NGOAB
              consultancy services structured around your operational needs.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-fintuity space-y-8">
          {SERVICE_CATEGORIES.map((category, idx) => (
            <Reveal
              key={category.slug}
              delay={idx * 0.05}
              className="group rounded-2xl border border-surface-border bg-surface-bg/55 p-6 shadow-soft transition-all duration-300 hover:border-teal-brand/40 hover:bg-white hover:shadow-card sm:p-8"
            >
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-brand text-mint-brand transition-colors group-hover:bg-teal-brand group-hover:text-white">
                      <ServiceIcon icon={category.icon} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-teal-brand">
                      0{idx + 1} &middot; {category.services.length} services
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-navy-brand">
                    {category.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {category.summary}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={`/services/${category.slug}`}
                      className="btn-primary !py-2.5 !px-5"
                    >
                      Explore Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/contact#contact-form"
                      className="btn-secondary !py-2.5 !px-5"
                    >
                      Request Consultation
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <div className="rounded-xl border border-surface-border bg-white p-5 sm:p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                      Included Services
                    </p>
                    <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-navy-brand/90 sm:grid-cols-2">
                      {category.services.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
