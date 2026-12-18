/** Simple white line icons (24px grid, 1.5px stroke) used on feature tiles. */
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Calendar — price locked for 30 days. */
export function IconCalendar() {
  return (
    <svg {...base}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M9 14.5l2 2 4-4" />
    </svg>
  );
}

/** Check in a circle — no penalty for paying early. */
export function IconCheckCircle() {
  return (
    <svg {...base}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M8.5 12.25l2.5 2.5 4.5-5" />
    </svg>
  );
}

/** Lightning bolt — fast funding. */
export function IconBolt() {
  return (
    <svg {...base}>
      <path d="M13 2.75L5.5 13.25h5.75L10.5 21.25l8-10.5h-5.75l.25-8z" />
    </svg>
  );
}
