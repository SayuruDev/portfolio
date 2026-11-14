"use client";

import { useState } from "react";

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      onClick={copy}
      className="caps border-b border-paper/40 pb-1 text-paper/80 transition-colors hover:border-paper hover:text-paper"
    >
      {copied ? "Copied to clipboard" : "Copy address"}
    </button>
  );
}
