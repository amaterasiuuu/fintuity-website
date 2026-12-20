"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { FEATURED_TESTIMONIAL } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FINTUITY_EASE } from "@/components/ui/MotionPrimitives";

export function TestimonialSection() {
  return (
    <section
      id="testimonials"
      className="relative bg-surface-bg py-20 lg:py-24"
    >
      <div className="container-fintuity">
        <SectionHeading
          eyebrow="Client Testimonial"
          title="What Our Clients Say."
        />

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.65, ease: FINTUITY_EASE }}
          className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-3xl border border-surface-border bg-white p-8 shadow-card sm:p-12"
        >
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mint-brand/25 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-light text-teal-brand">
              <Quote className="h-6 w-6" />
            </div>

            <div
              className="mt-6 flex items-center gap-1"
              aria-label={`${FEATURED_TESTIMONIAL.rating} out of 5 stars`}
            >
              {Array.from({ length: FEATURED_TESTIMONIAL.rating }).map(
                (_, idx) => (
                  <Star
                    key={idx}
                    className="h-5 w-5 fill-amber-400 text-amber-400"
                  />
                )
              )}
            </div>

            <blockquote className="mt-6 font-display text-2xl font-semibold leading-snug tracking-tight text-navy-brand sm:text-3xl">
              &ldquo;{FEATURED_TESTIMONIAL.quote}&rdquo;
            </blockquote>

            <div className="mt-8 flex items-center gap-3">
              <span className="h-px w-8 bg-teal-brand/40" aria-hidden="true" />
              <p className="font-display text-base font-bold text-teal-dark">
                {FEATURED_TESTIMONIAL.client}
              </p>
              <span className="h-px w-8 bg-teal-brand/40" aria-hidden="true" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
