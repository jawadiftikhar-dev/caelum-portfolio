"use client";

import { AlertCircle, Check, Info, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  getToasts,
  subscribeToToasts,
  toast,
  type ToastMessage,
} from "@/lib/toast";
import { cn } from "@/lib/utils";

const icons = {
  success: Check,
  error: AlertCircle,
  info: Info,
} as const;

export function ToastViewport() {
  const [messages, setMessages] = useState<ToastMessage[]>([]);

  useEffect(() => {
    setMessages(getToasts());
    return subscribeToToasts(setMessages);
  }, []);

  if (messages.length === 0) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-5 left-1/2 z-[110] flex w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 flex-col gap-2 sm:bottom-7"
      aria-live="polite"
      aria-label="Notifications"
    >
      {messages.map((message) => {
        const Icon = icons[message.variant];
        return (
          <div
            key={message.id}
            role={message.variant === "error" ? "alert" : "status"}
            className="toast-in pointer-events-auto flex items-start gap-3 rounded-[0.3rem] border border-white/15 bg-[#0b0f15] p-3.5 text-[#f2f3ed] shadow-[0_24px_70px_-20px_rgba(0,0,0,.5)]"
          >
            <span
              className={cn(
                "mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full",
                message.variant === "success"
                  ? "bg-lime text-[#0b0f15]"
                  : message.variant === "error"
                    ? "bg-[#ff6b78] text-[#160408]"
                    : "bg-[#8b9cff] text-[#080b10]",
              )}
            >
              <Icon className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.8rem] font-medium">{message.title}</p>
              {message.description ? (
                <p className="mt-1 text-[0.7rem] leading-relaxed text-white/55">
                  {message.description}
                </p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => toast.dismiss(message.id)}
              aria-label="Dismiss notification"
              className="text-white/35 transition-colors hover:text-white"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>
        );
      })}
    </div>
  );
}
