import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-surface-bg px-5 pt-28 pb-20">
      <div className="max-w-md text-center">
        <p className="font-display text-6xl font-extrabold text-teal-brand">
          404
        </p>
        <h1 className="mt-4 font-display text-2xl font-bold text-navy-brand sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          The page you are looking for may have moved or does not exist.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className="btn-primary">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/services" className="btn-secondary">
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
