import React from 'react';
import type { VisualType } from '../types';

interface ProductVisualProps {
  type: VisualType;
  className?: string;
  imageUrl?: string;
  name?: string;
}

const IMAGE_BY_TYPE: Partial<Record<VisualType, string>> = {
  'ext-poudre-6': '/products/extincteur-abc-6kg.webp',
  'ext-poudre-9': '/products/extincteur-abc-9kg.webp',
  'ext-co2-2': '/products/extincteur-co2-2kg.webp',
  'ext-co2-5': '/products/extincteur-co2-5kg.webp',
  'ext-eau-6': '/products/extincteur-eau-6l.webp',
  'ext-eau-9': '/products/extincteur-eau-9l.webp',
  'ext-poudre-50': '/products/extincteur-abc-50kg.webp',
  'fire-ball': '/products/boule-extincteur.webp',
  'ria-dn25': '/products/ria-dn25.webp',
  'pia-unit': '/products/pia-dn25.webp',
  'ria-cabinet': '/products/ria-dn33-armoire.webp',
  'hydrant-dn100': '/products/poteau-dn100.webp',
  'sandbox-100l': '/products/bac-sable.webp',
};

export const resolveProductImage = (type: VisualType, imageUrl?: string): string | undefined =>
  imageUrl ?? IMAGE_BY_TYPE[type];

