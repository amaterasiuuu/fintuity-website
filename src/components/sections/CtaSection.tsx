"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { FINTUITY_EASE, Reveal } from "@/components/ui/MotionPrimitives";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-surface-bg py-16 lg:py-24">
      <div className="container-fintuity">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-teal-navy px-6 py-14 text-white shadow-card sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            {/* Animated subtle geometric backdrop */}
            <svg
              viewBox="0 0 800 320"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              aria-hidden="true"
            >
              <motion.path
                d="M-40 260 C 160 120, 320 290, 520 140 C 650 40, 740 110, 860 30"
                stroke="#A9DCCB"
                strokeWidth="2"
                strokeDasharray="6 8"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.8, ease: FINTUITY_EASE }}
              />
              <circle cx="690" cy="70" r="88" stroke="#A9DCCB" strokeWidth="1" />
              <circle cx="110" cy="270" r="64" stroke="#FFFFFF" strokeWidth="1" />
            </svg>

            <div className="relative mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-mint-brand/35 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-mint-brand">
                Ready to Get Started?
              </span>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Let&apos;s Simplify Your Financial Operations.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
                Whether you need reliable accounting support, tax consultancy,
                payroll management, or corporate assistance, our team is ready to
                help.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-3.5 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-navy-brand shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:bg-mint-soft"
                >
                  Talk to an Expert
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact#contact-form"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/20"
                >
                  <Mail className="h-4 w-4" />
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
