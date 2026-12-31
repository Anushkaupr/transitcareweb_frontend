export function TransitLogo({ framed = false }: { framed?: boolean }) {
  const icon = (
    <svg
      viewBox="0 0 80 96"
      className={framed ? "h-20 w-20" : "h-16 w-16"}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M40 4C21.2 4 6 19.2 6 38c0 24.4 34 54 34 54s34-29.6 34-54C74 19.2 58.8 4 40 4z"
        fill="#FFFFFF"
        stroke="#008F82"
        strokeWidth="3.5"
      />
      <path
        d="M40 10c-15.5 0-28 12.5-28 28 0 19.2 28 44.5 28 44.5S68 57.2 68 38c0-15.5-12.5-28-28-28z"
        fill="#008F82"
      />
      <rect x="26" y="22" width="28" height="27" rx="5" fill="#FFFFFF" />
      <rect x="29" y="26" width="22" height="11" rx="2" fill="#008F82" />
      <rect x="22" y="28" width="3" height="8" rx="1.5" fill="#FFFFFF" />
      <rect x="55" y="28" width="3" height="8" rx="1.5" fill="#FFFFFF" />
      <circle cx="32" cy="43" r="2.2" fill="#008F82" />
      <circle cx="48" cy="43" r="2.2" fill="#008F82" />
      <rect x="29" y="49" width="6" height="4" rx="1.5" fill="#FFFFFF" />
      <rect x="45" y="49" width="6" height="4" rx="1.5" fill="#FFFFFF" />
    </svg>
  );

  if (framed) {
    return (
      <div className="flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#00A896] bg-white shadow-sm">
        {icon}
      </div>
    );
  }

  return icon;
}