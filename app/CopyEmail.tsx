"use client";
import { useState } from "react";

export default function CopyEmail({ email, linkedin, github }: { email: string; linkedin: string; github: string }) {
  const [msg, setMsg] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setMsg("Email copied.");
    } catch {
      setMsg(`Couldn't copy. The address is ${email}.`);
    }
  }
  return (
    <>
      <div className="btns">
        <button className="btn" type="button" onClick={copy}>Copy email</button>
        <a className="btn ghost" href={linkedin}>LinkedIn</a>
        <a className="btn ghost" href={github}>GitHub</a>
      </div>
      <div id="copied" role="status" aria-live="polite">{msg}</div>
    </>
  );
}
