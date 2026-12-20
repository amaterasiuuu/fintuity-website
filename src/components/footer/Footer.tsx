import Link from "next/link";
import { Globe, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { FintuityLogo } from "@/components/ui/FintuityLogo";
import { COMPANY } from "@/data/company";
import { FOOTER_QUICK_LINKS } from "@/data/navigation";
import { SERVICE_CATEGORIES } from "@/data/services";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy-deep text-slate-300">
      <div className="h-1 w-full bg-gradient-to-r from-navy-brand via-teal-brand to-mint-brand" />

      <div className="container-fintuity py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Fintuity Home" className="inline-block">
              <FintuityLogo variant="light" />
            </Link>
            <p className="mt-5 font-display text-base font-semibold text-white">
              {COMPANY.tagline}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-slate-400">
              {COMPANY.shortDescription}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={COMPANY.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fintuity on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-mint-brand transition-colors hover:border-mint-brand/50 hover:bg-teal-brand hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={COMPANY.contact.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fintuity Website"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-mint-brand transition-colors hover:border-mint-brand/50 hover:bg-teal-brand hover:text-white"
              >
                <Globe className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-mint-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_CATEGORIES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-400 transition-colors hover:text-mint-brand"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mint-brand" />
                <span className="text-slate-300">
                  {COMPANY.contact.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-mint-brand" />
                <a
                  href={COMPANY.contact.phoneHref}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-mint-brand" />
                <a
                  href={COMPANY.contact.emailHref}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-mint-brand" />
                <a
                  href={COMPANY.contact.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {COMPANY.contact.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {year} {COMPANY.name}. All rights reserved.
          </p>
          <p>
            {COMPANY.contact.address} &middot; Official Partner: QuickBooks
            Online &amp; Xero
          </p>
        </div>
      </div>
    </footer>
  );
}
