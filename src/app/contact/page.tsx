import type { Metadata } from "next";
import {
  Globe,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SITE_URL } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Fintuity for accounting, financial consulting, payroll, corporate & RJSCF, taxation, VAT, and NGOAB consultancy support.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden bg-surface-bg pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24">
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-sm opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_85%)]"
        aria-hidden="true"
      />

      <div className="container-fintuity relative">
        <Reveal className="max-w-3xl">
          <span className="section-eyebrow">
            <Sparkles className="h-3.5 w-3.5 text-teal-brand" />
            Contact Fintuity
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight tracking-tight text-navy-brand sm:text-5xl">
            Let&apos;s Talk About Your{" "}
            <span className="text-teal-brand">Financial Needs.</span>
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            Reach out directly by phone, email, or LinkedIn — or use the inquiry
            form below to outline the services you need.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact details column */}
          <Reveal className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl bg-navy-brand p-7 text-white shadow-card sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                Direct Contact Details
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                {COMPANY.tagline}
              </p>

              <div className="mt-7 space-y-5">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint-brand">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mint-brand">
                      Address
                    </p>
                    <p className="mt-1 text-sm text-slate-100">
                      {COMPANY.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint-brand">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mint-brand">
                      Phone
                    </p>
                    <a
                      href={COMPANY.contact.phoneHref}
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-mint-brand"
                    >
                      {COMPANY.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint-brand">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mint-brand">
                      Email
                    </p>
                    <a
                      href={COMPANY.contact.emailHref}
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-mint-brand"
                    >
                      {COMPANY.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint-brand">
                    <Globe className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mint-brand">
                      Website
                    </p>
                    <a
                      href={COMPANY.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-mint-brand"
                    >
                      {COMPANY.contact.websiteLabel}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-mint-brand">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-mint-brand">
                      LinkedIn
                    </p>
                    <a
                      href={COMPANY.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block text-sm font-medium text-white transition-colors hover:text-mint-brand"
                    >
                      linkedin.com/company/fintuitybd
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-surface-border bg-white p-6 shadow-soft">
              <h3 className="font-display text-base font-bold text-navy-brand">
                Official Cloud Accounting Partners
              </h3>
              <p className="mt-1.5 text-sm text-ink-muted">
                QuickBooks Online &amp; Xero — Official Partner.
              </p>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
