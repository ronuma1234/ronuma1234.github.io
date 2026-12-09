// Decorative, deliberately non-likeness avatars: a loose ink head-and-shoulders
// outline with a blue wash and initials. No features beyond a small smile.

const WOBBLE: Record<string, { head: string; body: string; pattern: "dots" | "hatch" }> = {
  TD: {
    head: "M40 18c8.6-.3 14.8 6.2 14.6 14.4-.2 8.4-6.6 14.6-14.8 14.4-8.1-.2-14.2-6.6-14-14.6.2-7.9 6.3-14 14.2-14.2z",
    body: "M16 74c1.2-12.4 10.6-20.6 24.2-20.8 13.4-.1 23 8.2 24.2 20.6",
    pattern: "dots",
  },
  AK: {
    head: "M40.4 17.6c8.2.4 14.4 6.6 14 14.8-.4 8.2-6.8 14.4-15 14.2-8-.3-13.8-6.8-13.6-14.8.2-8 6.6-14.4 14.6-14.2z",
    body: "M15.4 74.4c2-12.8 11.4-20.4 24.8-20.6 13-.2 22.6 7.6 24.4 20.4",
    pattern: "hatch",
  },
};

export default function SketchAvatar({ initials }: { initials: "TD" | "AK" }) {
  const w = WOBBLE[initials];
  const pid = `av-${initials}`;
  return (
    <svg className="sk-av" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={`${pid}-c`}><circle cx="40" cy="40" r="38" /></clipPath>
        {w.pattern === "dots" ? (
          <pattern id={`${pid}-p`} width="7" height="7" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" className="pt" />
          </pattern>
        ) : (
          <pattern id={`${pid}-p`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="6" className="pt-l" />
          </pattern>
        )}
      </defs>
      <circle className="wash" cx="40" cy="40" r="38" />
      <g clipPath={`url(#${pid}-c)`}>
        <rect width="80" height="80" fill={`url(#${pid}-p)`} />
        <path className="fill" d={`${w.body}V82H16z`} />
        <path className="fill" d={w.head} />
        <path className="ink" d={w.body} />
        <path className="ink" d={w.head} />
        <path className="ink thin" d="M35.5 36.4c2.6 2.4 6.4 2.4 9 0" />
      </g>
      <circle className="rim" cx="40" cy="40" r="38" />
      <g transform="translate(60 61)">
        <circle className="badge" r="12" />
        <text className="ini" textAnchor="middle" y="3.6">{initials}</text>
      </g>
    </svg>
  );
}