export const ProductVisual: React.FC<ProductVisualProps> = ({ type, className = 'w-36 h-36', imageUrl, name }) => {
  const resolvedImage = resolveProductImage(type, imageUrl);
  if (resolvedImage) {
    return (
      <img
        src={resolvedImage}
        alt={name ?? ''}
        className={`${className} object-contain`}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const renderCylinder = (
    accentLabel: string,
    bandColor: string,
    scale = 1,
    hasHorn = false,
    isWater = false
  ) => (
    <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`cyl-${type}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b91c1c" />
          <stop offset="35%" stopColor="#fe3106" />
          <stop offset="70%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
      </defs>
      <ellipse cx="90" cy="186" rx="34" ry="7" fill="#00000018" />
      <g transform={`translate(90 105) scale(${scale}) translate(-90 -105)`}>
        {/* Base rim */}
        <rect x="60" y="168" width="60" height="12" rx="4" fill="#1f2937" />
        {/* Cylinder body */}
        <path
          d="M60 72 C60 54, 120 54, 120 72 L120 172 L60 172 Z"
          fill={`url(#cyl-${type})`}
        />
        {/* Highlight */}
        <rect x="70" y="75" width="7" height="88" rx="3.5" fill="#ffffff35" />
        {/* Band */}
        <rect x="60" y="102" width="60" height="34" fill={bandColor} opacity="0.92" />
        <text
          x="90"
          y="123"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill={isWater ? '#0f2342' : '#ffffff'}
          fontFamily="sans-serif"
        >
          {accentLabel}
        </text>
        {/* Neck & Valve */}
        <rect x="82" y="42" width="16" height="16" rx="2" fill="#374151" />
        <rect x="78" y="34" width="24" height="10" rx="2" fill="#111827" />
        {/* Handle & Lever */}
        <path d="M84 34 L112 24 L115 29 L90 38 Z" fill="#111827" />
        <path d="M84 38 L108 38 L106 43 L84 43 Z" fill="#4b5563" />
        {/* Safety Pin */}
        <circle cx="75" cy="36" r="4" fill="none" stroke="#facc15" strokeWidth="2.2" />
        {/* Pressure Gauge (non-CO2) */}
        {!hasHorn && (
          <g>
            <circle cx="90" cy="52" r="7" fill="#f9fafb" stroke="#1f2937" strokeWidth="2" />
            <path d="M86 52 A4 4 0 0 1 94 52" stroke="#16a34a" strokeWidth="2.2" fill="none" />
            <line x1="90" y1="52" x2="92" y2="48" stroke="#dc2626" strokeWidth="1.5" />
          </g>
        )}
        {/* Hose / CO2 Horn */}
        {hasHorn ? (
          <g>
            <path
              d="M78 39 C54 44, 48 64, 48 82"
              stroke="#111827"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
            />
            <polygon points="39,82 57,82 63,118 33,118" fill="#1f2937" />
            <rect x="33" y="116" width="30" height="5" rx="2" fill="#111827" />
          </g>
        ) : (
          <g>
            <path
              d="M78 40 C52 46, 48 92, 54 148"
              stroke="#111827"
              strokeWidth="5.5"
              fill="none"
              strokeLinecap="round"
            />
            <rect x="50" y="144" width="9" height="16" rx="2" fill="#374151" />
          </g>
        )}
        {/* Norm micro badge */}
        <rect x="74" y="144" width="32" height="12" rx="2" fill="#0f2342" />
        <text x="90" y="153" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#fff">
          NM 21.9
        </text>
      </g>
    </svg>
  );

  switch (type) {
    case 'ext-poudre-2':
      return renderCylinder('ABC 2KG', '#0f2342', 0.84);
    case 'ext-poudre-6':
      return renderCylinder('ABC 6KG', '#0f2342', 1);
    case 'ext-poudre-9':
      return renderCylinder('ABC 9KG', '#0f2342', 1.07);
    case 'car-kit':
      return renderCylinder('AUTO 1KG', '#1f2937', 0.78);
    case 'ext-co2-2':
      return renderCylinder('CO2 2KG', '#111827', 0.94, true);
    case 'ext-co2-5':
      return renderCylinder('CO2 5KG', '#111827', 1.06, true);
    case 'ext-eau-6':
      return renderCylinder('EAU 6L', '#bae6fd', 1, false, true);
    case 'ext-eau-9':
      return renderCylinder('EAU 9L', '#bae6fd', 1.07, false, true);
    case 'ext-poudre-50':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="186" rx="52" ry="7" fill="#00000018" />
          {/* Trolley Frame */}
          <path d="M55 34 L55 162 L130 162" stroke="#1f2937" strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M44 34 L66 34" stroke="#111827" strokeWidth="7" strokeLinecap="round" />
          {/* Big Tank */}
          <path d="M68 58 C68 38, 128 38, 128 58 L128 160 L68 160 Z" fill="#fe3106" />
          <rect x="75" y="64" width="8" height="84" rx="4" fill="#ffffff35" />
          <rect x="68" y="92" width="60" height="30" fill="#0f2342" />
          <text x="98" y="111" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff">
            50 KG
          </text>
          {/* Side CO2 Bottle */}
          <rect x="131" y="88" width="14" height="58" rx="5" fill="#374151" />
          {/* Hose */}
          <path d="M98 38 C148 38, 152 105, 146 150" stroke="#111827" strokeWidth="5" fill="none" />
          {/* Wheels */}
          <circle cx="62" cy="166" r="19" fill="#111827" />
          <circle cx="62" cy="166" r="9" fill="#9ca3af" />
          <circle cx="122" cy="166" r="19" fill="#111827" />
          <circle cx="122" cy="166" r="9" fill="#9ca3af" />
        </svg>
      );
    case 'fire-ball':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="175" rx="44" ry="8" fill="#00000018" />
          {/* Stand */}
          <path d="M62 152 L118 152 L110 170 L70 170 Z" fill="#1f2937" />
          {/* Sphere */}
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#ff6b4a" />
              <stop offset="55%" stopColor="#fe3106" />
              <stop offset="100%" stopColor="#991b1b" />
            </radialGradient>
          </defs>
          <circle cx="90" cy="102" r="54" fill="url(#ballGrad)" />
          <path d="M37 96 Q90 116 143 96" stroke="#facc15" strokeWidth="5" fill="none" />
          <path d="M37 108 Q90 128 143 108" stroke="#ffffff" strokeWidth="3" fill="none" />
          <text x="90" y="88" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">
            AUTO FIRE
          </text>
          <text x="90" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
            1.3 KG
          </text>
        </svg>
      );
    case 'ria-dn25':
    case 'ria-cabinet':
    case 'pia-unit':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="184" rx="56" ry="7" fill="#00000018" />
          {type !== 'ria-dn25' && (
            <rect x="28" y="30" width="124" height="146" rx="8" fill="#dc2626" stroke="#991b1b" strokeWidth="4" />
          )}
          {type !== 'ria-dn25' && (
            <rect x="38" y="40" width="104" height="126" rx="4" fill="#b91c1c" />
          )}
          {/* Reel */}
          <circle cx="90" cy="102" r="46" fill="#fe3106" stroke="#7f1d1d" strokeWidth="4" />
          <circle cx="90" cy="102" r="34" fill="#1f2937" stroke="#e5e7eb" strokeWidth="3" strokeDasharray="8 4" />
          <circle cx="90" cy="102" r="14" fill="#f3f4f6" />
          <circle cx="90" cy="102" r="5" fill="#fe3106" />
          {/* Nozzle */}
          <path d="M126 128 L148 156" stroke="#111827" strokeWidth="7" strokeLinecap="round" />
          <rect x="142" y="148" width="14" height="10" rx="2" fill="#9ca3af" transform="rotate(52 148 154)" />
          {type === 'pia-unit' && (
            <rect x="42" y="136" width="22" height="26" rx="3" fill="#facc15" />
          )}
          <rect x="64" y="46" width="52" height="14" rx="3" fill="#0f2342" />
          <text x="90" y="56" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">
            {type === 'pia-unit' ? 'PIA 20L' : type === 'ria-cabinet' ? 'RIA DN33' : 'RIA DN25'}
          </text>
        </svg>
      );
    case 'smoke-detector':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="160" rx="52" ry="12" fill="#00000015" />
          {/* Detector Dome */}
          <ellipse cx="90" cy="108" rx="64" ry="26" fill="#e5e7eb" />
          <ellipse cx="90" cy="96" rx="60" ry="24" fill="#ffffff" stroke="#d1d5db" strokeWidth="2" />
          <ellipse cx="90" cy="94" rx="38" ry="14" fill="#f3f4f6" stroke="#cbd5e1" strokeWidth="1.5" />
          {/* Sensor vents */}
          <circle cx="90" cy="94" r="8" fill="#1f2937" />
          <circle cx="116" cy="94" r="3.5" fill="#fe3106" />
          <text x="90" y="144" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f2342">
            DAAF EN 14604
          </text>
        </svg>
      );
    case 'fm200-system':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="184" rx="56" ry="7" fill="#00000015" />
          {/* Cylinder */}
          <rect x="42" y="54" width="46" height="122" rx="18" fill="#dc2626" />
          <rect x="42" y="92" width="46" height="32" fill="#0f2342" />
          <text x="65" y="112" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff">
            FM-200
          </text>
          {/* Piping */}
          <path d="M65 54 L65 32 L126 32 L126 64" stroke="#64748b" strokeWidth="6" fill="none" />
          {/* Control Panel */}
          <rect x="104" y="64" width="44" height="62" rx="5" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
          <rect x="112" y="74" width="28" height="14" rx="2" fill="#22c55e" />
          <circle cx="117" cy="104" r="4" fill="#fe3106" />
          <circle cx="132" cy="104" r="4" fill="#facc15" />
        </svg>
      );
    case 'hydrant-dn100':
    case 'hydrant-dn150':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="184" rx="44" ry="7" fill="#00000018" />
          <rect x="54" y="168" width="72" height="12" rx="3" fill="#374151" />
          <rect x="66" y="62" width="48" height="108" rx="6" fill="#fe3106" />
          <path d="M62 62 C62 36, 118 36, 118 62 Z" fill="#dc2626" />
          <rect x="82" y="28" width="16" height="14" rx="2" fill="#1f2937" />
          {/* Side outlets */}
          <rect x="44" y="76" width="22" height="24" rx="4" fill="#9ca3af" stroke="#374151" strokeWidth="2" />
          <rect x="114" y="76" width="22" height="24" rx="4" fill="#9ca3af" stroke="#374151" strokeWidth="2" />
          <circle cx="90" cy="96" r="14" fill="#e5e7eb" stroke="#374151" strokeWidth="3" />
          <text x="90" y="140" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff">
            DN100
          </text>
        </svg>
      );
    case 'fire-hose':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="176" rx="52" ry="8" fill="#00000018" />
          <circle cx="90" cy="102" r="56" fill="#dc2626" />
          <circle cx="90" cy="102" r="46" fill="#f9fafb" />
          <circle cx="90" cy="102" r="36" fill="#dc2626" />
          <circle cx="90" cy="102" r="24" fill="#e5e7eb" />
          <circle cx="90" cy="102" r="12" fill="#374151" />
          <rect x="128" y="132" width="28" height="16" rx="3" fill="#9ca3af" stroke="#1f2937" strokeWidth="2" />
          <text x="90" y="34" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f2342">
            DN45 / 20M
          </text>
        </svg>
      );
    case 'sandbox-100l':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="176" rx="60" ry="8" fill="#00000018" />
          {/* Box */}
          <path d="M34 80 L146 80 L138 168 L42 168 Z" fill="#fe3106" />
          {/* Lid */}
          <path d="M28 66 L152 60 L152 82 L28 82 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="2" />
          {/* Label */}
          <rect x="48" y="96" width="84" height="36" rx="3" fill="#ffffff" />
          <text x="90" y="112" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#dc2626">
            BAC À SABLE
          </text>
          <text x="90" y="125" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f2342">
            100 LITRES
          </text>
          {/* Shovel */}
          <line x1="154" y1="42" x2="154" y2="140" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <path d="M144 140 L164 140 L162 164 L146 164 Z" fill="#374151" />
        </svg>
      );
    case 'sign-evac':
    case 'sign-ext':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <rect x="20" y="54" width="140" height="84" rx="6" fill="#16a34a" stroke="#14532d" strokeWidth="3" />
          <rect x="28" y="62" width="124" height="68" rx="3" fill="none" stroke="#ffffff" strokeWidth="2" />
          {/* Running person */}
          <circle cx="68" cy="82" r="7" fill="#ffffff" />
          <path d="M68 90 L60 108 L48 118 M66 95 L82 98 M64 106 L76 122" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          {/* Door & Arrow */}
          <rect x="98" y="72" width="24" height="48" fill="#ffffff" />
          <path d="M132 96 L146 96 M140 88 L148 96 L140 104" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <text x="90" y="160" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f2342">
            ISO 7010 PHOTOLUMINESCENT
          </text>
        </svg>
      );
    case 'bracket-cabinet':
      return (
        <svg viewBox="0 0 180 200" className={className} aria-hidden="true">
          <ellipse cx="90" cy="182" rx="44" ry="7" fill="#00000018" />
          <rect x="46" y="34" width="88" height="142" rx="8" fill="#fe3106" stroke="#991b1b" strokeWidth="3" />
          <rect x="56" y="44" width="68" height="122" rx="4" fill="#b91c1c" />
          {/* Window */}
          <rect x="68" y="56" width="44" height="54" rx="3" fill="#e0f2fe" opacity="0.85" />
          <rect x="82" y="68" width="16" height="32" rx="4" fill="#dc2626" />
          <rect x="116" y="96" width="8" height="18" rx="2" fill="#111827" />
        </svg>
      );
  }
};
