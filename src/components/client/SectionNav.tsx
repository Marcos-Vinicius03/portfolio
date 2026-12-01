"use client";

import { useEffect, useState } from "react";
import type { NavItem } from "@/content/types";

const LETTERS = ["A", "B", "C", "D", "E", "F", "G"];

/** Menu das seções. A seção que está no centro da tela fica marcada. */
export function SectionNav({ items, label }: { items: NavItem[]; label: string }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav className="idx" aria-label={label}>
      {items.map((item, index) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={active === item.id ? "on" : undefined}
          aria-current={active === item.id ? "true" : undefined}
        >
          <span>{LETTERS[index]}</span>
          {item.label}
        </a>
      ))}
    </nav>
  );
}
