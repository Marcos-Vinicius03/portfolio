"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Botão e tecla G que mostram as 12 colunas da grade sobre a página. */
export function GridToggle({ label, title }: { label: string; title: string }) {
  const [on, setOn] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.key.toLowerCase() === "g") setOn((value) => !value);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        className="btn-sq"
        aria-pressed={on}
        title={title}
        onClick={() => setOn((value) => !value)}
      >
        {label}
      </button>
      {on
        ? createPortal(
            <div className="overlay" aria-hidden="true">
              <div className="grid">
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
