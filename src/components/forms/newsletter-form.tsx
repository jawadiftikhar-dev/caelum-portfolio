"use client";

import { ArrowRight, Check, Loader2 } from "lucide-react";
import { useId, useState } from "react";
import { siteConfig } from "@/data/site";
import { toast } from "@/lib/toast";
import { newsletterMailto } from "@/lib/mailto";
import { cn, isStaticExport } from "@/lib/utils";
import { z } from "zod";

const schema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
});

type Status = "idle" | "loading" | "success" | "error";

export function NewsletterForm({
  compact = false,
  inverted = false,
}: {
  compact?: boolean;
  inverted?: boolean;
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const id = useId();

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    const parsed = schema.safeParse({ email });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please enter a valid email.");
      setStatus("error");
      return;
    }

    setStatus("loading");

    if (isStaticExport) {
      window.location.href = newsletterMailto(parsed.data.email);
      setStatus("success");
      setEmail("");
      toast.success("Email draft ready", {
        description: `Send it to ${siteConfig.email} to join the letter.`,
      });
      return;
    }

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: parsed.data.email }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !result.ok) {
        throw new Error(result.message ?? "Something went wrong.");
      }
      setStatus("success");
      setEmail("");
      toast.success("You’re on the list.", {
        description: "Thanks for joining — future letters will land here.",
      });
    } catch (submitError) {
      setStatus("error");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Something went wrong. Please try again.",
      );
      toast.error("Subscription failed", {
        description: submitError instanceof Error ? submitError.message : undefined,
      });
    }
  };

  if (status === "success") {
    return (
      <div
        className={cn(
          "flex items-start gap-3 rounded-[0.25rem] border p-4",
          inverted
            ? "border-white/15 bg-white/[0.04]"
            : "border-line bg-surface/60",
          compact && "p-3",
        )}
        role="status"
        aria-live="polite"
      >
        <span
          className={cn(
            "mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full",
            inverted
              ? "bg-lime text-[#0b0f15]"
              : "bg-accent text-accent-contrast",
          )}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2} />
        </span>
        <div>
          <p
            className={cn(
              "text-[0.82rem] font-medium",
              inverted ? "text-[#f2f3ed]" : "text-ink",
            )}
          >
            {isStaticExport ? "One step left." : "You’re on the list."}
          </p>
          <p
            className={cn(
              "mt-1 text-xs leading-relaxed",
              inverted ? "text-white/50" : "text-muted",
            )}
          >
            {isStaticExport
              ? "Send the email draft that just opened to complete your subscription."
              : "Thank you — the next letter will find its way to you."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div className="flex flex-col gap-2">
        <div
          className={cn(
            "flex items-center rounded-[0.25rem] border transition-colors",
            inverted
              ? "border-white/20 bg-white/[0.04] focus-within:border-lime"
              : "border-line bg-surface/50 focus-within:border-accent",
          )}
        >
          <label htmlFor={id} className="sr-only">
            Email address
          </label>
          <input
            id={id}
            type="email"
            name="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (status === "error") {
                setStatus("idle");
                setError(null);
              }
            }}
            placeholder="Your email address"
            autoComplete="email"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? `${id}-error` : undefined}
            className={cn(
              "h-11 w-full min-w-0 bg-transparent px-3.5 text-[0.82rem] outline-none",
              inverted
                ? "text-[#f2f3ed] placeholder:text-white/35"
                : "text-ink placeholder:text-muted/65",
            )}
          />
          <button
            type="submit"
            disabled={status === "loading"}
            aria-label="Subscribe to the newsletter"
            className={cn(
              "m-1 flex h-9 w-9 flex-none items-center justify-center rounded-[0.2rem] transition-colors disabled:cursor-wait disabled:opacity-60",
              inverted
                ? "bg-lime text-[#0b0f15] hover:bg-[#f2f3ed]"
                : "bg-accent text-accent-contrast hover:bg-lime hover:text-ink",
            )}
          >
            {status === "loading" ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.8} />
            ) : (
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} />
            )}
          </button>
        </div>
        {error ? (
          <p
            id={`${id}-error`}
            className={cn("text-xs", inverted ? "text-[#ffb3b9]" : "text-error")}
            role="alert"
          >
            {error}
          </p>
        ) : (
          <p
            className={cn(
              "text-[0.68rem] leading-relaxed",
              inverted ? "text-white/55" : "text-muted",
            )}
          >
            Occasional notes. No noise, no selling your data.
          </p>
        )}
      </div>
    </form>
  );
}
