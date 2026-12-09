// Decorative, deliberately non-likeness avatars: a loose ink head-and-shoulders
// outline with a blue wash and initials. No features beyond a small smile.

const WOBBLE: Record<string, { head: string; body: string; pattern: "dots" | "hatch" | "rings" }> = {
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
  AD: {
    head: "M39.8 18.2c8.4-.2 14.6 6 14.6 14.2 0 8.4-6.4 14.6-14.6 14.6-8.2 0-14.2-6.4-14.2-14.6.1-7.8 6.2-14 14.2-14.2z",
    body: "M16.6 73.8c1.6-12.6 10.8-20.2 23.6-20.4 13.2-.2 22.8 7.8 24 20.2",
    pattern: "rings",
  },
};

export default function SketchAvatar({ initials }: { initials: "TD" | "AK" | "AD" }) {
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
        ) : w.pattern === "rings" ? (
          <pattern id={`${pid}-p`} width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="2.2" className="pt-r" />
          </pattern>
        ) : (
          <pattern id={`${pid}-p`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <line x1="0" y1="0" x2="0" y2="6" className="pt-l" />
          </pattern>
        )}
      </defs>
      <circle className="wash" cx="40" cy="40" r="38" />
      {initials === "TD" ? <Thomas clip={`url(#${pid}-c)`} /> : (
      <g clipPath={`url(#${pid}-c)`}>
        <rect width="80" height="80" fill={`url(#${pid}-p)`} />
        <path className="fill" d={`${w.body}V82H16z`} />
        <path className="fill" d={w.head} />
        <path className="ink" d={w.body} />
        <path className="ink" d={w.head} />
        <path className="ink thin" d="M35.5 36.4c2.6 2.4 6.4 2.4 9 0" />
      </g>
      )}
      <circle className="rim" cx="40" cy="40" r="38" />
      {initials !== "TD" && <g transform="translate(60 61)">
        <circle className="badge" r="12" />
        <text className="ini" textAnchor="middle" y="3.6">{initials}</text>
      </g>}
    </svg>
  );
}

// Thomas: a cartoon from his profile photo (glasses, short swept-up hair, full beard, big smile, crew-neck tee).
function Thomas({ clip }: { clip: string }) {
  return (
    <g clipPath={clip} className="toon">
      <path className="shirt" d="M11 82C12.5 66 24 58.5 40 58.5S67.5 66 69 82Z" />
      <path className="skin" d="M35 49v9.6c2 2.2 8 2.2 10 0V49Z" />
      <path className="o" d="M33 58.6c2.4 4.6 11.6 4.6 14 0" />
      <path className="o" d="M11 82C12.5 66 24 58.5 40 58.5S67.5 66 69 82" />
      <circle className="skin o" cx="26.6" cy="36.5" r="3.2" />
      <circle className="skin o" cx="53.4" cy="36.5" r="3.2" />
      <path className="skin o" d="M27 30c0-9.6 5.6-13.6 13-13.6S53 20.4 53 30v10c0 8.8-5.8 14.4-13 14.4S27 48.8 27 40Z" />
      <path className="beard" d="M27 35.5c.2 11.6 5.6 19.6 13 19.6s12.8-8 13-19.6c-1.4 5.4-4 8.2-7 8.6-2.2-2.6-9.8-2.6-12 0-3-.4-5.6-3.2-7-8.6Z" />
      <path className="beard" d="M33.4 44.2c2.4-2.8 10.8-2.8 13.2 0-2.6.4-10.6.4-13.2 0Z" />
      <path className="mouth" d="M34.4 45.2c1.6 5.4 9.6 5.4 11.2 0Z" />
      <path className="teeth" d="M35.2 45.6h9.6c-.3 1.3-.7 1.9-1.1 2.2h-7.4c-.4-.3-.8-.9-1.1-2.2Z" />
      <path className="hair o" d="M27 29.4C25.4 21 28 14.6 33 12.4c2.2-3.2 7.2-4 11.2-2.4 3.6-1.2 8 1 9.2 5.6 2 4 1.4 9.6-.2 14-.6-4-2.4-6.8-5.4-8-4.6-1.8-11.6-1.6-16 .4-2.4 1.2-3.8 3.6-4.8 7.8Z" />
      <path className="strand" d="M33.6 19c2-4.2 7-6.2 12.4-5.4M38.4 19.8c2.6-3.2 7.2-3.8 11.4-2M29.8 22.6c.8-3.4 2.4-5.8 4.6-7.2" />
      <path className="brow" d="M30.2 26.6c2.2-1.4 4.8-1.6 7-.4M42.8 26.2c2.2-1.2 4.8-1 7 .4" />
      <rect className="frame" x="28.6" y="28.2" width="10" height="7.6" rx="2.4" />
      <rect className="frame" x="41.4" y="28.2" width="10" height="7.6" rx="2.4" />
      <path className="frame" d="M38.6 31.2c.9-.7 1.9-.7 2.8 0M28.6 31 25 30.4M51.4 31l3.6-.6" />
      <path className="eye" d="M31.6 32.8c1.2-1.4 3.2-1.4 4.4 0M44 32.8c1.2-1.4 3.2-1.4 4.4 0" />
      <path className="eye" d="M40.2 34.6c-.8 2-.8 3.4.8 3.8" />
    </g>
  );
}
