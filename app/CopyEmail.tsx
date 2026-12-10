"use client";
import { useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

// Shows the address and copies it on click, with a short "Copied" confirmation.
export default function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  const [msg, setMsg] = useState("");
  async function copy() {
    let ok = false;
    try { await navigator.clipboard.writeText(email); ok = true; } catch {
      // Older browsers or blocked clipboard API: fall back to a hidden textarea.
      const t = document.createElement("textarea");
      t.value = email; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      t.remove();
    }
    if (ok) { setDone(true); setMsg("Email address copied"); }
    else setMsg(`Copy failed. The address is ${email}`);
    setTimeout(() => { setDone(false); setMsg(""); }, 2200);
  }
  return (
    <>
      <button className={`btn copy${done ? " done" : ""}`} type="button" onClick={copy} aria-label={`Copy email address ${email}`}>
        {done ? <CheckIcon /> : <CopyIcon />}
        <span>{done ? "Copied" : email}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{msg}</span>
    </>
  );
}
