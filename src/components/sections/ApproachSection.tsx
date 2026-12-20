"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  FileCheck2,
  FolderOpen,
  LineChart,
  MessageSquareText,
} from "lucide-react";
import { APPROACH_STEPS } from "@/data/company";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

const stepIcons = {
  message: MessageSquareText,
  folder: FolderOpen,
  lineChart: LineChart,
  fileCheck: FileCheck2,
};

export function ApproachSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 60%"],
  });

  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="our-approach"
      className="relative border-y border-surface-border bg-white py-20 lg:py-24"
    >
      <div className="container-fintuity">
        <SectionHeading
          eyebrow="Our Approach"
          title="Simple Processes. Professional Execution."
          description="A clear four-step workflow designed to onboard smoothly, keep your records accurate, and complete filings on time."
        />

        <div ref={timelineRef} className="relative mt-16">
          {/* Desktop horizontal connecting track */}
          <div
            className="pointer-events-none absolute left-0 right-0 top-10 hidden h-0.5 bg-surface-border lg:block"
            aria-hidden="true"
          >
            <motion.div
              style={{ scaleX: lineScaleX, originX: 0 }}
              className="h-full w-full bg-gradient-to-r from-navy-brand via-teal-brand to-mint-brand"
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step, idx) => {
              const Icon = stepIcons[step.icon];

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: FINTUITY_EASE,
                  }}
                  className="group relative flex flex-col"
                >
                  {/* Step node */}
                  <div className="relative z-10 flex items-center gap-3 lg:mb-6">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-surface-border bg-surface-bg shadow-soft transition-all duration-300 group-hover:border-teal-brand group-hover:bg-teal-brand group-hover:text-white group-hover:shadow-glow">
                      <Icon className="h-7 w-7 text-teal-brand transition-colors duration-300 group-hover:text-white" />
                    </div>
                    <span className="font-display text-xs font-extrabold uppercase tracking-[0.16em] text-teal-brand lg:hidden">
                      Step {step.number}
                    </span>
                  </div>

                  <div className="mt-4 flex-1 rounded-2xl border border-surface-border bg-surface-bg/60 p-6 transition-all duration-300 group-hover:border-teal-brand/35 group-hover:bg-white group-hover:shadow-card lg:mt-0">
                    <span className="hidden font-display text-xs font-extrabold uppercase tracking-[0.16em] text-teal-brand lg:inline-block">
                      Step {step.number}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-navy-brand lg:mt-2">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
