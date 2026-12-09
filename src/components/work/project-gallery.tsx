"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import type { ProjectShot } from "@/lib/types";
import { useBodyLock, useFocusTrap } from "@/lib/hooks";
import { ResponsiveImage } from "@/components/ui/responsive-image";

export function ProjectGallery({
  title,
  images,
}: {
  title: string;
  images: ProjectShot[];
}) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useBodyLock(open);
  useFocusTrap(dialogRef, open);

  useEffect(() => setMounted(true), []);

  const previous = useCallback(() => {
    setCurrent((index) => (index - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setCurrent((index) => (index + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(frame);
    };
  }, [open, previous, next]);

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {images.map((image, index) => (
          <motion.button
            key={image.title}
            type="button"
            onClick={() => {
              setCurrent(index);
              setOpen(true);
            }}
            className="group text-left md:first:col-span-2"
            data-cursor-label="Expand"
            aria-label={`Open ${image.title} image`}
            initial={reduceMotion ? false : { y: 24 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hover-media relative overflow-hidden rounded-[0.35rem] border border-line bg-[#d9ddd5]">
              <div
                className={
                  index === 0 ? "relative aspect-[16/10] sm:aspect-[16/8]" : "relative aspect-[4/3]"
                }
              >
                <ResponsiveImage
                  src={image.src}
                  alt={image.alt}
                  sizes={index === 0 ? "(max-width: 1200px) 100vw, 1200px" : "(max-width: 768px) 100vw, 50vw"}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070a0f]/35 via-transparent to-transparent"
                />
              </div>
              <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[0.2rem] border border-white/25 bg-black/25 text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
              <div className="absolute bottom-4 left-4 rounded-[0.2rem] border border-white/20 bg-black/25 px-2 py-1 font-mono text-[0.52rem] uppercase tracking-[0.1em] text-white/75 backdrop-blur-md">
                Plate 0{index + 1}
              </div>
            </div>
            <div className="mt-3 flex items-start justify-between gap-5">
              <div>
                <p className="font-display text-[1.15rem] tracking-[-0.03em]">{image.title}</p>
                <p className="mt-1 max-w-[34rem] text-[0.8rem] leading-relaxed text-muted">
                  {image.caption}
                </p>
              </div>
              <span className="font-mono text-[0.55rem] text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  ref={dialogRef}
                  className="fixed inset-0 z-[96] flex flex-col bg-[#070a0f]/97 text-[#f2f3ed] backdrop-blur-md"
                  role="dialog"
                  aria-modal="true"
                  aria-label={`${title} image gallery`}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 px-4 py-3 sm:px-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-lg tracking-[-0.03em]">{title}</span>
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-white/45">
                        {images[current].title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="mr-2 font-mono text-[0.6rem] tracking-[0.1em] text-white/45">
                        {String(current + 1).padStart(2, "0")} /{" "}
                        {String(images.length).padStart(2, "0")}
                      </span>
                      <button
                        ref={closeRef}
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label="Close gallery"
                        className="flex h-9 w-9 items-center justify-center rounded-[0.2rem] border border-white/20 text-white/70 transition-colors hover:border-lime hover:bg-lime hover:text-[#0b0f15]"
                      >
                        <X className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  <div className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8">
                    <button
                      type="button"
                      onClick={previous}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[0.2rem] border border-white/20 bg-black/20 text-white/70 backdrop-blur-md transition-colors hover:border-lime hover:bg-lime hover:text-[#0b0f15] sm:left-6"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <motion.div
                      key={current}
                      className="relative h-full max-h-[72vh] w-full max-w-[72rem] overflow-hidden rounded-[0.35rem] border border-white/10"
                      initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ResponsiveImage
                        src={images[current].src}
                        alt={images[current].alt}
                        sizes="(max-width: 768px) 100vw, 90vw"
                        className="absolute inset-0 h-full w-full object-contain"
                        priority
                      />
                    </motion.div>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[0.2rem] border border-white/20 bg-black/20 text-white/70 backdrop-blur-md transition-colors hover:border-lime hover:bg-lime hover:text-[#0b0f15] sm:right-6"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>

                  <div className="flex flex-col gap-2 border-t border-white/12 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <p className="max-w-[42rem] text-[0.82rem] leading-relaxed text-white/60">
                      {images[current].caption}
                    </p>
                    <div className="flex gap-2">
                      {images.map((image, index) => (
                        <button
                          key={image.title}
                          type="button"
                          onClick={() => setCurrent(index)}
                          aria-label={`View ${image.title}`}
                          aria-current={index === current}
                          className={`h-[2px] w-8 transition-colors ${
                            index === current ? "bg-lime" : "bg-white/20"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </>
  );
}
