import React from 'react';

interface BrandSealProps {
  size?: number;
  className?: string;
}

export const BrandSeal: React.FC<BrandSealProps> = ({ size = 56, className = '' }) => {
  const uid = React.useId().replace(/:/g, '');
  const topArcId = `seal-top-${uid}`;
  const bottomArcId = `seal-bot-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sello La Galletería"
      role="img"
    >
      <circle cx="80" cy="80" r="76" fill="#FDF5EA" stroke="#1D4D42" strokeWidth="4.5" />
      <circle cx="80" cy="80" r="69" stroke="#A85418" strokeOpacity="0.28" strokeWidth="1" />

      <defs>
        <path id={topArcId} d="M 28,82 A 52,52 0 1,1 132,82" />
        <path id={bottomArcId} d="M 24,84 A 56,56 0 0,0 136,84" />
      </defs>

      <text
        fill="#1D4D42"
        fontSize="16"
        fontWeight="800"
        fontFamily="Vollkorn, Georgia, serif"
        letterSpacing="1.6"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          LA GALLETERÍA
        </textPath>
      </text>

      {/* Radiating warm lines */}
      <g stroke="#A85418" strokeWidth="1.8" strokeLinecap="round">
        <line x1="25" y1="77" x2="36" y2="80" />
        <line x1="23" y1="84" x2="35" y2="84" />
        <line x1="26" y1="91" x2="36" y2="88" />
        <line x1="135" y1="77" x2="124" y2="80" />
        <line x1="137" y1="84" x2="125" y2="84" />
        <line x1="134" y1="91" x2="124" y2="88" />
      </g>

      {/* Back cookie */}
      <circle cx="93" cy="88" r="22" fill="#E3A562" stroke="#7A360D" strokeWidth="2.4" />
      <circle cx="101" cy="79" r="2.7" fill="#3A1809" />
      <circle cx="104" cy="94" r="2.5" fill="#3A1809" />
      <circle cx="91" cy="100" r="2.4" fill="#3A1809" />

      {/* Front bitten cookie */}
      <path
        d="M 60 55 A 25 25 0 1 0 88 86 A 8 8 0 0 1 78 75 A 8 8 0 0 1 69 65 A 8 8 0 0 1 60 55 Z"
        fill="#EEBB7E"
        stroke="#7A360D"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="74" r="3.1" fill="#3A1809" />
      <circle cx="67" cy="80" r="3.4" fill="#3A1809" />
      <circle cx="54" cy="91" r="2.9" fill="#3A1809" />
      <circle cx="72" cy="95" r="2.6" fill="#3A1809" />
      <circle cx="46" cy="83" r="2.1" fill="#3A1809" />

      {/* Small caramel heart */}
      <path
        d="M 80 124 C 77 120 71 121 71 125.5 C 71 129.5 80 134 80 134 C 80 134 89 129.5 89 125.5 C 89 121 83 120 80 124 Z"
        fill="#A85418"
      />

      <text
        fill="#1D4D42"
        fontSize="8.3"
        fontWeight="700"
        fontFamily="Karla, sans-serif"
        letterSpacing="0.7"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          HECHAS CON AMOR · RELLENAS DE SABOR
        </textPath>
      </text>
    </svg>
  );
};
