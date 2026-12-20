import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { SERVICE_CATEGORIES, getServiceBySlug } from "@/data/services";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { ServiceIllustration } from "@/components/illustrations/ServiceIllustrations";
import { CtaSection } from "@/components/sections/CtaSection";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_URL } from "@/lib/utils";

interface ServicePageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return SERVICE_CATEGORIES.map((service) => ({
    slug: service.slug,
  }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: service.title,
    description: service.seoDescription,
    alternates: {
      canonical: `${SITE_URL}/services/${service.slug}`,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export default function ServiceDetailPage({ params }: ServicePageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    notFound();
  }

  const relatedServices = SERVICE_CATEGORIES.filter(
    (item) => item.slug !== service.slug
  );

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface-bg pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-sm opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
          aria-hidden="true"
        />
        <div className="container-fintuity relative">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-teal-dark transition-colors hover:text-navy-brand"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-6 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-teal-brand/20 bg-teal-light/70 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark">
                <ServiceIcon icon={service.icon} className="h-3.5 w-3.5" />
                <span>Fintuity Service Category</span>
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-brand sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 font-display text-lg font-semibold text-teal-brand">
                {service.tagline}
              </p>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                {service.overview}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact#contact-form" className="btn-primary">
                  Talk to an Expert
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="#included-services" className="btn-secondary">
                  View Included Services
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <ServiceIllustration type={service.icon} />
            </div>
          </div>
        </div>
      </section>

      {/* Complete service checklist */}
      <section
        id="included-services"
        className="border-y border-surface-border bg-white py-20"
      >
        <div className="container-fintuity">
          <Reveal className="max-w-2xl">
            <span className="section-eyebrow">Complete Scope</span>
            <h2 className="mt-4 font-display text-3xl font-bold text-navy-brand sm:text-4xl">
              Services Included in {service.shortTitle}
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              Structured support across each component listed below.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.services.map((item, idx) => (
              <Reveal
                key={item}
                delay={idx * 0.04}
                className="flex items-start gap-3 rounded-xl border border-surface-border bg-surface-bg/60 p-4 transition-colors hover:border-teal-brand/35 hover:bg-white hover:shadow-soft"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-brand" />
                <span className="font-display text-sm font-bold text-navy-brand">
                  {item}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Approach */}
      <section className="bg-surface-bg py-20">
        <div className="container-fintuity grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="section-eyebrow">Common Challenges</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy-brand">
                Business Problems This Addresses
              </h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {service.challenges.map((challenge, idx) => (
                <Reveal
                  key={challenge.title}
                  delay={idx * 0.07}
                  className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700">
                      <AlertTriangle className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-navy-brand">
                        {challenge.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {challenge.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <span className="section-eyebrow">Our Workflow</span>
              <h2 className="mt-4 font-display text-3xl font-bold text-navy-brand">
                How Fintuity Approaches It
              </h2>
            </Reveal>
            <div className="mt-8 space-y-4">
              {service.approach.map((step, idx) => (
                <Reveal
                  key={step.step}
                  delay={idx * 0.07}
                  className="rounded-2xl border border-teal-brand/25 bg-navy-brand p-6 text-white shadow-soft"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-brand font-display text-sm font-extrabold text-white">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      <section className="border-t border-surface-border bg-white py-20">
        <div className="container-fintuity">
          <Reveal>
            <h2 className="font-display text-2xl font-bold text-navy-brand sm:text-3xl">
              Explore Related Services
            </h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {relatedServices.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-surface-border bg-surface-bg/60 p-5 transition-all hover:border-teal-brand/40 hover:bg-white hover:shadow-card"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-light text-teal-brand transition-colors group-hover:bg-teal-brand group-hover:text-white">
                  <ServiceIcon icon={rel.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-navy-brand group-hover:text-teal-dark">
                  {rel.title}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-ink-muted">
                  {rel.tagline}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-dark">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
