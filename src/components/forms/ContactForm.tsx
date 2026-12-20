"use client";

import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { SERVICE_CATEGORIES } from "@/data/services";
import { COMPANY } from "@/data/company";

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  service: SERVICE_CATEGORIES[0].title,
  message: "",
};

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim() || "";

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "unconfigured" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    if (!data.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!data.phone.trim()) {
      next.phone = "Please provide a contact phone number.";
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = "Please share a brief message (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(
      `Inquiry: ${values.service} — ${values.fullName}`
    );
    const body = encodeURIComponent(
      [
        `Full Name: ${values.fullName}`,
        `Company Name: ${values.companyName || "Not provided"}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone}`,
        `Service Interested In: ${values.service}`,
        "",
        "Message:",
        values.message,
      ].join("\n")
    );
    return `${COMPANY.contact.emailHref}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("idle");
      return;
    }

    // Honest handling: do NOT pretend a message was delivered if no backend endpoint is configured.
    if (!FORM_ENDPOINT) {
      setStatus("unconfigured");
      setFeedback(
        "Your inquiry details have been validated. No live form backend is currently configured for this deployment (NEXT_PUBLIC_FORM_ENDPOINT is empty), so nothing has been transmitted automatically. You can send this inquiry directly via your email client below, or configure Formspree / Web3Forms in your environment."
      );
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.fullName,
          company: values.companyName,
          email: values.email,
          phone: values.phone,
          service: values.service,
          message: values.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setFeedback(
        "Thank you for reaching out. Your message has been sent to the configured endpoint."
      );
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus("error");
      setFeedback(
        `We could not send your message automatically right now. Please try again or email us directly at ${COMPANY.contact.email}.`
      );
    }
  };

  const inputBase =
    "mt-1.5 w-full rounded-lg border border-surface-border bg-surface-bg/60 px-4 py-2.5 text-sm text-navy-brand placeholder:text-ink-subtle transition-colors focus:border-teal-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-brand/20";

  return (
    <form
      id="contact-form"
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-surface-border bg-white p-6 shadow-card sm:p-8"
    >
      <h2 className="font-display text-2xl font-bold text-navy-brand">
        Send Us a Message
      </h2>
      <p className="mt-1.5 text-sm text-ink-muted">
        Tell us about your accounting, payroll, corporate, taxation, or NGOAB
        support needs.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
          >
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => setValues({ ...values, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
          >
            Company Name
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            value={values.companyName}
            onChange={(e) =>
              setValues({ ...values, companyName: e.target.value })
            }
            placeholder="Organization or company"
            className={inputBase}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
          >
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@company.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+880-XXXX XXXXXX"
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="service"
          className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
        >
          Service Interested In
        </label>
        <select
          id="service"
          name="service"
          value={values.service}
          onChange={(e) => setValues({ ...values, service: e.target.value })}
          className={inputBase}
        >
          {SERVICE_CATEGORIES.map((category) => (
            <option key={category.slug} value={category.title}>
              {category.title}
            </option>
          ))}
          <option value="General Financial Consultation">
            General Financial Consultation
          </option>
        </select>
      </div>

      <div className="mt-5">
        <label
          htmlFor="message"
          className="block text-xs font-semibold uppercase tracking-wider text-navy-brand"
        >
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Briefly describe how Fintuity can support your business..."
          className={inputBase}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message}</p>
        )}
      </div>

      {/* Feedback states */}
      {status === "success" && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-teal-brand/30 bg-teal-light/60 p-4 text-sm text-teal-dark"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-brand" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "unconfigured" && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div>
              <p className="font-semibold">
                Form backend not yet configured
              </p>
              <p className="mt-1 leading-relaxed text-amber-900">{feedback}</p>
              <a
                href={buildMailtoUrl()}
                className="mt-3 inline-flex items-center gap-2 rounded-lg bg-navy-brand px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-brand"
              >
                <Mail className="h-3.5 w-3.5" />
                Open Draft in Email App ({COMPANY.contact.email})
              </a>
            </div>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full sm:w-auto disabled:opacity-70"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Inquiry
            </>
          )}
        </button>
        <p className="text-xs text-ink-muted">
          Prefer direct contact?{" "}
          <a
            href={COMPANY.contact.emailHref}
            className="font-semibold text-teal-dark hover:underline"
          >
            {COMPANY.contact.email}
          </a>
        </p>
      </div>
    </form>
  );
}
