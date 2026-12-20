"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Check,
  FileCheck2,
  FileSpreadsheet,
  Globe2,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import type { ServiceIconKey } from "@/types";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

export function ServiceIllustration({ type }: { type: ServiceIconKey }) {
  switch (type) {
    case "accounting":
      return <AccountingIllustration />;
    case "payroll":
      return <PayrollIllustration />;
    case "corporate":
      return <CorporateIllustration />;
    case "taxation":
      return <TaxationIllustration />;
    case "ngoab":
      return <NgoabIllustration />;
  }
}

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: FINTUITY_EASE }}
      className="relative overflow-hidden rounded-2xl border border-surface-border bg-white p-6 shadow-card"
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-mint-brand/25 blur-2xl" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

function AccountingIllustration() {
  return (
    <Frame>
      <div className="flex items-center justify-between border-b border-surface-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-light text-teal-brand">
            <Layers className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-navy-brand">
              Ledger &amp; Cash Flow
            </p>
            <p className="text-[11px] text-ink-muted">Structured workflow</p>
          </div>
        </div>
        <span className="rounded-full bg-mint-soft px-2.5 py-0.5 text-[11px] font-semibold text-teal-dark">
          Cloud Ready
        </span>
      </div>
      <svg viewBox="0 0 360 130" className="mt-5 h-32 w-full" fill="none">
        <defs>
          <linearGradient id="acctGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B817C" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#3B817C" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[25, 55, 85, 115].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="360"
            y2={y}
            stroke="#E1E6E4"
            strokeDasharray="4 4"
          />
        ))}
        <motion.path
          d="M0 100 C 55 88, 90 66, 140 70 C 190 74, 225 40, 278 44 C 315 47, 340 26, 360 22 L360 120 L0 120 Z"
          fill="url(#acctGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35 }}
        />
        <motion.path
          d="M0 100 C 55 88, 90 66, 140 70 C 190 74, 225 40, 278 44 C 315 47, 340 26, 360 22"
          stroke="#3B817C"
          strokeWidth="2.8"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, ease: FINTUITY_EASE }}
        />
      </svg>
      <div className="mt-4 grid grid-cols-3 gap-2.5">
        {["Bookkeeping", "Costing", "Forecasting"].map((label, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="rounded-lg border border-surface-border bg-surface-bg px-3 py-2 text-center text-[11px] font-semibold text-navy-brand"
          >
            {label}
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

function PayrollIllustration() {
  const rows = [
    { label: "Payroll Automation", tag: "Scheduled" },
    { label: "Tax Computation & Deduction", tag: "Verified" },
    { label: "Provident & Gratuity Funds", tag: "Structured" },
    { label: "WPPF & Final Settlement", tag: "Compliant" },
  ];

  return (
    <Frame>
      <div className="flex items-center justify-between border-b border-surface-border pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-brand text-mint-brand">
            <Users className="h-4 w-4" />
          </span>
          <div>
            <p className="font-display text-sm font-bold text-navy-brand">
              Payroll &amp; Benefit Flow
            </p>
            <p className="text-[11px] text-ink-muted">Confidential processing</p>
          </div>
        </div>
        <ShieldCheck className="h-4 w-4 text-teal-brand" />
      </div>
      <div className="mt-4 space-y-2.5">
        {rows.map((row, idx) => (
          <motion.div
            key={row.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 + idx * 0.1, duration: 0.45 }}
            className="flex items-center justify-between rounded-xl border border-surface-border bg-surface-bg/70 px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-teal-brand text-white">
                <Check className="h-3 w-3" />
              </span>
              <span className="text-xs font-medium text-navy-brand">
                {row.label}
              </span>
            </div>
            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold text-teal-dark border border-surface-border">
              {row.tag}
            </span>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

function CorporateIllustration() {
  const docs = [
    { code: "01", title: "MOA & AOA Charter", sub: "Drafting & alignment" },
    { code: "02", title: "RJSCF Registration", sub: "Corporate filing pack" },
    { code: "03", title: "Annual Returns", sub: "Share & director records" },
    { code: "04", title: "Trade, IRC & ERC", sub: "Licensing support" },
  ];

  return (
    <Frame>
      <div className="flex items-center gap-2.5 border-b border-surface-border pb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-light text-teal-brand">
          <Building2 className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-navy-brand">
            Corporate Documentation Stack
          </p>
          <p className="text-[11px] text-ink-muted">Entity lifecycle support</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {docs.map((doc, idx) => (
          <motion.div
            key={doc.code}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25 + idx * 0.08 }}
            className="rounded-xl border border-surface-border bg-surface-bg/70 p-3.5"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-brand">
              Stage {doc.code}
            </span>
            <p className="mt-1 font-display text-xs font-bold text-navy-brand">
              {doc.title}
            </p>
            <p className="mt-0.5 text-[11px] text-ink-muted">{doc.sub}</p>
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}

function TaxationIllustration() {
  const steps = [
    "Review",
    "Reconcile",
    "Prepare",
    "Submit",
  ];

  return (
    <Frame>
      <div className="flex items-center gap-2.5 border-b border-surface-border pb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy-brand text-mint-brand">
          <FileSpreadsheet className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-navy-brand">
            Tax &amp; VAT Compliance Flow
          </p>
          <p className="text-[11px] text-ink-muted">
            TDS, VDS, returns &amp; advisory
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-2">
        {steps.map((step, idx) => (
          <div key={step} className="flex flex-1 flex-col items-center">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + idx * 0.12 }}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-teal-brand bg-teal-light font-display text-xs font-bold text-teal-dark"
            >
              0{idx + 1}
            </motion.div>
            <span className="mt-2 text-[11px] font-semibold text-navy-brand">
              {step}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-surface-border">
        <motion.div
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, ease: FINTUITY_EASE, delay: 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-navy-brand via-teal-brand to-mint-brand"
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {["Corporate Tax", "VAT Returns", "TDS / VDS", "Customs Advisory"].map(
          (chip) => (
            <span
              key={chip}
              className="rounded-full border border-surface-border bg-surface-bg px-3 py-1 text-[11px] font-medium text-ink-muted"
            >
              {chip}
            </span>
          )
        )}
      </div>
    </Frame>
  );
}

function NgoabIllustration() {
  const forms = ["FD-1", "FD-6", "FD-7", "FD-9", "FD-10"];

  return (
    <Frame>
      <div className="flex items-center gap-2.5 border-b border-surface-border pb-4">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-light text-teal-brand">
          <Globe2 className="h-4 w-4" />
        </span>
        <div>
          <p className="font-display text-sm font-bold text-navy-brand">
            NGOAB Filing Pipeline
          </p>
          <p className="text-[11px] text-ink-muted">
            Registration, FD forms &amp; liaison
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {forms.map((form, i) => (
          <motion.div
            key={form}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.08 }}
            className="flex items-center gap-1.5 rounded-lg border border-teal-brand/25 bg-teal-light/60 px-3 py-2 text-xs font-bold text-navy-brand"
          >
            <FileCheck2 className="h-3.5 w-3.5 text-teal-brand" />
            {form}
          </motion.div>
        ))}
      </div>

      <div className="mt-5 space-y-2 rounded-xl border border-surface-border bg-surface-bg/70 p-4">
        {[
          "Audit Support by Listed Auditors",
          "Visa Issuance & Work Permit Processing",
          "Ongoing Liaison & Project Monitoring",
        ].map((line, i) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55 + i * 0.1 }}
            className="flex items-center gap-2 text-xs text-ink-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-teal-brand" />
            {line}
          </motion.div>
        ))}
      </div>
    </Frame>
  );
}
