import Link from "next/link";

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="AVENTRA home">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" fill="none">
          <defs><linearGradient id="aventra-brand-gold" x1="13" y1="10" x2="35" y2="39" gradientUnits="userSpaceOnUse"><stop stopColor="#F6D98E"/><stop offset=".48" stopColor="#D8B978"/><stop offset="1" stopColor="#A9813F"/></linearGradient></defs>
          <path d="M7 38 20 10h8l13 28H30l-3-7H17l-3 7H7Zm13-14h5l-2.5-6L20 24Z" fill="url(#aventra-brand-gold)" />
          <path d="M8 43h32" stroke="#167C78" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>AVENTRA</strong>
          <small>Global Financial Network</small>
        </span>
      )}
    </Link>
  );
}
