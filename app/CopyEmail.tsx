"use client";
import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [msg, setMsg] = useState("");
  async function copy() {
    try { await navigator.clipboard.writeText(email); setMsg("Copied."); }
    catch { setMsg(email); }
    setTimeout(() => setMsg(""), 2500);
  }
  return (
    <>
      <button className="btn ghost" type="button" onClick={copy}>Copy email</button>
      <span className="copied" role="status" aria-live="polite">{msg}</span>
    </>
  );
}
