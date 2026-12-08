interface ExtinguisherPosterProps {
  statusText?: string;
}

export function ExtinguisherPoster({ statusText }: ExtinguisherPosterProps) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center select-none">
      {/* Subtle architectural technical grid backdrop */}
      <svg
        viewBox="0 0 420 500"
        className="equipment-poster h-full max-w-full w-auto"
        role="img"
        aria-label="Three-quarter studio view of a red 6 kg ABC fire extinguisher with brass valve assembly, pressure gauge, and side discharge hose"
      >
        <defs>
          <linearGradient id="cylRed" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7C1212" />
            <stop offset="22%" stopColor="#B82121" />
            <stop offset="40%" stopColor="#D63636" />
            <stop offset="68%" stopColor="#A61C1C" />
            <stop offset="100%" stopColor="#660E0E" />
          </linearGradient>
          <linearGradient id="domeRed" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#DC4545" />
            <stop offset="45%" stopColor="#A61C1C" />
            <stop offset="100%" stopColor="#630D0D" />
          </linearGradient>
          <linearGradient id="brassMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B7034" />
            <stop offset="35%" stopColor="#DFC27D" />
            <stop offset="70%" stopColor="#B49245" />
            <stop offset="100%" stopColor="#735A24" />
          </linearGradient>
          <linearGradient id="steelHandle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4B5058" />
            <stop offset="50%" stopColor="#26292E" />
            <stop offset="100%" stopColor="#141619" />
          </linearGradient>
          <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#191B1E" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#191B1E" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#191B1E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Grounding studio shadow */}
        <ellipse cx="215" cy="442" rx="108" ry="20" fill="url(#groundShadow)" />

        {/* Lower hose loop & nozzle behind/beside cylinder */}
        <path
          d="M178 134 C 132 138, 108 188, 108 265 C 108 338, 114 388, 120 404"
          fill="none"
          stroke="#1E2024"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M178 134 C 132 138, 108 188, 108 265 C 108 338, 114 388, 120 404"
          fill="none"
          stroke="#3A3E45"
          strokeWidth="3.5"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Flared discharge nozzle */}
        <path d="M111 398 L129 398 L135 436 L105 436 Z" fill="#181A1D" />
        <ellipse cx="120" cy="436" rx="15" ry="4" fill="#0F1012" />

        {/* Cylinder rubber base boot */}
        <path
          d="M148 416 C148 429, 282 429, 282 416 L284 434 C284 446, 146 446, 146 434 Z"
          fill="#1B1D21"
        />

        {/* Main cylinder body */}
        <path
          d="M148 194 L148 416 C148 428, 282 428, 282 416 L282 194 Z"
          fill="url(#cylRed)"
        />
        {/* Dome shoulder */}
        <path
          d="M148 194 C148 152, 180 144, 195 142 L235 142 C250 144, 282 152, 282 194 Z"
          fill="url(#domeRed)"
        />

        {/* Specular studio highlight */}
        <rect x="174" y="182" width="12" height="232" rx="6" fill="#FFFFFF" opacity="0.16" />

        {/* Curved Label on cylinder */}
        <g>
          <path
            d="M167 220 C197 226, 241 226, 271 220 L271 364 C241 370, 197 370, 167 364 Z"
            fill="#F7F5F0"
            stroke="#191B1E"
            strokeWidth="1.2"
          />
          <path
            d="M167 220 C197 226, 241 226, 271 220 L271 248 C241 254, 197 254, 167 248 Z"
            fill="#191B1E"
          />
          <text
            x="219"
            y="239"
            textAnchor="middle"
            fill="#F7F5F0"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="0.6"
          >
            ABC DRY POWDER
          </text>
          <text
            x="219"
            y="270"
            textAnchor="middle"
            fill="#A61C1C"
            fontSize="10"
            fontWeight="700"
            fontFamily="sans-serif"
            letterSpacing="0.3"
          >
            6 KG · CLASS A B C
          </text>
          <line x1="178" y1="281" x2="260" y2="281" stroke="#DCD7CC" strokeWidth="1" />
          <text x="178" y="300" fill="#191B1E" fontSize="7.2" fontFamily="monospace" fontWeight="600">
            1. PULL SAFETY PIN
          </text>
          <text x="178" y="315" fill="#191B1E" fontSize="7.2" fontFamily="monospace" fontWeight="600">
            2. AIM AT FIRE BASE
          </text>
          <text x="178" y="330" fill="#191B1E" fontSize="7.2" fontFamily="monospace" fontWeight="600">
            3. SQUEEZE LEVER
          </text>
          <text x="178" y="345" fill="#191B1E" fontSize="7.2" fontFamily="monospace" fontWeight="600">
            4. SWEEP SIDE TO SIDE
          </text>
        </g>

        {/* Hose retention bracket around cylinder positioned cleanly below label */}
        <path
          d="M146 376 C188 385, 242 385, 284 376 L284 386 C242 395, 188 395, 146 386 Z"
          fill="#1D1F23"
        />
        <rect x="99" y="373" width="22" height="16" rx="3" fill="#181A1D" />

        {/* Brass neck collar & valve block */}
        <rect x="195" y="130" width="40" height="14" rx="2" fill="url(#brassMetal)" />
        <rect x="200" y="102" width="30" height="30" rx="3" fill="url(#brassMetal)" />
        {/* Hose outlet coupling */}
        <rect x="174" y="123" width="26" height="16" rx="2" fill="url(#brassMetal)" />

        {/* Carry handle & angled squeeze lever */}
        <path
          d="M214 106 L278 106 C284 106, 286 113, 279 115 L218 117 Z"
          fill="url(#steelHandle)"
        />
        <path
          d="M206 102 L276 74 C283 71, 287 79, 279 84 L216 110 Z"
          fill="url(#steelHandle)"
        />

        {/* Safety pull pin & ring */}
        <circle cx="242" cy="116" r="12" fill="none" stroke="#D4AF37" strokeWidth="3" />
        <line x1="214" y1="112" x2="232" y2="114" stroke="#D4AF37" strokeWidth="2.5" />

        {/* Pressure Gauge */}
        <g transform="translate(226, 121)">
          <circle cx="0" cy="0" r="14" fill="#D4D7DC" stroke="#464A52" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="10.5" fill="#FDFCF9" />
          <path d="M-7 3 A8 8 0 0 1 -3 -7" fill="none" stroke="#A61C1C" strokeWidth="2.8" />
          <path d="M-2 -7.5 A8 8 0 0 1 5 -6" fill="none" stroke="#15803D" strokeWidth="3" />
          <path d="M6 -5 A8 8 0 0 1 7 4" fill="none" stroke="#A61C1C" strokeWidth="2.8" />
          <line x1="0" y1="0" x2="1.5" y2="-7.5" stroke="#191B1E" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="0" cy="0" r="1.8" fill="#191B1E" />
        </g>
      </svg>

      {statusText ? (
        <span className="absolute bottom-2 text-xs text-white/80">
          {statusText}
        </span>
      ) : null}
    </div>
  );
}

