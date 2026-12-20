import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { PartnerStrip } from "@/components/sections/PartnerStrip";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { ApproachSection } from "@/components/sections/ApproachSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description: COMPANY.aboutPositioning,
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-bg pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-sm opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
          aria-hidden="true"
        />
        <div className="container-fintuity relative">
          <Reveal className="max-w-3xl">
            <span className="section-eyebrow">
              <Sparkles className="h-3.5 w-3.5 text-teal-brand" />
              About Fintuity
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-navy-brand sm:text-5xl">
              Your Finance Partner,{" "}
              <span className="text-teal-brand">Focused on You.</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              {COMPANY.aboutPositioning}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">
                Talk to an Expert
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary">
                Explore Our Services
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PartnerStrip />

      {/* Philosophy, Commitment, Tech-Driven Approach */}
      <section className="bg-white py-20 lg:py-24">
        <div className="container-fintuity">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {[
              {
                icon: Target,
                eyebrow: "Our Philosophy",
                title: "Clarity Over Complexity",
                description:
                  "Financial management should help business leaders make informed decisions rather than slow operations down. We organize records, reporting, and filings into transparent, manageable workflows.",
              },
              {
                icon: ShieldCheck,
                eyebrow: "Our Commitment",
                title: "Structured, Reliable Support",
                description:
                  "We treat every client's financial records, payroll information, and statutory responsibilities with confidentiality, accuracy, and responsive communication.",
              },
              {
                icon: Cpu,
                eyebrow: "Technology-Driven",
                title: "Modern Cloud Accounting",
                description:
                  "By combining professional accounting expertise with modern platforms such as QuickBooks Online and Xero, we streamline documentation and workflow automation.",
              },
            ].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal
                  key={card.title}
                  delay={idx * 0.08}
                  className="rounded-2xl border border-surface-border bg-surface-bg/60 p-7 shadow-soft transition-colors hover:border-teal-brand/35 hover:bg-white hover:shadow-card"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal-brand">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-teal-brand">
                    {card.eyebrow}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-navy-brand">
                    {card.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {card.description}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-14 rounded-2xl border border-surface-border bg-surface-bg p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-bold text-navy-brand sm:text-3xl">
                  Comprehensive Support Under One Roof
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  From everyday bookkeeping and payroll administration to
                  corporate registration, tax compliance, and NGOAB consultancy,
                  Fintuity brings connected financial disciplines together so
                  your team can focus on its core mission.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-5">
                {[
                  "Accounting & Financial Consulting",
                  "Payroll & HR Services",
                  "Corporate & RJSCF Support",
                  "Taxation & Regulatory Compliance",
                  "NGOAB Consultancy Services",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 rounded-xl border border-surface-border bg-white px-3.5 py-2.5 text-xs font-semibold text-navy-brand"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-brand" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <WhyChooseSection />
      <ApproachSection />
      <CtaSection />
    </>
  );
}
