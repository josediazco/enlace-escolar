export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="#1E6F6D" />
      <rect
        x="15"
        y="10.5"
        width="18"
        height="12"
        rx="6"
        stroke="#FFFFFF"
        strokeWidth="3.2"
      />
      <rect
        x="31"
        y="10.5"
        width="18"
        height="12"
        rx="6"
        stroke="#D7F3EF"
        strokeWidth="3.2"
      />
      <path
        d="M12.5 30.2c6.4-3.4 12.8-3.2 19.5 1.2 6.7-4.4 13.1-4.6 19.5-1.2v17.4c-6.4-3.2-12.8-3-19.5 1.4-6.7-4.4-13.1-4.6-19.5-1.4V30.2Z"
        fill="#FFFFFF"
      />
      <path
        d="M32 31.6v16.4"
        stroke="#1E6F6D"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
