"use client";

import { useEffect } from "react";

/**
 * Isolated pointer choreography for the hero. Keeping this in its own small
 * client island means the hero's content remains a server component.
 */
export function HeroEffects() {
  useEffect(() => {
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const section = document.querySelector<HTMLElement>("[data-hero]");
    const frame = section?.querySelector<HTMLElement>("[data-hero-frame]");
    if (!section) return;

    let frameRequest = 0;
    let pointerX = 50;
    let pointerY = 34;

    const apply = () => {
      frameRequest = 0;
      section.style.setProperty("--spot-x", `${pointerX}%`);
      section.style.setProperty("--spot-y", `${pointerY}%`);
      if (frame) {
        frame.style.transform = `translate3d(${(pointerX - 50) * 0.16}px, ${
          (pointerY - 50) * 0.16
        }px, 0)`;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width) * 100;
      pointerY = ((event.clientY - rect.top) / rect.height) * 100;
      if (!frameRequest) frameRequest = requestAnimationFrame(apply);
    };

    section.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      section.removeEventListener("pointermove", onPointerMove);
      if (frameRequest) cancelAnimationFrame(frameRequest);
    };
  }, []);

  return null;
}
