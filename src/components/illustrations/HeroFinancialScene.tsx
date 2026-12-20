"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  CheckCircle2,
  FileCheck2,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

const barHeights = [34, 48, 42, 62, 56, 74, 68, 86];

export function HeroFinancialScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const yCardMain = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const yCardTop = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const yCardBottom = useTransform(scrollYProgress, [0, 1], [0, -16]);

  return (
    <div
      ref={containerRef}
      className="relative mx-auto w-full max-w-[580px] select-none"
      aria-label="Animated financial dashboard illustration representing accounting clarity and structured compliance"
      role="img"
    >
      {/* Ambient soft glow behind dashboard */}
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-mint-brand/35 via-teal-brand/15 to-transparent blur-3xl" />

      {/* Decorative geometric rings */}
      <motion.svg
        viewBox="0 0 560 460"
        fill="none"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ duration: 1 }}
      >
        <motion.path
          d="M28 360 C 120 340, 180 180, 290 210 C 390 236, 440 120, 535 72"
          stroke="#A9DCCB"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.6, ease: FINTUITY_EASE }}
        />
        <circle cx="52" cy="74" r="4" fill="#3B817C" fillOpacity="0.35" />
        <circle cx="516" cy="390" r="6" fill="#A9DCCB" fillOpacity="0.6" />
        <rect
          x="488"
          y="48"
          width="18"
          height="18"
          rx="4"
          stroke="#3B817C"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          transform="rotate(15 488 48)"
        />
      </motion.svg>

      {/* Main dashboard panel */}
      <motion.div
        style={{ y: yCardMain }}
        initial={{ opacity: 0, y: 26, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.75, ease: FINTUITY_EASE }}
        className="relative overflow-hidden rounded-2xl border border-surface-border bg-white p-5 shadow-card sm:p-6"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-surface-border/80 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-brand text-white">
              <TrendingUp className="h-4 w-4 text-mint-brand" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-navy-brand">
                Financial Overview
              </p>
              <p className="text-[11px] text-ink-muted">
                Illustrative ledger & workflow view
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-semibold text-teal-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-brand animate-pulse-soft" />
            Structured
          </span>
        </div>

        {/* Flowing SVG line chart */}
        <div className="mt-5 rounded-xl border border-surface-border/70 bg-surface-bg/70 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold text-navy-brand">
              Cash Flow Clarity
            </span>
            <span className="text-[11px] font-medium text-teal-brand">
              Periodic Review
            </span>
          </div>

          <svg
            viewBox="0 0 420 120"
            className="h-28 w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient
                id="heroAreaGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#3B817C" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#A9DCCB" stopOpacity="0.02" />
              </linearGradient>
            </defs>

            {/* Horizontal guide lines */}
            {[24, 54, 84, 110].map((yPos) => (
              <line
                key={yPos}
                x1="0"
                y1={yPos}
                x2="420"
                y2={yPos}
                stroke="#E1E6E4"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
            ))}

            {/* Soft area fill */}
            <motion.path
              d="M0 98 C 48 92, 68 68, 118 72 C 166 76, 190 42, 244 48 C 296 54, 324 22, 372 26 C 394 28, 408 20, 420 16 L 420 112 L 0 112 Z"
              fill="url(#heroAreaGradient)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
            />

            {/* Main animated spline */}
            <motion.path
              d="M0 98 C 48 92, 68 68, 118 72 C 166 76, 190 42, 244 48 C 296 54, 324 22, 372 26 C 394 28, 408 20, 420 16"
              stroke="#3B817C"
              strokeWidth="2.8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.4, ease: FINTUITY_EASE, delay: 0.2 }}
            />

            {/* Secondary subtle navy trend line */}
            <motion.path
              d="M0 104 C 60 100, 96 86, 150 88 C 210 90, 250 66, 310 62 C 356 59, 390 48, 420 42"
              stroke="#202D4B"
              strokeOpacity="0.35"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeDasharray="4 4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: FINTUITY_EASE, delay: 0.4 }}
            />

            {/* Data point markers */}
            {[
              { cx: 118, cy: 72, delay: 0.65 },
              { cx: 244, cy: 48, delay: 0.9 },
              { cx: 372, cy: 26, delay: 1.15 },
            ].map((pt) => (
              <motion.g
                key={pt.cx}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: pt.delay, duration: 0.35 }}
              >
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r="8"
                  fill="#A9DCCB"
                  fillOpacity="0.45"
                />
                <circle
                  cx={pt.cx}
                  cy={pt.cy}
                  r="4"
                  fill="#3B817C"
                  stroke="#FFFFFF"
                  strokeWidth="1.8"
                />
              </motion.g>
            ))}
          </svg>
        </div>

        {/* Lower split: Animated bar chart + workflow checklist */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-surface-border/70 bg-white p-3.5">
            <div className="flex items-center justify-between text-[11px] font-semibold text-navy-brand">
              <span>Reporting Rhythm</span>
              <span className="text-teal-brand">On Schedule</span>
            </div>
            <div className="mt-4 flex h-20 items-end justify-between gap-2">
              {barHeights.map((height, idx) => (
                <motion.div
                  key={idx}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.4 + idx * 0.06,
                    ease: FINTUITY_EASE,
                  }}
                  style={{ height: `${height}%`, originY: 1 }}
                  className={
                    idx >= 6
                      ? "flex-1 rounded-t-md bg-teal-brand"
                      : idx % 2 === 0
                        ? "flex-1 rounded-t-md bg-navy-brand/80"
                        : "flex-1 rounded-t-md bg-mint-brand"
                  }
                />
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-surface-border/70 bg-white p-3.5">
            <p className="text-[11px] font-semibold text-navy-brand">
              Core Workflows
            </p>
            <ul className="mt-2.5 space-y-2 text-[11px] text-ink-muted">
              {[
                "Bookkeeping & Reconciliation",
                "Payroll & Statutory Funds",
                "Tax, VAT & Filings",
              ].map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-teal-brand" />
                  <span className="truncate font-medium text-navy-brand/90">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Floating Card: Cloud Accounting Connected */}
      <motion.div
        style={{ y: yCardTop }}
        initial={{ opacity: 0, x: -20, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.55, ease: FINTUITY_EASE }}
        className="mt-4 flex items-center gap-3 rounded-xl border border-surface-border bg-white/95 px-4 py-3 shadow-card backdrop-blur-sm sm:absolute sm:-left-10 sm:top-10 sm:mt-0 sm:max-w-[215px]"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-light text-teal-brand">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-navy-brand">
            Official Partner
          </p>
          <p className="text-[11px] text-ink-muted">QuickBooks &amp; Xero</p>
        </div>
      </motion.div>

      {/* Floating Card: Compliance & Filings */}
      <motion.div
        style={{ y: yCardBottom }}
        initial={{ opacity: 0, x: 20, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ duration: 0.7, delay: 0.7, ease: FINTUITY_EASE }}
        className="mt-3 flex items-center gap-3 rounded-xl border border-surface-border bg-navy-brand px-4 py-3 text-white shadow-card sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0"
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-mint-brand">
          <FileCheck2 className="h-4 w-4" />
        </div>
        <div>
          <p className="font-display text-xs font-bold text-white">
            Statutory Filings
          </p>
          <p className="text-[11px] text-slate-300">
            Accurate &amp; structured support
          </p>
        </div>
      </motion.div>
    </div>
  );
}
