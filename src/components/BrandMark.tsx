export function MorenuWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <span
        className={`font-hebrew font-bold text-white leading-none ${
          compact ? 'text-xl' : 'text-2xl'
        }`}
        dir="rtl"
      >
        מוֹרֵנוּ
      </span>
      <span className="w-px h-5 bg-white/30" aria-hidden="true" />
      <span
        className={`font-display font-extrabold tracking-[0.08em] text-white leading-none ${
          compact ? 'text-sm' : 'text-base'
        }`}
      >
        MORENU
      </span>
      {/* Cobalt circuit trace ending in hollow node */}
      <svg
        width={compact ? '28' : '42'}
        height="12"
        viewBox="0 0 42 12"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <line x1="0" y1="6" x2="32" y2="6" stroke="#3D8BFF" strokeWidth="1.5" />
        <circle cx="36" cy="6" r="3.5" stroke="#3D8BFF" strokeWidth="1.5" />
      </svg>
    </span>
  );
}

export function MenorahSymbol({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* 7-branched Menorah per brand guideline (only accent on top flames) */}
      <path
        d="M16 7V26M11 26H21M16 21C11 21 7 17.5 7 12V9M16 21C21 21 25 17.5 25 12V9M16 17.5C12.8 17.5 10.5 15 10.5 11.5V9M16 17.5C19.2 17.5 21.5 15 21.5 11.5V9M16 14C14.2 14 13.5 12.6 13.5 10.5V9M16 14C17.8 14 18.5 12.6 18.5 10.5V9"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7" cy="6.5" r="1.1" fill="#3D8BFF" />
      <circle cx="10.5" cy="6.5" r="1.1" fill="#3D8BFF" />
      <circle cx="13.5" cy="6.5" r="1.1" fill="#3D8BFF" />
      <circle cx="16" cy="4.5" r="1.25" fill="#3D8BFF" />
      <circle cx="18.5" cy="6.5" r="1.1" fill="#3D8BFF" />
      <circle cx="21.5" cy="6.5" r="1.1" fill="#3D8BFF" />
      <circle cx="25" cy="6.5" r="1.1" fill="#3D8BFF" />
    </svg>
  );
}

export function CircuitPatternOverlay() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 w-full h-full opacity-40"
      viewBox="0 0 1200 600"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path d="M980 120 H1080 V185 H1150" stroke="#3D8BFF" strokeWidth="1.2" strokeOpacity="0.65" />
      <circle cx="976" cy="120" r="3.5" stroke="#3D8BFF" strokeWidth="1.2" />
      <circle cx="1154" cy="185" r="3.5" stroke="#3D8BFF" strokeWidth="1.2" />

      <path d="M920 260 H1030 V220 H1120" stroke="#3D8BFF" strokeWidth="1.2" strokeOpacity="0.45" />
      <circle cx="916" cy="260" r="3" stroke="#3D8BFF" strokeWidth="1.2" />

      <path d="M40 460 H140 V415 H215" stroke="#3D8BFF" strokeWidth="1.2" strokeOpacity="0.4" />
      <circle cx="219" cy="415" r="3.5" stroke="#3D8BFF" strokeWidth="1.2" />
    </svg>
  );
}
