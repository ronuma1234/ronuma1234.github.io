// Before-vs-after visual for the approval workflow product (Checkout.com chapter).
// Pure HTML/CSS + tiny inline SVG icons: real text, no images, no real tool logos.

const Icon = ({ k }: { k: string }) => {
  const p = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (k) {
    case "sheet": return <svg {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M3 14h18M9 4v16M15 4v16" /></svg>;
    case "doc": return <svg {...p}><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4M9 12h6M9 16h6" /></svg>;
    case "notes": return <svg {...p}><rect x="4" y="3" width="16" height="18" rx="2" /><path d="M8 8h8M8 12h8M8 16h5" /></svg>;
    case "chat": return <svg {...p}><path d="M4 5h16v10H9l-5 4z" /></svg>;
    default: return <svg {...p}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
  }
};

const scattered = [
  { k: "sheet", name: "Tracker spreadsheet", tag: "last edited 3 weeks ago", cls: "t1" },
  { k: "doc", name: "Scope doc", tag: "v3_final_FINAL", cls: "t2" },
  { k: "notes", name: "Meeting notes", tag: "approved? (verbal)", cls: "t3" },
  { k: "chat", name: "Chat thread", tag: "scope changed?", cls: "t4" },
  { k: "mail", name: "Email chain", tag: "outdated", cls: "t5" },
];

const steps = [
  { s: "Intake", d: "Initiative submitted", state: "done" },
  { s: "Scope", d: "Scope change logged, v2", state: "done" },
  { s: "Approvals", d: "Senior leaders and C‑suite", state: "done", people: true },
  { s: "Launch", d: "Ready to go", state: "now" },
];

export default function ApprovalFlow() {
  return (
    <figure className="flow rv" aria-labelledby="flow-t">
      <div className="flow-head">
        <p className="eyebrow">Approval workflow product</p>
        <h3 id="flow-t">From scattered to a single source of truth.</h3>
      </div>
      <div className="flow-grid">
        <div className="flow-panel before">
          <p className="flow-label">Before</p>
          <div className="scatter">
            <svg className="threads" viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true">
              <path d="M60 50 C120 80 170 30 230 60" /><path d="M70 160 C120 120 180 190 240 150" /><path d="M60 50 C40 100 90 120 70 160" /><path d="M230 60 C260 100 210 120 240 150" />
            </svg>
            <ul>
              {scattered.map((t) => (
                <li key={t.name} className={`chip ${t.cls}`}>
                  <span className="ico"><Icon k={t.k} /></span>
                  <span><b>{t.name}</b><i>{t.tag}</i></span>
                </li>
              ))}
            </ul>
          </div>
          <p className="flow-cap">Approvals tracked across sheets, docs, meeting notes and chat. Out of date the moment scope changed.</p>
        </div>

        <div className="flow-arrow" aria-hidden="true"><span>→</span></div>

        <div className="flow-panel after">
          <p className="flow-label">After</p>
          <div className="product">
            <div className="product-top">
              <span><b>Strategic initiative</b><i>Q3 launch</i></span>
              <em>On track</em>
            </div>
            <ol>
              {steps.map((st, i) => (
                <li key={st.s} className={st.state} style={{ ["--i" as string]: i }}>
                  <span className="dot" aria-hidden="true">{st.state === "done" ? "✓" : ""}</span>
                  <span className="txt"><b>{st.s}</b><i>{st.d}</i></span>
                  {st.people && <span className="people" aria-hidden="true"><u /><u /><u /></span>}
                </li>
              ))}
            </ol>
          </div>
          <p className="flow-cap">One place where everyone tracks approvals and scope changes, before an initiative launches.</p>
        </div>
      </div>
      <figcaption className="flow-stat"><b>100%</b><span>tracking coverage of eligible strategic initiatives by Q3, used by senior leaders and the C‑suite.</span></figcaption>
    </figure>
  );
}
