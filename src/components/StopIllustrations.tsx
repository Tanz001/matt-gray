interface IllustrationProps {
  className?: string;
}

export function HandshakeIllustration({ className = '' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left sleeve & hand */}
      <path
        data-draw-stroke
        d="M14 48 L48 36 L68 50 L92 38 C98 35 106 37 110 43"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-draw-stroke
        d="M14 82 L44 92 L72 80"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right sleeve & hand */}
      <path
        data-draw-stroke
        d="M166 48 L132 36 L108 50"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-draw-stroke
        d="M166 82 L134 92 L114 78 L96 86 C90 89 83 88 78 83 L66 72"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Clasped fingers */}
      <path
        data-draw-stroke
        d="M110 43 L86 58 C80 62 74 59 73 53 C72 48 76 44 82 43"
        stroke="#1F45E0"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-draw-stroke
        d="M108 52 L124 66 C127 69 125 76 119 76 L104 65"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-draw-stroke
        d="M95 62 L110 76 C113 79 111 85 105 85 L89 72"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Route marker accent dot */}
      <circle cx="90" cy="18" r="5" fill="#FFC531" />
      <path
        data-draw-stroke
        d="M90 23 L90 32"
        stroke="#FFC531"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function OpenNotebookIllustration({ className = '' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left page */}
      <path
        data-draw-stroke
        d="M90 26 C72 18 42 18 22 26 L22 96 C42 88 72 88 90 98 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right page */}
      <path
        data-draw-stroke
        d="M90 26 C108 18 138 18 158 26 L158 96 C138 88 108 88 90 98 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Spine */}
      <path
        data-draw-stroke
        d="M90 26 L90 104"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Left page lines */}
      <path
        data-draw-stroke
        d="M36 44 L76 41 M36 56 L76 53 M36 68 L64 66"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Right page route sketch */}
      <path
        data-draw-stroke
        d="M104 72 C112 52 126 68 142 42"
        stroke="#1F45E0"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="104" cy="72" r="3.5" fill="#1F45E0" />
      <circle cx="142" cy="42" r="4.5" fill="#FFC531" />
      {/* Bookmark ribbon */}
      <path
        data-draw-stroke
        d="M116 92 L116 112 L123 106 L130 112 L130 92"
        stroke="#FFC531"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LighthouseIllustration({ className = '' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Horizon / water lines */}
      <path
        data-draw-stroke
        d="M16 102 C38 97 58 106 82 101 C106 96 130 106 164 100"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        data-draw-stroke
        d="M32 110 C56 106 86 112 112 108 C130 105 144 109 154 107"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Tower base */}
      <path
        data-draw-stroke
        d="M72 101 L78 46 L102 46 L108 101"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Tower stripes */}
      <path
        data-draw-stroke
        d="M76 66 L104 66 M74 84 L106 84"
        stroke="#1F45E0"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Gallery deck */}
      <path
        data-draw-stroke
        d="M72 46 L108 46"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Lantern room & roof */}
      <path
        data-draw-stroke
        d="M80 46 L80 30 L100 30 L100 46"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        data-draw-stroke
        d="M76 30 L90 16 L104 30 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Beacon glow */}
      <circle cx="90" cy="38" r="4.5" fill="#FFC531" />
      {/* Light beams */}
      <path
        data-draw-stroke
        d="M108 36 L154 22 M108 41 L160 44 M72 36 L26 22 M72 41 L20 44"
        stroke="#FFC531"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
