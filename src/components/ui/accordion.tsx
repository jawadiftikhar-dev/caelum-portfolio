"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItemData = {
  id: string;
  question: string;
  answer: string;
  meta?: string;
};

export function Accordion({
  items,
  defaultOpenId,
  className,
}: {
  items: AccordionItemData[];
  defaultOpenId?: string;
  className?: string;
}) {
  return (
    <div className={cn("border-t border-line", className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          defaultOpen={item.id === defaultOpenId}
        />
      ))}
    </div>
  );
}

export function AccordionItem({
  item,
  defaultOpen = false,
}: {
  item: AccordionItemData;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (defaultOpen) setOpen(true);
  }, [defaultOpen]);

  return (
    <div id={item.id} className="border-b border-line">
      <h3>
        <button
          type="button"
          className="group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors hover:text-accent md:py-7"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex items-baseline gap-4 md:gap-8">
            {item.meta ? (
              <span className="mono hidden min-w-[5.5rem] text-[0.6rem] uppercase tracking-[0.12em] text-muted sm:block">
                {item.meta}
              </span>
            ) : null}
            <span className="font-display text-[1.3rem] font-medium leading-[1.15] tracking-[-0.04em] md:text-[1.65rem]">
              {item.question}
            </span>
          </span>
          <span className="relative mt-1 flex h-7 w-7 flex-none items-center justify-center rounded-full border border-line transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-contrast">
            <Plus
              className={cn(
                "h-3.5 w-3.5 transition-transform duration-400",
                open && "rotate-45",
              )}
              strokeWidth={1.5}
            />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={`${id}-panel`}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="max-w-[48rem] pb-7 pl-0 text-[0.95rem] leading-[1.75] text-ink-soft sm:pl-0 md:pl-[6.5rem]">
              {item.answer}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
