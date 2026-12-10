// One small visual per Highlights tile. Same viewBox so they line up; real SVG text;
// drawn in on scroll by CSS (.hviz in globals.css), static with reduced motion.

const VB = "0 0 220 112";

function Savings() {
  const months = Array.from({ length: 12 }, (_, i) => i);
  const h = (i: number) => 6 + (i + 1) * 5.5; // cumulative: £20k more each month
  return (
    <svg className="viz hviz hv-save" viewBox={VB} role="img" aria-label="£20k saved each month adds up to £240k a year">
      {months.map((i) => (
        <rect key={i} className={i === 11 ? "bar on" : "bar"} x={4 + i * 18} y={78 - h(i)} width="12" height={h(i)} rx="2" style={{ ["--i" as string]: i }} />
      ))}
      <line className="base" x1="2" y1="79" x2="218" y2="79" />
      <text className="lbl" x="4" y="98">Month 1</text>
      <text className="lbl" x="216" y="98" textAnchor="end">Month 12</text>
      <text className="acc-lbl" x="4" y="12">£240k a year</text>
      <text className="lbl" x="4" y="111">£20k × 12, cumulative</text>
    </svg>
  );
}

function Faster() {
  return (
    <svg className="viz hviz hv-fast" viewBox={VB} role="img" aria-label="Before: about one work day per sales deck. After: minutes.">
      <text className="lbl strong" x="2" y="22">Before</text>
      <text className="lbl" x="218" y="22" textAnchor="end">~1 work day</text>
      <rect className="track" x="2" y="30" width="216" height="12" rx="6" />
      <rect className="bar-grey" x="2" y="30" width="216" height="12" rx="6" />
      <text className="lbl strong" x="2" y="72">After</text>
      <text className="acc-lbl" x="218" y="72" textAnchor="end">minutes</text>
      <rect className="track" x="2" y="80" width="216" height="12" rx="6" />
      <rect className="bar-acc" x="2" y="80" width={216 * 0.08} height="12" rx="6" />
    </svg>
  );
}

function Launches() {
  const at = Array.from({ length: 12 }, (_, i) => i);
  return (
    <svg className="viz hviz hv-launch" viewBox={VB} role="img" aria-label="Off-track deliverables went from 4 to 0; at-risk from 12 to 3">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(${16 + i * 30} 22)`} style={{ ["--i" as string]: i }} className="ok">
          <circle r="11" />
          <path d="M-5 0.5 -1.5 4 5 -3.5" />
        </g>
      ))}
      <text className="acc-lbl" x="218" y="26" textAnchor="end">0 off-track</text>
      {at.map((i) => (
        <rect key={i} className={i < 3 ? "sq on" : "sq"} x={2 + i * 18} y="62" width="14" height="14" rx="3" style={{ ["--i" as string]: i }} />
      ))}
      <text className="lbl" x="2" y="98">At-risk: 12 → 3</text>
    </svg>
  );
}

function Ladder() {
  return (
    <svg className="viz hviz hv-ladder" viewBox={VB} role="img" aria-label="From analyst up to a larger product-building role, at the same company">
      <rect className="step lo" x="2" y="64" width="104" height="30" rx="8" />
      <text className="lbl strong" x="54" y="83" textAnchor="middle">Analyst</text>
      <rect className="step hi" x="114" y="18" width="104" height="30" rx="8" />
      <text className="hi-lbl" x="166" y="37" textAnchor="middle">Product build</text>
      <path className="arrow" d="M60 58 C60 34 80 33 106 33" pathLength={1} />
      <path className="head" d="M101 28 108 33 101 38" />
      <text className="lbl" x="218" y="83" textAnchor="end">same company</text>
    </svg>
  );
}

export default function HighlightViz({ i }: { i: number }) {
  return [<Savings key="s" />, <Faster key="f" />, <Launches key="l" />, <Ladder key="a" />][i] ?? null;
}
