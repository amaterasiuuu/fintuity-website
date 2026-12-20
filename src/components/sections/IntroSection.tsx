"use client";

import { motion } from "framer-motion";
import { Compass, Layers, ShieldCheck } from "lucide-react";
import { COMPANY, INTRO_PILLARS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FINTUITY_EASE,
  StaggerContainer,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const pillarIcons = {
  clarity: Layers,
  confidence: ShieldCheck,
  solutions: Compass,
};

export function IntroSection() {
  return (
    <section className="relative bg-surface-bg py-20 lg:py-24">
      <div className="container-fintuity">
        <SectionHeading
          eyebrow="Introducing Fintuity"
          title={COMPANY.introHeading}
          description={COMPANY.introDescription}
        />

        <StaggerContainer className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {INTRO_PILLARS.map((pillar, idx) => {
            const Icon = pillarIcons[pillar.icon];
            return (
              <StaggerItem key={pillar.title}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25, ease: FINTUITY_EASE }}
                  className="group relative h-full overflow-hidden rounded-2xl border border-surface-border bg-white p-7 shadow-soft transition-colors hover:border-teal-brand/35 hover:shadow-card"
                >
                  <div className="absolute right-0 top-0 h-24 w-24 translate-x-8 -translate-y-8 rounded-full bg-mint-brand/20 transition-transform duration-500 group-hover:scale-150" />

                  <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light text-teal-brand transition-colors duration-300 group-hover:bg-teal-brand group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-teal-brand">
                    Pillar 0{idx + 1}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-navy-brand">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {pillar.description}
                  </p>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
