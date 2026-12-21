export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#0F2A44" />
      <circle cx="14" cy="16" r="4" fill="#FFFFFF" />
      <circle cx="26" cy="16" r="4" fill="#FFFFFF" />
      <circle cx="20" cy="26" r="4" fill="#7DD3C7" />
      <path
        d="M17.2 18.2 18.6 23.2M22.8 18.2 21.4 23.2M18 16h4"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
