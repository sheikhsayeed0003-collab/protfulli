export function IotLogo({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 34 : 40}
        height={compact ? 34 : 40}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="shrink-0 drop-shadow-[0_0_18px_rgba(30,200,176,0.45)]"
      >
        <defs>
          <linearGradient id="iotGrad" x1="8" y1="6" x2="56" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1ec8b0" />
            <stop offset="0.55" stopColor="#3de0c0" />
            <stop offset="1" stopColor="#ffb020" />
          </linearGradient>
          <linearGradient id="iotCore" x1="20" y1="18" x2="44" y2="46" gradientUnits="userSpaceOnUse">
            <stop stopColor="#0a1210" />
            <stop offset="1" stopColor="#132018" />
          </linearGradient>
        </defs>
        {/* outer chip frame */}
        <rect x="4" y="4" width="56" height="56" rx="14" stroke="url(#iotGrad)" strokeWidth="2.5" />
        {/* pin ticks */}
        <path
          d="M18 4v4M32 4v4M46 4v4M18 56v4M32 56v4M46 56v4M4 18h4M4 32h4M4 46h4M56 18h4M56 32h4M56 46h4"
          stroke="url(#iotGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* node network mark */}
        <circle cx="24" cy="28" r="4" fill="url(#iotGrad)" />
        <circle cx="40" cy="24" r="3.2" fill="#ffb020" />
        <circle cx="38" cy="40" r="3.6" fill="#1ec8b0" />
        <path
          d="M24 28h16M27.5 30.5 36 38.5M40 24v16"
          stroke="url(#iotGrad)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* signal arc */}
        <path
          d="M46 18c4 4 4 12 0 16"
          stroke="#ffb020"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.9"
        />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] text-[1.05rem] font-semibold tracking-tight text-[var(--ink)]">
            IoT Programmers
          </span>
          <span className="mt-1 font-[family-name:var(--font-mono)] text-[9px] uppercase tracking-[0.22em] text-[var(--accent)]">
            Connected systems
          </span>
        </span>
      )}
    </span>
  );
}
