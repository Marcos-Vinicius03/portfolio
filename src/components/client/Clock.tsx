"use client";

import { useEffect, useRef } from "react";

export function formatClock(date: Date, timeZone: string): string {
  try {
    return new Intl.DateTimeFormat("pt-BR", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(date);
  } catch {
    return date.toLocaleTimeString();
  }
}

/** Relógio com o horário local. O HTML inicial é neutro para não divergir entre servidor e navegador. */
export function Clock({ timeZone }: { timeZone: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    function tick() {
      if (ref.current) ref.current.textContent = formatClock(new Date(), timeZone);
    }
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <strong ref={ref} className="num">
      --:--:--
    </strong>
  );
}
