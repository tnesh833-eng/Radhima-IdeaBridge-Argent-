interface MascotProps {
  className?: string;
  withLaptop?: boolean;
  winking?: boolean;
}

export function IdeaBridgeLogo({ className = 'w-8 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 23C9.5 10.5 16.5 5 24 5C31.5 5 38.5 10.5 44 23"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M2 23H46"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M15 23V10.5M24 23V5.5M33 23V10.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function RadhimaOwlSvg({
  className = 'w-28 h-28',
  withLaptop = false,
  winking = false,
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Radhima owl mascot"
    >
      <defs>
        <linearGradient id="owlBodyGrad" x1="90" y1="45" x2="90" y2="155" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient id="capGrad" x1="45" y1="18" x2="135" y2="54" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1E3A8A" />
          <stop offset="1" stopColor="#172554" />
        </linearGradient>
        <linearGradient id="laptopGrad" x1="45" y1="120" x2="135" y2="170" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" />
          <stop offset="1" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>

      {/* Soft sky glow */}
      <ellipse cx="90" cy="158" rx="48" ry="10" fill="#BFDBFE" fillOpacity="0.6" />

      {/* Left & Right Wings */}
      <ellipse cx="42" cy="112" rx="16" ry="26" transform="rotate(14 42 112)" fill="#1D4ED8" />
      <ellipse cx="138" cy="112" rx="16" ry="26" transform="rotate(-14 138 112)" fill="#1D4ED8" />

      {/* Owl Main Body */}
      <rect x="44" y="54" width="92" height="96" rx="46" fill="url(#owlBodyGrad)" />

      {/* Owl Creamy Chest */}
      <ellipse cx="90" cy="118" rx="30" ry="26" fill="#EFF6FF" />
      <path
        d="M78 112C82 115 86 115 90 112C94 115 98 115 102 112"
        stroke="#93C5FD"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M81 124C84 127 87 127 90 124C93 127 96 127 99 124"
        stroke="#93C5FD"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Face Mask Circles */}
      <circle cx="71" cy="84" r="20" fill="#FFFFFF" />
      <circle cx="109" cy="84" r="20" fill="#FFFFFF" />
      <circle cx="71" cy="84" r="16" fill="#DBEAFE" fillOpacity="0.45" />
      <circle cx="109" cy="84" r="16" fill="#DBEAFE" fillOpacity="0.45" />

      {/* Eyes */}
      <circle cx="72" cy="84" r="11" fill="#0F172A" />
      <circle cx="75" cy="80" r="3.6" fill="#FFFFFF" />
      <circle cx="68" cy="88" r="1.6" fill="#FFFFFF" />

      {winking ? (
        <path
          d="M100 84C103 79 115 79 118 84"
          stroke="#0F172A"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      ) : (
        <>
          <circle cx="108" cy="84" r="11" fill="#0F172A" />
          <circle cx="111" cy="80" r="3.6" fill="#FFFFFF" />
          <circle cx="104" cy="88" r="1.6" fill="#FFFFFF" />
        </>
      )}

      {/* Golden Beak */}
      <path d="M84 91L90 101L96 91C94 89 86 89 84 91Z" fill="#F59E0B" />

      {/* AI Headphones */}
      <path
        d="M41 82C41 53 62 36 90 36C118 36 139 53 139 82"
        stroke="#1E40AF"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="31" y="70" width="14" height="28" rx="7" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
      <rect x="135" y="70" width="14" height="28" rx="7" fill="#1D4ED8" stroke="#93C5FD" strokeWidth="2" />
      <text
        x="142"
        y="87"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="8"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        AI
      </text>

      {/* Graduation Cap */}
      <path d="M90 18L42 36L90 52L138 36L90 18Z" fill="url(#capGrad)" />
      <rect x="64" y="42" width="52" height="12" rx="4" fill="#1E3A8A" />
      {/* Gold Tassel */}
      <path d="M52 38V58" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      <circle cx="52" cy="60" r="3.5" fill="#F59E0B" />

      {/* Optional Laptop */}
      {withLaptop && (
        <g>
          <rect x="48" y="122" width="84" height="44" rx="6" fill="url(#laptopGrad)" stroke="#93C5FD" strokeWidth="2" />
          <path
            d="M77 147C81 139 85 135 90 135C95 135 99 139 103 147"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M74 147H106" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <rect x="38" y="164" width="104" height="6" rx="3" fill="#1E40AF" />
        </g>
      )}
    </svg>
  );
}
