"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ArrowUpRight, Check, Loader2, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { toast } from "@/lib/toast";
import { contactMailto } from "@/lib/mailto";
import { isStaticExport } from "@/lib/utils";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/schemas";

const projectTypes = [
  "Product design",
  "Design engineering",
  "Brand & identity",
  "Creative development",
  "Design partnership",
  "Something else",
] as const;

const budgets = [
  "Not sure yet",
  "Under €10,000",
  "€10,000–€20,000",
  "€20,000–€40,000",
  "€40,000+",
] as const;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: "Product design",
      budget: "Not sure yet",
      timeline: "",
      message: "",
      consent: false,
      website: "",
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (submitted) successHeadingRef.current?.focus();
  }, [submitted]);

  const onSubmit = async (values: ContactFormValues) => {
    if (isStaticExport) {
      window.location.href = contactMailto(values);
      toast.success("Email draft ready", {
        description:
          "Send the message from your mail app, or email hello@eliascaelum.com directly.",
      });
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = (await response.json()) as {
        ok?: boolean;
        message?: string;
      };
      if (!response.ok || !result.ok) {
        throw new Error(result.message ?? "Something went wrong.");
      }
      setSubmitted(true);
      reset();
      toast.success("Message received.", {
        description: "Thank you — I’ll be in touch within two working days.",
      });
    } catch (error) {
      toast.error("Message not sent", {
        description:
          error instanceof Error
            ? error.message
            : "Please try again, or email hello@eliascaelum.com directly.",
      });
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[0.35rem] border border-line bg-surface p-7 sm:p-10" role="status" aria-live="polite">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-[var(--accent-contrast)]">
          <Check className="h-5 w-5" strokeWidth={2} />
        </span>
        <h2
          ref={successHeadingRef}
          tabIndex={-1}
          className="mt-6 font-display text-[2.2rem] font-semibold leading-none tracking-[-0.05em] outline-none"
        >
          Message received.
        </h2>
        <p className="mt-3 max-w-[32rem] text-sm leading-relaxed text-ink-soft">
          Thank you for getting in touch. I read every enquiry myself and will
          reply within two working days. If it’s urgent, email{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="underline decoration-line underline-offset-4 hover:text-accent"
          >
            {siteConfig.email}
          </a>
          .
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setSubmitted(false)}
          >
            Send another message
          </button>
          <Link href="/work" className="btn btn-ghost">
            Browse the work
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-[0.35rem] border border-line bg-surface p-5 sm:p-7 lg:p-8"
    >
      <div className="mb-6 flex items-start justify-between gap-4 border-b border-line pb-5">
        <div>
          <h2 className="font-display text-[1.7rem] font-semibold leading-none tracking-[-0.045em]">
            Project enquiry
          </h2>
          <p className="mt-2 text-[0.8rem] text-muted">
            A few details help me reply usefully. No perfect brief required.
          </p>
        </div>
        <span className="font-mono text-[0.55rem] uppercase tracking-[0.1em] text-muted">
          * required
        </span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="field">
          <label htmlFor="name">
            Your name <span className="required">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            placeholder="Mara Lindqvist"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            {...register("name")}
          />
          {errors.name ? (
            <p id="name-error" className="field-error" role="alert">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">
            Email <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="field-error" role="alert">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="company">Company / studio</label>
          <input
            id="company"
            type="text"
            autoComplete="organization"
            placeholder="Optional"
            aria-invalid={Boolean(errors.company)}
            {...register("company")}
          />
        </div>

        <div className="field">
          <label htmlFor="projectType">
            What do you need? <span className="required">*</span>
          </label>
          <select id="projectType" {...register("projectType")}>
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="budget">
            Approximate budget <span className="required">*</span>
          </label>
          <select id="budget" {...register("budget")}>
            {budgets.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="timeline">Ideal timeline</label>
          <input
            id="timeline"
            type="text"
            placeholder="e.g. Launch in March, flexible"
            {...register("timeline")}
          />
        </div>

        <div className="field sm:col-span-2">
          <label htmlFor="message">
            Tell me about the project <span className="required">*</span>
          </label>
          <textarea
            id="message"
            rows={6}
            placeholder="What are you making, who is it for, and what feels stuck? Rough context is more useful than a polished pitch."
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p id="message-error" className="field-error" role="alert">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="field sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 !font-sans !text-[0.78rem] !normal-case !tracking-normal !text-ink-soft">
            <input
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent)]"
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "consent-error" : undefined}
              {...register("consent")}
            />
            <span>
              I’m happy for Elias to keep this information and contact me about
              this enquiry. I’ve read the{" "}
              <Link
                href="/privacy"
                className="underline decoration-line underline-offset-2 hover:text-accent"
              >
                privacy policy
              </Link>
              .
            </span>
          </label>
          {errors.consent ? (
            <p id="consent-error" className="field-error" role="alert">
              {errors.consent.message}
            </p>
          ) : null}
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>
      </div>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <p className="max-w-[18rem] text-[0.7rem] leading-relaxed text-muted">
          {isStaticExport
            ? "This static edition opens a prefilled email draft. Replies within two working days."
            : "Replies within two working days. Your details are never shared or added to a list."}
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn btn-primary btn-lg min-w-[10.5rem] disabled:cursor-wait disabled:opacity-70"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.5} />
              Sending…
            </>
          ) : (
            <>
              Send enquiry
              <Send className="h-3.5 w-3.5" strokeWidth={1.6} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
