export function VerityBrandMark({ className = "size-8" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      <rect width="64" height="64" rx="16" fill="#2d527f" />
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        rx="15"
        stroke="#42699d"
        strokeWidth="1.5"
        strokeOpacity="0.6"
      />
      <g stroke="#f3f6fb" strokeWidth="5" strokeLinecap="round">
        <line x1="32" y1="13" x2="32" y2="51" />
        <line x1="48.5" y1="22.5" x2="15.5" y2="41.5" />
        <line x1="15.5" y1="22.5" x2="48.5" y2="41.5" />
      </g>
    </svg>
  );
}
