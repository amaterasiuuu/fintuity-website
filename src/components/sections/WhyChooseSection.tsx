"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Handshake, Scale, Shield, Users } from "lucide-react";
import { CORE_PRINCIPLES } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FINTUITY_EASE, Reveal } from "@/components/ui/MotionPrimitives";
import { cn } from "@/lib/utils";

const principleIcons = {
  shield: Shield,
  scale: Scale,
  award: Award,
  users: Users,
  handshake: Handshake,
};

export function WhyChooseSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = CORE_PRINCIPLES[activeIndex];
  const ActiveIcon = principleIcons[active.icon];

  return (
    <section
      id="why-choose-fintuity"
      className="relative overflow-hidden bg-surface-bg py-20 lg:py-24"
    >
      <div className="container-fintuity">
        <SectionHeading
          eyebrow="Core Principles"
          title="Why Businesses Choose Fintuity."
          description="Our work is guided by five core principles designed to protect your business and build lasting confidence."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive numbered list */}
          <div className="space-y-3 lg:col-span-7">
            {CORE_PRINCIPLES.map((principle, idx) => {
              const Icon = principleIcons[principle.icon];
              const isSelected = idx === activeIndex;

              return (
                <motion.button
                  key={principle.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: FINTUITY_EASE,
                  }}
                  className={cn(
                    "flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-200",
                    isSelected
                      ? "border-teal-brand/50 bg-white shadow-card"
                      : "border-surface-border bg-white/60 hover:border-teal-brand/25 hover:bg-white"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isSelected
                        ? "bg-teal-brand text-white"
                        : "bg-teal-light text-teal-dark"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-navy-brand">
                        {principle.title}
                      </h3>
                      <span
                        className={cn(
                          "font-display text-sm font-bold",
                          isSelected ? "text-teal-brand" : "text-ink-subtle"
                        )}
                      >
                        {principle.number}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink-muted">
                      {principle.summary}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Active principle spotlight */}
          <Reveal className="lg:sticky lg:top-28 lg:col-span-5">
            <motion.div
              key={active.number}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: FINTUITY_EASE }}
              className="relative overflow-hidden rounded-2xl bg-navy-brand p-8 text-white shadow-card sm:p-9"
            >
              <div
                className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-teal-brand/35 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-mint-brand/15 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-mint-brand/30 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-mint-brand">
                  Principle {active.number} of 05
                </span>

                <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-brand/90 text-white shadow-glow">
                  <ActiveIcon className="h-7 w-7" />
                </div>

                <h3 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
                  {active.title}
                </h3>
                <p className="mt-3 text-base font-medium text-mint-brand">
                  {active.summary}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {active.detail}
                </p>

                <div className="mt-8 flex items-center gap-2">
                  {CORE_PRINCIPLES.map((item, idx) => (
                    <button
                      key={item.number}
                      type="button"
                      aria-label={`View principle ${item.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "h-1.5 rounded-full transition-all duration-300",
                        idx === activeIndex
                          ? "w-8 bg-mint-brand"
                          : "w-3 bg-white/25 hover:bg-white/50"
                      )}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
