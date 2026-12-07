export default function BrandLogo({ className = "", variant = "light" }) {
  const titleColor = variant === "dark" ? "text-white" : "text-heading";
  const subtitleColor =
    variant === "dark" ? "text-banner-accent" : "text-brand";

  return (
    <a
      href="/"
      className={`inline-flex items-center gap-3 ${className}`}
    >
      {/* Dining Icon */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand">
        <svg
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M3 16h18M5 15a7 7 0 0 1 14 0M2 20h20M12 6V4" />
        </svg>
      </div>

      {/* Brand Name */}
      <div className="flex flex-col">
        <span
          className={`font-heading text-2xl font-bold leading-tight tracking-tight ${titleColor}`}
        >
          Khao Khilao
        </span>

        <span
          className={`mt-0.5 text-center font-sans text-xs font-bold tracking-[0.4em] ${subtitleColor}`}
        >
          DHABA
        </span>
      </div>
    </a>
  );
}