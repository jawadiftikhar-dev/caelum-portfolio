"use client";

import { Check, Link2, Share2 } from "lucide-react";
import { useState } from "react";
import { toast } from "@/lib/toast";

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      toast.success("Link copied to clipboard.");
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Couldn’t copy the link. Please copy it from the address bar.");
    }
  };

  const share = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({ title, url: window.location.href });
      } catch {
        // The user cancelled the share sheet; nothing to do.
      }
      return;
    }
    await copy();
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={copy}
        className="flex h-9 items-center gap-2 rounded-full border border-line px-3 text-[0.7rem] text-muted transition-colors hover:border-line-strong hover:text-ink"
        aria-label="Copy article link"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-accent" strokeWidth={1.7} />
        ) : (
          <Link2 className="h-3.5 w-3.5" strokeWidth={1.6} />
        )}
        <span className="hidden sm:inline">{copied ? "Copied" : "Copy link"}</span>
      </button>
      <button
        type="button"
        onClick={share}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-ink"
        aria-label="Share this article"
      >
        <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
      </button>
    </div>
  );
}
