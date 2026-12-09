// Small visuals for the three "Built on" cards. Real SVG text, one orange accent,
// drawn in on scroll by CSS (see .viz in globals.css). Same viewBox so they line up.

const VB = "0 0 300 140";

export function DegreeTimeline() {
  const years = [2020, 2021, 2022, 2023];
  const x = (i: number) => 24 + i * 84;
  return (
    <svg className="viz viz-time" viewBox={VB} role="img" aria-label="Timeline from 2020 to 2023, ending in a first-class degree">
      <line className="track" x1={x(0)} y1="78" x2={x(3)} y2="78" />
      <line className="fill" x1={x(0)} y1="78" x2={x(3)} y2="78" pathLength={1} />
      {years.map((y, i) => (
        <g key={y}>
          {i < 3 && <circle className="tick" cx={x(i)} cy="78" r="5" />}
          <text className="lbl" x={x(i)} y="112" textAnchor="middle">{y}</text>
        </g>
      ))}
      <circle className="node" cx={x(3)} cy="78" r="15" />
      {/* graduation cap */}
      <g className="cap" transform={`translate(${x(3)} 78)`}>
        <path d="M-9 -1 0 -5 9 -1 0 3z" />
        <path d="M-5 1v3.5c2.8 2 7.2 2 10 0V1" fill="none" />
      </g>
      <text className="acc-lbl" x={x(3)} y="44" textAnchor="end">First-class</text>
    </svg>
  );
}

export function MscVenn() {
  return (
    <svg className="viz viz-venn" viewBox={VB} role="img" aria-label="Software engineering, 2023 to 24, and finance, 2024 to 25, overlapping into an engineer who speaks finance">
      <defs>
        <clipPath id="venn-l"><circle cx="104" cy="62" r="58" /></clipPath>
      </defs>
      <circle className="ring l" cx="104" cy="62" r="58" />
      <circle className="ring r" cx="196" cy="62" r="58" />
      <circle className="overlap" cx="196" cy="62" r="58" clipPath="url(#venn-l)" />
      <text className="lbl strong" x="84" y="58" textAnchor="middle">Engineering</text>
      <text className="lbl" x="84" y="74" textAnchor="middle">2023–24</text>
      <text className="lbl strong" x="216" y="58" textAnchor="middle">Finance</text>
      <text className="lbl" x="216" y="74" textAnchor="middle">2024–25</text>
      <text className="acc-lbl" x="150" y="134" textAnchor="middle">Engineer who speaks finance</text>
    </svg>
  );
}

export function TrialResults() {
  const dots = Array.from({ length: 50 }, (_, i) => i);
  return (
    <svg className="viz viz-trial" viewBox={VB} role="img" aria-label="48 of 50 trial participants backed the launch; 88% said they would act more sustainably">
      {dots.map((i) => (
        <circle key={i} className={i < 48 ? "dot on" : "dot"} cx={16 + (i % 10) * 29.8} cy={10 + Math.floor(i / 10) * 15} r="5" style={{ ["--i" as string]: i }} />
      ))}
      <text className="lbl" x="2" y="96">48 of 50 backed the launch</text>
      <rect className="bar-bg" x="2" y="106" width="296" height="8" rx="4" />
      <rect className="bar" x="2" y="106" width={296 * 0.88} height="8" rx="4" />
      <text className="lbl" x="2" y="134">88% would act more sustainably</text>
    </svg>
  );
}
