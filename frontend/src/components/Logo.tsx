/** CryptoPulse AI mark: Neural bird formed by connected data nodes. */
export function LogoMark({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="15" fill="#0B2142" />
      <g stroke="#1CB5D8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1="14" y1="30" x2="23" y2="19" />
        <line x1="23" y1="19" x2="32" y2="30" />
        <line x1="23" y1="19" x2="32" y2="46" />
        <line x1="32" y1="30" x2="32" y2="46" />
        <line x1="41" y1="19" x2="32" y2="30" />
        <line x1="41" y1="19" x2="32" y2="46" />
        <line x1="50" y1="30" x2="41" y2="19" />
      </g>
      <g>
        <circle cx="14" cy="30" r="3.6" fill="#A78BFA" />
        <circle cx="32" cy="30" r="3.6" fill="#A78BFA" />
        <circle cx="50" cy="30" r="3.6" fill="#A78BFA" />
        <circle cx="23" cy="19" r="3.6" fill="#22D3EE" />
        <circle cx="41" cy="19" r="3.6" fill="#22D3EE" />
        <circle cx="32" cy="46" r="3.6" fill="#22D3EE" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <span className="logo">
      <LogoMark />
      <span>CryptoPulse AI</span>
    </span>
  );
}
