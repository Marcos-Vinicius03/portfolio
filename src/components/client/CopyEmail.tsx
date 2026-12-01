"use client";

import { useRef, useState } from "react";

interface Props {
  email: string;
  label: string;
  copiedMessage: string;
  failedMessage: string;
  /** id do elemento que mostra o e-mail; ele é selecionado se a cópia automática falhar. */
  targetId: string;
}

export function CopyEmail({ email, label, copiedMessage, failedMessage, targetId }: Props) {
  const [message, setMessage] = useState("");
  const timer = useRef<number | undefined>(undefined);

  function say(text: string) {
    setMessage(text);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMessage(""), 2200);
  }

  function selectFallback() {
    const el = document.getElementById(targetId);
    if (!el) return;
    const range = document.createRange();
    range.selectNodeContents(el);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    say(failedMessage);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      say(copiedMessage);
    } catch {
      selectFallback();
    }
  }

  return (
    <>
      <button type="button" className="btn solid" onClick={copy}>
        {label}
      </button>
      {message ? (
        <div className="toast" role="status">
          {message}
        </div>
      ) : null}
    </>
  );
}
