// One drawn arrow used everywhere, so arrows look the same in every font and size.
// `dir`: "right" (default), "left" or "up-right" (external link). Sized to the text (1em).
const paths = {
  right: "M4 10h12m0 0-5-5m5 5-5 5",
  left: "M16 10H4m0 0 5-5m-5 5 5 5",
  "up-right": "M6 14 14 6m0 0H7.5M14 6v6.5",
};

export default function Arrow({ dir = "right", className = "" }) {
  return (
    <svg viewBox="0 0 20 20" className={`inline-block h-[1em] w-[1em] shrink-0 ${className}`} aria-hidden="true">
      <path
        d={paths[dir]}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
