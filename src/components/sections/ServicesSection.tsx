"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import {
  FINTUITY_EASE,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

export function ServicesSection() {
  const [expandedSlug, setExpandedSlug] = useState<string | null>(
    SERVICE_CATEGORIES[0].slug
  );

  return (
    <section
      id="services"
      className="relative border-y border-surface-border bg-white py-20 lg:py-24"
    >
      <div className="container-fintuity">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything Your Business Needs, Under One Roof."
          description="Comprehensive accounting, taxation, payroll, and business support services designed around your operational needs."
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CATEGORIES.map((category, index) => {
            const isExpanded = expandedSlug === category.slug;
            const visibleServices = isExpanded
              ? category.services
              : category.services.slice(0, 4);
            const remainingCount = category.services.length - 4;

            return (
              <StaggerItem
                key={category.slug}
                className={cn(
                  index === 3 && "lg:col-span-1",
                  index === 4 && "md:col-span-2 lg:col-span-2"
                )}
              >
                <div className="group flex h-full flex-col rounded-2xl border border-surface-border bg-surface-bg/55 p-6 shadow-soft transition-all duration-300 hover:border-teal-brand/40 hover:bg-white hover:shadow-card sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-brand text-mint-brand transition-colors duration-300 group-hover:bg-teal-brand group-hover:text-white">
                      <ServiceIcon icon={category.icon} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-surface-border bg-white px-2.5 py-1 text-[11px] font-semibold text-ink-muted">
                      {category.services.length} services
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold text-navy-brand">
                    {category.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {category.summary}
                  </p>

                  <div className="mt-5 flex-1">
                    <ul
                      className={cn(
                        "gap-2 text-sm text-navy-brand/85",
                        index === 4
                          ? "grid grid-cols-1 sm:grid-cols-2"
                          : "space-y-2"
                      )}
                    >
                      {visibleServices.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-2.5 leading-snug"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-brand" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    <AnimatePresence initial={false}>
                      {remainingCount > 0 && (
                        <motion.button
                          type="button"
                          onClick={() =>
                            setExpandedSlug(isExpanded ? null : category.slug)
                          }
                          transition={{ duration: 0.2, ease: FINTUITY_EASE }}
                          className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-dark transition-colors hover:text-navy-brand"
                        >
                          <span>
                            {isExpanded
                              ? "Show fewer services"
                              : `Show all ${category.services.length} services (+${remainingCount})`}
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform duration-200",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-surface-border/80 pt-5">
                    <Link
                      href={`/services/${category.slug}`}
                      className="inline-flex items-center gap-2 font-display text-sm font-bold text-navy-brand transition-colors hover:text-teal-brand"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
