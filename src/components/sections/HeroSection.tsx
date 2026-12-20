"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { COMPANY } from "@/data/company";
import { HeroFinancialScene } from "@/components/illustrations/HeroFinancialScene";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-surface-bg pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24">
      {/* Subtle geometric grid backdrop */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-subtle bg-grid-sm opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_85%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-[-8%] top-[-10%] h-[460px] w-[460px] rounded-full bg-mint-brand/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-10%] bottom-[-12%] h-[360px] w-[360px] rounded-full bg-teal-brand/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-fintuity relative">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left copy column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: FINTUITY_EASE }}
              className="section-eyebrow"
            >
              <Sparkles className="h-3.5 w-3.5 text-teal-brand" />
              <span>{COMPANY.shortDescription}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: FINTUITY_EASE }}
              className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-brand sm:text-5xl lg:text-[3.5rem]"
            >
              Your Finance Partner,{" "}
              <span className="relative inline-block text-teal-brand">
                Focused on You.
                <motion.svg
                  viewBox="0 0 280 12"
                  fill="none"
                  className="absolute -bottom-2 left-0 w-full"
                  aria-hidden="true"
                >
                  <motion.path
                    d="M2 8.5C68 2.5 186 1.5 278 7.5"
                    stroke="#A9DCCB"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.9, delay: 0.55, ease: FINTUITY_EASE }}
                  />
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: FINTUITY_EASE }}
              className="mt-6 font-display text-lg font-semibold text-navy-brand/85 sm:text-xl"
            >
              {COMPANY.supportingHeadline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: FINTUITY_EASE }}
              className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[1.05rem]"
            >
              {COMPANY.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32, ease: FINTUITY_EASE }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link href="/contact" className="btn-primary">
                Talk to an Expert
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/services" className="btn-secondary">
                Explore Our Services
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.48 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-ink-muted"
            >
              {[
                "Transparent processes",
                "Cloud-ready accounting",
                "Structured compliance",
              ].map((item) => (
                <span key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-brand" />
                  <span>{item}</span>
                </span>
              ))}
            </motion.div>
          </div>

          {/* Right animated composition */}
          <div className="lg:col-span-6 lg:pl-4">
            <HeroFinancialScene />
          </div>
        </div>
      </div>
    </section>
  );
}
