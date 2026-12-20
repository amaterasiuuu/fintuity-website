"use client";

import { BadgeCheck } from "lucide-react";
import { OFFICIAL_PARTNERS } from "@/data/company";
import { Reveal } from "@/components/ui/MotionPrimitives";

export function PartnerStrip() {
  return (
    <section
      aria-label="Official cloud accounting partnerships"
      className="border-y border-surface-border bg-white py-9"
    >
      <div className="container-fintuity">
        <Reveal className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="text-center md:text-left">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark">
              <BadgeCheck className="h-4 w-4 text-teal-brand" />
              Official Cloud Accounting Partners
            </p>
            <p className="mt-1 text-sm text-ink-muted">
              Modern, cloud-based accounting workflows supported by official partnerships.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {OFFICIAL_PARTNERS.map((partner) => (
              <div
                key={partner.key}
                className="group flex items-center gap-3.5 rounded-xl border border-surface-border bg-surface-bg px-5 py-3 transition-all duration-200 hover:border-teal-brand/40 hover:bg-teal-light/40 hover:shadow-soft"
              >
                {partner.key === "quickbooks" ? (
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2CA01C] font-display text-sm font-extrabold text-white shadow-sm"
                    aria-hidden="true"
                  >
                    qb
                  </span>
                ) : (
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#13B5EA] font-display text-[11px] font-extrabold tracking-tight text-white shadow-sm"
                    aria-hidden="true"
                  >
                    xero
                  </span>
                )}
                <div className="leading-tight">
                  <p className="font-display text-sm font-bold text-navy-brand">
                    {partner.name}
                  </p>
                  <p className="text-[11px] font-semibold text-teal-dark">
                    {partner.designation}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
