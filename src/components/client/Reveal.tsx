"use client";

import { useEffect } from "react";

/**
 * Revela os blocos marcados com `data-reveal` conforme a rolagem.
 * Sem JavaScript, ou com "reduzir movimento" ativo, nada fica escondido.
 */
export function Reveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );

    root.classList.add("anim");
    for (const el of targets) {
      el.classList.add("rv");
      const step = Number(el.dataset.reveal);
      if (Number.isFinite(step) && step > 0) el.style.transitionDelay = `${step * 90}ms`;
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      root.classList.remove("anim");
      for (const el of targets) {
        el.classList.remove("rv", "in");
        el.style.transitionDelay = "";
      }
    };
  }, []);

  return null;
}
