"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { FintuityLogo } from "@/components/ui/FintuityLogo";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { PRIMARY_NAV_ITEMS } from "@/data/navigation";
import { SERVICE_CATEGORIES } from "@/data/services";
import { cn } from "@/lib/utils";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        isScrolled
          ? "border-b border-surface-border/90 bg-white/90 py-2.5 shadow-soft backdrop-blur-md"
          : "border-b border-transparent bg-surface-bg/75 py-4 backdrop-blur-sm"
      )}
    >
      <div className="container-fintuity flex items-center justify-between gap-4">
        <Link
          href="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-brand rounded-lg"
          aria-label="Fintuity Home"
        >
          <FintuityLogo compact={isScrolled} />
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PRIMARY_NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href.startsWith("/#")
                  ? false
                  : pathname.startsWith(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((prev) => !prev)}
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    className={cn(
                      "inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "text-teal-brand"
                        : "text-navy-brand/85 hover:bg-teal-light/50 hover:text-navy-brand"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn(
                        "h-4 w-4 transition-transform duration-200",
                        servicesOpen && "rotate-180 text-teal-brand"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        role="menu"
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: FINTUITY_EASE }}
                        className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3"
                      >
                        <div className="overflow-hidden rounded-2xl border border-surface-border bg-white p-2 shadow-card">
                          <div className="space-y-1">
                            {SERVICE_CATEGORIES.map((service) => (
                              <Link
                                key={service.slug}
                                role="menuitem"
                                href={`/services/${service.slug}`}
                                className="group flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-surface-bg"
                              >
                                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal-brand transition-colors group-hover:bg-teal-brand group-hover:text-white">
                                  <ServiceIcon
                                    icon={service.icon}
                                    className="h-4 w-4"
                                  />
                                </span>
                                <span className="min-w-0">
                                  <span className="block font-display text-sm font-bold text-navy-brand group-hover:text-teal-dark">
                                    {service.title}
                                  </span>
                                  <span className="mt-0.5 block line-clamp-1 text-xs text-ink-muted">
                                    {service.tagline}
                                  </span>
                                </span>
                              </Link>
                            ))}
                          </div>
                          <div className="mt-2 border-t border-surface-border pt-2">
                            <Link
                              href="/services"
                              className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-teal-dark transition-colors hover:bg-teal-light/60"
                            >
                              <span>Explore all service categories</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-teal-brand"
                    : "text-navy-brand/85 hover:bg-teal-light/50 hover:text-navy-brand"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="btn-primary hidden sm:inline-flex !py-2.5 !px-5">
            Talk to an Expert
            <ArrowRight className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border bg-white text-navy-brand transition-colors hover:bg-surface-bg lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile animated drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: FINTUITY_EASE }}
            className="overflow-hidden border-t border-surface-border bg-white shadow-card lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="container-fintuity max-h-[calc(100vh-5rem)] space-y-1 overflow-y-auto py-5"
            >
              <Link
                href="/"
                className="block rounded-lg px-3 py-2.5 font-display text-base font-semibold text-navy-brand hover:bg-surface-bg"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block rounded-lg px-3 py-2.5 font-display text-base font-semibold text-navy-brand hover:bg-surface-bg"
              >
                About Us
              </Link>

              <div className="rounded-xl bg-surface-bg/70 p-2">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-lg px-2 py-2 font-display text-base font-semibold text-navy-brand"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      mobileServicesOpen && "rotate-180 text-teal-brand"
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-1 overflow-hidden pl-2 pt-1"
                    >
                      {SERVICE_CATEGORIES.map((service) => (
                        <Link
                          key={service.slug}
                          href={`/services/${service.slug}`}
                          className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm text-ink-muted hover:bg-white hover:text-navy-brand"
                        >
                          <ServiceIcon
                            icon={service.icon}
                            className="h-4 w-4 text-teal-brand"
                          />
                          <span>{service.title}</span>
                        </Link>
                      ))}
                      <Link
                        href="/services"
                        className="block rounded-lg px-2 py-2 text-xs font-semibold text-teal-dark"
                      >
                        View All Services →
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/#our-approach"
                className="block rounded-lg px-3 py-2.5 font-display text-base font-semibold text-navy-brand hover:bg-surface-bg"
              >
                Our Approach
              </Link>
              <Link
                href="/contact"
                className="block rounded-lg px-3 py-2.5 font-display text-base font-semibold text-navy-brand hover:bg-surface-bg"
              >
                Contact Us
              </Link>

              <div className="pt-3">
                <Link href="/contact" className="btn-primary w-full">
                  Talk to an Expert
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
